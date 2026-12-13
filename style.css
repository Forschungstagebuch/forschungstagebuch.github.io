/* ══ VARIABLES ══ */
/* ══ THEMES · Blau (Standard) · Dunkel · Hell — Auswahlfarbe (--gold) passt sich je Theme an ══ */
:root{
  --r:12px;
  --danger:#f87171;--c-dl:#7dd3fc;--c-ok:#86efac;--c-mv:#c084fc;--c-gr:#93c5fd;
  --gdim:rgba(var(--gold-rgb),.11);--goldShadow:rgba(var(--gold-rgb),.5);
  /* bisher undefinierte Variablen (Kontextmenüs, Popover, Lade-Spinner, Selects) */
  --text1:var(--text);--border:var(--bd2);--bg1:var(--bg2);--panel:var(--card2);
}
:root,:root[data-theme="blue"]{            /* BLAU · Tinten-Blau, Akzent Azur */
  color-scheme:dark;
  --bg:#0b0d11;--bg2:#0f1318;--bg3:#141920;--bg4:#1b212a;
  --card:#12161c;--card2:#181d25;
  --bd:rgba(170,190,220,.08);--bd2:rgba(170,190,220,.15);--bd3:rgba(170,190,220,.26);
  --gold:#5b9cf6;--gold2:#8dbcff;--gold-rgb:91,156,246;--on-gold:#06101f;
  --text:#e9ebf0;--text2:#a5adbb;--text3:#7b8497;
  --ov:190,208,235;--sh:0,0,0;
  --tag-bg:rgba(120,160,225,.09);--tag-bd:rgba(120,160,225,.2);--tag-fg:#aac4ee;
  --status-bg:rgba(8,10,14,.72);
}
:root[data-theme="dark"]{                  /* DUNKEL · neutrales Graphit, Akzent Bernstein */
  color-scheme:dark;
  --bg:#0c0c0e;--bg2:#111114;--bg3:#18181c;--bg4:#212126;
  --card:#151518;--card2:#1c1c20;
  --bd:rgba(var(--ov),.07);--bd2:rgba(var(--ov),.13);--bd3:rgba(var(--ov),.23);
  --gold:#e8a030;--gold2:#f5c060;--gold-rgb:232,160,48;--on-gold:#0f0800;
  --text:#ece8df;--text2:#aaa597;--text3:#7d786d;
  --ov:255,255,255;--sh:0,0,0;
  --tag-bg:rgba(130,160,220,.09);--tag-bd:rgba(130,160,220,.2);--tag-fg:#b2c6ea;
  --status-bg:rgba(8,8,10,.72);
}
:root[data-theme="light"]{                 /* HELL · kühles Papier, Akzent Tinten-Indigo */
  color-scheme:light;
  --bg:#f3f5f9;--bg2:#eaedf3;--bg3:#e1e5ed;--bg4:#d6dbe5;
  --card:#ffffff;--card2:#f8f9fc;
  --bd:rgba(24,36,70,.09);--bd2:rgba(24,36,70,.16);--bd3:rgba(24,36,70,.28);
  --gold:#3158d4;--gold2:#2146b8;--gold-rgb:49,88,212;--on-gold:#ffffff;
  --text:#1a2132;--text2:#4a5368;--text3:#6a7389;
  --ov:24,36,70;--sh:22,34,68;
  --tag-bg:rgba(49,88,212,.08);--tag-bd:rgba(49,88,212,.2);--tag-fg:#2a4aa8;
  --status-bg:rgba(250,251,254,.88);
  --danger:#d92d2d;--c-dl:#0b73b0;--c-ok:#17803d;--c-mv:#7e3ad0;--c-gr:#2563c9;
}
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html,body{height:100%}
body{font-family:'DM Sans',sans-serif;background:var(--bg);color:var(--text);min-height:100vh;overflow-x:hidden}

/* ══ VIEWS ══ */
.view{display:none;min-height:100vh}.view.active{display:block}
#loginView.active{display:flex}

/* ══ LOGIN ══ */
#loginView{align-items:center;justify-content:center;position:relative;overflow:hidden}
.blob{position:absolute;border-radius:50%;filter:blur(100px);pointer-events:none;animation:blobm 10s ease-in-out infinite alternate}
.ba{width:540px;height:540px;background:radial-gradient(circle,rgba(var(--gold-rgb),.065) 0%,transparent 70%);top:-15%;left:-14%}
.bb{width:440px;height:440px;background:radial-gradient(circle,rgba(59,130,246,.05) 0%,transparent 70%);bottom:-14%;right:-10%;animation-delay:-5s}
@keyframes blobm{0%{transform:translate(0,0) scale(1)}100%{transform:translate(55px,38px) scale(1.13)}}

.login-code-bg{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);font-family:'JetBrains Mono',monospace;font-size:12px;color:rgba(var(--gold-rgb),.04);white-space:pre;line-height:2.2;pointer-events:none;user-select:none;width:900px;text-align:center;letter-spacing:.02em}
.login-wrap{position:relative;z-index:1;width:100%;max-width:440px;padding:24px}
.login-box{background:var(--card);border:1px solid var(--bd2);border-radius:20px;padding:36px 40px 40px;box-shadow:0 60px 120px rgba(var(--sh),.75),0 0 0 1px rgba(var(--ov),.02);animation:fadeUp .5s cubic-bezier(.16,1,.3,1) both}
@keyframes fadeUp{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:translateY(0)}}

.login-top{display:flex;align-items:flex-start;gap:18px;margin-bottom:28px;text-align: center;}
.login-icon-wrap{flex-shrink:0}
.login-icon-svg{width:52px;height:52px;display:block;filter:drop-shadow(0 4px 16px rgba(var(--gold-rgb),.22))}
.login-header-text{flex:1;min-width:0;text-align: center;}
.login-kicker{font-family:'JetBrains Mono',monospace;font-size:10.5px;color:var(--text3);letter-spacing:.1em;text-transform:uppercase;margin-bottom:6px}
.login-title{font-family:'Arial',monospace;font-size:30px;color:var(--gold);text-align:center;}
.login-title em{color:var(--gold);text-align:center;font-style:normal;}
.login-sub{font-size:12px;color:var(--text2);line-height:1.6}

.fl{display:block;font-size:11px;font-weight:600;color:var(--text2);margin-bottom:7px;letter-spacing:.07em;text-transform:uppercase}
.pw-row{position:relative;margin-bottom:8px}
.pw-row input{width:100%;background:var(--bg2);border:1px solid var(--bd2);border-radius:9px;padding:12px 44px 12px 15px;font-size:14.5px;color:var(--text);font-family:'DM Sans',sans-serif;outline:none;transition:border .2s,box-shadow .2s}
.pw-row input::placeholder{color:var(--text3)}
.pw-row input:focus{border-color:var(--gold);box-shadow:0 0 0 3px rgba(var(--gold-rgb),.13)}
.eye-btn{position:absolute;right:12px;top:50%;transform:translateY(-50%);background:none;border:none;cursor:pointer;color:var(--text3);padding:4px;transition:color .2s}
.eye-btn:hover{color:var(--text2)}
.login-hint{font-size:12px;color:var(--text3);margin-bottom:18px;min-height:16px}
.btn-login{width:100%;background:var(--gold);color:var(--on-gold);border:none;border-radius:9px;padding:13px;font-size:14.5px;font-weight:700;cursor:pointer;font-family:'DM Sans',sans-serif;box-shadow:0 4px 20px rgba(var(--gold-rgb),.2);transition:all .2s}
.btn-login:hover{background:var(--gold2);transform:translateY(-1px);box-shadow:0 10px 30px rgba(var(--gold-rgb),.28)}
.btn-login:active{transform:translateY(0)}
.login-err{color:var(--danger);font-size:12.5px;text-align:center;margin-top:12px;min-height:16px}
.shake{animation:shake .3s ease}
@keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}

/* ══ TOPBAR ══ */
.topbar{position:sticky;top:0;z-index:100;background:var(--card);width:100vw;transition:box-shadow .25s}
.topbar::before{content:'';position:fixed;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,var(--gold),var(--gold2),var(--gold));opacity:0;transition:opacity .3s;z-index:101;pointer-events:none}
.topbar::after{content:'';position:absolute;bottom:0;left:0;width:100vw;height:1px;background:var(--bd2);transition:background .25s;z-index:1}
.topbar.open::before{opacity:1}
.topbar.open::after{background:rgba(var(--gold-rgb),.22)}
.topbar.open{box-shadow:0 6px 32px rgba(var(--sh),.6)}
.topbar-hd{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;padding:0 28px;height:56px;cursor:pointer;user-select:none;border-right:3px solid var(--bd);transition:border-color .25s,background .15s;position:relative;z-index:0}
.topbar.open .topbar-hd{border-right-color:var(--gold);background:rgba(var(--gold-rgb),.025)}
.topbar-hd:hover{background:rgba(var(--gold-rgb),.03)}
.topbar-hd-left{display:flex;align-items:center;gap:10px;min-width:0;grid-column:2;justify-self:center}
.topbar-title{font-family:'Playfair Display',serif;font-size:17px;letter-spacing:.01em;font-weight:700;color:var(--text);white-space:nowrap}
.topbar-sep{color:var(--text3);font-size:14px;flex-shrink:0}
.topbar-sub-badge{font-family:'JetBrains Mono',monospace;font-size:10px;color:var(--gold);background:var(--gdim);border:1px solid rgba(var(--gold-rgb),.2);padding:3px 11px;border-radius:999px;letter-spacing:.1em;text-transform:uppercase;white-space:nowrap;flex-shrink:0;transition:background .2s,border-color .2s}
.topbar.open .topbar-sub-badge{background:rgba(var(--gold-rgb),.18);border-color:rgba(var(--gold-rgb),.4)}
.topbar-chev{color:var(--text3);transition:transform .28s cubic-bezier(.4,0,.2,1),color .25s;flex-shrink:0}
.topbar.open .topbar-chev{transform:rotate(180deg);color:var(--gold)}
.topbar-hd-right{display:flex;align-items:center;gap:10px;flex-shrink:0;grid-column:3;justify-self:end}
.topbar-body{overflow:hidden;max-height:0;background:var(--bg2);border-top:1px solid transparent;transition:max-height .35s cubic-bezier(.4,0,.2,1),border-color .3s}
.topbar.open .topbar-body{max-height:var(--qs-h);border-top-color:rgba(var(--gold-rgb),.15)}
.topbar-body .qs-dd-inner{max-height:var(--qs-h);overflow-y:auto;overscroll-behavior:contain}
.n-pill{font-size:12px;font-weight:600;height:30px;padding:0 13px 0 4px;border-radius:999px;border:1px solid var(--bd2);color:var(--text);background:var(--bg2);font-family:'DM Sans',sans-serif;display:inline-flex;align-items:center;gap:8px;letter-spacing:.01em}
.n-pill .rico{width:22px;height:22px;border-radius:50%;display:grid;place-items:center;flex-shrink:0;background:rgba(var(--gold-rgb),.14);color:var(--gold)}
.n-pill.adm{border-color:rgba(var(--gold-rgb),.38);color:var(--gold);background:rgba(var(--gold-rgb),.09)}
.n-pill.adm .rico{background:var(--gold);color:var(--on-gold);box-shadow:0 2px 8px -2px rgba(var(--gold-rgb),.65)}
.btn-out{display:inline-flex;align-items:center;gap:7px;height:30px;padding:0 14px 0 12px;border-radius:999px;background:transparent;border:1px solid var(--bd2);color:var(--text2);font-size:12px;font-weight:500;cursor:pointer;font-family:'DM Sans',sans-serif;transition:all .2s}
.btn-out:hover{color:var(--text);border-color:var(--bd3);background:var(--bg3)}
/* Farbschema-Umschalter */
.theme-sw{display:inline-flex;align-items:center;gap:2px;height:30px;padding:3px;border-radius:999px;background:var(--bg2);border:1px solid var(--bd2)}
.theme-btn{width:24px;height:24px;border-radius:50%;border:0;background:transparent;color:var(--text3);display:grid;place-items:center;cursor:pointer;padding:0;transition:background .18s,color .18s,box-shadow .18s}
.theme-btn:hover{color:var(--text);background:rgba(var(--ov),.08)}
.theme-btn.on{background:var(--gold);color:var(--on-gold);box-shadow:0 2px 8px -2px rgba(var(--gold-rgb),.7)}
.theme-btn svg{width:14px;height:14px}

/* ══ MAIN ══ */
.main{max-width:1000px;margin:0 auto;padding:40px 36px 80px}
.ph-center{text-align:center;margin-bottom:28px;animation:fadeUp .5s cubic-bezier(.16,1,.3,1) both}
.q-tabs{display:flex;justify-content:center;gap:6px;flex-wrap:wrap;margin-bottom:28px}
.q-tab{padding:8px 20px;border-radius:8px;border:1px solid var(--bd2);font-size:13px;font-weight:500;cursor:pointer;color:var(--text2);background:var(--card2);transition:all .2s;font-family:'DM Sans',sans-serif}
.q-tab:hover{color:var(--text);border-color:var(--bd3)}
.q-tab.act{background:var(--gold);color:var(--on-gold);border-color:var(--gold);font-weight:700;box-shadow:0 4px 14px rgba(var(--gold-rgb),.18)}
.admin-mode-btns{display:flex;justify-content:center;gap:8px;margin-top:6px;margin-bottom:22px;flex-wrap:wrap;animation:fadeUp .5s cubic-bezier(.16,1,.3,1) .24s both}
.admin-mode-btn{display:flex;align-items:center;gap:7px;padding:10px 22px;border-radius:9px;border:1px solid var(--bd2);font-size:13px;font-weight:600;cursor:pointer;color:var(--text2);background:var(--card2);transition:all .2s;font-family:'DM Sans',sans-serif;white-space:nowrap}
.admin-mode-btn:hover{color:var(--text);border-color:var(--bd3)}
.admin-mode-btn.act{background:var(--gold);color:var(--on-gold);border-color:var(--gold);box-shadow:0 4px 14px rgba(var(--gold-rgb),.2)}
.admin-mode-btn.act svg{stroke:var(--on-gold)}

/* centered header for both views */

#adminView .ph-p{animation:fadeUp .5s cubic-bezier(.16,1,.3,1) .12s both}
.ph-k{font-family:'JetBrains Mono',monospace;font-size:11px;color:var(--gold);letter-spacing:.12em;text-transform:uppercase;margin-bottom:10px}

.ph-p{font-size:14px;color:var(--text2);line-height:1.7;margin-bottom:22px}

/* stats */

#adminStats{animation:fadeUp .5s cubic-bezier(.16,1,.3,1) .36s both}


/* q-tabs centered */

.q-dot{display:inline-block;width:5px;height:5px;border-radius:50%;background:currentColor;margin-left:6px;opacity:.65;vertical-align:middle}

/* search */
/* srch-wrap rules consolidated below */

/* admin bar */
.admin-bar{display:flex;align-items:center;gap:9px;margin-bottom:18px;animation:fadeUp .35s ease .08s both}
.btn-new{display:flex;align-items:center;gap:5px;flex-shrink:0;background:var(--gold);color:var(--on-gold);border:none;border-radius:8px;padding:10px 14px;font-size:13px;font-weight:700;cursor:pointer;font-family:'DM Sans',sans-serif;transition:all .2s;white-space:nowrap;box-shadow:0 4px 12px rgba(var(--gold-rgb),.16)}
.btn-new:hover{background:var(--gold2);transform:translateY(-1px)}

/* entries */
.entries{display:flex;flex-direction:column;gap:16px;animation:fadeUp .35s ease .15s both}
.month-sep{font-family:'JetBrains Mono',monospace;font-size:10px;color:var(--text3);text-transform:uppercase;letter-spacing:.1em;display:flex;align-items:center;gap:10px;margin:8px 0 2px}
.month-sep::after{content:'';flex:1;height:1px;background:var(--bd)}

/* entry card */
.ec{background:var(--card);border:1px solid var(--bd);border-radius:14px;padding:22px 24px 18px;transition:all .2s;position:relative;overflow:hidden}
.ec::before{content:'';position:absolute;left:0;top:0;bottom:0;width:3px;background:var(--gold);opacity:0;transition:opacity .2s;border-radius:0}
.ec:hover{border-color:var(--bd2)}.ec:hover::before{opacity:1}
.ec.adm-pad{padding-left:42px}
.ec.dragging{opacity:.3;border-style:dashed}.ec.over{border-color:var(--gold)!important}

.dh{position:absolute;left:9px;top:50%;transform:translateY(-50%);color:var(--text3);cursor:grab;opacity:0;transition:opacity .2s;padding:7px;display:flex;flex-direction:column;gap:3px}
.ec:hover .dh{opacity:1}.dd{width:3.5px;height:3.5px;border-radius:50%;background:currentColor}

