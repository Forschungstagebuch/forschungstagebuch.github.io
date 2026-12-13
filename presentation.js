/* ════════════════════════════════════════════════════════════════════════
   PRÄSENTATION Q3
   Eigener Bereich, vollständig getrennt vom Forschungstagebuch:
   • Die Anmeldung „Präsentation Q3“ führt NUR hierher – nie in die Lehrer- oder Admin-Ansicht
     (Sperren in script.js + serverseitige Zugriffsregeln in supabase_setup.sql).
   • Es gibt genau eine gemeinsame Präsentation. Man legt neue Folien an (keine Einträge) und
     bearbeitet sie im selben Editor wie im Tagebuch – mit allen Elementen, auch dem Kellerautomaten.
   • Gleichzeitiges Arbeiten: Jede Folie und jedes Element ist eine eigene Datenbankzeile. Änderungen
     werden im Hintergrund gesendet und per Supabase Realtime an alle anderen verteilt. Ändern zwei
     Personen dasselbe Element, werden unterschiedliche Eigenschaften zusammengeführt (3-Wege-Abgleich);
     bei derselben Eigenschaft gilt die zuletzt gesendete Änderung.
   • Präsentieren Folie für Folie (wie PowerPoint), optional im Vollbild.
   ════════════════════════════════════════════════════════════════════════ */