/* card header */
.ec-hdr{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px;flex-wrap:wrap}
.ec-hdr-left{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.e-date{font-family:'JetBrains Mono',monospace;font-size:11px;color:var(--gold);background:var(--gdim);border:1px solid rgba(var(--gold-rgb),.14);padding:3px 9px;border-radius:5px;white-space:nowrap}
.e-tags{display:flex;gap:4px;flex-wrap:wrap}
.tag{font-size:11px;font-weight:500;padding:2px 7px;border-radius:4px;background:rgba(59,130,246,.09);border:1px solid rgba(59,130,246,.14);color:var(--c-gr)}
.e-acts{display:flex;gap:4px;flex-shrink:0}
.ib{width:28px;height:28px;border-radius:6px;border:1px solid var(--bd2);background:var(--bg2);display:flex;align-items:center;justify-content:center;cursor:pointer;color:var(--text3);transition:all .2s;flex-shrink:0}
.ib:hover.mv{color:var(--text2)}.ib:hover.ed{color:var(--gold);border-color:rgba(var(--gold-rgb),.28);background:var(--gdim)}.ib:hover.dl{color:var(--danger);border-color:rgba(220,38,38,.22);background:rgba(220,38,38,.07)}
.e-title{font-family:'Playfair Display',serif;font-size:18px;font-weight:700;color:var(--text);margin-bottom:14px;line-height:1.3}

/* slide stack in card (full-width, stacked vertically) */
.ec-slides{display:flex;flex-direction:column;gap:12px}
.ec-slide-item{border-radius:8px;overflow:hidden;border:1px solid var(--bd);transition:border-color .2s;cursor:pointer;position:relative;width:100%}
.ec-slide-item:hover{border-color:rgba(var(--gold-rgb),.35)}
.ec-slide-lbl{font-family:'JetBrains Mono',monospace;font-size:10px;color:var(--text3);padding:5px 10px;background:var(--bg2);border-bottom:1px solid var(--bd)}
/* Vorschau: echtes Folien-DOM (buildSlideEl), per transform auf die Containerbreite skaliert – siehe .thumb-host unten */
.ec-slide-preview{overflow:hidden;background:var(--card);display:block}
.ec-slide-hint{position:absolute;inset:0;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;font-size:12px;color:var(--text2);opacity:0;transition:opacity .2s;z-index:2}
.ec-slide-item:hover .ec-slide-hint{opacity:1}

.ec-footer{display:flex;align-items:center;gap:10px;margin-top:10px}
.ec-badge{display:inline-flex;align-items:center;gap:5px;font-family:'JetBrains Mono',monospace;font-size:10px;color:var(--gold);background:var(--gdim);border:1px solid rgba(var(--gold-rgb),.14);padding:3px 8px;border-radius:4px}

/* empty */
.empty{text-align:center;padding:60px 40px;border:1px dashed var(--bd2);border-radius:16px;animation:fadeUp .3s ease both}
.empty-i{font-size:36px;margin-bottom:12px;opacity:.28}
.empty h3{font-family:'Playfair Display',serif;font-size:20px;color:var(--text);margin-bottom:6px}
.empty p{font-size:13px;color:var(--text3)}

/* ══ VIEWER ══ */
.viewer-overlay{position:fixed;inset:0;z-index:400;background:var(--bg);display:none;flex-direction:column}
.viewer-overlay.open{display:flex}
.viewer-bar{height:52px;flex-shrink:0;background:var(--card);border-bottom:1px solid var(--bd);display:flex;align-items:center;padding:0 16px;gap:12px}
.viewer-bar-mid{flex:1;display:flex;align-items:center;gap:10px;min-width:0;overflow:hidden}
.viewer-zoom-row{display:flex;align-items:center;gap:6px;flex-shrink:0}
.vzoom-btn{background:var(--bg3);border:1px solid var(--bd2);color:var(--text2);border-radius:6px;padding:5px 10px;font-size:13px;cursor:pointer;font-family:'DM Sans',sans-serif;transition:all .2s}
.vzoom-btn:hover{color:var(--text);border-color:var(--bd3)}
.vzoom-pct{font-family:'JetBrains Mono',monospace;font-size:11px;color:var(--text3);min-width:38px;text-align:center}

/* scrollable area - overflow:auto shows scrollbars */
.viewer-scroll{flex:1;overflow:auto;background:var(--bg);background-image:radial-gradient(rgba(var(--ov),.04) 1px,transparent 1px);background-size:22px 22px;position:relative;display:flex;justify-content:center;}
.viewer-inner{display:flex;flex-direction:column;align-items:center;padding:40px;gap:32px;transform-origin:top center;}
.viewer-slide-block{display:flex;flex-direction:column;align-items:center;gap:6px}
.viewer-slide-lbl{font-family:'JetBrains Mono',monospace;font-size:10px;color:var(--text3);letter-spacing:.05em;align-self:flex-start}
.viewer-slide-el{position:relative;overflow:hidden;border-radius:3px;box-shadow:0 0 0 1px rgba(255,255,255,.07),0 20px 60px rgba(0,0,0,.75);flex-shrink:0}

/* ══ EDITOR ══ */
.editor-shell{position:fixed;inset:0;z-index:500;background:var(--bg);display:none;flex-direction:column}
.editor-shell.open{display:flex}
.ed-bar{height:52px;flex-shrink:0;background:var(--card);border-bottom:1px solid var(--bd);display:flex;align-items:center;padding:0 16px;gap:11px}
.ed-back{display:flex;align-items:center;gap:5px;background:var(--bg3);border:1px solid var(--bd2);color:var(--text2);border-radius:7px;padding:6px 12px;font-size:12px;cursor:pointer;font-family:'DM Sans',sans-serif;transition:all .2s;white-space:nowrap;flex-shrink:0}
.ed-back:hover{color:var(--text);border-color:var(--bd3)}
.ed-bar-mid{flex:1;display:flex;align-items:center;gap:9px;min-width:0;overflow:hidden}
.ed-bar-badge{font-family:'JetBrains Mono',monospace;font-size:10px;color:var(--gold);background:var(--gdim);border:1px solid rgba(var(--gold-rgb),.18);padding:3px 8px;border-radius:4px;white-space:nowrap;flex-shrink:0}
.ed-bar-title{font-family:'Playfair Display',serif;font-size:15px;font-weight:700;color:var(--text);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ed-save-btn{display:flex;align-items:center;gap:6px;background:var(--gold);color:var(--on-gold);border:none;border-radius:8px;padding:8px 15px;font-size:13px;font-weight:700;cursor:pointer;font-family:'DM Sans',sans-serif;transition:all .2s;white-space:nowrap;flex-shrink:0;box-shadow:0 4px 14px rgba(var(--gold-rgb),.2)}
.ed-save-btn:hover{background:var(--gold2)}
.ed-zoom-reset{display:flex;align-items:center;gap:5px;background:var(--bg3);border:1px solid var(--bd2);color:var(--text3);border-radius:7px;padding:5px 9px;font-size:11px;font-family:'JetBrains Mono',monospace;cursor:pointer;transition:all .18s;white-space:nowrap;flex-shrink:0}
.ed-zoom-reset:hover{color:var(--text);border-color:var(--bd3)}
.ed-reset-btn{display:flex;align-items:center;gap:6px;background:var(--bg3);border:1px solid var(--bd2);color:var(--text3);border-radius:8px;padding:8px 13px;font-size:12px;font-weight:500;cursor:pointer;font-family:'DM Sans',sans-serif;transition:all .2s;white-space:nowrap;flex-shrink:0}
.ed-reset-btn:hover{color:var(--danger);border-color:rgba(248,113,113,.35);background:rgba(248,113,113,.06)}
.ed-hist-btn{display:flex;align-items:center;justify-content:center;background:var(--bg3);border:1px solid var(--bd2);color:var(--text2);border-radius:7px;padding:6px 8px;cursor:pointer;transition:all .18s;flex-shrink:0}
.ed-hist-btn:hover:not(:disabled){color:var(--text);border-color:var(--bd3);background:var(--bg4)}
.ed-hist-btn:disabled{opacity:.3;cursor:not-allowed}
.ed-hist-wrap{position:relative;display:inline-flex;flex-direction:column;align-items:center}
.ed-hist-wrap.open .ed-hist-btn:not(:disabled){background:var(--bg4);border-color:var(--bd3);color:var(--text)}
.ed-hist-drop{position:absolute;top:calc(100% + 8px);left:50%;transform:translateX(-50%);background:var(--bg2);border:1px solid var(--bd2);border-radius:12px;min-width:210px;max-height:300px;overflow-y:auto;padding:5px;z-index:10000;box-shadow:0 16px 48px rgba(var(--sh),.7),0 2px 12px rgba(var(--sh),.5);display:none;flex-direction:column;gap:1px;pointer-events:none;scrollbar-width:thin}
.ed-hist-drop::before{content:'';position:absolute;top:-5px;left:50%;transform:translateX(-50%);border-left:5px solid transparent;border-right:5px solid transparent;border-bottom:5px solid var(--bd2)}
.ed-hist-drop::after{content:'';position:absolute;top:-4px;left:50%;transform:translateX(-50%);border-left:4px solid transparent;border-right:4px solid transparent;border-bottom:4px solid var(--bg2)}
.ed-hist-wrap.open .ed-hist-drop{display:flex;pointer-events:auto}
.ed-hist-drop-item{display:flex;align-items:center;gap:7px;padding:6px 9px;border-radius:8px;cursor:pointer;font-size:11.5px;color:var(--text2);transition:background .1s,color .1s;font-family:'DM Sans',sans-serif}
.ed-hist-drop-item:hover{background:var(--bg4);color:var(--text)}
.ed-hist-drop-item:first-child{color:var(--text)}
.ed-hist-drop-item svg{flex-shrink:0;opacity:.6}
.ed-hist-drop-item:hover svg{opacity:1}
.ed-hist-drop-lbl{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ed-hist-drop-n{display:inline-flex;align-items:center;justify-content:center;min-width:17px;height:17px;background:var(--bg3);border:1px solid var(--bd2);border-radius:4px;font-size:9.5px;font-family:'JetBrains Mono',monospace;color:var(--text3);flex-shrink:0}
.ed-hist-drop-item:hover .ed-hist-drop-n{border-color:var(--bd3);color:var(--text2)}
.ed-hist-empty{padding:10px;font-size:11px;color:var(--text3);font-family:'DM Sans',sans-serif;text-align:center;opacity:.7}
.ed-body{flex:1;display:flex;overflow:hidden}

/* sidebar */
.ed-sb{width:252px;flex-shrink:0;background:var(--bg2);border-right:1px solid var(--bd);display:flex;flex-direction:column;overflow:hidden;transition:width .18s ease}
.ed-sb.collapsed{width:0;border-right:none}
.ed-sb.collapsed .ed-tab-row,.ed-sb.collapsed .ed-pnl{visibility:hidden}
.ed-sb-collapse-btn{margin-left:auto;flex-shrink:0;width:28px;height:100%;background:none;border:none;border-left:1px solid var(--bd);color:var(--text3);cursor:pointer;display:flex;align-items:center;justify-content:center;transition:color .15s,background .15s}
.ed-sb-collapse-btn:hover{color:var(--text1);background:rgba(var(--ov),.05)}
/* When collapsed, show a slim re-expand strip on the edge of the canvas area */
.ed-sb-expand-strip{display:none;flex-shrink:0;width:18px;background:var(--bg2);border-right:1px solid var(--bd);cursor:pointer;align-items:center;justify-content:center;color:var(--text3);transition:background .15s,color .15s}
.ed-sb-expand-strip:hover{background:rgba(var(--ov),.06);color:var(--text1)}
.ed-sb.collapsed~.ed-sb-expand-strip{display:flex}
.ed-tab-row{display:flex;border-bottom:1px solid var(--bd);flex-shrink:0}
.ed-tab{flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;padding:9px 4px 8px;background:none;border:none;border-bottom:2px solid transparent;color:var(--text3);cursor:pointer;font-size:10px;font-weight:500;font-family:'DM Sans',sans-serif;transition:all .2s;margin-bottom:-1px}
.ed-tab:hover:not(.act){color:var(--text2)}.ed-tab.act{color:var(--gold);border-bottom-color:var(--gold)}
.ed-pnl{flex:1;overflow-y:auto;padding:10px 10px 20px}
/* Inaktive Tab-Panels (Einfügen · Format · Folie) sind IMMER ausgeblendet – auch gegen die display:…!important-Regeln des oberen/unteren Docks */
.ed-pnl[hidden]{display:none!important}
.ed-pnl::-webkit-scrollbar{width:3px}.ed-pnl::-webkit-scrollbar-thumb{background:var(--bg4);border-radius:2px}

/* collapsible sections */
.sec-hdr{display:flex;align-items:center;justify-content:space-between;padding:7px 4px;cursor:pointer;font-size:10px;font-weight:700;color:var(--text3);text-transform:uppercase;letter-spacing:.1em;user-select:none;border-radius:5px;transition:background .15s}
.sec-hdr:hover{background:var(--bg3);color:var(--text2)}
.sec-chev{font-size:11px;transition:transform .2s;color:var(--text3)}
.sec-hdr:not(.open) .sec-chev{transform:rotate(-90deg)}
.sec-body{overflow:hidden;max-height:2000px;transition:max-height .3s ease}
.sec-hdr:not(.open)+.sec-body{max-height:0}

/* insert panel */
.ins-btn{width:100%;display:flex;align-items:center;gap:9px;padding:8px 9px;background:var(--bg3);border:1px solid var(--bd);border-radius:8px;color:var(--text2);cursor:pointer;font-family:'DM Sans',sans-serif;transition:all .2s;margin-bottom:4px;text-align:left}
.ins-btn:hover{color:var(--text);border-color:var(--bd2);background:var(--bg4)}
.ins-ico{width:34px;height:34px;border-radius:5px;background:var(--bg4);border:1px solid var(--bd2);display:flex;align-items:center;justify-content:center;flex-shrink:0;font-size:13px;color:var(--text2)}
.ins-ico.er-ico{background:transparent;border-color:transparent;width:38px;height:26px}
.ins-lbl{display:flex;flex-direction:column;gap:1px}
.ins-lbl strong{font-size:12px;font-weight:600;color:var(--text)}
.ins-lbl small{font-size:10px;color:var(--text3)}

/* format panel */
.fmt-empty{text-align:center;padding:24px 12px;color:var(--text3);font-size:12px;line-height:1.7}
.fmt-type-pill{display:inline-block;font-family:'JetBrains Mono',monospace;font-size:10px;color:var(--gold);background:var(--gdim);border:1px solid rgba(var(--gold-rgb),.18);padding:3px 8px;border-radius:4px;margin-bottom:10px}
.fmt-lbl{display:block;font-size:11px;color:var(--text2);margin-bottom:4px;font-weight:500}
.fmt-inp{width:100%;background:var(--bg2);border:1px solid var(--bd2);border-radius:7px;padding:7px 9px;font-size:12.5px;color:var(--text);font-family:'DM Sans',sans-serif;outline:none;transition:border .2s;margin-bottom:8px}
.fmt-inp:focus{border-color:var(--gold)}
.fmt-inp[type="color"]{height:32px;padding:3px 5px;cursor:pointer;margin-bottom:0}
.fmt-color{width:100%}
.fmt-color.fmt-color-inline{width:36px;min-width:36px;flex-shrink:0}
.fmt-chk-lbl{display:flex;align-items:center;gap:7px;font-size:11.5px;color:var(--text2);cursor:pointer;margin-bottom:8px}
.fmt-hint{font-size:10.5px;color:var(--text3);line-height:1.5;margin-bottom:6px;font-style:italic}
.fmt-tog{flex:1;padding:6px 4px;background:var(--bg3);border:1px solid var(--bd2);border-radius:6px;color:var(--text2);cursor:pointer;font-size:12px;font-family:inherit;transition:all .2s;display:flex;align-items:center;justify-content:center;gap:4px}
.fmt-tog.on{background:var(--gdim);color:var(--gold);border-color:rgba(var(--gold-rgb),.25)}
.fmt-tog:hover:not(.on){color:var(--text);border-color:var(--bd3)}
.fmt-pos-grid{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-bottom:10px}
.fmt-pos-grid .fmt-inp{margin-bottom:0}
.btn-del-el{width:100%;background:rgba(220,38,38,.09);border:1px solid rgba(220,38,38,.17);color:var(--danger);border-radius:7px;padding:9px;font-size:12.5px;cursor:pointer;font-family:'DM Sans',sans-serif;transition:all .2s;display:flex;align-items:center;justify-content:center;gap:7px;margin-top:6px}
.btn-del-el:hover{background:rgba(220,38,38,.16)}

/* ══ SLIDE PANEL ══ */
.sp-panel{width:158px;flex-shrink:0;background:var(--bg2);border-right:1px solid var(--bd);display:flex;flex-direction:column;overflow:hidden;transition:width .18s ease}
.sp-panel.collapsed{width:0;border-right:none}
.sp-panel.collapsed .sp-list,.sp-panel.collapsed .sp-head{visibility:hidden}
.sp-expand-strip{display:none;flex-shrink:0;width:18px;background:var(--bg2);border-right:1px solid var(--bd);cursor:pointer;align-items:center;justify-content:center;color:var(--text3);transition:background .15s,color .15s}
.sp-expand-strip:hover{background:rgba(var(--ov),.06);color:var(--text1)}
.sp-panel.collapsed~.sp-expand-strip{display:flex}
.sp-head{display:flex;align-items:center;justify-content:space-between;padding:9px 10px;border-bottom:1px solid var(--bd);flex-shrink:0;min-width:0}
.sp-lbl{font-size:10.5px;font-weight:600;color:var(--text3);text-transform:uppercase;letter-spacing:.07em;white-space:nowrap;overflow:hidden}
.sp-add{width:22px;height:22px;background:var(--gold);border:none;border-radius:5px;color:var(--on-gold);font-size:16px;font-weight:700;cursor:pointer;display:flex;align-items:center;justify-content:center;line-height:1;transition:background .15s;flex-shrink:0}
.sp-add:hover{background:var(--gold2)}
.sp-collapse-btn{width:18px;height:18px;background:none;border:1px solid var(--bd2);border-radius:4px;color:var(--text3);cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:all .15s;padding:0}
.sp-collapse-btn:hover{color:var(--text2);border-color:var(--bd3)}
.sp-collapse-btn svg{transition:transform .18s ease}
.sp-list{flex:1;overflow-y:auto;padding:7px;display:flex;flex-direction:column;gap:5px}
.sp-list::-webkit-scrollbar{width:3px}.sp-list::-webkit-scrollbar-thumb{background:var(--bg4);border-radius:2px}
.sp-item{border-radius:6px;border:1px solid var(--bd);overflow:hidden;cursor:pointer;transition:border-color .2s;flex-shrink:0;position:relative}
.sp-item.active{border-color:var(--gold);box-shadow:0 0 0 1px rgba(var(--gold-rgb),.2)}
.sp-item:hover:not(.active){border-color:var(--bd2)}
.sp-item.sp-dragging{opacity:.35;border-style:dashed}
.sp-item.sp-drag-over{border-color:var(--gold)!important;box-shadow:0 0 0 2px rgba(var(--gold-rgb),.35),0 -3px 0 0 var(--gold)}
.sp-item-thumb{position:relative;overflow:hidden;background:var(--card2)}
.sp-item-foot{display:flex;align-items:center;padding:4px 6px;background:var(--bg2);border-top:1px solid var(--bd);gap:4px}
.sp-item-title-inp{font-size:9.5px;color:var(--text2);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1;background:transparent;border:none;outline:none;cursor:text;min-width:0;font-family:'DM Sans',sans-serif;padding:0;border-radius:3px;transition:background .15s,color .15s}
.sp-item-title-inp:hover{background:rgba(var(--ov),.04)}
.sp-item-title-inp:focus{background:rgba(var(--ov),.07);color:var(--text);outline:1px solid rgba(var(--gold-rgb),.3);padding:0 3px}
.sp-item-del{background:none;border:none;color:var(--text3);cursor:pointer;font-size:13px;padding:0 2px;line-height:1;transition:color .15s;flex-shrink:0}
.sp-item-del:hover{color:var(--danger)}
.sp-num{position:absolute;top:2px;left:3px;font-family:'JetBrains Mono',monospace;font-size:8.5px;color:var(--text3);background:rgba(0,0,0,.6);padding:1px 4px;border-radius:2px}

/* ══ CANVAS ══ */
.ed-cv-area{flex:1;position:relative;overflow:hidden;background:var(--bg);background-image:radial-gradient(rgba(var(--ov),.04) 1px,transparent 1px);background-size:22px 22px}
.slide-cv{position:absolute;background:#0c0c0c;border-radius:3px;box-shadow:0 0 0 1px rgba(255,255,255,.08),0 22px 75px rgba(0,0,0,.8);overflow:hidden;transform-origin:0 0}
.slide-cv.dnd-over{outline:2px solid var(--gold)}

/* ══ SNAP GUIDES ══ */
.snap-guide{position:fixed;pointer-events:none;z-index:9995;display:none;background:rgba(239,68,68,.85)}
.snap-h{height:1px;left:0;right:0;box-shadow:0 0 4px rgba(239,68,68,.6)}
.snap-v{width:1px;top:0;bottom:0;box-shadow:0 0 4px rgba(239,68,68,.6)}

/* ══ SLIDE ELEMENTS ══ */
.sel{position:absolute;box-sizing:border-box;cursor:move}
/* Selection indicator */
.sel-bd{position:absolute;inset:0;border-radius:inherit;pointer-events:none;box-sizing:border-box;border:2px solid transparent;transition:border-color .12s}
.sel:not(.selected):hover .sel-bd{border-color:rgba(255,255,255,.10)}
.sel.selected .sel-bd{border-color:rgba(var(--gold-rgb),.85)}
/* Overlay for click capture (hidden when selected) */
.sel-ov{position:absolute;inset:-4px;z-index:10;cursor:move;border-radius:inherit}
.sel.selected .sel-ov{display:none}
/* Move bar - floats ABOVE the element, does not push content */
.sel-bar{display:none;position:absolute;top:-26px;left:0;right:0;height:24px;z-index:12;background:rgba(16,12,6,.92);border:1px solid rgba(var(--gold-rgb),.3);border-radius:4px 4px 0 0;align-items:center;padding:0 6px;gap:5px;cursor:grab;user-select:none}
.sel-bar:active{cursor:grabbing}
.sel.selected .sel-bar{display:flex}
.sel-bar-grip{color:rgba(var(--gold-rgb),.4);font-size:10px;letter-spacing:1px}
.sel-bar-lbl{font-family:'JetBrains Mono',monospace;font-size:9px;color:rgba(var(--gold-rgb),.6);flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sel-bar-x{background:none;border:none;cursor:pointer;color:rgba(255,255,255,.22);font-size:13px;padding:0 3px;line-height:1;transition:color .15s;flex-shrink:0}
.sel-bar-x:hover{color:#f87171}
/* Inner content — always fills full element, no offset */
.sel-in{position:absolute;inset:0;overflow:hidden;border-radius:inherit}
/* Resize handle */
.sel-rh{display:none;position:absolute;right:-5px;bottom:-5px;width:12px;height:12px;background:var(--gold);border-radius:3px;cursor:se-resize;z-index:13;box-shadow:0 2px 6px rgba(0,0,0,.5)}
.sel.selected .sel-rh{display:block}
.sel.multi-selected .sel-bd{border-color:rgba(var(--gold-rgb),.55);border-style:dashed}
.er-line-el.multi-selected{outline:2px dashed rgba(var(--gold-rgb),.6);outline-offset:2px}
#lassoBox{position:fixed;border:1.5px dashed rgba(var(--gold-rgb),.8);background:rgba(var(--gold-rgb),.06);pointer-events:none;display:none;z-index:9999;box-sizing:border-box}
.fmt-multi-row{display:flex;align-items:center;gap:8px;padding:7px 10px;border-radius:7px;cursor:pointer;border:1px solid var(--bd2);margin-bottom:5px;transition:background .15s,border-color .15s;user-select:none}
.fmt-multi-row:hover{background:var(--bg2);border-color:rgba(var(--gold-rgb),.3)}
.fmt-multi-row.active{background:var(--gdim);border-color:rgba(var(--gold-rgb),.55)}
.fmt-multi-icon{font-size:13px;width:18px;text-align:center;flex-shrink:0;color:var(--gold)}
.fmt-multi-lbl{flex:1;font-size:12px;color:var(--text)}
.fmt-multi-arr{font-size:13px;color:var(--text3);transition:color .15s}
.fmt-multi-row.active .fmt-multi-arr{color:var(--gold)}
#fmtMultiSub .sec-hdr{margin-top:0}
#fmtCtrlSub{padding:0}


/* Element content */
.el-text{width:100%;height:100%;outline:none;border:none;background:transparent;padding:6px 12px 6px 12px;word-break:break-word;cursor:text;overflow:auto;-webkit-user-modify:read-write;display:block;box-sizing:border-box;position:relative}
.el-text.is-empty::before{content:attr(data-placeholder);opacity:.3;pointer-events:none;position:absolute;top:6px;left:12px;white-space:pre-wrap}
/* Suppress browser-added top margins on first block element inside contenteditable */
.el-text > *:first-child{margin-top:0!important;margin-block-start:0!important}
.el-text p{margin:0}.el-text div:not([class]){margin:0}
.el-text ul,.el-text ol{padding-left:22px;margin-top:2px;margin-bottom:2px}
.el-text ul ul,.el-text ol ol,.el-text ul ol,.el-text ol ul{padding-left:20px;margin-top:0;margin-bottom:0}
.el-text ul{list-style-type:disc}
.el-text ul ul{list-style-type:circle}
.el-text ul ul ul{list-style-type:square}
.el-text ol{list-style-type:decimal}
.el-text ol ol{list-style-type:lower-alpha}
.el-text ol ol ol{list-style-type:lower-roman}
.el-text li{margin:1px 0}
/* Prevent extra gap from block-level wrappers browsers inject */
.el-text > br:only-child{display:none}
.el-code{width:100%;height:100%;outline:none;border:none;background:transparent;font-family:'JetBrains Mono',monospace;font-size:13px;color:#7dd3fc;padding:12px 14px;white-space:pre;overflow:auto;line-height:1.7;cursor:text}
.el-img-wrap{width:100%;height:100%;display:flex;align-items:center;justify-content:center;position:relative;overflow:hidden;border-radius:inherit}
.el-img-wrap img{width:100%;height:100%;object-fit:contain;display:block;pointer-events:none}
.el-img-ph{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;border:2px dashed rgba(255,255,255,.09);border-radius:inherit;transition:border-color .2s;cursor:pointer}
.el-img-ph.dnd-hover,.el-img-ph:hover{border-color:rgba(var(--gold-rgb),.4);background:rgba(var(--gold-rgb),.04)}
.el-img-ph input[type="file"]{position:absolute;inset:0;opacity:0;cursor:pointer;z-index:5}
.el-divider{width:100%;height:100%;display:flex;align-items:center;padding:0 8px}
.el-divider hr{width:100%;border:none;border-top:2px solid rgba(var(--gold-rgb),.3)}
.el-badge{width:100%;height:100%;display:flex;align-items:center}
.el-badge-inner{font-family:'JetBrains Mono',monospace;font-size:12px;font-weight:600;background:var(--gdim);border:1px solid rgba(var(--gold-rgb),.25);color:var(--gold);padding:5px 14px;border-radius:100px;white-space:nowrap;outline:none;cursor:text;min-width:50px}

/* ER shapes */
.el-er-wrap{position:relative;width:100%;height:100%;overflow:visible}
.el-er-svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible}
.el-er-text{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;outline:none;cursor:text;font-family:'DM Sans',sans-serif;font-size:13px;font-weight:600;color:#e4ddd0;text-align:center;padding:4px 8px;line-height:1.3;word-break:break-word;overflow:hidden}
.el-er-text.key-attr{text-decoration:underline;text-decoration-color:#86efac;text-underline-offset:2px}
.el-er-cardinality{font-family:'JetBrains Mono',monospace;font-size:17px;font-weight:700;color:#22d3ee}
.el-er-optionality{font-family:'JetBrains Mono',monospace;font-size:13px;font-weight:700;color:#f87171}

/* ER line element (NOT a .sel) */
.er-line-el{position:absolute;cursor:move;z-index:5}
.er-line-el.selected svg.er-line-hit line{stroke:rgba(var(--gold-rgb),.15)}
/* Endpoint handles */
.er-line-pt{position:absolute;width:14px;height:14px;border-radius:50%;background:#3b82f6;border:2px solid rgba(255,255,255,.3);cursor:crosshair;z-index:20;transform:translate(-50%,-50%);box-shadow:0 2px 8px rgba(0,0,0,.5);display:none}
.er-line-el.selected .er-line-pt{display:block}
/* Render-Bug Fix: force-hide handles during ANY element or resize drag */
body.er-element-moving .er-line-pt,
body.er-element-moving .er-line-el.selected .er-line-pt{display:none!important;visibility:hidden!important}
.er-line-pt:hover,.er-line-pt.snapped{background:#22c55e}
/* Connection snap dots shown on ER elements during pt drag */
.conn-dot{position:absolute;width:8px;height:8px;border-radius:50%;background:#22c55e;border:1.5px solid rgba(255,255,255,.5);z-index:18;transform:translate(-50%,-50%);pointer-events:none;box-shadow:0 1px 4px rgba(0,0,0,.4);animation:connPop .12s ease;opacity:.85}
@keyframes connPop{from{transform:translate(-50%,-50%) scale(0)}to{transform:translate(-50%,-50%) scale(1)}}
/* Viewer read-only elements — allow text selection but block editing */
.ro-el{position:absolute;box-sizing:border-box;pointer-events:auto;user-select:text}
.ro-in{position:absolute;inset:0;overflow:hidden;border-radius:inherit;pointer-events:auto;user-select:text}

/* ══ RICH TEXT TOOLBAR ══ */
.rtb{position:fixed;z-index:9000;background:var(--card2);border:1px solid var(--bd2);border-radius:8px;padding:4px 6px;display:none;align-items:center;gap:2px;box-shadow:0 8px 30px rgba(var(--sh),.7);flex-wrap:nowrap;overflow:visible}
.rtb.vis{display:flex}
.rtb-btn{background:none;border:none;color:var(--text2);cursor:pointer;padding:5px 7px;border-radius:5px;font-size:13px;font-family:inherit;transition:all .15s;line-height:1;display:flex;align-items:center;justify-content:center;gap:3px;flex-shrink:0}
.rtb-btn:hover{background:var(--bg3);color:var(--text)}
.rtb-btn.active{background:rgba(var(--gold-rgb),.18);color:var(--gold);border-radius:5px}
/* Ensure italic renders correctly inside RTB buttons */
.rtb-btn i{font-style:italic;font-family:'Georgia',serif}
.rtb-div{width:1px;height:16px;background:var(--bd2);margin:0 2px;flex-shrink:0}

/* Custom font dropdown */
.rtb-drop{position:relative;flex-shrink:0}
.rtb-drop-btn{background:var(--bg2);border:1px solid var(--bd2);color:var(--text2);border-radius:5px;padding:4px 7px;font-size:11px;font-family:'DM Sans',sans-serif;cursor:pointer;display:flex;align-items:center;gap:4px;white-space:nowrap;transition:all .15s}
.rtb-drop-btn:hover{color:var(--text);border-color:var(--bd3)}
.rtb-chev{font-size:9px;opacity:.5}
.rtb-drop-menu{position:absolute;top:calc(100% + 4px);left:0;background:var(--card2);border:1px solid var(--bd2);border-radius:7px;box-shadow:0 8px 24px rgba(var(--sh),.7);z-index:9100;min-width:150px;max-height:260px;overflow-y:auto;display:none}
.rtb-drop.open .rtb-drop-menu{display:block}
.rtb-drop-item{padding:7px 12px;font-size:12px;color:var(--text2);cursor:pointer;transition:background .12s}
.rtb-drop-item:hover{background:var(--bg3);color:var(--text)}

/* Custom size stepper */
.rtb-size-wrap{display:flex;align-items:center;gap:0;flex-shrink:0;background:var(--bg2);border:1px solid var(--bd2);border-radius:5px;overflow:hidden}
.rtb-size-btn{background:none;border:none;color:var(--text2);cursor:pointer;padding:4px 7px;font-size:14px;line-height:1;transition:all .15s;flex-shrink:0}
.rtb-size-btn:hover{background:var(--bg3);color:var(--text)}
.rtb-size-inp{font-size:11px;color:var(--text);font-family:'JetBrains Mono',monospace;width:30px;text-align:center;background:transparent;border:none;outline:none;padding:3px 0;cursor:text}
.rtb-size-inp:focus{background:rgba(var(--ov),.06);color:var(--gold)}

/* Color button */
.rtb-color-wrap{position:relative;flex-shrink:0}
.rtb-color-btn{flex-direction:column;gap:1px;padding:4px 8px;min-width:28px}
.rtb-color-a{font-size:14px;font-weight:700;font-family:'Playfair Display',serif;line-height:1;color:var(--text);transition:color .15s}
.rtb-color-bar{display:block;width:16px;height:3px;border-radius:2px;transition:background .15s}

/* List submenu */
#rtbListMenu{position:fixed;z-index:9200;background:var(--card2);border:1px solid var(--bd2);border-radius:10px;box-shadow:0 10px 36px rgba(var(--sh),.75);padding:10px;display:none;min-width:260px}
.rtb-lm-section{margin-bottom:2px}
.rtb-lm-label{font-size:10px;font-weight:600;text-transform:uppercase;letter-spacing:.05em;color:var(--text3);margin-bottom:7px}
.rtb-lm-types{display:grid;grid-template-columns:repeat(4,1fr);gap:4px}
.rtb-lm-btn{background:var(--bg2);border:1px solid var(--bd2);color:var(--text2);border-radius:6px;padding:5px 6px;font-size:12px;font-family:inherit;cursor:pointer;text-align:left;transition:all .12s;white-space:nowrap}
.rtb-lm-btn:hover{background:var(--bg3);color:var(--text);border-color:var(--bd3)}
.rtb-lm-div{height:1px;background:var(--bd2);margin:8px 0}
.rtb-lm-lvl-row{display:flex;align-items:center;gap:8px;margin-bottom:5px}
.rtb-lm-lvl-lbl{font-size:11px;color:var(--text3);width:54px;flex-shrink:0}
.rtb-lm-lvl-sel{flex:1;background:var(--bg2);border:1px solid var(--bd2);color:var(--text);border-radius:5px;padding:3px 5px;font-size:12px;font-family:inherit;cursor:pointer}
.rtb-lm-lvl-sel:focus{outline:none;border-color:var(--gold)}
/* Custom bullet span */
.custom-bullet{display:inline-block;width:1em;margin-right:6px}

/* Viewer slide - allow text selection but no edit cursor or caret */
.viewer-slide-el .el-text,
.viewer-slide-el .el-code,
.viewer-slide-el .el-er-text,
.viewer-slide-el .el-badge-inner{user-select:text;pointer-events:auto;cursor:default;caret-color:transparent}
.viewer-slide-el .el-img-wrap img{pointer-events:none}
.viewer-slide-el .el-er-wrap{pointer-events:none}
::-webkit-scrollbar{width:5px;height:5px}
::-webkit-scrollbar-track{background:transparent}
::-webkit-scrollbar-thumb{background:var(--bg4);border-radius:3px}

/* ══ ADMIN MODE BUTTONS ══ */

/* ══ BACKUPS SECTION ══ */
.backups-header{display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;animation:fadeUp .35s ease both}
.backups-title{font-family:'Playfair Display',serif;font-size:18px;font-weight:700;color:var(--text)}
.backup-item{background:var(--card);border:1px solid var(--bd);border-radius:11px;padding:14px 16px;display:flex;align-items:center;gap:12px;transition:border-color .2s}
.backup-item:hover{border-color:var(--bd2)}
.backup-info{flex:1;min-width:0}
.backup-label{font-size:13.5px;color:var(--text);font-weight:500;margin-bottom:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.backup-meta{font-family:'JetBrains Mono',monospace;font-size:10.5px;color:var(--text3);display:flex;gap:10px;flex-wrap:wrap}
.backup-meta span{display:inline-flex;align-items:center;gap:4px}
.backups-list{display:flex;flex-direction:column;gap:8px;animation:fadeUp .35s ease .05s both}
.backup-empty{text-align:center;padding:60px 40px;border:1px dashed var(--bd2);border-radius:14px;animation:fadeUp .35s ease .05s both}
.btn-backup-create{display:flex;align-items:center;gap:6px;background:var(--gold);color:var(--on-gold);border:none;border-radius:8px;padding:10px 18px;font-size:13px;font-weight:700;cursor:pointer;font-family:'DM Sans',sans-serif;transition:all .2s;white-space:nowrap;box-shadow:0 4px 12px rgba(var(--gold-rgb),.16)}
.btn-backup-create:hover{background:var(--gold2);transform:translateY(-1px)}
.btn-backup-create:disabled{opacity:.5;cursor:not-allowed;transform:none}
.btn-backup-upload{display:flex;align-items:center;gap:6px;background:var(--bg3);color:var(--text2);border:1px solid var(--bd2);border-radius:8px;padding:9px 16px;font-size:13px;font-weight:600;cursor:pointer;font-family:'DM Sans',sans-serif;transition:all .2s;white-space:nowrap}
.btn-backup-upload:hover{color:var(--text);border-color:var(--bd3);background:var(--bg4,var(--bg3));transform:translateY(-1px)}
.btn-backup-upload:disabled{opacity:.5;cursor:not-allowed;transform:none}
/* Drag-and-drop target state */
#adminBackupsSection{border-radius:14px;transition:box-shadow .2s}
#adminBackupsSection.backup-drop-active{box-shadow:0 0 0 2px var(--gold),0 0 30px rgba(var(--gold-rgb),.15)}
#adminBackupsSection.backup-drop-active .backups-list,
#adminBackupsSection.backup-drop-active .backup-empty{border-color:rgba(var(--gold-rgb),.45)!important;background:rgba(var(--gold-rgb),.04)}
.backup-limit-hint{font-family:'JetBrains Mono',monospace;font-size:10px;color:var(--text3);margin-top:10px;text-align:center}

/* ══ SETTINGS SECTION ══ */
.settings-card{background:var(--card);border:1px solid var(--bd);border-radius:14px;padding:22px 24px;margin-bottom:16px;animation:fadeUp .35s ease both}
.settings-card-title{font-family:'Playfair Display',serif;font-size:16px;font-weight:700;color:var(--text);margin-bottom:18px;display:flex;align-items:center;gap:8px}
.settings-card.collapsed .settings-card-title{margin-bottom:0}
.settings-card.collapsed .settings-row,.settings-card.collapsed .settings-save-hint{display:none}
.settings-row{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:13px 0;border-bottom:1px solid var(--bd)}
.settings-row:last-child{border-bottom:none;padding-bottom:0}
.settings-row-left{flex:1;min-width:0}
.settings-row-label{font-size:13.5px;color:var(--text);font-weight:500;margin-bottom:3px}
.settings-row-hint{font-size:11px;color:var(--text3);line-height:1.5}
.settings-select{background:var(--bg2);border:1px solid var(--bd2);border-radius:8px;padding:8px 12px;font-size:13px;color:var(--text);font-family:'DM Sans',sans-serif;outline:none;cursor:pointer;transition:border .2s;min-width:100px}
.settings-select:focus{border-color:var(--gold)}
.settings-save-hint{font-size:11px;color:var(--text3);text-align:right;margin-top:6px;font-family:'JetBrains Mono',monospace;min-height:14px}


/* ══ FILES SECTION ══ */

.files-upload-zone{border:2px dashed var(--bd2);border-radius:14px;padding:32px 40px;text-align:center;transition:all .2s;margin-bottom:16px;position:relative;animation:fadeUp .35s ease both}
.files-upload-zone:hover,.files-upload-zone.dnd{border-color:rgba(var(--gold-rgb),.45);background:var(--gdim)}
.files-upload-zone input[type=file]{display:none}
.files-zone-btn{display:inline-flex;align-items:center;gap:6px;padding:7px 14px;border-radius:8px;border:1px solid var(--bd2);font-size:12px;font-weight:500;color:var(--text2);background:var(--card2);cursor:pointer;font-family:'DM Sans',sans-serif;transition:all .15s}
.files-zone-btn:hover{border-color:rgba(var(--gold-rgb),.4);color:var(--text)}
.files-toolbar{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px;flex-wrap:wrap}
.files-toolbar-btn{display:inline-flex;align-items:center;gap:6px;padding:7px 14px;border-radius:8px;border:1px solid var(--bd2);font-size:12px;font-weight:500;color:var(--text2);background:var(--card2);cursor:pointer;font-family:'DM Sans',sans-serif;transition:all .15s}
.files-toolbar-btn:hover{border-color:rgba(var(--gold-rgb),.4);color:var(--text)}
.files-toolbar-btn:disabled{opacity:.5;cursor:not-allowed}
.files-breadcrumb{display:flex;align-items:center;gap:4px;font-size:13px;flex-wrap:wrap}
.bc-item{color:var(--text3);cursor:pointer;transition:color .15s}.bc-item:hover{color:var(--gold)}
.bc-cur{color:var(--text2);cursor:default;font-weight:500}.bc-cur:hover{color:var(--text2)}
.bc-root{color:var(--text2)}.bc-sep{color:var(--border);font-size:11px}
.file-folder{cursor:pointer}.file-folder:hover{border-color:rgba(var(--gold-rgb),.35)}
.files-upload-icon{color:var(--text3);margin-bottom:10px;display:flex;justify-content:center}
.files-upload-text{font-size:14px;color:var(--text2);margin-bottom:5px;font-weight:500}
.files-upload-hint{font-size:11px;color:var(--text3);font-family:'JetBrains Mono',monospace}
.files-storage-bar{background:var(--card2);border:1px solid var(--bd);border-radius:10px;padding:12px 16px;margin-bottom:18px;display:flex;align-items:center;gap:12px;animation:fadeUp .35s ease .05s both}
.files-storage-label{font-size:12px;color:var(--text2);flex-shrink:0}
.files-storage-track{height:4px;background:var(--bg4);border-radius:3px;flex:1;min-width:60px}
.files-storage-fill{height:100%;background:var(--gold);border-radius:3px;transition:width .4s}
.files-storage-pct{font-family:'JetBrains Mono',monospace;font-size:11px;color:var(--text3);white-space:nowrap}
.files-list{display:flex;flex-direction:column;gap:8px;animation:fadeUp .35s ease .1s both;margin-top:4px;transition:outline .15s}
.file-item{background:var(--card);border:1px solid var(--bd);border-radius:11px;padding:12px 16px;display:flex;align-items:center;gap:12px;transition:border-color .2s,background .15s,opacity .2s;cursor:grab}
.file-item:hover{border-color:var(--bd2)}
.file-item.dragging{opacity:.4;cursor:grabbing}
/* File Tree */
.file-tree-folder{border-radius:9px;margin-bottom:2px}
.file-tree-folder.drag-over>.file-tree-folder-row{background:rgba(192,132,252,.1);border-color:rgba(192,132,252,.4)!important;box-shadow:0 0 0 2px rgba(192,132,252,.2)}
.file-tree-folder-row{display:flex;align-items:center;gap:8px;padding:9px 12px;border-radius:9px;border:1px solid transparent;cursor:pointer;transition:background .15s,border-color .2s;user-select:none}
.file-tree-folder-row:hover{background:var(--bg3);border-color:var(--bd)}
.file-tree-arrow{display:flex;align-items:center;justify-content:center;width:14px;flex-shrink:0;color:var(--text3)}
.file-icon-inline{display:flex;align-items:center;flex-shrink:0}
.file-tree-name{flex:1;font-size:13.5px;color:var(--text);font-weight:500}
.file-tree-children{margin-left:10px;border-left:1px solid var(--bd);padding-left:4px;margin-top:2px;margin-bottom:2px}
.tree-empty-folder{font-size:12px;color:var(--text3);padding:5px 14px;font-style:italic}
.tree-loading{font-size:12px;color:var(--text3);padding:6px 14px;display:flex;align-items:center;gap:6px}
.files-list.drag-over-root{outline:2px dashed rgba(192,132,252,.5);outline-offset:8px;border-radius:12px}
.file-icon{width:38px;height:38px;border-radius:8px;background:var(--bg3);border:1px solid var(--bd);display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0;color:var(--text3)}
.file-info{flex:1;min-width:0}
.file-name{font-size:13.5px;color:var(--text);font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-bottom:2px}
.file-meta{font-family:'JetBrains Mono',monospace;font-size:10.5px;color:var(--text3);display:flex;gap:8px;flex-wrap:wrap}
.file-acts{display:flex;gap:5px;flex-shrink:0}
.file-act-btn{width:30px;height:30px;border-radius:7px;border:1px solid var(--bd2);background:var(--bg2);display:flex;align-items:center;justify-content:center;cursor:pointer;color:var(--text3);transition:all .2s;flex-shrink:0}
.file-act-btn:hover.dl{color:var(--c-dl);border-color:rgba(125,211,252,.3);background:rgba(125,211,252,.06)}
.file-act-btn:hover.rn{color:var(--gold);border-color:rgba(var(--gold-rgb),.28);background:var(--gdim)}
.file-act-btn:hover.mv{color:var(--c-mv);border-color:rgba(192,132,252,.3);background:rgba(192,132,252,.06)}
.file-act-btn:hover.del{color:var(--danger);border-color:rgba(248,113,113,.3);background:rgba(248,113,113,.06)}
.file-act-btn:hover.ov{color:var(--c-ok);border-color:rgba(134,239,172,.3);background:rgba(134,239,172,.06)}
.files-empty{text-align:center;padding:60px 40px;border:1px dashed var(--bd2);border-radius:14px}
.files-empty-i{font-size:32px;margin-bottom:10px;color:var(--text3)}
.files-empty-p{font-size:13px;color:var(--text3);margin-top:6px}
.files-progress{background:var(--card2);border:1px solid var(--bd);border-radius:10px;padding:14px 16px;margin-bottom:16px;display:none}
.files-progress-label{font-size:12px;color:var(--text2);margin-bottom:8px}
.files-progress-track{height:4px;background:var(--bg4);border-radius:3px}
.files-progress-fill{height:100%;background:var(--gold);border-radius:3px;width:0%;transition:width .2s}

/* ══ NOTES SECTION ══ */
.notes-header{display:flex;align-items:center;justify-content:flex-end;margin-bottom:10px;min-height:22px;animation:fadeUp .35s ease both}
.notes-save-status{display:flex;align-items:center;gap:5px;font-family:'JetBrains Mono',monospace;font-size:11px;color:var(--text3)}
.notes-save-status svg{stroke:var(--gold)}
.notes-editor-wrap{background:var(--card);border:1px solid var(--bd);border-radius:14px;min-height:520px;padding:30px 34px;transition:border-color .25s;cursor:text;animation:fadeUp .35s ease .05s both}
.notes-editor-wrap:focus-within{border-color:rgba(var(--gold-rgb),.25);box-shadow:0 0 0 3px rgba(var(--gold-rgb),.06)}
.notes-editor{width:100%;min-height:460px;outline:none;font-family:'DM Sans',sans-serif;font-size:15px;line-height:1.85;color:var(--text);background:transparent;caret-color:var(--gold);word-break:break-word}
.notes-editor:empty::before{content:'Notizen hier eingeben …';color:var(--text3);pointer-events:none}
.notes-editor p,.notes-editor div:not([class]){margin:0}
.notes-editor ul,.notes-editor ol{padding-left:26px;margin:3px 0}

/* ══ MODAL (rename) ══ */
.modal-overlay{position:fixed;inset:0;z-index:600;background:rgba(var(--sh),.75);display:flex;align-items:center;justify-content:center;backdrop-filter:blur(6px);animation:fadeIn .15s ease}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
.modal-box{background:var(--card);border:1px solid var(--bd2);border-radius:16px;padding:28px 30px;width:100%;max-width:380px;box-shadow:0 40px 100px rgba(var(--sh),.7);animation:fadeUp .2s ease}
.modal-title{font-family:'Playfair Display',serif;font-size:18px;font-weight:700;color:var(--text);margin-bottom:18px}
.modal-inp{width:100%;background:var(--bg2);border:1px solid var(--bd2);border-radius:9px;padding:11px 14px;font-size:13.5px;color:var(--text);font-family:'DM Sans',sans-serif;outline:none;transition:border .2s;margin-bottom:18px}
.modal-inp:focus{border-color:var(--gold);box-shadow:0 0 0 3px rgba(var(--gold-rgb),.12)}
select.modal-inp{appearance:auto;-webkit-appearance:auto}
.modal-acts{display:flex;gap:8px;justify-content:flex-end}
.modal-btn-sec{background:var(--bg3);border:1px solid var(--bd2);color:var(--text2);padding:9px 18px;border-radius:8px;font-size:13px;font-weight:500;cursor:pointer;font-family:'DM Sans',sans-serif;transition:all .2s}
.modal-btn-sec:hover{color:var(--text);border-color:var(--bd3)}
.modal-btn-pri{background:var(--gold);color:var(--on-gold);border:none;padding:9px 18px;border-radius:8px;font-size:13px;font-weight:700;cursor:pointer;font-family:'DM Sans',sans-serif;transition:all .2s}
.modal-btn-pri:hover{background:var(--gold2)}


/* ── Quick Selection (in topbar) ── */
/* Quick Selection: siehe Abschnitt „Obere Leiste“ am Dateiende */

@media(max-width:700px){
  .main{padding:24px 16px 60px}.topbar-hd{padding:0 16px}
  .login-box{padding:28px 22px 30px}.sp-panel{display:none}
  .admin-mode-btns{gap:6px}.admin-mode-btn{padding:9px 14px;font-size:12px}
  .topbar-title{font-size:14px}.topbar-sep,.topbar-sub-badge{display:none}
  .notes-editor-wrap{padding:20px 18px}
}
/* ══ SQL Executor ══ */
.sql-run-btn{width:100%;display:flex;align-items:center;justify-content:center;gap:7px;background:rgba(var(--gold-rgb),.1);border:1px solid rgba(var(--gold-rgb),.3);color:var(--gold);border-radius:8px;padding:9px 13px;font-size:12px;font-weight:600;cursor:pointer;font-family:'DM Sans',sans-serif;transition:all .18s}
.sql-run-btn:hover{background:rgba(var(--gold-rgb),.18);border-color:rgba(var(--gold-rgb),.55)}
.sql-run-btn:disabled{opacity:.45;cursor:not-allowed}
.sql-res-err{display:flex;gap:8px;align-items:flex-start;color:#f87171;font-size:12px;line-height:1.5;padding:6px 2px}
.sql-res-err svg{flex-shrink:0;margin-top:1px;color:#f87171}
.sql-res-empty{color:var(--text3);font-size:12px;padding:6px 2px}
.sql-res-count{font-size:10px;color:var(--text3);margin-bottom:6px;font-family:'JetBrains Mono',monospace;letter-spacing:.02em}
.sql-res-table-wrap{overflow-x:auto;border-radius:6px;border:1px solid rgba(255,255,255,.08)}
.sql-res-table{border-collapse:collapse;width:100%;font-size:11.5px;font-family:'JetBrains Mono',monospace}
.sql-res-table th{background:rgba(255,255,255,.06);color:var(--gold);font-weight:700;padding:6px 12px;text-align:left;border-bottom:1px solid rgba(255,255,255,.1);white-space:nowrap;font-size:10.5px;letter-spacing:.05em;text-transform:uppercase}
.sql-res-table td{padding:5px 12px;border-bottom:1px solid rgba(255,255,255,.04);color:var(--text1);vertical-align:top;max-width:300px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sql-res-table tr:last-child td{border-bottom:none}
.sql-res-table tr:nth-child(even) td{background:rgba(255,255,255,.02)}
.sql-res-table tr:hover td{background:rgba(var(--gold-rgb),.07)}
@keyframes sql-spin{to{transform:rotate(360deg)}}
.sql-spin{animation:sql-spin .7s linear infinite;transform-origin:center}

/* ══ SQL Element ══ */
.el-sql-wrap{display:flex;flex-direction:column;height:100%;overflow:hidden;border-radius:inherit;outline:1.5px solid transparent;outline-offset:-1px;transition:outline-color .2s,background .2s}
.el-sql-code{flex:1;min-height:60px;padding:10px 12px;border-radius:0;background:transparent;overflow:auto;white-space:pre;font-size:13px;line-height:1.55;outline:none;cursor:text;resize:none}
.el-sql-btnrow{display:flex;align-items:center;gap:8px;padding:7px 10px;border-top:1px solid rgba(255,255,255,.07);flex-shrink:0}
.el-sql-run{flex:1;display:inline-flex;align-items:center;justify-content:center;gap:7px;background:rgba(163,230,53,.14);border:1px solid rgba(163,230,53,.4);color:#a3e635;border-radius:8px;padding:9px 22px;font-size:13px;font-weight:700;cursor:pointer;font-family:'DM Sans',sans-serif;transition:all .18s;letter-spacing:.01em}
.el-sql-run:hover{background:rgba(163,230,53,.26);border-color:rgba(163,230,53,.75);box-shadow:0 0 10px rgba(163,230,53,.15)}
.el-sql-run:disabled{opacity:.45;cursor:not-allowed}
.el-sql-clear{flex:1;display:inline-flex;align-items:center;justify-content:center;gap:7px;background:rgba(248,113,113,.08);border:1px solid rgba(248,113,113,.25);color:#f87171;border-radius:8px;padding:9px 22px;font-size:13px;font-weight:700;cursor:pointer;font-family:'DM Sans',sans-serif;transition:all .18s;letter-spacing:.01em}
.el-sql-clear:hover{background:rgba(248,113,113,.18);border-color:rgba(248,113,113,.55);box-shadow:0 0 10px rgba(248,113,113,.1)}
.el-sql-result{display:none;border-top:1px solid rgba(255,255,255,.07);padding:8px 10px;max-height:240px;overflow:auto;font-family:'JetBrains Mono',monospace;font-size:11px;flex-shrink:0}
/* SQL Syntax Highlighting */
.sql-hl-kw{color:#7dd3fc;font-weight:700}
.sql-hl-type{color:#f9a8d4;font-weight:600}
.sql-hl-string{color:#fcd34d}
.sql-hl-comment{color:#6b7280;font-style:italic}
.sql-hl-num{color:#fb923c}
.el-sql-code:focus{color:inherit}
/* SQL run state feedback — on the wrap so outline respects border-radius */
.el-sql-wrap.sql-state-err{outline-color:rgba(248,113,113,.55);background:rgba(248,113,113,.04)}
.el-sql-wrap.sql-state-ok{outline-color:rgba(163,230,53,.4)}
.el-sql-wrap.sql-state-ok .el-sql-code{background:rgba(163,230,53,.06)}
/* ════════ SORT SELECT (in search bar) ════════ */
.sort-select{
  flex-shrink:0;
  align-self:stretch;
  appearance:none;-webkit-appearance:none;
  background:transparent;
  border:none;
  border-left:1px solid var(--bd2);
  border-radius:0;
  padding:0 28px 0 12px;
  font-size:12px;font-family:inherit;font-weight:500;
  color:var(--text2);
  cursor:pointer;
  outline:none;
  transition:color .15s,background .15s;
  white-space:nowrap;
  min-width:max-content;
  /* custom chevron */
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%23888077' stroke-width='1.5' fill='none' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
  background-repeat:no-repeat;
  background-position:right 10px center;
}
.sort-select:hover{color:var(--text1);background-color:rgba(var(--ov),.04);}
.sort-select:focus{color:var(--text1);}
.sort-select option{
  background:var(--bg3);
  color:var(--text);
  font-size:13px;
  padding:6px 10px;
}

/* ════════ SYMBOL ELEMENT ════════ */
.el-sym-wrap{
  position:absolute;inset:0;width:100%;height:100%;
  display:flex;align-items:center;justify-content:center;
  pointer-events:none;
}
.el-sym-text{
  position:absolute;inset:0;
  display:flex;align-items:center;justify-content:center;
  text-align:center;padding:6px;
  font-size:13px;color:var(--text1);
  line-height:1.3;word-break:break-word;overflow:hidden;
  pointer-events:auto;cursor:text;
  background:transparent;border:none;outline:none;
  z-index:2;
}
.el-sym-text:focus{outline:none;}
svg.sym-s{pointer-events:none;}

/* ════════ WHITEBOARD CANVAS ════════ */
#slideCV.wb-mode{
  background-image:
    linear-gradient(rgba(255,255,255,.04) 1px,transparent 1px),
    linear-gradient(90deg,rgba(255,255,255,.04) 1px,transparent 1px);
  background-size:40px 40px;
  box-shadow:none;
  border:1px solid rgba(255,255,255,.07);
}
#slideCV.wb-mode[data-wb-mode="h"]{border-left:2px solid rgba(var(--gold-rgb),.2);border-right:2px solid rgba(var(--gold-rgb),.2);}
#slideCV.wb-mode[data-wb-mode="v"]{border-top:2px solid rgba(var(--gold-rgb),.2);border-bottom:2px solid rgba(var(--gold-rgb),.2);}
#slideCV.wb-mode[data-wb-mode="both"]{border-color:rgba(var(--gold-rgb),.15);}

/* ════════ ARROW ELEMENT ════════ */
.sym-arrow-el{position:absolute;pointer-events:none;z-index:5;}
.sym-arrow-el .er-line-hit{pointer-events:auto;}
.sym-arrow-el .er-line-pt{
  position:absolute;width:10px;height:10px;
  border-radius:50%;background:#3b82f6;border:2px solid #fff;
  transform:translate(-50%,-50%);cursor:crosshair;
  pointer-events:auto;z-index:10;
  box-shadow:0 0 0 2px rgba(59,130,246,.3);
  transition:box-shadow .12s;
}
.sym-arrow-el .er-line-pt:hover,.sym-arrow-el .er-line-pt.snapped{
  box-shadow:0 0 0 4px rgba(34,197,94,.5);background:#22c55e;
}

/* ════════ FMT PANEL SELECT ════════ */
.fmt-inp select,select.fmt-inp{
  width:100%;background:var(--bg2);color:var(--text1);
  border:1px solid rgba(var(--ov),.1);border-radius:5px;
  padding:5px 6px;font-size:12px;cursor:pointer;
  margin-bottom:10px;
}
select.fmt-inp option,select.fmt-inp optgroup{background:var(--bg1);color:var(--text1);}

/* ════════ SEARCH BAR WITH SORT SELECT ════════ */
.srch-wrap{
  display:flex;align-items:stretch;
  position:relative;
  margin-bottom:18px;
  animation:fadeUp .35s ease .08s both;
  background:var(--card2);
  border:1px solid var(--bd2);
  border-radius:9px;
  overflow:hidden;
  min-height:42px;
  transition:border-color .2s,box-shadow .2s;
}
.srch-wrap:focus-within{
  border-color:var(--gold);
  box-shadow:0 0 0 3px rgba(var(--gold-rgb),.10);
}
.srch-wrap .srch-ico{
  position:absolute;left:13px;top:50%;transform:translateY(-50%);
  pointer-events:none;color:var(--text3);z-index:1;flex-shrink:0;
}
.srch-wrap input{
  flex:1;min-width:0;
  background:transparent;
  border:none;
  border-radius:0;
  padding:10px 14px 10px 40px;
  font-size:13px;color:var(--text);
  font-family:'DM Sans',sans-serif;
  outline:none;
}
.srch-wrap input::placeholder{color:var(--text3);}
/* ---- Spell checker ---- */
.spell-layer{position:absolute;pointer-events:none;overflow:visible;z-index:20}
.spell-u,.grammar-u{
  /* rein visuell: Mausereignisse gehen an den darunterliegenden Text (Klicken/Markieren/Bearbeiten) */
  position:absolute;pointer-events:none;
}
.spell-u::after,.grammar-u::after{
  content:'';position:absolute;left:0;right:0;bottom:0;height:3px;
  background-size:7px 100%;transition:filter .12s;
}
.spell-u::after{
  background:repeating-linear-gradient(90deg,transparent 0,transparent 2px,#ef4444 2px,#ef4444 4px,transparent 4px,transparent 5px,#ef4444 5px,#ef4444 7px);
}
.grammar-u::after{
  background:repeating-linear-gradient(90deg,transparent 0,transparent 2px,#60a5fa 2px,#60a5fa 4px,transparent 4px,transparent 5px,#60a5fa 5px,#60a5fa 7px);
}
.spell-u:hover::after,.grammar-u:hover::after{filter:brightness(1.3)}

/* Spell popup */
#spellPopup{
  position:fixed;z-index:9999;min-width:148px;max-width:210px;
  background:var(--card2);border:1px solid rgba(var(--gold-rgb),.3);border-radius:9px;
  box-shadow:0 10px 32px rgba(var(--sh),.75);padding:5px;
  display:flex;flex-direction:column;gap:1px;
}
.sp-pop-word{font-size:10px;font-weight:700;padding:4px 9px 5px;border-bottom:1px solid rgba(var(--ov),.07);margin-bottom:2px;letter-spacing:.02em}
.sp-pop-word-spell{color:var(--danger)}
.sp-pop-word-grammar{color:var(--c-gr)}
.sp-pop-msg{font-size:10.5px;color:var(--text3);padding:2px 9px 5px;line-height:1.4;border-bottom:1px solid rgba(var(--ov),.05);margin-bottom:2px}
.sp-pop-sugg{background:none;border:none;text-align:left;padding:5px 10px;color:var(--text1);font-size:12.5px;cursor:pointer;border-radius:5px;transition:background .1s}
.sp-pop-sugg:hover{background:rgba(var(--gold-rgb),.16);color:var(--gold)}
.sp-pop-none{font-size:11px;color:var(--text3);padding:4px 10px}
.sp-pop-sep{height:1px;background:rgba(var(--ov),.06);margin:3px 0}
.sp-pop-add{background:none;border:none;text-align:left;padding:5px 10px;color:var(--text3);font-size:11px;cursor:pointer;border-radius:5px;transition:background .1s;display:flex;align-items:center;gap:6px}
.sp-pop-add:hover{background:rgba(134,239,172,.08);color:var(--c-ok)}

/* Dictionary modal */
.dict-modal-box{width:380px;max-height:520px;display:flex;flex-direction:column}
.dict-hint{font-size:11px;color:var(--text3);margin:0 0 10px;line-height:1.5}
.dict-add-row{display:flex;gap:6px;align-items:center;margin-bottom:10px}
.dict-word-list{flex:1;overflow-y:auto;display:flex;flex-direction:column;gap:3px;min-height:80px}
.dict-word-list::-webkit-scrollbar{width:3px}.dict-word-list::-webkit-scrollbar-thumb{background:var(--bg4);border-radius:2px}
.dict-row{display:flex;align-items:center;justify-content:space-between;padding:5px 8px;border-radius:5px;background:rgba(var(--ov),.04)}
.dict-word{font-size:12px;color:var(--text1)}
.dict-del{background:none;border:none;color:var(--text3);cursor:pointer;font-size:12px;padding:2px 5px;border-radius:3px;transition:color .12s}
.dict-del:hover{color:var(--danger)}
.dict-empty{font-size:11px;color:var(--text3);padding:12px 8px;text-align:center}

/* Dictionary open button in Format panel */
.dict-open-btn{width:100%;margin-top:6px;padding:6px 10px;background:rgba(var(--ov),.04);border:1px solid var(--bd);border-radius:6px;color:var(--text2);font-size:11px;cursor:pointer;display:flex;align-items:center;gap:7px;transition:background .15s,color .15s}
.dict-open-btn:hover{background:rgba(var(--gold-rgb),.1);color:var(--gold)}

/* ---- Editor status bar ---- */
.ed-status-bar{
  position:absolute;bottom:0;left:0;right:0;height:26px;
  background:var(--status-bg);backdrop-filter:blur(6px);
  border-top:1px solid rgba(var(--ov),.07);
  display:flex;align-items:center;justify-content:space-between;
  padding:0 14px;pointer-events:auto;z-index:30;
  font-family:'JetBrains Mono',monospace;font-size:10.5px;
}
.ed-status-words{display:flex;align-items:center;gap:5px;color:var(--text2)}
.ed-status-dim{color:var(--text3)}
.ed-status-sep{color:var(--text3);margin:0 2px}
.ed-status-lang{display:flex;align-items:center;gap:4px}
.ed-lang-btn{
  background:none;border:none;font-family:'JetBrains Mono',monospace;
  font-size:10.5px;color:var(--text3);cursor:pointer;padding:2px 5px;
  border-radius:3px;transition:color .12s,background .12s;
}
.ed-lang-btn:hover{color:var(--text1);background:rgba(var(--ov),.07)}
.ed-lang-btn.active{color:var(--gold);background:var(--gdim)}
/* ════════ CONTEXT MENU ════════ */
.ctx-menu{
  position:fixed;z-index:99999;
  background:var(--panel);
  border:1px solid var(--border);
  border-radius:9px;
  padding:5px;
  min-width:210px;
  box-shadow:0 8px 32px rgba(var(--sh),.55),0 2px 8px rgba(var(--sh),.35);
  backdrop-filter:blur(12px);
  animation:ctx-pop .1s ease;
  user-select:none;
}
@keyframes ctx-pop{
  from{opacity:0;transform:scale(.95) translateY(-4px);}
  to{opacity:1;transform:scale(1) translateY(0);}
}
.ctx-item{
  display:flex;align-items:center;gap:9px;
  width:100%;padding:7px 10px;
  background:none;border:none;
  color:var(--text1);font-size:13px;font-family:'DM Sans',sans-serif;
  border-radius:6px;cursor:pointer;
  text-align:left;white-space:nowrap;
  transition:background .1s,color .1s;
}
.ctx-item:hover{background:var(--gdim);}
.ctx-item:disabled{opacity:.38;pointer-events:none;}
.ctx-item svg{flex-shrink:0;opacity:.7;}
.ctx-item-danger{color:var(--danger);}
.ctx-item-danger:hover{background:rgba(239,68,68,.13);}
.ctx-item-danger svg{opacity:.8;}
.ctx-kbd{
  margin-left:auto;font-size:10.5px;
  color:var(--text3);font-family:'JetBrains Mono',monospace;
  background:rgba(var(--ov),.06);
  padding:1px 5px;border-radius:3px;
  border:1px solid var(--border);
}
.ctx-sep{height:1px;background:var(--border);margin:4px 0;}
/* ── ER value quick-pick popovers (cardinality / optionality) ── */
.erval-pop{
  position:fixed;z-index:99999;
  background:var(--panel);border:1px solid var(--border);border-radius:9px;
  padding:10px 12px 12px;min-width:160px;
  box-shadow:0 8px 32px rgba(var(--sh),.55),0 2px 8px rgba(var(--sh),.35);
  backdrop-filter:blur(12px);animation:ctx-pop .1s ease;user-select:none;
}
.erval-grid{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;}
.erval-chip{
  font-family:'JetBrains Mono',monospace;font-size:14px;font-weight:700;
  padding:6px 14px;border-radius:6px;border:1px solid var(--border);
  background:var(--bg2);cursor:pointer;transition:background .12s,border-color .12s;
  line-height:1;white-space:nowrap;
}
.erval-chip:hover{background:var(--gdim);}
.erval-chip.active{border-color:currentColor;background:rgba(var(--ov),.07);}
/* ── Marker insert-button right-click style popover ── */
.marker-style-pop{
  position:fixed;z-index:99999;
  background:var(--panel);
  border:1px solid var(--border);
  border-radius:9px;
  padding:10px 12px 12px;
  min-width:200px;
  box-shadow:0 8px 32px rgba(var(--sh),.55),0 2px 8px rgba(var(--sh),.35);
  backdrop-filter:blur(12px);
  animation:ctx-pop .1s ease;
  user-select:none;
}
.msp-hd{display:flex;align-items:center;gap:6px;font-size:11px;font-family:'JetBrains Mono',monospace;color:var(--text3);margin-bottom:8px;padding-bottom:7px;border-bottom:1px solid var(--border);}
.msp-row{display:flex;align-items:center;gap:8px;margin-bottom:6px;}
.msp-lbl{font-size:12px;color:var(--text2);min-width:54px;font-family:'DM Sans',sans-serif;}
.msp-color{width:26px;height:22px;padding:1px 2px;border:1px solid var(--border);border-radius:4px;background:none;cursor:pointer;flex-shrink:0;}
.msp-range{flex:1;accent-color:var(--gold);cursor:pointer;}
.msp-val{font-size:11px;color:var(--text3);font-family:'JetBrains Mono',monospace;min-width:34px;text-align:right;}
.msp-sel{flex:1;background:var(--bg2);border:1px solid var(--border);border-radius:5px;color:var(--text1);font-size:11px;padding:3px 5px;outline:none;cursor:pointer;}
.msp-sel option{background:var(--bg1);}
/* ── Context menu: marker properties inline panel ── */
.ctx-marker-props{padding:6px 10px 8px;display:flex;flex-direction:column;gap:5px;}
.ctx-marker-row{display:flex;align-items:center;gap:8px;color:var(--text1);}
.ctx-marker-lbl{font-size:12px;color:var(--text2);min-width:52px;font-family:'DM Sans',sans-serif;}
.ctx-marker-color{width:26px;height:22px;padding:1px 2px;border:1px solid var(--border);border-radius:4px;background:none;cursor:pointer;flex-shrink:0;}
.ctx-marker-range{flex:1;accent-color:var(--gold);cursor:pointer;height:4px;}
.ctx-marker-val{font-size:11px;color:var(--text3);font-family:'JetBrains Mono',monospace;min-width:32px;text-align:right;}
/* ── Marker element ── */
.marker-el{position:absolute;pointer-events:none;}
.marker-el .sel-bar{display:none;}
.marker-el:hover .sel-bar,.marker-el.selected .sel-bar{display:flex;}
.marker-el .marker-ov{border-radius:4px;}
.marker-el.selected .marker-ov{outline:1.5px dashed rgba(250,204,21,.5);}
/* Draw mode button active state */
.marker-draw-btn.marker-draw-active{background:rgba(250,204,21,.12)!important;outline:1.5px solid rgba(250,204,21,.5);}
.marker-draw-btn.marker-draw-active .ins-lbl strong::after{content:' (aktiv)';font-size:10px;opacity:.65;font-weight:400;}
/* ══ AUTOMAT-ELEMENT (Q3: Formale Sprachen & Automaten) ══ */
.el-auto-wrap{display:flex;flex-direction:column;height:100%;overflow:hidden;border-radius:inherit}
.el-auto-toolbar{display:flex;align-items:center;gap:6px;padding:6px 8px;border-bottom:1px solid rgba(255,255,255,.07);flex-shrink:0}
.el-auto-tbtn{display:inline-flex;align-items:center;gap:5px;background:var(--bg3);border:1px solid var(--bd);border-radius:7px;color:var(--text2);padding:5px 9px;font-size:11px;font-weight:600;font-family:'DM Sans',sans-serif;cursor:pointer;transition:all .18s;white-space:nowrap}
.el-auto-tbtn:hover{border-color:var(--bd3);color:var(--text)}
.el-auto-tbtn.active{background:rgba(var(--gold-rgb),.16);border-color:rgba(var(--gold-rgb),.5);color:var(--gold2)}
.el-auto-hint{margin-left:auto;font-size:10.5px;color:var(--text3);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding-left:6px}
.el-auto-canvas{position:relative;flex:1;min-height:0;overflow:hidden;outline:none;background-image:radial-gradient(circle,rgba(255,255,255,.075) 1px,transparent 1.3px);background-size:20px 20px}
.el-auto-svg{position:absolute;inset:0;width:100%;height:100%;display:block}
.el-auto-labels{position:absolute;inset:0;pointer-events:none}
.auto-state-label{position:absolute;transform:translate(-50%,-50%);min-width:14px;text-align:center;font-family:'JetBrains Mono',monospace;font-size:13px;font-weight:600;color:var(--gold2);pointer-events:none;cursor:text;outline:none;padding:1px 3px;border-radius:4px;white-space:nowrap}
.auto-state-label:focus{pointer-events:auto;background:rgba(var(--gold-rgb),.14);box-shadow:0 0 0 1px rgba(var(--gold-rgb),.4)}
.auto-trans-label{position:absolute;transform:translate(-50%,-50%);min-width:10px;text-align:center;font-family:'JetBrains Mono',monospace;font-size:12px;font-weight:600;color:#7fb0ff;background:rgba(6,10,18,.82);pointer-events:auto;cursor:text;outline:none;padding:1px 5px;border-radius:4px;white-space:nowrap;border:1px solid transparent}
.auto-trans-label:empty::before{content:'·';opacity:.45;padding:0 3px}
.auto-trans-label:focus{background:rgba(91,155,245,.18);border-color:rgba(91,155,245,.5)}
.auto-trans-label.sel{border-color:rgba(245,192,96,.6);color:var(--gold2)}
.auto-mini-bar{position:absolute;transform:translate(-50%,-100%);margin-top:0;display:flex;gap:3px;background:rgba(16,12,6,.94);border:1px solid rgba(var(--gold-rgb),.3);border-radius:7px;padding:3px;pointer-events:auto;white-space:nowrap;box-shadow:0 6px 18px rgba(0,0,0,.5);z-index:5}
.auto-mini-btn{background:transparent;border:none;color:var(--text2);font-size:11px;font-family:'DM Sans',sans-serif;font-weight:600;padding:4px 7px;border-radius:5px;cursor:pointer;transition:all .15s;white-space:nowrap}
.auto-mini-btn:hover{background:rgba(255,255,255,.08);color:var(--text)}
.auto-mini-btn.active{color:var(--gold2);background:rgba(var(--gold-rgb),.14)}
.auto-mini-btn.danger:hover{background:rgba(248,113,113,.16);color:#f87171}
.el-auto-simrow{display:flex;align-items:center;gap:7px;padding:7px 8px;border-top:1px solid rgba(255,255,255,.07);flex-shrink:0}
.el-auto-input{flex:1;min-width:0;background:var(--bg3);border:1px solid var(--bd);border-radius:7px;color:var(--text);font-family:'JetBrains Mono',monospace;font-size:12.5px;padding:6px 9px;outline:none;transition:border-color .18s}
.el-auto-input:focus{border-color:rgba(var(--gold-rgb),.5)}
.el-auto-input::placeholder{color:var(--text3)}
.el-auto-playbtn,.el-auto-stepbtn,.el-auto-resetbtn{display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;flex-shrink:0;border-radius:7px;cursor:pointer;transition:all .18s}
.el-auto-playbtn{background:rgba(163,230,53,.14);border:1px solid rgba(163,230,53,.4);color:#a3e635}
.el-auto-playbtn:hover{background:rgba(163,230,53,.26);border-color:rgba(163,230,53,.75)}
.el-auto-stepbtn,.el-auto-resetbtn{background:var(--bg3);border:1px solid var(--bd);color:var(--text2)}
.el-auto-stepbtn:hover,.el-auto-resetbtn:hover{border-color:var(--bd3);color:var(--text)}
.el-auto-taperow{display:none;flex-direction:column;gap:6px;padding:7px 10px;position:absolute;left:8px;bottom:8px;max-width:calc(100% - 16px);max-height:74px;overflow:auto;background:rgba(8,8,8,.93);border:1px solid rgba(255,255,255,.1);border-radius:9px;box-shadow:0 8px 24px rgba(0,0,0,.5);z-index:6}
.el-auto-tape{display:flex;gap:3px;flex-wrap:wrap}
.auto-tape-ch{display:inline-flex;align-items:center;justify-content:center;min-width:20px;height:20px;padding:0 4px;background:var(--bg3);border:1px solid var(--bd);border-radius:4px;font-family:'JetBrains Mono',monospace;font-size:12px;color:var(--text3)}
.auto-tape-ch.done{color:var(--text2);border-color:var(--bd2)}
.auto-tape-ch.current{background:rgba(163,230,53,.18);border-color:rgba(163,230,53,.6);color:#a3e635;font-weight:700}
.auto-tape-empty{font-size:11.5px;color:var(--text3);font-style:italic}
.el-auto-statustext{font-size:11.5px;color:var(--text2);font-family:'JetBrains Mono',monospace}
.el-auto-statustext.ok{color:#a3e635}
.el-auto-statustext.err{color:#f87171}

/* ══ REGULÄRER-AUSDRUCK-ELEMENT (Q3: Formale Sprachen) ══ */
.el-regex-wrap{display:flex;flex-direction:column;height:100%;overflow:hidden;border-radius:inherit}
.el-regex-patrow{display:flex;align-items:center;gap:2px;padding:9px 10px;border-bottom:1px solid rgba(255,255,255,.07);flex-shrink:0}
.el-regex-lbl{color:var(--text3);font-family:'JetBrains Mono',monospace;font-size:15px;font-weight:600;flex-shrink:0}
.el-regex-pattern{flex:1;min-width:0;background:transparent;border:none;outline:none;font-family:'JetBrains Mono',monospace;padding:2px 4px}
.el-regex-pattern::placeholder{color:var(--text3)}
.el-regex-optsrow{display:flex;flex-wrap:wrap;gap:12px;padding:6px 10px;border-bottom:1px solid rgba(255,255,255,.07);flex-shrink:0}
.el-regex-opt{display:inline-flex;align-items:center;gap:5px;font-size:11px;color:var(--text2);cursor:pointer;user-select:none}
.el-regex-opt input{accent-color:var(--gold);cursor:pointer}
.el-regex-tests{flex:1;min-height:50px;padding:10px 12px;background:transparent;border:none;outline:none;resize:none;font-family:'JetBrains Mono',monospace;line-height:1.55;overflow:auto}
.el-regex-tests::placeholder{color:var(--text3)}
.el-regex-btnrow{display:flex;align-items:center;gap:8px;padding:7px 10px;border-top:1px solid rgba(255,255,255,.07);flex-shrink:0}
.el-regex-run{flex:1;display:inline-flex;align-items:center;justify-content:center;gap:7px;background:rgba(163,230,53,.14);border:1px solid rgba(163,230,53,.4);color:#a3e635;border-radius:8px;padding:9px 22px;font-size:13px;font-weight:700;cursor:pointer;font-family:'DM Sans',sans-serif;transition:all .18s;letter-spacing:.01em}
.el-regex-run:hover{background:rgba(163,230,53,.26);border-color:rgba(163,230,53,.75);box-shadow:0 0 10px rgba(163,230,53,.15)}
.el-regex-clear{flex:1;display:inline-flex;align-items:center;justify-content:center;gap:7px;background:rgba(248,113,113,.08);border:1px solid rgba(248,113,113,.25);color:#f87171;border-radius:8px;padding:9px 22px;font-size:13px;font-weight:700;cursor:pointer;font-family:'DM Sans',sans-serif;transition:all .18s;letter-spacing:.01em}
.el-regex-clear:hover{background:rgba(248,113,113,.18);border-color:rgba(248,113,113,.55);box-shadow:0 0 10px rgba(248,113,113,.1)}
.el-regex-results{display:none;border-top:1px solid rgba(255,255,255,.07);padding:6px 8px;max-height:220px;overflow:auto;flex-shrink:0}
.regex-res-item{display:flex;align-items:center;gap:8px;padding:5px 6px;border-radius:5px;font-family:'JetBrains Mono',monospace;font-size:12.5px}
.regex-res-item.ok{color:#a3e635}
.regex-res-item.no{color:#f87171}
.regex-res-mark{width:14px;text-align:center;flex-shrink:0;font-weight:700}
.regex-res-word{word-break:break-all}
.regex-res-err{display:flex;gap:8px;align-items:flex-start;color:#f87171;font-size:12px;line-height:1.5;padding:6px 2px}
.regex-res-err svg{flex-shrink:0;margin-top:1px;color:#f87171}
.regex-res-empty{color:var(--text3);font-size:12px;padding:6px 2px}

/* ══ ELEMENTOPTIONEN-POPOVER (Rechtsklick), TOAST, JSON-UI ══ */
.ctx-item-opts{color:var(--gold2);font-weight:600}
.ctx-item-opts svg{opacity:.95}
.el-opt-pop{position:fixed;z-index:99990;width:290px;max-height:min(78vh,740px);display:flex;flex-direction:column;background:var(--panel);border:1px solid rgba(var(--gold-rgb),.3);border-radius:12px;box-shadow:0 18px 50px rgba(var(--sh),.65),0 2px 10px rgba(var(--sh),.4);overflow:hidden;animation:ctx-pop .12s ease}
.el-opt-hd{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:9px 8px 9px 14px;border-bottom:1px solid var(--border);cursor:grab;user-select:none;font-size:10.5px;font-weight:700;letter-spacing:.08em;color:var(--gold2);text-transform:uppercase}
.el-opt-hd:active{cursor:grabbing}
.el-opt-x{background:none;border:none;color:var(--text3);cursor:pointer;font-size:13px;padding:3px 7px;border-radius:5px;transition:all .15s}
.el-opt-x:hover{color:var(--text);background:rgba(var(--ov),.08)}
.el-opt-body{overflow-y:auto;padding:12px 12px 16px;flex:1;min-height:0}
.el-opt-body::-webkit-scrollbar{width:4px}.el-opt-body::-webkit-scrollbar-thumb{background:var(--bg4);border-radius:2px}
.ft-toast{position:fixed;left:50%;bottom:30px;transform:translateX(-50%);z-index:100000;background:rgba(16,12,6,.96);border:1px solid rgba(var(--gold-rgb),.4);color:var(--text);padding:10px 18px;border-radius:10px;font-size:12.5px;line-height:1.45;box-shadow:0 10px 30px rgba(var(--sh),.55);max-width:80vw;animation:ctx-pop .15s ease;display:none}
.ft-toast.err{border-color:rgba(248,113,113,.6);color:#fca5a5}
.ft-toast.ok{border-color:rgba(163,230,53,.55);color:#d9f99d}
.fmt-json-grid{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px}
.fmt-json-btn{background:var(--bg3);border:1px solid var(--bd2);border-radius:7px;color:var(--text2);padding:7px 6px;font-size:11.5px;font-weight:600;font-family:'DM Sans',sans-serif;cursor:pointer;transition:all .18s;white-space:nowrap}
.fmt-json-btn:hover{border-color:rgba(var(--gold-rgb),.45);color:var(--gold2);background:var(--gdim)}
.fmt-hint code{font-family:'JetBrains Mono',monospace;font-size:10px;color:var(--gold2);background:rgba(var(--gold-rgb),.08);padding:1px 4px;border-radius:3px}
.json-modal-box{max-width:460px;width:92vw;max-height:80vh;display:flex;flex-direction:column}
.json-primary-btn{width:100%;margin-top:4px;background:rgba(var(--gold-rgb),.16);border:1px solid rgba(var(--gold-rgb),.5);color:var(--gold2);border-radius:8px;padding:10px 14px;font-size:13px;font-weight:700;font-family:'DM Sans',sans-serif;cursor:pointer;transition:all .18s}
.json-primary-btn:hover{background:rgba(var(--gold-rgb),.28)}
.json-primary-btn:disabled{opacity:.5;pointer-events:none}
.json-status{font-size:11.5px;color:var(--text3);margin-top:10px;min-height:16px;line-height:1.5}
.json-status.err{color:#f87171}.json-status.ok{color:#a3e635}
.json-file-row{display:flex;align-items:center;gap:9px;padding:8px 10px;border-radius:7px;background:rgba(var(--ov),.04);border:1px solid transparent;cursor:pointer;transition:all .15s;text-align:left;width:100%;color:var(--text);font-family:'DM Sans',sans-serif}
.json-file-row:hover{border-color:rgba(var(--gold-rgb),.4);background:var(--gdim)}
.json-file-name{font-size:12.5px;font-weight:600;flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.json-file-dir{font-size:10.5px;color:var(--text3);font-family:'JetBrains Mono',monospace;flex-shrink:0}

/* ══ MEALY-AUTOMAT: Eingabe-/Ausgabeband ══ */
.el-auto-wrap.is-mealy .el-auto-taperow{max-height:116px}
.auto-tape-line{display:flex;align-items:center;gap:7px}
.auto-tape-lbl{width:24px;flex-shrink:0;font-size:9.5px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--text3)}
.auto-tape-ch.out{color:#9cc2ff;border-color:rgba(91,155,245,.5);background:rgba(91,155,245,.12);font-weight:700}
.auto-tape-ch.ghost{opacity:.22}
.el-auto-statustext.warn{color:#f5c060}
.auto-trans-label.mealy:empty::before{content:'e/a';opacity:.5;padding:0 3px}

/* ══ SYNTAXDIAGRAMM-ELEMENT ══ */
.el-syn-wrap{display:flex;flex-direction:column;height:100%;overflow:hidden;border-radius:inherit}
.el-syn-toolbar{display:flex;align-items:center;gap:6px;padding:6px 8px;border-bottom:1px solid rgba(255,255,255,.07);flex-shrink:0}
.el-syn-view{flex:1;min-height:0;position:relative;overflow:hidden;padding:6px 8px}
.el-syn-svg{width:100%;height:100%;display:block}
.el-syn-svg .syn-l{fill:none;stroke:#8c8678;stroke-width:1.8;stroke-linecap:round}
.el-syn-svg .syn-n{cursor:pointer}
.el-syn-svg .syn-n:hover rect{filter:brightness(1.45)}
.el-syn-src{display:none;flex:0 0 auto;height:38%;min-height:128px;flex-direction:column;border-top:1px solid rgba(255,255,255,.07)}
.el-syn-ins{display:flex;flex-wrap:wrap;gap:4px;padding:6px 8px 2px;flex-shrink:0}
.el-syn-ibtn{background:var(--bg3);border:1px solid var(--bd);border-radius:6px;color:var(--text2);padding:3px 8px;font-size:11px;font-weight:600;font-family:'JetBrains Mono',monospace;cursor:pointer;transition:all .15s}
.el-syn-ibtn:hover{border-color:rgba(var(--gold-rgb),.5);color:var(--gold2);background:var(--gdim)}
.el-syn-ta{flex:1;min-height:48px;resize:none;background:transparent;border:none;outline:none;color:var(--text);font-family:'JetBrains Mono',monospace;font-size:12.5px;line-height:1.55;padding:6px 10px;white-space:pre;overflow:auto;tab-size:2}
.el-syn-ta::placeholder{color:var(--text3)}
.el-syn-err{flex-shrink:0;font-size:11px;line-height:1.45;color:#f87171;padding:2px 10px 7px;font-family:'JetBrains Mono',monospace}
.el-syn-check{display:flex;align-items:center;gap:7px;padding:7px 8px;border-top:1px solid rgba(255,255,255,.07);flex-shrink:0;flex-wrap:wrap}
.el-syn-check .el-auto-input{flex:1;min-width:110px}
.el-syn-rule{background:var(--bg3);border:1px solid var(--bd);border-radius:7px;color:var(--text2);font-size:11.5px;font-family:'DM Sans',sans-serif;padding:6px 6px;outline:none;max-width:130px}
.el-syn-res{font-size:11.5px;font-family:'JetBrains Mono',monospace;color:var(--text2);flex-basis:100%}
.el-syn-res:empty{display:none}
.el-syn-res.ok{color:#a3e635}.el-syn-res.err{color:#f87171}

/* ══ TABELLE (Editor-Element) ══ */
.el-tbl-wrap{width:100%}
.el-tbl{width:100%;border-collapse:collapse;table-layout:fixed;color:var(--tc);line-height:1.4;font-family:'DM Sans',sans-serif}
.el-tbl th,.el-tbl td{border:1px solid var(--tb);padding:var(--tp);white-space:pre-wrap;overflow-wrap:anywhere;vertical-align:top;outline:none}
.el-tbl th{background:var(--th);font-weight:700}
.el-tbl.striped tr:nth-child(even) td{background:rgba(255,255,255,.04)}
.el-tbl [contenteditable]:focus{box-shadow:inset 0 0 0 2px var(--gold)}

/* ══ EINFÜGEOPTIONEN (neben dem Textfeld) ══ */
.paste-opts{position:fixed;z-index:5001;display:flex;flex-direction:column;gap:3px;min-width:215px;padding:8px;background:var(--card);border:1px solid var(--bd2);border-radius:10px;box-shadow:0 14px 40px rgba(var(--sh),.6);font-family:'DM Sans',sans-serif}
.paste-opts .po-t{font-size:11px;color:var(--text2);padding:0 22px 3px 4px;font-weight:600}
.paste-opts .po-b{text-align:left;background:transparent;border:1px solid transparent;color:var(--text);padding:6px 8px;border-radius:6px;font-size:12.5px;cursor:pointer;font-family:inherit}
.paste-opts .po-b:hover:not(:disabled){background:var(--gdim);color:var(--gold2)}
.paste-opts .po-b.on{border-color:rgba(var(--gold-rgb),.55);color:var(--gold2)}
.paste-opts .po-b:disabled{opacity:.35;cursor:default}
.paste-opts .po-x{position:absolute;top:3px;right:6px;background:none;border:none;color:var(--text2);cursor:pointer;font-size:16px;line-height:1}

/* ══════════════════════════════════════════════════════════════
   DESIGN-VERFEINERUNG · Tinten-Graphit, Papier-Text, Bernstein
   ══════════════════════════════════════════════════════════════ */
body{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;text-rendering:optimizeLegibility}
::selection{background:rgba(var(--gold-rgb),.30)}
:focus-visible{outline:2px solid rgba(var(--gold-rgb),.75);outline-offset:2px}
input:focus-visible,select:focus-visible,textarea:focus-visible,[contenteditable]:focus-visible{outline:none}

/* Scrollbars */
::-webkit-scrollbar{width:10px;height:10px}
::-webkit-scrollbar-track,::-webkit-scrollbar-corner{background:transparent}
::-webkit-scrollbar-thumb{background:rgba(var(--ov),.2);border-radius:10px;border:2px solid transparent;background-clip:content-box}
::-webkit-scrollbar-thumb:hover{background:rgba(var(--ov),.34);background-clip:content-box}
@supports not selector(::-webkit-scrollbar){*{scrollbar-width:thin;scrollbar-color:rgba(var(--ov),.25) transparent}}

/* Login */
#loginView{background:radial-gradient(1100px 520px at 50% -8%,rgba(var(--gold-rgb),.06),transparent 62%),var(--bg)}
.ba{background:radial-gradient(circle,rgba(var(--gold-rgb),.08) 0%,transparent 70%)}
.bb{background:radial-gradient(circle,rgba(var(--ov),.06) 0%,transparent 70%)}
.login-box{background:linear-gradient(180deg,var(--card2),var(--card));box-shadow:0 1px 0 rgba(var(--ov),.05) inset,0 40px 90px -24px rgba(var(--sh),.75),0 0 0 1px rgba(var(--sh),.35)}
.login-kicker,.login-sub{color:var(--text2)}
.login-title{font-family:'Playfair Display',Georgia,serif;font-weight:700;letter-spacing:-.01em}

/* Primäre Buttons: zarter Glanz statt flacher Fläche */
.btn-login,.btn-new,.q-tab.act,.admin-mode-btn.act{box-shadow:inset 0 1px 0 rgba(var(--ov),.28),0 6px 18px -8px rgba(var(--gold-rgb),.55)}

/* Kopfleiste: der goldene Streifen am rechten Rand war ein Überbleibsel */
.topbar .topbar-hd,.topbar.open .topbar-hd{border-right-color:transparent}

/* Tabs & Navigation */
.q-tab:not(.act):hover,.admin-mode-btn:not(.act):hover{background:var(--bg4)}
.bc-sep{color:var(--text3)}

/* Eintragskarten: Notizbuch-Randlinie, ruhigere Tiefe */
.ec{box-shadow:0 1px 0 rgba(var(--ov),.035) inset,0 14px 30px -20px rgba(var(--sh),.7)}
.ec::before{opacity:.4}
.ec:hover{border-color:rgba(var(--gold-rgb),.3)}
.e-date{font-variant-numeric:tabular-nums}
.tag{background:var(--tag-bg);border-color:var(--tag-bd);color:var(--tag-fg)}

.ins-btn .er-ico{color:var(--gold)}
html.theme-anim,html.theme-anim *,html.theme-anim *::before,html.theme-anim *::after{transition:background-color .28s ease,color .28s ease,border-color .28s ease,box-shadow .28s ease!important}

/* ══ HELL · Feinabstimmung ══ */
:root[data-theme="light"] .slide-cv{box-shadow:0 0 0 1px rgba(24,36,70,.2),0 22px 60px -14px rgba(24,36,70,.38)}
:root[data-theme="light"] .ed-cv-area,:root[data-theme="light"] .viewer-scroll{background-image:radial-gradient(rgba(24,36,70,.09) 1px,transparent 1px)}
:root[data-theme="light"] .modal-overlay{background:rgba(22,34,68,.45)}
:root[data-theme="light"] .topbar.open{box-shadow:0 10px 28px -12px rgba(24,36,70,.28)}
:root[data-theme="light"] .login-box{box-shadow:0 1px 0 rgba(255,255,255,.9) inset,0 30px 70px -28px rgba(24,36,70,.35),0 0 0 1px rgba(24,36,70,.05)}

@media (prefers-reduced-motion:reduce){
  *,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important;transition-duration:.01ms!important;scroll-behavior:auto!important}
}

/* ══ v2 · Login-Theme, Schatten, Seitenleisten-Docking ══ */
/* Login-Schatten: gleichmäßig um das Rechteck, folgt dem Radius */
:root[data-theme] .login-box{box-shadow:0 0 0 1px rgba(var(--sh),.28),0 8px 32px -4px rgba(var(--sh),.5)}
:root[data-theme="light"] .login-box{box-shadow:0 0 0 1px rgba(24,36,70,.07),0 8px 32px -6px rgba(24,36,70,.22)}
/* Folien ohne Schlagschatten, nur feine Kontur */
:root[data-theme] .slide-cv{box-shadow:0 0 0 1px rgba(var(--ov),.1)}
/* Dock-Layout */
.ed-body{display:grid;grid-template-columns:auto minmax(0,1fr) auto;grid-template-rows:auto minmax(0,1fr) auto}
.dk-lane,.dk{display:flex;min-width:0;min-height:0}
.dk-top{grid-area:1/1/2/4;flex-direction:column}.dk-left{grid-area:2/1}.dk-right{grid-area:2/3}.dk-bottom{grid-area:3/1/4/4;flex-direction:column}
.ed-cv-area{grid-area:2/2}
.dk[data-side=top],.dk[data-side=bottom]{flex-direction:column}
.dk[data-side=right] :is(.ed-sb,.sp-panel,.ed-sb-expand-strip,.sp-expand-strip){border-right:none;border-left:1px solid var(--bd)}
.dk[data-side=right] :is(.ed-sb,.sp-panel).collapsed{border-left:none}
.dk[data-side=top] :is(.ed-sb,.sp-panel,.ed-sb-expand-strip,.sp-expand-strip){border-right:none;border-bottom:1px solid var(--bd)}
.dk[data-side=bottom] :is(.ed-sb,.sp-panel,.ed-sb-expand-strip,.sp-expand-strip){border-right:none;border-top:1px solid var(--bd)}
.dk:is([data-side=top],[data-side=bottom]) .ed-sb{width:auto;height:236px;transition:height .18s ease}
.dk:is([data-side=top],[data-side=bottom]) .sp-panel{width:auto;height:178px;transition:height .18s ease}
.dk:is([data-side=top],[data-side=bottom]) :is(.ed-sb,.sp-panel).collapsed{height:0;border:none}
.dk:is([data-side=top],[data-side=bottom]) :is(.ed-sb-expand-strip,.sp-expand-strip){width:auto;height:18px}
.dk:is([data-side=top],[data-side=bottom]) .ed-pnl{flex:1;min-height:0;columns:232px auto;column-gap:16px;column-fill:auto;overflow-x:auto;overflow-y:hidden}
.dk:is([data-side=top],[data-side=bottom]) :is(.ins-btn,.sec-hdr){break-inside:avoid}
.dk:is([data-side=top],[data-side=bottom]) .sp-list{display:flex;flex-direction:row;gap:8px;padding:8px 10px;overflow-x:auto;overflow-y:hidden;align-items:flex-start}
.dk:is([data-side=top],[data-side=bottom]) .sp-item{flex:0 0 152px}
/* Einklapp-Buttons: beide Leisten einheitlich */
.ed-sb-collapse-btn,.sp-collapse-btn{width:22px;height:22px;align-self:center;border:1px solid var(--bd2);border-radius:6px;background:none;color:var(--text3);display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer;transition:color .15s,border-color .15s,background .15s}
.ed-sb-collapse-btn{margin:0 8px 0 auto}
.ed-sb-collapse-btn:hover,.sp-collapse-btn:hover{color:var(--text);border-color:var(--bd3);background:rgba(var(--ov),.06)}
:root[data-theme] .viewer-slide-el{box-shadow:0 0 0 1px rgba(var(--ov),.1)}

/* Login: Theme-Schalter wie in der Kopfleiste, etwas größer */
.lg-theme-row{display:flex;justify-content:center;margin:0 0 22px}
.lg-theme-row .theme-sw{height:44px;padding:4px;gap:4px}
.lg-theme-row .theme-btn{width:36px;height:36px}
.lg-theme-row .theme-btn svg{width:19px;height:19px}
/* Waagerechte Leisten: Bereiche laufen nach rechts statt nach unten */
.dk:is([data-side=top],[data-side=bottom]) .ed-tab{flex:0 0 112px}
.dk:is([data-side=top],[data-side=bottom]) .ed-pnl{padding:10px 14px}
.dk:is([data-side=top],[data-side=bottom]) .sec-body{max-height:none!important;overflow:visible!important}
.dk:is([data-side=top],[data-side=bottom]) .sec-hdr{break-after:avoid}
.dk:is([data-side=top],[data-side=bottom]) .fmt-empty{column-span:all;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:16px 0}
/* Rechtsklick-Menü: Tabellenraster */
.tbl-pick{display:grid;grid-template-columns:repeat(10,16px);gap:3px;margin:0 0 8px}
.tbl-pc{width:16px;height:16px;border:1px solid var(--bd3);border-radius:3px;background:var(--bg2);cursor:pointer}
.tbl-pc.on{background:rgba(var(--gold-rgb),.3);border-color:var(--gold)}
/* Registermaschine */
.rm-wrap{display:flex;flex-direction:column;height:100%;overflow:hidden;border-radius:inherit;font-family:'JetBrains Mono',monospace}
.rm-top{display:flex;gap:10px;padding:8px;flex:0 0 42%;min-height:0}
.rm-col{display:flex;flex-direction:column;gap:5px;min-width:0}
.rm-col label{font-size:.82em;opacity:.6}
.rm-col textarea,.rm-col input{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.12);border-radius:6px;color:inherit;font:inherit;padding:6px 8px;outline:none;resize:none}
.rm-col textarea{flex:1;min-height:0;white-space:pre;overflow:auto}
.rm-col textarea:focus,.rm-col input:focus{border-color:#e8a030}
.rm-hint{font-size:.78em;line-height:1.5;opacity:.5}
.rm-st{padding:3px 10px;font-size:.85em;color:#86efac;border-top:1px solid rgba(255,255,255,.08)}
.rm-st.err{color:#f87171}
.rm-trace{flex:1;min-height:0;overflow:auto;padding:0 8px 8px}
.rm-t{border-collapse:collapse;width:100%}
.rm-t th{position:sticky;top:0;background:#121212;opacity:.95;padding:4px 9px;text-align:right;font-weight:600;color:#aaa597;border-bottom:1px solid rgba(255,255,255,.15)}
.rm-t td{padding:2px 9px;text-align:right;border-bottom:1px solid rgba(255,255,255,.05)}
.rm-t .l{text-align:left}
.rm-t td.ch{color:#e8a030;font-weight:700}

/* ══ v3 · Kategorie-Tabs, Leistenkopf, Autokorrektur, Einstellungen, Inline-Bearbeitung ══ */
.ed-tab-row{flex-wrap:wrap}
.ed-tab{flex:1 1 auto;padding:9px 8px;font-size:11.5px;white-space:nowrap}
#ep-ins>.sec-hdr{display:none}
#ep-ins>.sec-body{max-height:none!important;overflow:visible!important}
.cat-off{display:none!important}
.dk:is([data-side=top],[data-side=bottom]) .ed-tab-row{flex-wrap:nowrap;align-items:stretch;min-height:40px}
.dk:is([data-side=top],[data-side=bottom]) .ed-tab{flex:0 0 auto;padding:0 16px}
.dk:is([data-side=top],[data-side=bottom]) #etb-sld{margin-left:16px;position:relative}
.dk:is([data-side=top],[data-side=bottom]) #etb-sld::before{content:'';position:absolute;left:-9px;top:28%;height:44%;width:1px;background:var(--bd2)}
.dk:is([data-side=top],[data-side=bottom]) #ep-ins:not([hidden]){display:grid!important;grid-auto-flow:column;grid-template-rows:repeat(3,minmax(0,1fr));grid-auto-columns:210px;gap:8px 10px;columns:auto;overflow-x:auto;overflow-y:hidden}
.dk:is([data-side=top],[data-side=bottom]) #ep-ins>.sec-body{display:contents}
.dk:is([data-side=top],[data-side=bottom]) #ep-ins .ins-btn{margin:0;height:100%;min-height:0}
.ed-bar-title-edit{cursor:text;padding:2px 8px;border-radius:6px;transition:background .15s}
.ed-bar-title-edit:hover{background:rgba(var(--ov),.07)}
.ed-bar-title-inp{color:var(--text);background:var(--bg2);border:1px solid var(--gold);border-radius:6px;padding:2px 8px;outline:none;min-width:240px}
.ed-bar-gear{width:26px;height:26px;display:inline-flex;align-items:center;justify-content:center;border:1px solid var(--bd2);border-radius:7px;background:none;color:var(--text3);cursor:pointer;margin-left:6px;transition:color .15s,border-color .15s,background .15s}
.ed-bar-gear:hover,.ed-bar-gear.on{color:var(--gold);border-color:var(--gold);background:var(--gdim)}
.entry-pop{width:280px;z-index:1200}
.ed-status-lang{display:flex;align-items:center;gap:8px}
.ed-lang-lbl{font-size:10.5px;color:var(--text3);letter-spacing:.04em}
.ed-lang-seg{display:inline-flex;gap:2px;padding:2px;background:rgba(var(--ov),.05);border:1px solid var(--bd);border-radius:8px}
.ed-lang-btn{border:0;background:none;border-radius:6px;padding:2px 10px;font:600 10.5px 'JetBrains Mono',monospace;letter-spacing:.06em;color:var(--text3);cursor:pointer;transition:background .15s,color .15s}
.ed-lang-btn:hover{color:var(--text)}
.ed-lang-btn.active{background:var(--gold);color:var(--on-gold)}
.settings-row:has(+ .settings-save-hint){border-bottom:none;padding-bottom:0}
.settings-save-hint:empty{display:none}
.e-title.editable{cursor:text;border-radius:6px;transition:background .15s}
.e-title.editable:hover{background:rgba(var(--ov),.05)}
.e-date.editable{cursor:pointer;transition:color .15s}
.e-date.editable:hover{color:var(--gold)}
.e-inline-inp{font:inherit;color:inherit;background:var(--bg2);border:1px solid var(--gold);border-radius:6px;padding:2px 8px;outline:none;width:100%;box-sizing:border-box}
.e-inline-inp.is-date{width:auto}

/* v3.1 · Tab-Beschriftung mittig, Tags in der Journal-Ansicht bearbeiten */
.ed-tab{display:flex;flex-direction:row;align-items:center;justify-content:center;gap:0;line-height:1}
.dk:is([data-side=top],[data-side=bottom]) .ed-tab{height:40px;padding:0 16px}
.tag-ed{cursor:text;display:inline-flex;align-items:center;gap:4px;transition:border-color .15s}
.tag-ed:hover{border-color:var(--gold)}
.tag-x{border:0;background:none;color:inherit;opacity:0;width:14px;height:14px;padding:0;margin-right:-4px;border-radius:50%;cursor:pointer;font-size:13px;line-height:13px;transition:opacity .15s,background .15s}
.tag-ed:hover .tag-x{opacity:.65}
.tag-x:hover{opacity:1!important;background:rgba(248,113,113,.2);color:#f87171}
.tag-add{cursor:pointer;opacity:.55;background:none;border:1px dashed var(--bd2);transition:opacity .15s,border-color .15s,color .15s}
.tag-add:hover{opacity:1;border-color:var(--gold);color:var(--gold)}
.e-inline-inp.is-tag{width:96px;padding:0 6px;font-size:inherit}

/* ══ v4 · Folientitel: optional, groß, zentriert ══ */
.ec-slide-lbl{font-family:'Playfair Display',serif;font-size:20px;font-weight:700;letter-spacing:.01em;color:var(--text);text-align:center;padding:16px 18px 13px;background:var(--bg2);border-bottom:1px solid var(--bd)}
.ec-slide-lbl::after{content:'';display:block;width:34px;height:2px;margin:9px auto 0;background:var(--gold);border-radius:2px}
.viewer-slide-lbl{align-self:center;font-family:'Playfair Display',serif;font-size:28px;font-weight:700;letter-spacing:.01em;color:var(--text);text-align:center;margin-bottom:6px}
.viewer-slide-lbl::after{content:'';display:block;width:42px;height:2px;margin:10px auto 0;background:var(--gold);border-radius:2px}

/* v5 · Hintergrund formatieren, Wörteranzeige */
.bg-seg{display:flex;gap:2px;padding:2px;margin:2px 0 10px;background:rgba(var(--ov),.05);border:1px solid var(--bd);border-radius:8px}
.bg-seg button{flex:1;border:0;background:none;border-radius:6px;padding:6px 0;font:500 12px 'DM Sans',sans-serif;color:var(--text3);cursor:pointer}
.bg-seg button.on{background:var(--gold);color:var(--on-gold)}
.bg-presets{display:grid;grid-template-columns:repeat(8,1fr);gap:6px;margin-bottom:12px}
.bg-presets button{aspect-ratio:1;border-radius:7px;border:1px solid rgba(var(--ov),.22);cursor:pointer;padding:0;transition:transform .12s,border-color .12s}
.bg-presets button:hover{border-color:var(--gold);transform:scale(1.1)}
#sldBg:not(.is-grad) .bg-g{display:none}
.bg-reset{background:none;border:1px solid var(--bd2);border-radius:7px;color:var(--text3);font:500 11.5px 'DM Sans',sans-serif;padding:5px 11px;cursor:pointer;transition:color .15s,border-color .15s}
.bg-reset:hover{color:var(--text);border-color:var(--gold)}
.ed-wc{display:flex;align-items:center;gap:6px;color:var(--text3)}
.wc-chip{display:inline-flex;align-items:baseline;gap:5px;padding:1px 9px;border-radius:999px;background:rgba(var(--ov),.05);border:1px solid rgba(var(--ov),.07);font-size:10.5px;line-height:16px;color:var(--text3)}
.wc-chip b{color:var(--text);font-weight:600;font-variant-numeric:tabular-nums}

/* ══ v4 · Einklapp-Leisten (immer sichtbar), Folien-Kachel, Wörter: Folie vs. Eintrag ══ */
.ed-body .ed-sb-expand-strip,.ed-body .sp-expand-strip{display:flex}
.dk[data-side=right]{flex-direction:row-reverse}
.dk[data-side=bottom]{flex-direction:column-reverse}
@media(max-width:700px){.ed-body .sp-expand-strip{display:none}}
.sp-item.sp-add-tile{background:var(--gold);border-color:var(--gold);color:var(--on-gold);transition:background .15s,border-color .15s}
.sp-item.sp-add-tile:hover:not(.active),.sp-item.sp-add-tile:focus-visible{background:var(--gold2);border-color:var(--gold2)}
.sp-item.sp-add-tile:focus-visible{outline:2px solid var(--text);outline-offset:2px}
.sp-add-tile .sp-item-thumb,.sp-add-tile .sp-item-foot{background:transparent}
.sp-add-tile .sp-item-foot{border-top-color:transparent}
.sp-add-plus{position:absolute;top:50%;left:50%;width:26px;height:26px;transform:translate(-50%,-50%);pointer-events:none}
.wc-chip.wc-entry{background:rgba(var(--gold-rgb),.09);border-color:rgba(var(--gold-rgb),.3)}

/* ══ v6 · Folie-Tab (Titel · Größe · Hintergrund) ══ */
#ep-sld .sld-sec{margin-bottom:4px}
#ep-sld .sec-body{padding:2px 2px 8px}
#ep-sld .fmt-inp{margin-bottom:6px}
#ep-sld .bg-seg{margin:2px 0 10px}
#ep-sld .msp-row{margin-bottom:8px}
#ep-sld .msp-lbl{min-width:58px}
#ep-sld .bg-reset{padding:4px 10px}
#ep-sld .msp-range{min-width:0}   /* Regler darf schrumpfen, damit „160°“ in der schmalen Leiste nicht abgeschnitten wird */
/* oberes/unteres Dock: die drei Abschnitte stehen nebeneinander */
.dk:is([data-side=top],[data-side=bottom]) #ep-sld:not([hidden]){display:flex!important;flex-direction:row;align-items:flex-start;gap:20px;columns:auto;overflow-x:auto;overflow-y:auto}
.dk:is([data-side=top],[data-side=bottom]) #ep-sld>.sld-sec{flex:0 0 232px;min-width:0;margin:0}
/* Dock: Hintergrund zweispaltig (Modus + Farbfelder | Farben + Winkel), damit der Verlauf ohne Scrollen in die niedrige Leiste passt */
.dk:is([data-side=top],[data-side=bottom]) #ep-sld>#sldBg{flex:0 0 auto}
.dk:is([data-side=top],[data-side=bottom]) #sldBg .msp-range{min-width:125px}
.dk:is([data-side=top],[data-side=bottom]) #sldBg .sec-body{display:grid;grid-template-columns:232px auto;grid-template-rows:repeat(3,auto);column-gap:18px;align-items:center;align-content:start}
.dk:is([data-side=top],[data-side=bottom]) #sldBg .bg-seg{grid-area:1/1}
.dk:is([data-side=top],[data-side=bottom]) #sldBg .bg-presets{grid-area:2/1}
.dk:is([data-side=top],[data-side=bottom]) #sldBg .bg-c1{grid-area:1/2}
.dk:is([data-side=top],[data-side=bottom]) #sldBg .bg-c2{grid-area:2/2}
.dk:is([data-side=top],[data-side=bottom]) #sldBg .bg-ang{grid-area:3/2}

/* ══ v6 · Vorschau = Leseansicht im Miniaturformat (rein lesend) ══ */
.thumb-host{position:relative;display:block;width:100%;overflow:hidden;pointer-events:none;user-select:none;-webkit-user-select:none;contain:layout paint}
.thumb-host *{pointer-events:none!important;user-select:none!important;-webkit-user-select:none!important}
.thumb-host .viewer-slide-el{position:absolute;left:0;top:0;transform-origin:0 0;border-radius:0;box-shadow:none}
/* Geisterhinweis leerer Textfelder gehört nur in den Editor – nicht in Leseansicht und Vorschau */
.viewer-slide-el .el-text.is-empty::before{display:none}

/* ══════════ Automat v7 · Leinwand = Elementfläche, Zustände behalten ihre Größe ══════════ */
.el-auto-canvas:focus-visible{box-shadow:inset 0 0 0 1px rgba(var(--gold-rgb),.28)}
.el-auto-canvas.connecting{cursor:crosshair}
.el-auto-canvas.dragging,.el-auto-canvas.dragging *{cursor:grabbing!important}
.el-auto-canvas.linking,.el-auto-canvas.linking *{cursor:crosshair!important}
.el-auto-canvas.dragging .auto-mini-bar{display:none}
.el-auto-canvas.ro .auto-trans-label,.el-auto-canvas.ro .auto-state-label{pointer-events:none}
/* Übergänge */
.auto-edge-hit{fill:none;stroke:transparent;stroke-width:16;pointer-events:stroke;cursor:pointer}
.auto-edge-line{fill:none;stroke:#5b9bf5;stroke-width:2;pointer-events:none;transition:stroke .14s,stroke-width .14s}
.auto-edge polygon{fill:#5b9bf5;pointer-events:none;transition:fill .14s}
.auto-edge:hover .auto-edge-line{stroke:#8db8ff;stroke-width:3}
.auto-edge:hover polygon{fill:#8db8ff}
.auto-edge.sel .auto-edge-line{stroke:#f5c060;stroke-width:3}
.auto-edge.sel polygon{fill:#f5c060}
/* Zustände */
.auto-st-body{fill:rgba(232,160,48,.10);stroke:#e8a030;stroke-width:2;cursor:grab;transition:fill .14s,stroke .14s}
.auto-st:hover .auto-st-body{fill:rgba(232,160,48,.2)}
.auto-st.sel .auto-st-body,.auto-st.pend .auto-st-body{stroke:#f5c060;stroke-width:3}
.auto-st-acc{fill:none;stroke:#e8a030;stroke-width:1.4;pointer-events:none}
.auto-st.sel .auto-st-acc,.auto-st.pend .auto-st-acc{stroke:#f5c060}
.auto-st-halo{fill:none;stroke:#f5c060;stroke-width:1.5;opacity:.55;pointer-events:none}
.auto-st-pend{fill:none;stroke:#f5c060;stroke-width:2;stroke-dasharray:4 4;opacity:.8;pointer-events:none}
.auto-st-live{fill:none;stroke:#a3e635;stroke-width:2.5;opacity:.9;pointer-events:none}
.auto-start-line{stroke:#e8a030;stroke-width:2.2;stroke-linecap:round;pointer-events:none}
.auto-st polygon{fill:#e8a030;pointer-events:none}
.el-auto-canvas.connecting .auto-st:hover .auto-st-body,.el-auto-canvas.linking .auto-st:hover .auto-st-body{fill:rgba(163,230,53,.16);stroke:#a3e635}
/* Vorschau beim Erstellen */
.auto-ghost{fill:rgba(232,160,48,.05);stroke:rgba(232,160,48,.55);stroke-width:1.5;stroke-dasharray:5 5}
.auto-prev-line{fill:none;stroke:#a3e635;stroke-width:2;stroke-dasharray:6 5;opacity:.9}
.auto-guide{stroke:rgba(91,155,245,.55);stroke-width:1;stroke-dasharray:4 4}
/* Hinweis: Zustände außerhalb der sichtbaren Fläche */
.el-auto-outside{position:absolute;right:8px;top:8px;display:flex;align-items:center;gap:8px;background:rgba(40,22,8,.94);border:1px solid rgba(245,192,96,.45);color:#f5c060;border-radius:8px;padding:5px 6px 5px 10px;font-size:11px;font-weight:600;font-family:'DM Sans',sans-serif;z-index:6;box-shadow:0 6px 18px rgba(0,0,0,.45)}
.el-auto-outside button{background:rgba(245,192,96,.18);border:1px solid rgba(245,192,96,.5);color:#f5c060;border-radius:6px;padding:3px 9px;font-size:11px;font-weight:700;font-family:inherit;cursor:pointer}
.el-auto-outside button:hover{background:rgba(245,192,96,.3)}

/* ══════════ Grammatik ══════════ */
.el-gr-wrap{display:flex;flex-direction:column;height:100%;min-height:0;font-family:'DM Sans',sans-serif;color:#e4ddd0;font-size:var(--gr-fs,13px);overflow:hidden;border-radius:inherit}
.gr-top{display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:9px 12px;border-bottom:1px solid rgba(255,255,255,.07);flex-shrink:0}
.gr-title{font-family:'JetBrains Mono',monospace;font-weight:700;color:#f5c060;font-size:13px;letter-spacing:.2px}
.gr-title i{font-style:italic;color:#e4ddd0}
.gr-type{font-size:10.5px;font-weight:700;padding:3px 9px;border-radius:99px;border:1px solid;letter-spacing:.2px;white-space:nowrap}
.gr-type.t3{color:#a3e635;border-color:rgba(163,230,53,.45);background:rgba(163,230,53,.08)}
.gr-type.t2{color:#7fb0ff;border-color:rgba(91,155,245,.5);background:rgba(91,155,245,.09)}
.gr-type.t1{color:#f5c060;border-color:rgba(245,192,96,.5);background:rgba(245,192,96,.09)}
.gr-type.t0{color:#ff9a8a;border-color:rgba(255,120,100,.45);background:rgba(255,120,100,.08)}
.gr-type.tn{color:#8a857b;border-color:rgba(255,255,255,.14)}
.gr-ex,.gr-sel{background:#161616;color:#cfc8b8;border:1px solid rgba(255,255,255,.12);border-radius:7px;padding:4px 8px;font-size:11px;font-family:inherit;cursor:pointer;outline:none}
.gr-ex{margin-left:auto;max-width:200px}
.gr-ex:hover,.gr-sel:hover,.gr-ex:focus,.gr-sel:focus{border-color:rgba(var(--gold-rgb),.5)}
.gr-body{flex:1;min-height:0;overflow:auto;padding:2px 12px 14px;scrollbar-width:thin}
.gr-sec{padding:10px 0 6px;border-bottom:1px dashed rgba(255,255,255,.06)}
.gr-sec:last-child{border-bottom:none}
.gr-sec-h{font-size:9.5px;font-weight:700;letter-spacing:1.3px;text-transform:uppercase;color:#8a857b;margin-bottom:7px}
.gr-hint{font-size:11px;color:#6d695f;font-style:italic}
.gr-lab{font-size:11px;color:#8a857b;font-weight:600}
/* Regeln */
.gr-rules{display:flex;flex-direction:column;gap:5px}
.gr-row{display:flex;align-items:center;gap:7px}
.gr-in{background:#0d0d0d;border:1px solid rgba(255,255,255,.1);color:#e4ddd0;border-radius:7px;padding:6px 9px;font-family:'JetBrains Mono',monospace;font-size:inherit;outline:none;min-width:0;transition:border-color .12s,box-shadow .12s}
.gr-in:focus{border-color:rgba(var(--gold-rgb),.6);box-shadow:0 0 0 2px rgba(var(--gold-rgb),.14)}
.gr-lhs{width:84px;flex:0 0 84px;color:#f5c060;font-weight:700;text-align:center}
.gr-rhs{flex:1}
.gr-arrow{color:#8a857b;font-family:'JetBrains Mono',monospace}
.gr-del{background:none;border:none;color:#6d695f;font-size:17px;line-height:1;cursor:pointer;padding:2px 7px;border-radius:5px;opacity:.45}
.gr-row:hover .gr-del,.gr-row:focus-within .gr-del{opacity:1}
.gr-del:hover{color:#ff8a7a;background:rgba(255,120,100,.1)}
.gr-ro{font-family:'JetBrains Mono',monospace;padding:3px 0;line-height:1.6}
.gr-nt{color:#f5c060;font-weight:700}
.gr-t{color:#a3e635}
.gr-eps{color:#8a857b;font-style:italic}
.gr-bar{color:#6d695f;margin:0 2px}
.gr-tools{display:flex;gap:6px;margin-top:9px;flex-wrap:wrap}
.gr-btn{background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);color:#cfc8b8;border-radius:7px;padding:5px 11px;font-size:11.5px;font-weight:600;font-family:inherit;cursor:pointer;transition:background .12s,border-color .12s,color .12s}
.gr-btn:hover:not(:disabled){background:rgba(var(--gold-rgb),.14);border-color:rgba(var(--gold-rgb),.45);color:#f5c060}
.gr-btn:disabled{opacity:.38;cursor:default}
.gr-btn.go{background:rgba(163,230,53,.12);border-color:rgba(163,230,53,.45);color:#a3e635}
.gr-btn.go:hover{background:rgba(163,230,53,.22)!important;border-color:#a3e635!important;color:#a3e635!important}
/* Definition */
.gr-def{display:flex;flex-direction:column;gap:6px;font-family:'JetBrains Mono',monospace;font-size:12px}
.gr-def-r{display:flex;align-items:center;gap:7px;flex-wrap:wrap;color:#cfc8b8}
.gr-def-r b{color:#e4ddd0;min-width:14px}
.gr-chip{display:inline-flex;align-items:center;justify-content:center;min-width:24px;height:24px;padding:0 7px;border-radius:6px;border:1px solid;font-family:'JetBrains Mono',monospace;font-size:12.5px;font-weight:700;background:transparent;line-height:1}
.gr-chip.nt{color:#f5c060;border-color:rgba(245,192,96,.4);background:rgba(245,192,96,.08)}
.gr-chip.t{color:#a3e635;border-color:rgba(163,230,53,.35);background:rgba(163,230,53,.07)}
.gr-chip.eps{color:#8a857b;border-style:dashed}
button.gr-chip{cursor:default}
button.gr-chip.can{cursor:pointer;transition:background .12s,border-color .12s,transform .12s}
button.gr-chip.can:hover,.gr-chip.on{background:rgba(245,192,96,.26);border-color:#f5c060;transform:translateY(-1px)}
.gr-warns{display:flex;flex-direction:column;gap:3px;margin-top:8px}
.gr-warn{font-size:11.5px;font-weight:600}
.gr-warn.err{color:#ff8a7a}.gr-warn.warn{color:#f5c060}.gr-warn.info{color:#8a857b}
/* Ableitung */
.gr-form{display:flex;gap:5px;flex-wrap:wrap;align-items:center;min-height:34px;padding:8px 10px;background:#0a0a0a;border:1px solid rgba(255,255,255,.08);border-radius:9px}
.gr-opts{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-top:8px}
.gr-opt{background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.14);color:#e4ddd0;border-radius:7px;padding:4px 10px;font-family:'JetBrains Mono',monospace;font-size:12px;cursor:pointer}
.gr-opt:hover{border-color:#f5c060;background:rgba(245,192,96,.12)}
.gr-state{margin-top:8px;font-size:12px;font-weight:600}
.gr-state.ok{color:#a3e635}.gr-state.err{color:#ff8a7a}.gr-state.info{color:#8a857b}
.gr-chain{margin-top:8px;font-family:'JetBrains Mono',monospace;font-size:12px;color:#a09a8c;line-height:1.9;word-break:break-word}
.gr-chain b{color:#e4ddd0}
.gr-chain .gr-ar{color:#f5c060}
.gr-tree{margin-top:10px;overflow:auto;max-height:210px;background:#0a0a0a;border:1px solid rgba(255,255,255,.07);border-radius:9px;padding:6px;scrollbar-width:thin}
.gr-tree svg{display:block;margin:0 auto}
.gr-tree svg text{font-family:'JetBrains Mono',monospace;font-size:13px;text-anchor:middle}
.gt-nt{fill:#f5c060;font-weight:700}.gt-t{fill:#a3e635}.gt-eps{fill:#8a857b;font-style:italic}
.gt-line{stroke:rgba(255,255,255,.28);stroke-width:1.3}
/* Wortproblem + Sprache */
.gr-test{display:flex;gap:7px;align-items:center}
.gr-test .gr-in{flex:1}
.gr-res{margin-top:8px;font-size:12px;font-weight:600;line-height:1.5}
.gr-res.ok{color:#a3e635}.gr-res.err{color:#ff8a7a}.gr-res.info{color:#f5c060}
.gr-lang-h{display:flex;align-items:center;gap:8px;margin-bottom:8px}
.gr-lang-h .gr-btn{padding:2px 9px;min-width:26px}
.gr-words{display:flex;gap:5px;flex-wrap:wrap}
.gr-word{font-family:'JetBrains Mono',monospace;font-size:12px;padding:2px 9px;border-radius:6px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.09);color:#e4ddd0;cursor:pointer}
.gr-word:hover{border-color:#a3e635;color:#a3e635}


/* ════════ Durchklickbare Bounding-Boxen ════════ */
/* Linien & Pfeile: nur die Linie selbst (und die Endpunkte) reagiert, nicht das umgebende Rechteck */
.er-line-el,.sym-arrow-el{pointer-events:none}
.er-line-el .er-line-hit,.sym-arrow-el .er-line-hit{pointer-events:none}
.er-line-el .er-line-hit line,.sym-arrow-el .er-line-hit line{pointer-events:stroke}
.er-line-el .er-line-pt,.sym-arrow-el .er-line-pt{pointer-events:auto}
/* Formen bei 0 % Füllung: Innenfläche durchklickbar, nur Rand (unsichtbare Klicklinie) und Text in der Mitte reagieren */
.sel-hit{display:none}
.sel-hollow,.sel-hollow .sel-ov,.sel-hollow .sel-in,.sel-hollow .el-er-wrap,.sel-hollow .el-sym-wrap{pointer-events:none}
.sel-hollow .sel-hit{display:block;position:absolute;left:4px;top:4px;width:calc(100% - 8px);height:calc(100% - 8px);overflow:visible;pointer-events:none}
.sel-hollow .sel-hit *{fill:none;stroke:transparent;stroke-width:var(--hw,12px);pointer-events:stroke;cursor:move}
.sel-hollow .sel-bar,.sel-hollow .sel-rh{pointer-events:auto}
.sel-hollow .el-sym-text,.sel-hollow .el-er-text{pointer-events:auto;inset:auto;left:50%;top:50%;transform:translate(-50%,-50%);width:max-content;max-width:100%;height:auto;max-height:100%;min-width:28px;min-height:1.4em}


/* ════════ Obere Leiste: Kopfzeile & Quick Selection ════════ */
/* Kopfzeile: Titel links, Bedienelemente rechts, Aufklapp-Knopf direkt am „Einträge“-Chip */
.topbar-hd{grid-template-columns:minmax(0,1fr) auto;column-gap:16px;border-right:0}
.topbar-hd-left{grid-column:1;justify-self:start;gap:6px}
.topbar-hd-right{grid-column:2}
.topbar-title{font-size:18px;overflow:hidden;text-overflow:ellipsis}
.topbar-sep{display:none}
.topbar-sub-badge{margin-left:10px;font-family:'DM Sans',sans-serif;font-size:12.5px;font-weight:600;letter-spacing:0;text-transform:none;padding:5px 12px;color:var(--text2);background:var(--bg2);border-color:var(--bd2)}
.topbar-hd:hover .topbar-sub-badge{color:var(--text);border-color:var(--bd3)}
.topbar.open .topbar-sub-badge{color:var(--gold);background:rgba(var(--gold-rgb),.1);border-color:rgba(var(--gold-rgb),.4)}
.topbar-chev{box-sizing:border-box;width:26px;height:26px;padding:7px;border-radius:50%;background:var(--bg2);border:1px solid var(--bd2)}
.topbar-hd:hover .topbar-chev{color:var(--text);border-color:var(--bd3)}
.topbar.open .topbar-chev{color:var(--on-gold);background:var(--gold);border-color:var(--gold)}

/* Panel: Phasen als Tabs, darunter die Einträge der gewählten Phase als Karten.
   Kartenbreite, Schrift, Spaltenzahl und Panelhöhe skalieren stufenlos mit dem Fenster. */
.topbar-body{--qs-h:clamp(240px,54vh,620px);--qs-pad:28px;--qs-card:clamp(200px,14vw,270px);--qs-fs:clamp(13px,12px + .18vw,15px)}
.qs-dd-inner{display:block;padding:0 max(var(--qs-pad),env(safe-area-inset-right,0px)) 22px max(var(--qs-pad),env(safe-area-inset-left,0px))}
/* Phasen-Tabs: abgesetzte Schaltleiste mit goldenem aktiven Segment (wie die Q-Tabs der Hauptseite).
   So sind sie klar ein Bedienelement und keine Karte; die Leiste bleibt beim Scrollen der Liste sichtbar. */
.qs-tabs{position:sticky;top:0;z-index:2;padding:16px 0 12px;background:var(--bg2)}
.qs-track{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;width:min(100%,860px);padding:4px;border-radius:14px;background:var(--bg3);border:1px solid var(--bd2);box-shadow:inset 0 1px 3px rgba(var(--sh),.28)}
.qs-tab{display:grid;grid-template-columns:1fr auto;grid-template-areas:"q n" "d d";align-items:center;align-content:center;row-gap:3px;text-align:left;padding:9px 14px 8px;min-height:52px;border-radius:10px;border:0;background:transparent;color:var(--text2);font:inherit;cursor:pointer;transition:background .18s,color .18s,box-shadow .18s}
.qs-tab-q{grid-area:q;font-family:'JetBrains Mono',monospace;font-size:clamp(15px,14px + .15vw,17px);font-weight:700;letter-spacing:.02em}
.qs-tab-n{grid-area:n;min-width:20px;height:20px;padding:0 6px;border-radius:999px;display:grid;place-items:center;font-size:11px;font-weight:700;background:rgba(var(--ov),.08);color:var(--text2)}
.qs-tab-d{grid-area:d;font-family:'JetBrains Mono',monospace;font-size:10px;color:var(--text3);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.qs-tab:hover{background:rgba(var(--ov),.07);color:var(--text)}
.qs-tab.none:not(.act) .qs-tab-q,.qs-tab.none:not(.act) .qs-tab-d{opacity:.55}
.qs-tab.act{background:var(--gold);color:var(--on-gold);box-shadow:inset 0 1px 0 rgba(var(--ov),.28),0 6px 18px -8px rgba(var(--gold-rgb),.55)}
.qs-tab.act .qs-tab-n{background:var(--on-gold);color:var(--gold)}
.qs-tab.act .qs-tab-d{color:var(--on-gold);opacity:.75}
/* Karten: so viele Spalten, wie in die Breite passen (Handy 1, Tablet 2–4, Monitor bis ~10) */
.qs-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,var(--qs-card)),1fr));gap:8px}
.qs-entry{position:relative;overflow:hidden;display:flex;flex-direction:column;align-items:flex-start;gap:5px;text-align:left;padding:10px 14px 11px 17px;border-radius:10px;border:1px solid var(--bd);background:var(--card);color:var(--text);font:inherit;cursor:pointer;transition:border-color .15s,background .15s}
.qs-entry::before{content:'';position:absolute;left:0;top:9px;bottom:9px;width:3px;border-radius:0 3px 3px 0;background:transparent;transition:background .15s}
.qs-entry:hover{border-color:rgba(var(--gold-rgb),.45);background:var(--bg3)}
.qs-entry:hover::before,.qs-entry.cur::before{background:var(--gold)}
.qs-entry.cur{border-color:rgba(var(--gold-rgb),.55);background:rgba(var(--gold-rgb),.08)}
.qs-entry-date{font-family:'JetBrains Mono',monospace;font-size:calc(var(--qs-fs) - 2.5px);color:var(--text3)}
.qs-entry.cur .qs-entry-date{color:var(--gold)}
.qs-entry-title{font-size:var(--qs-fs);font-weight:500;line-height:1.35;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;word-break:break-word}
.qs-empty{grid-column:1/-1;padding:4px 2px 0;font-size:var(--qs-fs);color:var(--text3)}
.qs-tab:focus-visible,.qs-entry:focus-visible{outline:2px solid var(--gold);outline-offset:2px}
/* Tablet & Handy */
@media(max-width:700px){
  .topbar-title{font-size:15px}
  .topbar-hd-right{gap:6px}
  .topbar-hd-right .n-pill,.topbar-hd-right .btn-out{font-size:0;gap:0}   /* nur Symbole, damit alles in eine Zeile passt */
  .topbar-hd-right .n-pill{padding:0 4px}
  .topbar-hd-right .btn-out{padding:0 10px}
  .topbar-body{--qs-pad:16px;--qs-h:min(52vh,400px)}
  .qs-tabs{padding:12px 0 10px}
  .qs-track{gap:2px;padding:3px;border-radius:12px}
  .qs-tab{padding:8px 10px 7px}
}
@media(max-width:560px){.qs-tab-d{display:none}}
/* Querformat / niedrige Fenster: kompakter, damit die Leiste wenig verdeckt */
@media(max-height:560px){
  .topbar-body{--qs-h:min(60vh,300px)}
  .qs-tabs{padding:8px 0}
  .qs-tab{padding:5px 12px;min-height:40px}
  .qs-tab-d{display:none}
}
/* Touch-Geräte: großzügige Tippflächen */
@media(pointer:coarse){.qs-tab{min-height:52px}.qs-entry{min-height:56px}}

/* ══════════ Kellerautomat (type:'pda'): Zeichenfläche links, Keller rechts ══════════ */
.el-pda-main{display:flex;flex:1;min-height:0}
.el-pda-main>.el-auto-canvas{flex:1;min-width:0}
.el-pda-stack{width:96px;flex-shrink:0;display:flex;flex-direction:column;gap:6px;min-height:0;padding:9px 9px 8px;border-left:1px solid rgba(255,255,255,.08)}
.pda-st-hd{font:600 11px/1 'DM Sans',sans-serif;color:var(--text2)}
.pda-st-body{flex:1;min-height:0;display:flex;flex-direction:column;justify-content:flex-end;gap:3px;overflow-y:auto;overflow-x:hidden;padding-bottom:5px;border-bottom:3px solid rgba(232,160,48,.55)}
.pda-st-body.idle .pda-cell{opacity:.72}
.pda-cell{flex:0 0 auto;display:flex;align-items:center;justify-content:center;min-height:27px;padding:0 6px;background:rgba(232,160,48,.10);border:1px solid rgba(232,160,48,.5);border-radius:5px;font:600 13px 'JetBrains Mono',monospace;color:var(--gold2);word-break:break-all;text-align:center}
.pda-cell.top{background:rgba(163,230,53,.16);border-color:rgba(163,230,53,.65);color:#a3e635}
.pda-cell.fresh{animation:pdaIn .22s ease-out}
@keyframes pdaIn{from{transform:translateY(-12px);opacity:0}to{transform:none;opacity:1}}
.pda-st-empty,.pda-st-more{text-align:center;font:11px 'JetBrains Mono',monospace;color:var(--text3);padding:4px 0}
.pda-st-ft{font:10.5px/1.35 'DM Sans',sans-serif;color:var(--text3)}
.auto-trans-label.pda{white-space:normal;max-width:210px;line-height:1.35}
.auto-trans-label.pda:empty::before{content:'a,#/A#';opacity:.5;padding:0 3px}
.el-pda-lbl{font-size:10.5px;color:var(--text3);white-space:nowrap}
.el-pda-sel,.el-pda-z0{background:var(--bg3);border:1px solid var(--bd);border-radius:7px;color:var(--text);font:600 11px 'DM Sans',sans-serif;padding:5px 7px;outline:none}
.el-pda-sel:focus,.el-pda-z0:focus{border-color:rgba(var(--gold-rgb),.5)}
.el-pda-z0{width:42px;text-align:center;font-family:'JetBrains Mono',monospace}
.el-auto-wrap.is-pda .el-auto-taperow{max-height:96px}
@media (prefers-reduced-motion:reduce){.pda-cell.fresh{animation:none}}