window.PRES=(function(){
'use strict';

const T={meta:'presentation_meta',slides:'presentation_slides',els:'presentation_elements'};
const CID='c'+Date.now().toString(36)+Math.random().toString(36).slice(2,7);   // diese Browser-Sitzung
const COLORS=['#e8a030','#5b9cf6','#a3e635','#f472b6','#22d3ee','#c084fc','#fb7185','#fbbf24'];
const TICK_MS=450, MAX_WAIT_MS=2500, RESYNC_MS=45000, POLL_MS=4000, PAGE=20;
const DEF={title:'',format:'16:9',slideBg:'#0c0c0c'};

const $=id=>document.getElementById(id);
const J=JSON.stringify;
const isObj=v=>!!v&&typeof v==='object'&&!Array.isArray(v);
const clone=o=>o===undefined?undefined:JSON.parse(JSON.stringify(o));
const hash=s=>{ let h=0; for(let i=0;i<s.length;i++) h=(h*31+s.charCodeAt(i))|0; return Math.abs(h); };
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const toast=m=>{ try{ if(typeof _ftToast==='function') _ftToast(m); }catch(e){} };

/* Kanonische Signatur: Schlüssel sortiert (die Datenbank speichert JSONB in anderer Reihenfolge) und
   große Bilder (data:-URLs) verkürzt, damit der Vergleich alle 0,45 s nicht Megabytes durchsucht. */
function hashSample(x){ let h=0; const st=Math.max(1,Math.floor(x.length/256)); for(let i=0;i<x.length;i+=st) h=(h*31+x.charCodeAt(i))|0; return h; }
function canonRep(k,x){
  if(typeof x==='string') return (x.length>2000&&x.startsWith('data:'))?('§'+x.length+':'+x.slice(-48)+':'+hashSample(x)):x;
  if(isObj(x)){ const o={}; Object.keys(x).sort().forEach(kk=>{ o[kk]=x[kk]; }); return o; }
  return x;
}
const sig=v=>J(v,canonRep);
const eq=(a,b)=>sig(a)===sig(b);

/* 3-Wege-Zusammenführung: b = letzter bekannter Serverstand, l = lokal, r = neu vom Server.
   Eigenschaften, die lokal unverändert sind, übernehmen den neuen Serverstand; sonst gewinnt lokal. */
function merge3(b,l,r){
  if(eq(l,b)) return clone(r);
  if(eq(r,b)||eq(l,r)) return clone(l);
  if(isObj(l)&&isObj(r)){
    const base=isObj(b)?b:{}, out={};
    new Set([...Object.keys(l),...Object.keys(r)]).forEach(k=>{
      const v=merge3(base[k],l[k],r[k]);
      if(v!==undefined) out[k]=v;
    });
    return out;
  }
  return clone(l);
}
function replaceInPlace(t,src){ Object.keys(t).forEach(k=>{ if(!(k in src)) delete t[k]; }); Object.assign(t,clone(src)); }

/* ── Zustand ── */
let S=null;                       // null, solange die Präsentation nicht offen ist
const SH={open:false,idx:0,el:null,sz:null,idleT:0,shownId:'',touched:new Set(),refreshT:0,savedV:null,touchX:null,touchY:null};
function fresh(){
  return {doc:null,name:'',color:'',base:{title:'',slides:new Map(),els:new Map()},pos:new Map(),
    rc:0,touched:new Map(),gone:new Map(),ch:null,peers:{},lastTrack:'',subscribed:false,wasDown:false,
    timer:null,resyncTimer:null,busy:false,pendSig:null,pendSince:0,fails:0,retryAt:0,status:'idle',
    thumbT:0,resyncT:0,resyncing:false,leaving:false,keepIdx:0,t0:Date.now(),lastSync:Date.now()};
}

/* ── Hilfen für Folien/Elemente ── */
const normProps=p=>Object.assign({},DEF,clone(isObj(p)?p:{}));
const propsOf=sl=>{ const p={}; Object.keys(sl).forEach(k=>{ if(k!=='elements'&&k!=='id') p[k]=sl[k]; }); return p; };
const newSlide=(id,props)=>Object.assign(normProps(props),{id,elements:[]});
const slideById=id=>S.doc.slides.find(s=>s.id===id);
function findEl(id){
  for(const sl of S.doc.slides){ const i=sl.elements.findIndex(e=>e.id===id); if(i>=0) return {slide:sl,idx:i,el:sl.elements[i]}; }
  return null;
}
const isCur=sl=>!!sl&&curSlide()===sl;
function setProps(sl,p){
  Object.keys(sl).forEach(k=>{ if(k!=='id'&&k!=='elements'&&!(k in p)) delete sl[k]; });
  Object.keys(p).forEach(k=>{ if(k!=='id'&&k!=='elements') sl[k]=clone(p[k]); });
}
const cleanName=n=>String(n||'').replace(/[\u0000-\u001f<>]/g,' ').replace(/\s+/g,' ').trim().slice(0,24);
const initials=n=>{ const p=String(n).trim().split(/\s+/); return ((p[0]||'?').charAt(0)+(p.length>1?p[p.length-1].charAt(0):'')).toUpperCase(); };
const okColor=c=>/^#[0-9a-f]{6}$/i.test(c||'')?c:'#888888';

/* ═══════════════ Datenbank ═══════════════ */
async function fetchAll(){
  const [m,sl]=await Promise.all([
    _sb.from(T.meta).select('*').eq('id',1).maybeSingle(),
    _sb.from(T.slides).select('*').order('pos',{ascending:true}).order('id',{ascending:true}).range(0,999)
  ]);
  if(m.error) throw m.error;
  if(sl.error) throw sl.error;
  const els=[];
  for(let from=0;;from+=PAGE){
    const r=await _sb.from(T.els).select('*').order('id',{ascending:true}).range(from,from+PAGE-1);
    if(r.error) throw r.error;
    els.push(...(r.data||[]));
    if((r.data||[]).length<PAGE) break;
  }
  return {meta:m.data,slides:sl.data||[],els};
}
async function seedFirst(){
  const a=await _sb.from(T.meta).upsert({id:1,title:'Präsentation Q3',updated_by:CID},{onConflict:'id',ignoreDuplicates:true});
  if(a.error) throw a.error;
  const b=await _sb.from(T.slides).upsert({id:'slide-1',pos:1000,props:DEF,updated_by:CID},{onConflict:'id',ignoreDuplicates:true});
  if(b.error) throw b.error;
}
function build(f){
  const d={id:'pres',titel:(f.meta&&f.meta.title)||'Präsentation Q3',datum:'',q:'Q3',tags:[],slides:[]};
  const B=S.base; B.title=d.titel;
  f.slides.forEach(r=>{
    const np=normProps(r.props), pos=Number(r.pos)||0;
    d.slides.push(newSlide(r.id,np));
    B.slides.set(r.id,{props:clone(np),pj:sig(np),pos,rv:0}); S.pos.set(r.id,pos);
  });
  const by=new Map(d.slides.map(s=>[s.id,s]));
  f.els.forEach(r=>{
    const sl=by.get(r.slide_id); if(!sl||!isObj(r.data)) return;
    const el=clone(r.data); el.id=r.id; sl.elements.push(el);
    B.els.set(r.id,{slideId:r.slide_id,sig:sig(el),json:J(el),rv:0});
  });
  d.slides.forEach(sl=>sl.elements.sort((a,b)=>(a.z||0)-(b.z||0)||(a.id<b.id?-1:1)));
  S.doc=d;
}

/* ═══════════════ Änderungen erkennen (lokal ↔ letzter Serverstand) ═══════════════ */
function lis(arr){                                  // Indizes einer längsten streng aufsteigenden Teilfolge
  const n=arr.length, prev=new Array(n).fill(-1), tails=[];
  for(let i=0;i<n;i++){
    let lo=0,hi=tails.length;
    while(lo<hi){ const mid=(lo+hi)>>1; if(arr[tails[mid]]<arr[i]) lo=mid+1; else hi=mid; }
    prev[i]=lo>0?tails[lo-1]:-1; tails[lo]=i;
  }
  const out=[]; let k=tails.length?tails[tails.length-1]:-1;
  while(k>=0){ out.unshift(k); k=prev[k]; }
  return out;
}
function slideCmp(a,b){
  const pa=S.pos.has(a.id)?S.pos.get(a.id):Infinity, pb=S.pos.has(b.id)?S.pos.get(b.id):Infinity;
  if(pa!==pb) return pa<pb?-1:1;
  if(pa===Infinity) return 0;
  return a.id<b.id?-1:(a.id>b.id?1:0);
}
function orderDirty(){ const exp=[...S.doc.slides].sort(slideCmp); return S.doc.slides.some((s,i)=>s!==exp[i]); }
/* Positionen: Folien, die in der richtigen Reihenfolge liegen, behalten ihre Position; nur verschobene/neue
   bekommen eine Position zwischen ihren Nachbarn (so ändert ein Verschieben meist nur eine Zeile). */
function assignPositions(){
  const items=S.doc.slides.map(sl=>({id:sl.id,pos:S.pos.has(sl.id)?S.pos.get(sl.id):null}));
  const known=items.map((it,i)=>({i,pos:it.pos})).filter(x=>x.pos!==null);
  const keep=new Set(lis(known.map(x=>x.pos)).map(k=>known[k].i));
  const out=new Map();
  let i=0;
  while(i<items.length){
    if(keep.has(i)){ out.set(items[i].id,items[i].pos); i++; continue; }
    let j=i; while(j<items.length&&!keep.has(j)) j++;
    const lo=i>0?out.get(items[i-1].id):null, hi=j<items.length?items[j].pos:null, n=j-i;
    for(let k=0;k<n;k++){
      let p;
      if(lo!==null&&hi!==null) p=lo+(hi-lo)*(k+1)/(n+1);
      else if(lo!==null) p=lo+1000*(k+1);
      else if(hi!==null) p=hi-1000*(n-k);
      else p=1000*(k+1);
      out.set(items[i+k].id,p);
    }
    i=j;
  }
  let ok=true,last=-Infinity;                      // Genauigkeit erschöpft? → alles neu nummerieren
  items.forEach(it=>{ const p=out.get(it.id); if(!(p>last)) ok=false; last=p; });
  if(!ok) items.forEach((it,k)=>out.set(it.id,1000*(k+1)));
  return out;
}
function computeChanges(){
  const d=S.doc, B=S.base, ch={title:null,slideUp:[],slideDel:[],elUp:[],elDel:[]};
  if((d.titel||'')!==B.title) ch.title=d.titel||'';
  const pos=assignPositions(), ids=new Set();
  d.slides.forEach(sl=>{
    ids.add(sl.id);
    const props=propsOf(sl), pj=sig(props), b=B.slides.get(sl.id), p=pos.get(sl.id);
    if(!b||b.pj!==pj||b.pos!==p) ch.slideUp.push({id:sl.id,pos:p,props,pj});
  });
  B.slides.forEach((b,id)=>{ if(!ids.has(id)) ch.slideDel.push(id); });
  const seen=new Set();
  d.slides.forEach(sl=>sl.elements.forEach(el=>{
    seen.add(el.id);
    const sg=sig(el), b=B.els.get(el.id);
    if(!b||b.sig!==sg||b.slideId!==sl.id) ch.elUp.push({id:el.id,slideId:sl.id,el,rv:b?b.rv:0});
  }));
  B.els.forEach((b,id)=>{ if(!seen.has(id)&&ids.has(b.slideId)) ch.elDel.push(id); });   // gelöschte Folien nehmen ihre Elemente selbst mit
  return ch;
}
const count=c=>(c.title!==null?1:0)+c.slideUp.length+c.slideDel.length+c.elUp.length+c.elDel.length;
const changesSig=c=>[c.title,c.slideUp.map(x=>x.id+x.pj+x.pos).join(),c.slideDel.join(),c.elUp.map(x=>x.id+sig(x.el)).join('|'),c.elDel.join()].join('#');

/* ═══════════════ Senden ═══════════════ */
function chunks(a,n){ const o=[]; for(let i=0;i<a.length;i+=n) o.push(a.slice(i,i+n)); return o; }
function packElements(list){                       // Pakete: höchstens 40 Zeilen bzw. ca. 2,5 Mio. Zeichen (Bilder)
  const out=[]; let cur=[],size=0;
  list.forEach(x=>{
    const sz=sig(x.el).length+(typeof x.el.src==='string'?x.el.src.length:0);
    if(cur.length&&(cur.length>=40||size+sz>2500000)){ out.push(cur); cur=[]; size=0; }
    cur.push(x); size+=sz;
  });
  if(cur.length) out.push(cur);
  return out;
}
function dropBaseSlide(id){
  const B=S.base; B.slides.delete(id); S.pos.delete(id);
  B.els.forEach((b,eid)=>{ if(b.slideId===id) B.els.delete(eid); });
}
async function push(ch){
  if(ch.title!==null){
    const r=await _sb.from(T.meta).upsert({id:1,title:ch.title,updated_by:CID},{onConflict:'id'});
    if(r.error) throw r.error;
    S.base.title=ch.title;
  }
  if(ch.slideUp.length){
    const r=await _sb.from(T.slides).upsert(ch.slideUp.map(x=>({id:x.id,pos:x.pos,props:x.props,updated_by:CID})),{onConflict:'id'});
    if(r.error) throw r.error;
    ch.slideUp.forEach(x=>{ const b=S.base.slides.get(x.id); S.base.slides.set(x.id,{props:clone(x.props),pj:x.pj,pos:x.pos,rv:b?b.rv:0}); S.pos.set(x.id,x.pos); });
  }
  for(const group of packElements(ch.elUp)){
    const now=group.map(x=>({id:x.id,slideId:x.slideId,sg:sig(x.el),js:J(x.el),rv:x.rv}));   // Stand genau zum Sendezeitpunkt
    const r=await _sb.from(T.els).upsert(group.map(x=>({id:x.id,slide_id:x.slideId,data:x.el,updated_by:CID})),{onConflict:'id'});
    if(r.error) throw r.error;
    now.forEach(x=>{ const b=S.base.els.get(x.id); if(!b||b.rv===x.rv) S.base.els.set(x.id,{slideId:x.slideId,sig:x.sg,json:x.js,rv:b?b.rv:0}); });
  }
  for(const ids of chunks(ch.elDel,100)){
    const r=await _sb.from(T.els).delete().in('id',ids); if(r.error) throw r.error;
    ids.forEach(id=>S.base.els.delete(id));
  }
  for(const ids of chunks(ch.slideDel,50)){
    const r=await _sb.from(T.slides).delete().in('id',ids); if(r.error) throw r.error;
    ids.forEach(dropBaseSlide);
  }
}
function syncFromEditor(){ if(edEntry===S.doc){ try{ flushEl(true); }catch(e){} } }

function setStatus(st){
  if(!S) return; S.status=st;
  const el=$('presSync'); if(!el) return;
  el.dataset.state=st;
  const txt={ok:'Gespeichert',pending:'Änderungen …',saving:'Speichert …',offline:'Keine Verbindung',connecting:'Verbinde …',nolive:'Ohne Live-Update',idle:''}[st]||'';
  const t=el.querySelector('.pres-sync-txt'); if(t) t.textContent=txt;
  el.title=st==='offline'?'Keine Verbindung – deine Änderungen werden gesendet, sobald sie wieder besteht.'
    :st==='nolive'?'Deine Änderungen werden gespeichert. Die Live-Verbindung fehlt aber – Änderungen anderer erscheinen nur alle paar Sekunden (Realtime in Supabase prüfen).'
    :st==='ok'?'Alle Änderungen sind gespeichert und für die anderen sichtbar.':'';
}
async function tick(){
  if(!S||S.busy||S.leaving) return;
  if(typeof MS!=='undefined'&&MS) return;                     // gerade Ziehen/Skalieren
  if(Date.now()<S.retryAt) return;
  S.busy=true;
  try{
    syncFromEditor(); track();
    const ch=computeChanges();
    if(!count(ch)){ S.pendSig=null; setStatus(S.fails>0?'offline':(S.subscribed?'ok':(Date.now()-S.t0<6000?'connecting':'nolive'))); return; }
    const sg=changesSig(ch), now=Date.now();
    if(S.pendSig===null) S.pendSince=now;
    if(S.pendSig!==sg){                                       // es wird noch geändert → kurz abwarten (bis max. 2,5 s)
      S.pendSig=sg;
      if(now-S.pendSince<MAX_WAIT_MS){ setStatus('pending'); return; }
    }
    setStatus('saving');
    await push(ch);
    S.pendSig=null; S.fails=0; setStatus('ok');
  }catch(e){
    if(!S) return;
    S.fails++; S.retryAt=Date.now()+Math.min(8000,1000*S.fails);
    console.warn('Präsentation: Senden fehlgeschlagen –',e&&e.message||e);
    setStatus('offline');
  }finally{ if(S) S.busy=false; }
}
async function flushNow(){                                    // vor dem Abmelden: alles senden
  for(let i=0;i<50&&S.busy;i++) await sleep(60);
  syncFromEditor();
  const ch=computeChanges();
  if(count(ch)) await push(ch);
}

/* ═══════════════ Änderungen anderer übernehmen ═══════════════ */
function markStale(sl){
  _spStale.add(sl); clearTimeout(S.thumbT);
  S.thumbT=setTimeout(()=>{ if(S&&edEntry===S.doc) renderSpanel(true); },300);
}
function afterStructure(act){
  const i=S.doc.slides.indexOf(act); if(i>=0) edSlideIdx=i;
  renderSpanel(true); renderPeers();
}
function stamp(id){ S.touched.set(id,++S.rc); }
function spell(el){ try{ if((el.type==='title'||el.type==='text')&&typeof SC!=='undefined') SC.scheduleCheck(el.id,400); }catch(e){} }
function buildDom(el){
  if(el.type==='er-line') return buildLineDom(el);
  if(el.type==='sym-arrow') return buildArrowDom(el);
  if(el.type==='marker') return buildMarkerDom(el);
  return buildElDOM(el);
}
function drawElement(el){
  const cv=$('slideCV'); if(!cv) return;
  cv.appendChild(buildDom(el));
  if(el.z) zMax=Math.max(zMax,el.z);
  spell(el);
}
function redraw(el){
  const cv=$('slideCV'); if(!cv) return;
  if(MS&&MS.elId===el.id) return;                             // wird gerade lokal verschoben/skaliert
  const old=$('sel_'+el.id);
  if(old&&old.contains(document.activeElement)&&isEdit(document.activeElement)){   // gerade Text eingeben: Cursor nicht stören
    if(!/^(er-line|sym-arrow|marker)$/.test(el.type)){
      old.style.left=(el.x||0)+'px'; old.style.top=(el.y||0)+'px'; old.style.width=(el.w||10)+'px'; old.style.height=Math.max(1,el.h||10)+'px';
    }
    return;
  }
  const wasSel=selElId===el.id;
  if(old) old.remove();
  const dom=buildDom(el); cv.appendChild(dom);
  if(wasSel){ dom.classList.add('selected'); try{ refreshFP(el); }catch(e){} }
  spell(el);
}
function removeDom(id){ const d=$('sel_'+id); if(d) d.remove(); }

function applyMeta(row){
  if(!row||typeof row.title!=='string') return;
  const dirty=(S.doc.titel||'')!==S.base.title;
  S.base.title=row.title;
  if(dirty||row.title===S.doc.titel) return;                  // eigene, noch nicht gesendete Änderung gewinnt
  S.doc.titel=row.title;
  const sp=$('edBarTitle'); if(sp&&!sp.dataset.editing) sp.textContent=row.title||'Präsentation Q3';
}
function insertSlide(sl){
  const arr=S.doc.slides, p=S.pos.get(sl.id); let idx=arr.length;
  for(let i=0;i<arr.length;i++){
    const q=S.pos.get(arr[i].id);
    if(q!==undefined&&(q>p||(q===p&&arr[i].id>sl.id))){ idx=i; break; }
  }
  arr.splice(idx,0,sl);
}
function applySlide(row){
  const id=row.id, B=S.base, np=normProps(row.props), pos=Number(row.pos)||0, act=curSlide();
  let sl=slideById(id);
  if(!sl){
    if(B.slides.has(id)){ B.slides.get(id).pos=pos; S.pos.set(id,pos); return; }   // lokal gelöscht, Senden steht noch aus
    sl=newSlide(id,np);
    B.slides.set(id,{props:clone(np),pj:sig(np),pos,rv:0}); S.pos.set(id,pos);
    insertSlide(sl); afterStructure(act); showTouched(id);
    return;
  }
  const b=B.slides.get(id)||{props:{},pj:'',pos:null,rv:0}, dirtyOrder=orderDirty(), pj=sig(np);
  if(pj!==b.pj){
    const local=propsOf(sl), before=sig(local), oldFmt=sl.format;
    setProps(sl,sig(local)===b.pj?np:merge3(b.props,local,np));
    if(sig(propsOf(sl))!==before){
      if(isCur(sl)){ applySlideSize(); populateSlideMeta(); if(sl.format!==oldFmt) setTimeout(fitSlide,30); }
      markStale(sl); showTouched(id);
    }
  }
  B.slides.set(id,{props:clone(np),pj,pos,rv:(b.rv||0)+1}); S.pos.set(id,pos);
  if(!dirtyOrder){ S.doc.slides.sort(slideCmp); afterStructure(act); }
}
function removeSlide(id){
  const arr=S.doc.slides, idx=arr.findIndex(s=>s.id===id);
  dropBaseSlide(id);
  if(idx<0) return;
  const act=curSlide(), wasCur=!!act&&act.id===id;
  arr.splice(idx,1);
  if(!arr.length) arr.push(newSlide('slide-'+uid().slice(1),DEF));      // nie ohne Folie; wird beim nächsten Abgleich angelegt
  if(wasCur){ toast('Diese Folie wurde von jemand anderem gelöscht.'); switchSlide(Math.min(idx,arr.length-1)); renderPeers(); }
  else afterStructure(act);
  showTouched(id);
}
function applyElement(row){
  const id=row.id, B=S.base;
  if(row.data===undefined||row.data===null){ fetchEl(id); return; }          // für die Echtzeit-Nachricht zu groß → nachladen
  if(!isObj(row.data)) return;
  const data=clone(row.data); data.id=id;
  const slide=slideById(row.slide_id);
  if(!slide){ scheduleResync(); return; }                                    // Folie noch unbekannt
  const b=B.els.get(id), rs=sig(data), loc=findEl(id);
  if(b&&b.sig===rs&&loc&&loc.slide===slide) return;                          // nichts Neues
  if(!loc){
    if(b&&slideById(b.slideId)){                                             // lokal gelöscht, Senden steht aus → Löschung gewinnt
      B.els.set(id,{slideId:row.slide_id,sig:rs,json:J(data),rv:(b.rv||0)+1}); return;
    }
    slide.elements.push(data); stamp(id);
    B.els.set(id,{slideId:slide.id,sig:rs,json:J(data),rv:0});
    if(isCur(slide)) drawElement(data); else markStale(slide);
    showTouched(slide.id); return;
  }
  const el=loc.el, clean=!!b&&sig(el)===b.sig;
  const next=clean?data:merge3(b?JSON.parse(b.json):{},el,data);
  if(loc.slide!==slide){                                                     // Element wurde auf eine andere Folie verschoben
    loc.slide.elements.splice(loc.idx,1); slide.elements.push(el);
    if(isCur(loc.slide)) removeDom(id); else markStale(loc.slide);
    showTouched(loc.slide.id);
  }
  replaceInPlace(el,next); el.id=id;
  B.els.set(id,{slideId:slide.id,sig:rs,json:J(data),rv:(b?b.rv:0)+1}); stamp(id);
  if(isCur(slide)) redraw(el); else markStale(slide);
  showTouched(slide.id);
}
function removeElement(id){
  S.base.els.delete(id);
  const loc=findEl(id); if(!loc) return;
  if(selElId===id) deselectAll();
  if(_multiSel&&_multiSel.has(id)) _multiSel.delete(id);
  loc.slide.elements.splice(loc.idx,1); S.gone.set(id,++S.rc);
  if(isCur(loc.slide)) removeDom(id); else markStale(loc.slide);
  showTouched(loc.slide.id);
}
function onRow(table,p){
  if(!S||S.leaving) return;
  try{
    const nw=p.new, old=p.old, del=p.eventType==='DELETE';
    if(table===T.meta){ if(nw&&nw.updated_by!==CID) applyMeta(nw); return; }
    if(table===T.slides){ if(del){ if(old&&old.id) removeSlide(old.id); } else if(nw&&nw.updated_by!==CID) applySlide(nw); return; }
    if(del){ if(old&&old.id) removeElement(old.id); } else if(nw&&nw.updated_by!==CID) applyElement(nw);
  }catch(e){ console.error('Präsentation: Änderung konnte nicht übernommen werden',e); scheduleResync(); }
}
function fetchEl(id){
  _sb.from(T.els).select('*').eq('id',id).maybeSingle().then(r=>{ if(S&&r&&r.data) applyElement(r.data); },()=>{});
}
async function resync(){
  if(!S||S.resyncing||S.leaving) return;
  S.resyncing=true;
  try{
    const f=await fetchAll(); if(!S) return;
    applyMeta(f.meta);
    const sids=new Set(f.slides.map(r=>r.id));
    f.slides.forEach(applySlide);
    [...S.base.slides.keys()].forEach(id=>{ if(!sids.has(id)) removeSlide(id); });
    const eids=new Set(f.els.map(r=>r.id));
    f.els.forEach(applyElement);
    [...S.base.els.keys()].forEach(id=>{ if(!eids.has(id)) removeElement(id); });
  }catch(e){ console.warn('Präsentation: Abgleich fehlgeschlagen –',e&&e.message||e); }
  finally{ if(S){ S.resyncing=false; S.lastSync=Date.now(); } }
}
function scheduleResync(){ if(!S) return; clearTimeout(S.resyncT); S.resyncT=setTimeout(resync,400); }

/* Rückgängig/Wiederholen darf Änderungen anderer nicht überschreiben: Elemente, die seit dem Schnappschuss
   von anderen geändert/angelegt/gelöscht wurden, behalten ihren aktuellen Stand. */
function reconcileUndo(snap){
  try{
    const data=JSON.parse(snap); if(!data||Array.isArray(data)||data.rc===undefined) return snap;
    const sl=curSlide(); if(!sl) return snap;
    const rc=data.rc, cur=new Map(sl.elements.map(e=>[e.id,e])), inSnap=new Set(), out=[];
    (data.elements||[]).forEach(e=>{
      inSnap.add(e.id);
      if((S.gone.get(e.id)||0)>rc) return;
      if((S.touched.get(e.id)||0)>rc&&cur.has(e.id)) out.push(clone(cur.get(e.id))); else out.push(e);
    });
    cur.forEach((e,id)=>{ if(!inSnap.has(id)&&(S.touched.get(id)||0)>rc) out.push(clone(e)); });
    data.elements=out; return J(data);
  }catch(e){ return snap; }
}

/* ═══════════════ Echtzeit & Mitarbeitende ═══════════════ */
function subscribe(){
  const ch=_sb.channel('praesentation-q3',{config:{presence:{key:CID}}});
  S.ch=ch;
  Object.keys(T).forEach(k=>ch.on('postgres_changes',{event:'*',schema:'public',table:T[k]},p=>onRow(T[k],p)));
  ch.on('presence',{event:'sync'},()=>{ if(S){ S.peers=ch.presenceState()||{}; renderPeers(); } });
  ch.subscribe(status=>{
    if(!S) return;
    if(status==='SUBSCRIBED'){
      S.subscribed=true; S.lastTrack=''; track();
      if(S.wasDown){ S.wasDown=false; S.retryAt=0; resync(); }
    }else if(status==='CHANNEL_ERROR'||status==='TIMED_OUT'||status==='CLOSED'){
      S.subscribed=false; S.wasDown=true;
    }
  });
}
function track(){
  if(!S||!S.ch||!S.subscribed) return;
  const sl=curSlide(), slide=sl?sl.id:'', key=slide+'|'+S.name;
  if(key===S.lastTrack) return;
  S.lastTrack=key;
  try{ const r=S.ch.track({cid:CID,name:S.name,color:S.color,slide}); if(r&&r.catch) r.catch(()=>{}); }catch(e){}
}
function others(){
  const out=[];
  Object.keys(S.peers||{}).forEach(key=>{
    if(key===CID) return;
    const arr=S.peers[key], m=arr&&arr[arr.length-1];
    if(m&&typeof m==='object') out.push({name:cleanName(m.name)||'Gast',color:okColor(m.color),slide:typeof m.slide==='string'?m.slide:''});
  });
  return out.sort((a,b)=>a.name.localeCompare(b.name));
}
function renderPeers(){
  const box=$('presPeers'); if(!box||!S) return;
  const peers=others(), idx=id=>{ const i=S.doc.slides.findIndex(s=>s.id===id); return i<0?0:i+1; };
  box.replaceChildren();
  peers.slice(0,4).forEach(p=>{
    const n=document.createElement('span'); n.className='pres-peer'; n.style.background=p.color; n.textContent=initials(p.name);
    n.title=p.name+(idx(p.slide)?' · Folie '+idx(p.slide):''); box.appendChild(n);
  });
  if(peers.length>4){ const m=document.createElement('span'); m.className='pres-peer more'; m.textContent='+'+(peers.length-4); m.title=peers.slice(4).map(p=>p.name).join(', '); box.appendChild(m); }
  box.title=peers.length?peers.length+(peers.length===1?' weitere Person ist':' weitere Personen sind')+' online':'Nur du bist gerade online';
  dots();
}
function dots(){
  const list=$('spList'); if(!list||!S) return;
  const by=new Map(); others().forEach(p=>{ if(!p.slide) return; if(!by.has(p.slide)) by.set(p.slide,[]); by.get(p.slide).push(p); });
  list.querySelectorAll('.sp-item:not(.sp-add-tile)').forEach(item=>{
    item.querySelectorAll('.pres-dots').forEach(n=>n.remove());
    const sl=S.doc.slides[Number(item.dataset.idx)], ps=sl&&by.get(sl.id), th=item.querySelector('.sp-item-thumb');
    if(!ps||!th) return;
    const box=document.createElement('span'); box.className='pres-dots';
    ps.slice(0,4).forEach(p=>{ const d=document.createElement('span'); d.className='pres-dot'; d.style.background=p.color; d.title=p.name; box.appendChild(d); });
    th.appendChild(box);
  });
}

/* ═══════════════ Öffnen / Verlassen ═══════════════ */
const dbHide=()=>{ const o=$('dbLoading'); if(o) o.style.display='none'; };
function openIn(){
  const ed=$('editorView'); ed.classList.add('pres-mode');
  const wc=$('edWcMore'); if(wc){ wc.title='Wörter in der gesamten Präsentation'; const sp=wc.querySelector('span'); if(sp) sp.textContent='Präsentation'; }
  openEditor(null,Math.min(S.keepIdx||0,S.doc.slides.length-1),S.doc);
  const t=$('edBarTitle'); if(t) t.textContent=S.doc.titel||'Präsentation Q3';
}
async function enter(name){
  if(S) return;
  S=fresh();
  S.name=cleanName(name)||('Gast '+(100+Math.floor(Math.random()*900)));
  S.color=COLORS[hash(CID)%COLORS.length];
  dbShow('Präsentation wird geladen …');
  try{
    let f=await fetchAll();
    if(!f.slides.length){ await seedFirst(); f=await fetchAll(); }
    build(f);
  }catch(e){ S=null; dbHide(); throw e; }
  dbHide();
  showView('presView');
  const txt=$('presStageText'); if(txt) txt.textContent='Der Editor ist geöffnet.';
  openIn();
  setStatus('connecting');
  subscribe();
  S.timer=setInterval(tick,TICK_MS);
  S.resyncTimer=setInterval(()=>{ if(document.hidden||!S) return; if(!S.subscribed||Date.now()-S.lastSync>RESYNC_MS) resync(); },POLL_MS);   // ohne Live-Verbindung alle 4 s, sonst als Sicherheitsnetz alle 45 s
  document.addEventListener('keydown',onKeyF5,true);
  document.addEventListener('click',onDocClick);
  document.addEventListener('visibilitychange',onVis);
  window.addEventListener('online',onOnline);
  window.addEventListener('beforeunload',onBeforeUnload);
  renderPeers();
}
function reopen(){ if(S&&!$('editorView').classList.contains('open')) openIn(); }
function teardown(){
  clearInterval(S.timer); clearInterval(S.resyncTimer); clearTimeout(S.thumbT); clearTimeout(S.resyncT);
  document.removeEventListener('keydown',onKeyF5,true);
  document.removeEventListener('click',onDocClick);
  document.removeEventListener('visibilitychange',onVis);
  window.removeEventListener('online',onOnline);
  window.removeEventListener('beforeunload',onBeforeUnload);
  try{ if(S.ch){ S.ch.untrack(); _sb.removeChannel(S.ch); } }catch(e){}
  const ed=$('editorView'); ed.classList.remove('open','pres-mode');
  const wc=$('edWcMore'); if(wc){ wc.title='Wörter im gesamten Forschungstagebucheintrag'; const sp=wc.querySelector('span'); if(sp) sp.textContent='Eintrag'; }
  const pk=$('presPeers'); if(pk) pk.replaceChildren();
  try{ hideGuides(); hideRTB(); }catch(e){}
  edEntry=null; selElId=null; MS=null; _clearHistory();
  S=null;
}
async function leave(){
  if(!S) return true;
  S.leaving=true; closeShow(true);
  try{ await flushNow(); }
  catch(e){
    console.warn('Präsentation: letzte Änderungen konnten nicht gesendet werden –',e&&e.message||e);
    if(!confirm('Einige Änderungen konnten nicht gesendet werden (keine Verbindung?).\nTrotzdem abmelden? Diese Änderungen gehen dann verloren.')){ S.leaving=false; return false; }
  }
  teardown(); return true;
}
function pendingCount(){ if(!S) return 0; syncFromEditor(); return count(computeChanges()); }
function onBeforeUnload(ev){ if(!S||S.leaving) return; if(pendingCount()>0){ ev.preventDefault(); ev.returnValue=''; } }
function onVis(){ if(S&&!document.hidden) resync(); }
function onOnline(){ if(S){ S.retryAt=0; resync(); } }
function onDocClick(ev){ const m=$('presPlayMenu'); if(m&&!m.hidden&&!ev.target.closest('#presPlay')) closeMenu(); }
function onKeyF5(ev){
  if(!S||SH.open) return;
  if(ev.key==='F5'){ ev.preventDefault(); startShow({fromCurrent:ev.shiftKey}); }
  else if(ev.key==='Escape') closeMenu();
}
function closeMenu(){ const m=$('presPlayMenu'); if(m){ m.hidden=true; const b=m.parentNode&&m.parentNode.querySelector('.pres-play-more'); if(b) b.setAttribute('aria-expanded','false'); } }
function toggleMenu(ev){
  if(ev) ev.stopPropagation();
  const m=$('presPlayMenu'); if(!m) return;
  m.hidden=!m.hidden;
  const b=m.parentNode.querySelector('.pres-play-more'); if(b) b.setAttribute('aria-expanded',m.hidden?'false':'true');
}

/* ═══════════════ Folie für Folie präsentieren ═══════════════ */
const fsEl=()=>document.fullscreenElement||document.webkitFullscreenElement||null;
function enterFs(){
  const r=$('presShow'), f=r.requestFullscreen||r.webkitRequestFullscreen;
  if(!f){ toast('Dieser Browser unterstützt keinen Vollbildmodus.'); return; }
  try{ const p=f.call(r); if(p&&p.catch) p.catch(()=>toast('Der Browser hat den Vollbildmodus nicht erlaubt.')); }catch(e){}
}
function exitFs(){
  const f=document.exitFullscreen||document.webkitExitFullscreen; if(!f) return;
  try{ const p=f.call(document); if(p&&p.catch) p.catch(()=>{}); }catch(e){}
}
function toggleFs(){ if(fsEl()) exitFs(); else enterFs(); }
function onFsChange(){ fit(); wake(); const b=$('pshowFs'); if(b) b.setAttribute('aria-pressed',fsEl()?'true':'false'); }

function fit(){
  if(!SH.open||!SH.el) return;
  const st=$('pshowStage'), vw=st.clientWidth, vh=st.clientHeight, w=SH.sz.w, h=SH.sz.h;
  const k=Math.min(vw/w,vh/h)||1;
  SH.el.style.transform='translate('+Math.round((vw-w*k)/2)+'px,'+Math.round((vh-h*k)/2)+'px) scale('+k+')';
}
function render(anim){
  const slides=S.doc.slides; SH.idx=Math.max(0,Math.min(SH.idx,slides.length-1));
  const sl=slides[SH.idx]; if(!sl) return;
  const copy=clone(sl); copy.elements.forEach(e=>{ e.id='sh_'+e.id; });   // eigenes Abbild: Eingaben in Widgets ändern die echte Präsentation nicht
  vEntry={slides:[copy]};
  const holder=document.createElement('div'); holder.className='pshow-slide'+(anim?' enter':'');
  holder.appendChild(buildSlideEl(copy,true));
  $('pshowStage').replaceChildren(holder);
  SH.el=holder; SH.sz=slView(copy); SH.shownId=sl.id; SH.touched.delete(sl.id);
  fit();
  if(anim) requestAnimationFrame(()=>requestAnimationFrame(()=>holder.classList.remove('enter')));
  updateBar();
}
function updateBar(){
  const n=S.doc.slides.length; $('pshowCount').textContent=(SH.idx+1)+' / '+n;
  const p=document.querySelector('.pshow-nav-prev'), x=document.querySelector('.pshow-nav-next');
  if(p) p.disabled=SH.idx<=0; if(x) x.disabled=SH.idx>=n-1;
}
function goTo(i){
  if(!SH.open||!S) return;
  i=Math.max(0,Math.min(i,S.doc.slides.length-1));
  const b=$('pshowBlack'); if(!b.hidden){ b.hidden=true; }
  if(i===SH.idx) return;
  SH.idx=i; render(true);
}
const go=d=>goTo(SH.idx+d);
function blank(white){
  const b=$('pshowBlack');
  if(!b.hidden&&b.classList.contains('white')===!!white){ b.hidden=true; return; }
  b.classList.toggle('white',!!white); b.hidden=false;
}
function wake(){
  const r=$('presShow'); if(!r) return;
  r.classList.remove('is-idle'); clearTimeout(SH.idleT);
  SH.idleT=setTimeout(()=>r.classList.add('is-idle'),2600);
}
function onShowKey(ev){
  if(!SH.open) return;
  const t=ev.target, typing=!!t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.tagName==='SELECT'||t.isContentEditable);
  if(typing){ if(ev.key==='Escape'){ ev.preventDefault(); ev.stopPropagation(); t.blur(); } return; }   // Eingaben in Widgets (z. B. Testwort) normal zulassen
  ev.stopPropagation();                                       // Editor-Kürzel (Pfeile verschieben Elemente, Entf löscht …) dürfen nie durchkommen
  if(ev.ctrlKey||ev.metaKey||ev.altKey) return;
  const k=ev.key; let ok=true;
  if(k==='ArrowRight'||k==='ArrowDown'||k==='PageDown'||k===' '||k==='Enter'||k==='n'||k==='N') go(1);
  else if(k==='ArrowLeft'||k==='ArrowUp'||k==='PageUp'||k==='Backspace'||k==='p'||k==='P') go(-1);
  else if(k==='Home') goTo(0);
  else if(k==='End') goTo(S.doc.slides.length-1);
  else if(k==='Escape') closeShow();
  else if(k==='f'||k==='F') toggleFs();
  else if(k==='b'||k==='B'||k==='.') blank(false);
  else if(k==='w'||k==='W') blank(true);
  else ok=k==='F5';
  if(ok) ev.preventDefault();
  wake();
}
function onShowKeyUp(ev){                                      // Leertaste/Enter lösen sonst beim Loslassen den fokussierten Knopf ein zweites Mal aus
  if(!SH.open) return;
  const t=ev.target; if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'||t.tagName==='SELECT'||t.isContentEditable)) return;
  if(ev.key===' '||ev.key==='Enter') ev.preventDefault();
}
function onStageClick(ev){                                    // Klick neben die Folie (schwarzer Rand): linke Hälfte zurück, rechte vor
  if(ev.target!==ev.currentTarget) return;
  const r=ev.currentTarget.getBoundingClientRect(); go(ev.clientX<r.left+r.width/2?-1:1);
}
const interactive=t=>!!(t&&t.closest&&t.closest('input,textarea,select,button,a,[contenteditable="true"],.el-auto-wrap,.el-sql-wrap'));
function onTouchStart(ev){ const t=ev.touches[0]; SH.touchX=interactive(ev.target)?null:t.clientX; SH.touchY=t.clientY; wake(); }
function onTouchEnd(ev){
  if(SH.touchX===null) return;
  const t=ev.changedTouches[0], dx=t.clientX-SH.touchX, dy=t.clientY-SH.touchY; SH.touchX=null;
  if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5) go(dx<0?1:-1);
}
function startShow(opt){
  opt=opt||{}; closeMenu();
  if(!S||SH.open||!S.doc.slides.length) return;
  try{ flushEl(true); deselectAll(); }catch(e){}
  SH.idx=opt.fromCurrent?Math.max(0,S.doc.slides.indexOf(curSlide())):0;
  SH.savedV=vEntry; SH.open=true;
  const r=$('presShow'); r.hidden=false; r.classList.remove('is-idle'); $('pshowBlack').hidden=true;
  document.body.classList.add('pshow-open');
  window.addEventListener('keydown',onShowKey,true);
  window.addEventListener('keyup',onShowKeyUp,true);
  window.addEventListener('resize',fit);
  document.addEventListener('fullscreenchange',onFsChange);
  document.addEventListener('webkitfullscreenchange',onFsChange);
  r.addEventListener('mousemove',wake); r.addEventListener('mousedown',wake);
  r.addEventListener('touchstart',onTouchStart,{passive:true}); r.addEventListener('touchend',onTouchEnd);
  $('pshowStage').addEventListener('click',onStageClick);
  $('pshowBlack').addEventListener('click',hideBlank);
  try{ if(document.activeElement&&document.activeElement.blur) document.activeElement.blur(); r.tabIndex=-1; r.focus({preventScroll:true}); }catch(e){}
  render(false);
  if(opt.fullscreen) enterFs();           // synchron im Klick/Tastendruck – sonst erlaubt der Browser es nicht
  wake();
}
function hideBlank(){ $('pshowBlack').hidden=true; }
function closeShow(silent){
  if(!SH.open) return;
  SH.open=false; clearTimeout(SH.idleT); clearTimeout(SH.refreshT);
  const r=$('presShow'); r.hidden=true; $('pshowStage').replaceChildren(); document.body.classList.remove('pshow-open');
  window.removeEventListener('keydown',onShowKey,true);
  window.removeEventListener('keyup',onShowKeyUp,true);
  window.removeEventListener('resize',fit);
  document.removeEventListener('fullscreenchange',onFsChange);
  document.removeEventListener('webkitfullscreenchange',onFsChange);
  r.removeEventListener('mousemove',wake); r.removeEventListener('mousedown',wake);
  r.removeEventListener('touchstart',onTouchStart); r.removeEventListener('touchend',onTouchEnd);
  $('pshowStage').removeEventListener('click',onStageClick);
  $('pshowBlack').removeEventListener('click',hideBlank);
  if(fsEl()) exitFs();
  vEntry=SH.savedV; SH.savedV=null; SH.el=null;
  if(S&&!silent&&edEntry===S.doc){                            // zurück im Editor auf der zuletzt gezeigten Folie (wie PowerPoint)
    const i=S.doc.slides.findIndex(s=>s.id===SH.shownId);
    if(i>=0&&i!==edSlideIdx) switchSlide(i);
  }
}
function showTouched(id){
  if(!SH.open) return;
  SH.touched.add(id); clearTimeout(SH.refreshT); SH.refreshT=setTimeout(refreshShow,350);
}
function refreshShow(){                                       // Änderungen anderer während des Vortrags nachziehen
  if(!SH.open||!S) return;
  const slides=S.doc.slides, i=slides.findIndex(s=>s.id===SH.shownId);
  if(i<0){ SH.idx=Math.min(SH.idx,slides.length-1); render(false); return; }
  SH.idx=i;
  if(SH.touched.has(SH.shownId)) render(false); else updateBar();
}

/* ═══════════════ Anbindung an den bestehenden Editor ═══════════════ */
(function wrapEditor(){
  const w=window;
  const snap=w._snapElements;
  if(typeof snap==='function') w._snapElements=function(a){            // Schnappschuss merkt sich, wie viele fremde Änderungen es schon gab
    const s=snap.call(this,a); return (s&&S&&edEntry===S.doc)?s.slice(0,-1)+',"rc":'+S.rc+'}':s;
  };
  const rest=w._restoreElements;
  if(typeof rest==='function') w._restoreElements=function(s){ return rest.call(this,(S&&edEntry===S.doc)?reconcileUndo(s):s); };
  const rsp=w.renderSpanel;
  if(typeof rsp==='function') w.renderSpanel=function(a){ const r=rsp.call(this,a); if(S) dots(); return r; };
  ['pushHistory','pushHistoryDebounced'].forEach(n=>{                  // Während des Vortrags keine Rückgängig-Schritte aufzeichnen
    const f=w[n]; if(typeof f==='function') w[n]=function(){ if(SH.open) return; return f.apply(this,arguments); };
  });
})();

/* Anmeldeseite: Namensfeld nur bei „Präsentation Q3“ zeigen */
function initLogin(){
  const sel=$('roleSelect'), row=$('presNameRow'), inp=$('presName'); if(!sel||!row||!inp) return;
  try{ inp.value=localStorage.getItem('ft_pres_name')||''; }catch(e){}
  const upd=()=>{ row.style.display=sel.value==='praesentation'?'block':'none'; };
  sel.addEventListener('change',upd); upd();
}
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',initLogin); else initLogin();

return {
  enter,leave,reopen,startShow,toggleMenu,
  show:{prev:()=>go(-1),next:()=>go(1),close:()=>closeShow(),toggleFs},
  _test:{tick,resync,state:()=>S,show:SH,changes:()=>computeChanges()}
};
})();
