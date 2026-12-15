/* Auto-generated zero-iframe Shadow DOM embed of real Dino Live prototype for V2.4.0 unified demo */
(function(global) {
  const LIVE_CSS = "\n/* Layout: prototype board. One 1280x600 landscape device stage on top (scaled to fit), designer console + region notes below. */\n:host, .dl-live-root{\n  --ink:#2b2350; --ink-soft:#6b6390; --tang:#ff7a1a; --tang-deep:#e85d00; --sun:#ffd21f;\n  --leaf:#4fb35a; --cream:#fffaf0; --board:#eceff6; --panel:#ffffff; --line:#dfe2ee; --tag:#ff3d7f;\n  --f-display:\"Baloo 2\",\"Noto Sans TC\",\"PingFang TC\",\"Microsoft JhengHei\",system-ui,sans-serif;\n  --f-zh:\"Noto Sans TC\",\"PingFang TC\",\"PingFang SC\",\"Microsoft JhengHei\",\"Microsoft YaHei\",system-ui,sans-serif;\n  color-scheme: light;\n}\n[hidden]{display:none!important}\n.dl-live-root,.dl-live-body{background:var(--board);color:var(--ink)}\n.dl-live-body{font-family:var(--f-zh);padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px));padding-block:20px 48px}\nbutton{font:inherit;color:inherit;cursor:pointer;border:0;background:none;-webkit-tap-highlight-color:transparent}\nbutton:focus-visible{outline:3px solid #3a8bff;outline-offset:3px}\n.board{max-width:1240px;margin:0 auto;display:flex;flex-direction:column;gap:18px}\n.board-head{display:flex;flex-wrap:wrap;align-items:baseline;gap:8px 16px}\n.board-head h1{font-family:var(--f-display);font-size:26px;font-weight:800;margin:0;letter-spacing:.01em}\n.ver{font:700 12px/1 var(--f-display);background:var(--ink);color:#fff;padding:5px 9px;border-radius:99px;letter-spacing:.06em}\n.board-head p{margin:0;color:var(--ink-soft);font-size:14px}\n\n/* device */\n.device{background:#1b1c25;border-radius:44px;padding:12px;box-shadow:0 24px 60px -20px rgba(30,30,70,.45)}\n.screen{position:relative;width:100%;aspect-ratio:1280/600;overflow:hidden;border-radius:34px;background:#9fdcff}\n.stage{position:absolute;left:0;top:0;width:1280px;height:600px;transform-origin:0 0;overflow:hidden;font-family:var(--f-zh);user-select:none;-webkit-user-select:none}\n.caption{text-align:center;color:var(--ink-soft);font-size:13.5px;margin-top:-6px;text-wrap:balance}\n@media (max-width:640px){.device{border-radius:22px;padding:6px}.screen{border-radius:17px}}\n\n/* app mode: only the device screen, filling a phone or tablet held sideways */\n.app-go{margin-left:auto;font:800 14px/1 var(--f-display);background:var(--tang);color:#fff;padding:10px 16px;border-radius:99px;box-shadow:0 4px 0 var(--tang-deep)}\n.dl-live-root.app,.dl-live-root.app .dl-live-body{height:100%;overflow:hidden;overscroll-behavior:none;touch-action:manipulation}\n.dl-live-root.app .dl-live-body{padding:0;margin:0;background:#4fa9e4 url(assets/v240/live/assets/home2d.jpg) center/cover no-repeat}\n.dl-live-root.app .dl-live-body::before{content:\"\";position:fixed;inset:0;backdrop-filter:blur(18px) brightness(.7);-webkit-backdrop-filter:blur(18px) brightness(.7)}\n.dl-live-root.app .board{position:fixed;inset:0;max-width:none;display:grid;place-items:center;gap:0}\n.dl-live-root.app .board>*:not(.device):not(.turn){display:none!important}\n.dl-live-root.app .device{padding:0;background:none;box-shadow:none;border-radius:0;width:min(100vw,calc(100dvh*1280/600))}\n.dl-live-root.app .screen{border-radius:0}\n.turn{display:none}\n@media (orientation:portrait){.dl-live-root.app .turn{display:grid;position:fixed;inset:0;z-index:50;place-items:center;align-content:center;gap:18px;background:#2a2347;color:#fff;font:800 18px/1.3 var(--f-display);text-align:center}\n .turn i{width:70px;height:120px;border:7px solid #fff;border-radius:16px;animation:turnIt 2.2s ease-in-out infinite}\n @keyframes turnIt{0%,25%{transform:rotate(0)}55%,100%{transform:rotate(-90deg)}}}\n.page{position:absolute;inset:0}\n.page[hidden]{display:none!important}\n\n/* ---------- DINO ---------- */\n.dino{--dy:#ffd21f;--dys:#e9b200;--shirt:#ff6a1a;--shorts:#4a3328;position:relative;width:100%}\n.dino svg{display:block;width:100%;height:auto;overflow:visible;transition:transform .2s}\n.dino.flip svg{transform:scaleX(-1)}\n.dino g{transform-box:fill-box}\n.dino .o,.dino .a,.dino .eyes,.dino .m{display:none}\n.dino[data-outfit=default]{--shirt:#ff6a1a;--shorts:#4a3328}\n.dino[data-outfit=music]{--shirt:#8b5cf6;--shorts:#2d2350}\n.dino[data-outfit=reading]{--shirt:#3fae7a;--shorts:#6b4a32}\n.dino[data-outfit=tv]{--shirt:#ff9ec4;--shorts:#e86d9b}\n.dino[data-outfit=game]{--shirt:#ef3b3b;--shorts:#1f3b8f}\n.dino[data-outfit=festival]{--shirt:#e5332a;--shorts:#a8231c}\n.dino[data-outfit=sleep]{--shirt:#6f8cff;--shorts:#4a62d6}\n.dino[data-outfit=default] .o-default,.dino[data-outfit=music] .o-music,.dino[data-outfit=reading] .o-reading,\n.dino[data-outfit=tv] .o-stars,.dino[data-outfit=sleep] .o-stars,.dino[data-outfit=game] .o-game,.dino[data-outfit=festival] .o-festival{display:inline}\n.dino[data-outfit=music] .a-headphones,.dino[data-outfit=reading] .a-beret,.dino[data-outfit=game] .a-cap,.dino[data-outfit=tv] .a-ears,\n.dino[data-outfit=sleep] .a-nightcap,.dino[data-outfit=festival] .a-crown,.dino[data-stage=baby][data-outfit=default] .a-shell{display:inline}\n.dino[data-face=open] .eyes-open,.dino[data-face=tired] .eyes-open,.dino[data-face=tired] .eyes-lids,.dino[data-face=joy] .eyes-joy,\n.dino[data-face=sleep] .eyes-closed,.dino[data-face=sad] .eyes-open,.dino[data-face=sad] .eyes-sad,.dino[data-face=tired] .a-sweat{display:inline}\n.dino[data-mouth=open] .m-open,.dino[data-mouth=smile] .m-smile,.dino[data-mouth=o] .m-o,.dino[data-mouth=sad] .m-sad{display:inline}\n.dino.talking .m{display:none!important}\n.dino.talking .m-open{display:inline!important;animation:talk .22s ease-in-out infinite alternate;transform-origin:50% 0}\n@keyframes talk{from{transform:scaleY(.35)}to{transform:scaleY(1)}}\n.dino .eyes-open{animation:blink 4.5s infinite;transform-origin:50% 50%}\n@keyframes blink{0%,93%,100%{transform:scaleY(1)}96%{transform:scaleY(.1)}}\n.dino .d-all{transform-origin:50% 100%}\n.dino .d-head{transform-origin:50% 95%;transition:transform .3s}\n.dino .d-arm-l{transform-origin:60% 22%;transition:transform .3s}\n.dino .d-arm-r{transform-origin:40% 22%;transition:transform .3s}\n.dino .d-leg{transform-origin:50% 0}\n.dino[data-act=idle] .d-all{animation:breathe 2.6s ease-in-out infinite}\n@keyframes breathe{50%{transform:scale(1.025,.975)}}\n.dino[data-act=walk] .d-all{animation:walkbob .46s ease-in-out infinite}\n@keyframes walkbob{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-7px) rotate(2deg)}}\n.dino[data-act=walk] .d-leg-l{animation:leg .46s ease-in-out infinite}\n.dino[data-act=walk] .d-leg-r{animation:leg .46s ease-in-out infinite reverse}\n@keyframes leg{0%,100%{transform:translateY(0)}50%{transform:translateY(-9px)}}\n.dino[data-act=walk] .d-arm-l{animation:swingL .46s ease-in-out infinite}\n.dino[data-act=walk] .d-arm-r{animation:swingR .46s ease-in-out infinite}\n@keyframes swingL{50%{transform:rotate(18deg)}}\n@keyframes swingR{50%{transform:rotate(-18deg)}}\n.dino[data-act=dance] .d-all{animation:dance .9s ease-in-out infinite}\n@keyframes dance{0%,100%{transform:rotate(-7deg) translateY(0)}25%{transform:rotate(0) translateY(-16px)}50%{transform:rotate(7deg) translateY(0)}75%{transform:rotate(0) translateY(-16px)}}\n.dino[data-act=dance] .d-arm-l{animation:armL .45s ease-in-out infinite alternate}\n.dino[data-act=dance] .d-arm-r{animation:armR .45s ease-in-out infinite alternate}\n.dino[data-act=dance] .d-head{animation:headbop .45s ease-in-out infinite alternate}\n@keyframes armL{from{transform:rotate(120deg)}to{transform:rotate(165deg)}}\n@keyframes armR{from{transform:rotate(-165deg)}to{transform:rotate(-120deg)}}\n@keyframes headbop{from{transform:rotate(-5deg)}to{transform:rotate(5deg)}}\n.dino[data-act=wave] .d-all{animation:breathe 2.6s ease-in-out infinite}\n.dino[data-act=wave] .d-arm-r{animation:wave .38s ease-in-out infinite alternate}\n@keyframes wave{from{transform:rotate(-150deg)}to{transform:rotate(-115deg)}}\n.dino[data-act=point] .d-arm-r{transform:rotate(-105deg)}\n.dino[data-act=point] .d-head{transform:rotate(6deg)}\n.dino[data-act=point] .d-all{animation:breathe 2.6s ease-in-out infinite}\n.dino[data-act=listen] .d-head{transform:rotate(-9deg)}\n.dino[data-act=listen] .d-arm-r{transform:rotate(-158deg)}\n.dino[data-act=listen] .d-all{animation:breathe 1.6s ease-in-out infinite}\n.dino[data-act=hop] .d-all{animation:hop .7s cubic-bezier(.3,0,.4,1) infinite}\n.dino[data-act=jump] .d-all{animation:hop .6s cubic-bezier(.3,0,.4,1) 2}\n@keyframes hop{0%,100%{transform:translateY(0) scale(1.06,.94)}15%{transform:translateY(0) scale(1)}50%{transform:translateY(-34px) scale(.96,1.05)}85%{transform:translateY(0) scale(1)}}\n.dino[data-act=cheer] .d-all{animation:hop .6s cubic-bezier(.3,0,.4,1) infinite}\n.dino[data-act=cheer] .d-arm-l{transform:rotate(150deg)}\n.dino[data-act=cheer] .d-arm-r{transform:rotate(-150deg)}\n.dino[data-act=tired] .d-all{animation:droop 3.4s ease-in-out infinite}\n.dino[data-act=tired] .d-head{transform:rotate(-6deg) translateY(4px)}\n@keyframes droop{0%,100%{transform:translateY(2px) scale(1,.97)}50%{transform:translateY(5px) scale(1.02,.94)}}\n.dino[data-act=sleep] .d-all{animation:sleepy 3.6s ease-in-out infinite;transform:rotate(-8deg)}\n@keyframes sleepy{0%,100%{transform:rotate(-8deg) scale(1,.96)}50%{transform:rotate(-8deg) scale(1.03,.93)}}\n.dino[data-act=sad] .d-head{transform:rotate(4deg) translateY(3px)}\n.dino[data-act=sad] .d-all{animation:breathe 3.2s ease-in-out infinite}\n@media (prefers-reduced-motion:reduce){.dino *{animation-duration:0s!important;animation-iteration-count:1!important}}\n\n.dino .dimg{display:none;width:86%;height:auto;margin:0 auto;transform-origin:50% 100%;user-select:none;-webkit-user-drag:none;pointer-events:none}\n.dino.flip .dimg{scale:-1 1}\n.dino[data-act=idle] .dimg,.dino[data-act=wave] .dimg,.dino[data-act=point] .dimg{animation:breathe 2.6s ease-in-out infinite}\n.dino[data-act=listen] .dimg{animation:lean 1.6s ease-in-out infinite}\n@keyframes lean{0%,100%{transform:rotate(-4deg)}50%{transform:rotate(-6deg) scale(1.01,.99)}}\n.dino[data-act=walk] .dimg{animation:walkbob .46s ease-in-out infinite}\n.dino[data-act=dance] .dimg{animation:dance .9s ease-in-out infinite}\n.dino[data-act=hop] .dimg,.dino[data-act=cheer] .dimg{animation:hop .7s cubic-bezier(.3,0,.4,1) infinite}\n.dino[data-act=jump] .dimg{animation:hop .6s cubic-bezier(.3,0,.4,1) 2}\n.dino[data-act=tired] .dimg{animation:droop 3.4s ease-in-out infinite}\n.dino[data-act=sleep] .dimg{animation:sleepy 3.6s ease-in-out infinite}\n.dino[data-act=sad] .dimg{animation:breathe 3.2s ease-in-out infinite}\n.dino.talking .dimg{animation:talkbob .32s ease-in-out infinite alternate}\n@keyframes talkbob{from{transform:scale(1,1)}to{transform:scale(1.015,.985) translateY(1px)}}\n.map>img{position:absolute;left:0;top:0;width:1280px;height:600px;object-fit:cover}\n.map>svg{position:absolute;inset:0;width:1280px;height:600px}\n.tbg img{width:1280px;height:600px;object-fit:cover;display:block}\n/* depth of field: the ground at Dino's feet stays sharp, things further back (higher in the picture) get softer */\n.tbg img.dof{position:absolute;inset:0}\n.tbg img.d1{filter:blur(2.5px);-webkit-mask-image:linear-gradient(to top,transparent 12%,#000 38%);mask-image:linear-gradient(to top,transparent 12%,#000 38%)}\n.tbg img.d2{filter:blur(6px);-webkit-mask-image:linear-gradient(to top,transparent 30%,#000 60%);mask-image:linear-gradient(to top,transparent 30%,#000 60%)}\n.tbg img.d3{filter:blur(11px);-webkit-mask-image:linear-gradient(to top,transparent 50%,#000 85%);mask-image:linear-gradient(to top,transparent 50%,#000 85%)}\n.shadow{display:none!important;position:absolute;left:50%;bottom:-4%;width:70%;height:9%;transform:translateX(-50%);background:radial-gradient(closest-side,rgba(30,50,20,.32),rgba(30,50,20,0));border-radius:50%;z-index:-1}\n\n/* ---------- HOME ---------- */\n.world{position:absolute;inset:0;transition:transform .7s cubic-bezier(.6,0,.4,1)}\n.world.nozoom{transition:none}\n.map svg{position:absolute;inset:0;width:1280px;height:600px}\n.map.no-lights #deco-lights,.map.no-swing #deco-swing,.map.no-flowers #deco-flowers{display:none}\n/* the old drawn lights and swing fit the old picture; the 2D pictures in .decoL replace them */\n#map #deco-lights,#map #deco-swing{display:none}\n#fest{opacity:0;transition:opacity .5s}\n.is-festival #fest{opacity:1}\n.night{position:absolute;inset:0;background:radial-gradient(120% 90% at 30% 60%,rgba(40,40,120,.35),rgba(15,18,70,.72));opacity:0;transition:opacity .8s;pointer-events:none}\n.is-sleep .night{opacity:1}\n.night-stars{position:absolute;inset:0 0 70% 0}\n.night-stars i{position:absolute;width:4px;height:4px;border-radius:50%;background:#fff;animation:twinkle 2s infinite alternate}\n@keyframes twinkle{from{opacity:.25}to{opacity:1}}\n.house-glow{position:absolute;left:394px;top:112px;width:48px;height:48px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,220,120,.95),rgba(255,200,80,0));opacity:0;transition:opacity .8s;pointer-events:none}\n.is-sleep .house-glow{opacity:1}\n.confetti-rain{position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity .5s;overflow:hidden}\n.is-festival .confetti-rain{opacity:1}\n.confetti-rain i{position:absolute;top:-20px;width:9px;height:14px;border-radius:2px;animation:fall linear infinite}\n@keyframes fall{to{transform:translateY(660px) rotate(540deg)}}\n\n.home-dino{position:absolute;width:92px;transform:translate(-50%,-100%);transition-property:left,top;transition-timing-function:linear;cursor:pointer;z-index:4}\n.home-dino.baby{width:96px}\n.home-dino.lying{width:132px}\n.dino[data-act=sleep] .dimg{animation:dsleep 3.6s ease-in-out infinite}\n@keyframes dsleep{0%,100%{transform:scale(1,1)}50%{transform:scale(1.02,.96)}}\n.sl{display:flex;align-items:center;gap:10px;font-size:14px;font-weight:700;margin-bottom:10px}\n.sl b{font:800 18px/1 var(--f-display);color:var(--tang-deep);min-width:1.4em;text-align:right;font-variant-numeric:tabular-nums}\n.sl input{flex:1;min-width:0;accent-color:var(--tang)}\n.effort .seg{margin-bottom:8px}\n.mood-bubble{position:absolute;left:62%;bottom:92%;background:#fff;border-radius:22px;padding:6px 10px;min-width:44px;height:40px;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 14px -6px rgba(40,30,90,.4);animation:bob 2.2s ease-in-out infinite;white-space:nowrap}\n.mood-bubble::after{content:\"\";position:absolute;left:8px;bottom:-7px;width:12px;height:12px;background:#fff;border-radius:50%}\n.mood-bubble svg{display:block;height:26px;width:auto}\n.mood-bubble .zzz{font:800 22px/1 var(--f-display);color:#5b6bd8;letter-spacing:.02em}\n@keyframes bob{50%{transform:translateY(-5px)}}\n.egg{position:absolute;left:662px;top:468px;width:130px;transform:translate(-50%,-100%);cursor:pointer;z-index:4}\n.egg img{display:block;width:100%;height:auto;max-width:none;animation:eggwob 2.4s ease-in-out infinite;transform-origin:50% 100%;filter:drop-shadow(0 10px 8px rgba(40,30,10,.35))}\n.egg.shake img{animation:eggshake .45s ease-in-out}\n@keyframes eggwob{0%,80%,100%{transform:rotate(0)}85%{transform:rotate(-6deg)}90%{transform:rotate(6deg)}95%{transform:rotate(-3deg)}}\n@keyframes eggshake{0%,100%{transform:rotate(0)}20%{transform:rotate(-12deg)}40%{transform:rotate(12deg)}60%{transform:rotate(-8deg)}80%{transform:rotate(8deg)}}\n.egg .crack{display:none}\n.egg[data-warm=\"1\"] .c1,.egg[data-warm=\"2\"] .c1,.egg[data-warm=\"2\"] .c2{display:inline}\n.fx{position:absolute;inset:0;pointer-events:none;z-index:20;overflow:hidden}\n\n.hud>*{position:absolute;z-index:10}\n.kid{left:18px;top:16px;display:flex;align-items:center;gap:12px;background:rgba(255,253,248,.9);backdrop-filter:blur(8px);border-radius:999px;padding:6px 20px 6px 6px;box-shadow:0 2px 0 rgba(200,140,60,.25),0 12px 24px -14px rgba(60,30,10,.6);border:1.5px solid rgba(255,255,255,.95)}\n.avatar{width:58px;height:58px;border-radius:50%;background:radial-gradient(circle at 50% 30%,#fff1d6,#ffcf94);box-shadow:0 0 0 3px #fff,0 0 0 5px #ffbe6a;overflow:hidden;display:grid;place-items:end center;flex:none}\n.avatar img{width:100%;height:auto;max-width:none;display:block;margin-bottom:-3px}\n.kid-r{display:flex;flex-direction:column;gap:5px}\n.kid-top{display:flex;align-items:center;gap:8px}\n.kid-name{font:800 18px/1 var(--f-display);color:var(--ink);letter-spacing:.01em}\n.days{display:inline-flex;align-items:center;gap:3px;background:#ffeef1;color:#d9466a;font-size:12px;font-weight:900;padding:3px 8px 3px 6px;border-radius:99px;line-height:1}\n.days i{width:11px;height:10px;background:#ff5a7a;clip-path:path('M5.5 10S0 6.4 0 3.1A2.8 2.8 0 0 1 5.5 1.4A2.8 2.8 0 0 1 11 3.1C11 6.4 5.5 10 5.5 10z')}\n.days b{font:800 13px/1 var(--f-display);color:#d9466a}\n.grow{display:flex;align-items:center;gap:3px}\n.g-step{width:26px;height:26px;border-radius:50%;background:#f3efe6;overflow:hidden;display:grid;place-items:center;flex:none;transition:transform .2s}\n.g-step img{width:100%;height:100%;object-fit:contain;max-width:none}\n.g-step.st-egg img{width:72%;height:72%}\n.g-step.st-baby img{transform:scale(.8) translateY(8%)}\n.g-step:not(.on):not(.past) img{filter:grayscale(1) opacity(.45)}\n.g-step.on{width:30px;height:30px;background:#fff6d6;box-shadow:0 0 0 2px #ffc93c}\n.g-step.past{background:#fff}\n.g-bar{width:14px;height:3px;border-radius:9px;background:#e7e1d4;overflow:hidden}\n.g-bar b{display:block;height:100%;background:#ffb21f;border-radius:9px}\n.parent-btn{right:22px;top:20px;display:flex;align-items:center;gap:6px;background:rgba(43,35,80,.55);color:#fff;font-size:15px;font-weight:700;padding:9px 16px;border-radius:999px;backdrop-filter:blur(6px)}\n.parent-btn svg{width:18px;height:18px}\n.stuff{left:22px;top:150px;display:flex;flex-direction:column;gap:16px;transition:opacity .3s,transform .3s}\n/* Dino's things belong to his planet: away at the islands, they fade out */\n.stuff.away{opacity:0;transform:translateX(-30px);pointer-events:none}\n/* icon-only rounded-square buttons for 3-year-olds (the square shape as before, no words) */\n.stuff button.jb{width:86px;height:86px;border-radius:26px;padding:0;background:rgba(255,255,255,.94);\n  box-shadow:0 7px 0 #d9d2c0,0 12px 22px -8px rgba(30,60,30,.5);display:grid;place-items:center;overflow:visible;font-size:0}\n.stuff button.jb:active{transform:translateY(5px);box-shadow:0 2px 0 #d9d2c0}\n.stuff button.jb .hudimg{width:60px;height:60px;margin-top:0;filter:none;transition:transform .2s}\n.stuff button.jb:active .hudimg{transform:scale(1.08) rotate(-4deg)}\n.stuff button.jb .new{right:2px;top:2px;width:22px;height:22px;border-width:4px;z-index:3}\n.stuff button{width:84px;height:84px;border-radius:26px;background:rgba(255,255,255,.92);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:14px;font-weight:900;color:var(--ink);box-shadow:0 6px 0 #d9d2c0,0 10px 20px -8px rgba(30,60,30,.5);position:relative;transition:transform .12s}\n.stuff button:active{transform:translateY(4px);box-shadow:0 2px 0 #d9d2c0}\n.stuff button svg{width:44px;height:44px}\n.stuff .hudimg{width:50px;height:50px;object-fit:contain;display:block}\n.stuff .new{position:absolute;right:6px;top:6px;width:14px;height:14px;border-radius:50%;background:#ff3d5a;border:3px solid #fff}\n.callbar{right:62px;bottom:58px;display:flex;align-items:flex-end;gap:20px}\n#home:not(.is-egg) .callbar{display:none} /* once Dino is here, the simple mic below takes its place */\n/* the mic: one simple button, always in the same place at the bottom right */\n.dmic{position:absolute;right:20px;bottom:18px;width:98px;height:98px;border-radius:50%;z-index:24;padding:0;\n  background:linear-gradient(#ff9b3d,#f26a00);border:5px solid #fff;box-shadow:0 7px 0 #c95300,0 16px 26px -8px rgba(120,40,0,.55);\n  display:grid;place-items:center;touch-action:manipulation;transition:transform .1s}\n.dmic::after{content:\"\";position:absolute;inset:-12px;border-radius:50%;border:4px solid rgba(255,170,80,.8);animation:tglow 2.4s ease-out infinite;pointer-events:none}\n.dmic svg{width:48px;height:48px;pointer-events:none}\n.dmic:active{transform:translateY(5px) scale(.96)}\n.dmic.pulse{animation:pulse .5s ease-in-out 3}\n#home.is-egg .dmic{display:none}\n.home-dino .mood-bubble{display:none}\n/* Dino's tap reactions */\n.dino[data-act=spin] .dimg{animation:dspin .8s cubic-bezier(.3,.1,.3,1) 1}\n@keyframes dspin{0%{transform:rotateY(0)}100%{transform:rotateY(360deg)}}\n.dino[data-act=wiggle] .dimg{animation:dwig .14s ease-in-out 8 alternate}\n@keyframes dwig{from{transform:rotate(-7deg) scale(1.02,.98)}to{transform:rotate(7deg) scale(.98,1.02)}}\n.dino[data-act=squish] .dimg{animation:dsq .5s cubic-bezier(.3,1.6,.5,1) 1}\n@keyframes dsq{0%{transform:scale(1)}30%{transform:scale(1.18,.78)}60%{transform:scale(.9,1.12)}100%{transform:scale(1)}}\n/* decorations: pictures placed into the home picture */\n.decoL{position:absolute;inset:0;pointer-events:none}\n.decoL img{position:absolute;transform:translateX(-50%);transform-origin:50% 100%;display:none}\n.decoL img.on{display:block;animation:dpop .5s cubic-bezier(.3,1.6,.5,1)}\n@keyframes dpop{from{transform:translateX(-50%) scale(.2);opacity:0}}\n.decoL img.dk-kite.on{animation:dpop .5s cubic-bezier(.3,1.6,.5,1),kfly 4s ease-in-out .5s infinite}\n@keyframes kfly{50%{transform:translateX(-50%) translate(10px,-10px) rotate(5deg)}}\n.decoL img.dk-swing.on{animation:dpop .5s cubic-bezier(.3,1.6,.5,1),sw 3.2s ease-in-out .5s infinite;transform-origin:50% 0}\n@keyframes sw{0%,100%{transform:translateX(-50%) rotate(5deg)}50%{transform:translateX(-50%) rotate(-5deg)}}\n.decoL svg.dk-lights{position:absolute;left:0;top:0;width:1280px;height:600px;display:none;overflow:visible}\n.decoL svg.dk-lights.on{display:block;animation:lfade .8s ease-out}\n@keyframes lfade{from{opacity:0}}\n.dk-lights .tw{animation:twk 2.6s ease-in-out infinite;transform-box:fill-box;transform-origin:center}\n@keyframes twk{0%,100%{opacity:1}50%{opacity:.35;transform:scale(.7)}}\n.decoL img.dk-signpost{filter:none}\n/* gadgets: things you can touch */\n.bub{position:absolute;border-radius:50%;pointer-events:auto;cursor:pointer;touch-action:manipulation;will-change:transform;\n  background:radial-gradient(circle at 30% 26%,rgba(255,255,255,.95) 0 6%,rgba(255,255,255,.35) 10%,rgba(255,255,255,0) 17%),\n    radial-gradient(circle at 70% 78%,rgba(255,255,255,.55) 0 4%,rgba(255,255,255,0) 9%),\n    radial-gradient(circle,rgba(255,255,255,0) 58%,rgba(255,255,255,.18) 74%,rgba(255,255,255,.55) 97%,rgba(255,255,255,.2) 100%);\n  box-shadow:0 0 12px rgba(255,255,255,.35)}\n.bub::before{content:\"\";position:absolute;inset:0;border-radius:50%;\n  background:conic-gradient(from var(--h),#ff9ad5,#ffe28a,#9dffb5,#8ad8ff,#c49bff,#ff9ad5);\n  -webkit-mask:radial-gradient(circle,transparent 66%,#000 84%,#000 96%,transparent 100%);mask:radial-gradient(circle,transparent 66%,#000 84%,#000 96%,transparent 100%);\n  opacity:.95;animation:bubhue 4s linear infinite}\n@keyframes bubhue{to{transform:rotate(360deg)}}\n.bub::after{content:\"\";position:absolute;inset:-14px;border-radius:50%} /* bigger target than it looks */\n.bub.pop{transition:transform .25s ease-out,opacity .25s;transform:scale(1.5)!important;opacity:0}\n.snowL{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:23;opacity:0;transition:opacity 1.2s}\n.snowL.on{opacity:1}\n.snowL i{position:absolute;top:-20px;border-radius:50%;background:radial-gradient(#fff 45%,rgba(255,255,255,0));animation:snowfall linear infinite,snowsway ease-in-out infinite alternate}\n@keyframes snowfall{to{top:620px}}\n@keyframes snowsway{from{transform:translateX(calc(var(--sw)*-1))}to{transform:translateX(var(--sw))}}\n.fwSky{position:absolute;inset:0;pointer-events:none;z-index:2;opacity:0;transition:opacity 1.2s;background:linear-gradient(180deg,rgba(14,12,60,.82),rgba(30,22,90,.6) 50%,rgba(40,30,100,.3) 80%,rgba(40,30,100,.15))}\n.fwSky.on{opacity:1}\n.fwC{position:absolute;left:0;top:0;width:1280px;height:600px;pointer-events:none;z-index:21}\n.held{position:absolute;right:78%;bottom:30%;width:58px;z-index:5;pointer-events:none;animation:dpop .4s cubic-bezier(.3,1.6,.5,1);transform-origin:20% 80%}\n.plane{position:absolute;width:120px;pointer-events:auto;cursor:pointer;z-index:22;offset-rotate:auto;touch-action:manipulation}\n.plane::after{content:\"\";position:absolute;inset:-20px}\n.talk-btn{position:relative;width:88px;height:88px;border-radius:50%;background:radial-gradient(circle at 50% 26%,#ffc46e 0%,#ff8a24 46%,#ee6400 100%);display:grid;place-items:center;border:3px solid rgba(255,255,255,.95);box-shadow:inset 0 2px 2px rgba(255,255,255,.55),inset 0 -4px 8px rgba(190,70,0,.4),0 6px 0 #d45a00,0 14px 24px -8px rgba(200,80,0,.55);transition:transform .15s,box-shadow .15s}\n.talk-btn::before{content:\"\";position:absolute;left:18%;right:18%;top:9%;height:28%;border-radius:50%;background:linear-gradient(rgba(255,255,255,.55),rgba(255,255,255,0));pointer-events:none}\n.talk-btn::after{content:\"\";position:absolute;inset:-9px;border-radius:50%;border:2px solid rgba(255,150,60,.6);animation:tglow 2.6s ease-out infinite;pointer-events:none}\n@keyframes tglow{0%{opacity:.85;transform:scale(1)}100%{opacity:0;transform:scale(1.25)}}\n.talk-btn:active{transform:translateY(4px);box-shadow:inset 0 2px 2px rgba(255,255,255,.55),0 2px 0 #d45a00}\n.talk-btn .vcam,.talk-btn .vhand{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:40px;height:40px;filter:drop-shadow(0 1px 1px rgba(150,50,0,.45))}\n.talk-btn .vhand{display:none}\n.is-egg .talk-btn .vcam{display:none}.is-egg .talk-btn .vhand{display:block}\n.talk-btn.pulse{animation:pulse 1s ease-in-out 3}\n@keyframes pulse{50%{transform:scale(1.07)}}\n\n/* sheet */\n.sheet-scrim{position:absolute;inset:0;z-index:29;background:rgba(30,26,60,.08)}\n.sheet-scrim[hidden]{display:none}\n.sheet{touch-action:none;position:absolute;left:0;right:0;bottom:0;height:268px;background:#fffaf0;border-radius:36px 36px 0 0;box-shadow:0 -10px 40px -10px rgba(30,30,60,.4);z-index:30;padding:18px 28px;display:flex;flex-direction:column;gap:14px;animation:up .35s cubic-bezier(.2,.9,.3,1.2)}\n@keyframes up{from{transform:translateY(100%)}}\n.sheet-top{display:flex;align-items:center;gap:12px;padding-top:6px}\n.sheet .grab{position:absolute;left:50%;top:10px;width:84px;height:8px;border-radius:9px;background:#e0d6bd;transform:translateX(-50%)}\n.sheet .grab::after{content:\"\";position:absolute;left:-60px;right:-60px;top:-14px;bottom:-14px}\n.sheet.dragging{transition:none!important;animation:none}\n.sheet.closing{transition:transform .25s ease-in}\n.sheet-top h3{display:none}\n.tabs{margin-left:0!important;gap:14px!important}\n.tabs button{width:70px;height:70px;padding:0!important;border-radius:50%!important;background:#f3ecda!important;display:grid;place-items:center;font-size:0!important;position:relative;transition:transform .15s}\n.tabs button img{width:60px;height:60px;object-fit:contain;filter:drop-shadow(0 3px 3px rgba(90,50,0,.25))}\n.tabs button[aria-selected=true]{background:#fff!important;box-shadow:0 0 0 5px var(--tang),0 6px 14px -4px rgba(200,90,0,.5);transform:scale(1.06)}\n.items{touch-action:pan-x}\n.item .nm,.item .st{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}\n.item{height:164px!important}\n.item .thumb{width:132px!important;height:132px!important}\n.item .thumb .pthumb{width:108px!important;height:108px!important}\n.item .thumb .othumb{width:130px!important;margin-top:60px!important}\n.item .tick{position:absolute;right:10px;top:10px;width:40px;height:40px;border-radius:50%;background:var(--tang);display:none;place-items:center;border:4px solid #fff;box-shadow:0 3px 6px rgba(200,90,0,.4)}\n.item .tick svg{width:22px;height:22px}\n.item.on .tick{display:grid}\n.sheet-top h3{margin:0;font-size:24px;font-weight:900}\n.tabs{display:flex;gap:8px;margin-left:14px}\n.tabs button{padding:8px 18px;border-radius:999px;background:#f0ead9;font-weight:900;font-size:16px}\n.tabs button[aria-selected=true]{background:var(--tang);color:#fff}\n.x{margin-left:auto;width:64px;height:64px;border-radius:50%;background:#fff;box-shadow:0 3px 0 #e2dccb;display:grid;place-items:center}\n.x svg{width:24px;height:24px}\n.items{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(138px,1fr);gap:14px;overflow-x:auto;overflow-y:hidden;padding:4px 4px 10px;scroll-snap-type:x proximity;scrollbar-width:thin}\n.items .item{scroll-snap-align:start}\n.item{background:#fff;border-radius:24px;height:200px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;box-shadow:0 5px 0 #ece4cf;position:relative;padding:8px}\n.item .thumb{width:110px;height:110px;border-radius:50%;background:#fff3d6;display:grid;place-items:center;overflow:hidden}\n.item .thumb .dino{width:120px;margin-top:40px}\n.item .thumb>svg{width:70px;height:70px}\n.item .thumb .pthumb{width:84px;height:84px;object-fit:contain}\n.item .thumb .othumb{width:96px;height:auto;margin-top:46px}\n.item .nm{font-size:15px;font-weight:900;text-align:center;line-height:1.2}\n.item .st{font-size:12px;font-weight:700;color:var(--ink-soft)}\n.item.on{box-shadow:0 0 0 4px var(--tang),0 5px 0 #ece4cf}\n.item.on .st{color:var(--tang-deep)}\n.item.locked .thumb{filter:grayscale(1) brightness(1.1);opacity:.5}\n.item .lock{position:absolute;top:58px;width:44px;height:44px;border-radius:50%;background:var(--ink);display:grid;place-items:center}\n.item .lock svg{width:22px;height:22px}\n\n/* free time used up: turn off the light, Dino asleep, the Dino Live card */\n.lightcard{position:absolute;left:50%;top:-150px;width:330px;margin-left:-165px;z-index:37;transform-origin:50% 0;transform:translateY(-105%);transition:transform .5s cubic-bezier(.2,1.3,.4,1);cursor:pointer}\n.lightcard.in{transform:none;animation:lampSwing 3s ease-in-out .5s infinite}\n.lightcard.out{animation:none;transform:translateY(-105%);transition:transform .35s ease-in}\n@keyframes lampSwing{0%,100%{transform:rotate(0)}25%{transform:rotate(2.2deg)}75%{transform:rotate(-2.2deg)}}\n.lightcard img{display:block;width:330px;filter:drop-shadow(0 18px 24px rgba(0,0,0,.35))}\n.lightcard .glow{position:absolute;left:50%;top:350px;width:520px;height:400px;margin-left:-260px;background:radial-gradient(ellipse at 50% 35%,rgba(255,214,120,.55),rgba(255,214,120,0) 65%);pointer-events:none;transition:opacity .25s}\n.lightcard>img{position:relative}\n.lightcard .unlit{position:absolute;inset:0;opacity:0;transition:opacity .08s}\n.lightcard.off .unlit{opacity:1}.lightcard.off .glow{opacity:0}\n.lightcard .tap{position:absolute;left:204px;top:514px;width:60px;height:60px;border-radius:50%;pointer-events:none}\n.lightcard .tap::before,.lightcard .tap::after{content:\"\";position:absolute;inset:0;border-radius:50%;border:3px solid rgba(255,230,150,.95);box-shadow:0 0 14px rgba(255,214,120,.9);animation:tapRing 1.3s ease-out infinite}\n.lightcard .tap::after{animation-delay:.65s}\n@keyframes tapRing{0%{transform:scale(.35);opacity:1}100%{transform:scale(1.5);opacity:0}}\n.lightcard.off .tap{display:none}\n.lightcard img{transition:transform .12s ease-out}.lightcard.tug img{transform:translateY(10px)}\n.dark{position:absolute;inset:0;z-index:36;background:#0b1233;opacity:0;pointer-events:none;transition:opacity .45s ease}\n.dark.on{transition:opacity .18s ease-out}\n.dark.dim{opacity:.82}\n.dark.on{opacity:1}\n.nightz{position:absolute;inset:0;z-index:38;background:radial-gradient(ellipse at 50% 40%,#1f2f6e 0%,#121a45 65%,#0b1233 100%);overflow:hidden}\n.nightz .star{position:absolute;color:#ffd84d;font-size:26px;animation:twk 2.4s ease-in-out infinite}\n@keyframes twk{0%,100%{opacity:.35;transform:scale(.85)}50%{opacity:1;transform:scale(1.1)}}\n.nightz .sleepimg{position:absolute;left:340px;top:0;width:600px;height:600px;object-fit:cover;-webkit-mask-image:radial-gradient(circle at 50% 50%,#000 52%,transparent 70%);mask-image:radial-gradient(circle at 50% 50%,#000 52%,transparent 70%);transform-origin:50% 0;transition:transform .7s cubic-bezier(.4,0,.2,1);cursor:pointer}\n@keyframes sleepIn{from{opacity:0;transform:scale(.85)}to{opacity:1;transform:scale(1)}}\n.nightz .sleepimg.pop{animation:sleepIn .6s ease-out}\n.nightz.small .sleepimg{transform:translate(0,-10px) scale(.48)}\n.nightz .zz{position:absolute;font:800 34px var(--f-display);color:#dfe5ff;opacity:0;animation:zfloat 2.4s ease-out forwards;pointer-events:none}\n@keyframes zfloat{0%{opacity:0;transform:translateY(0) scale(.6)}20%{opacity:1}100%{opacity:0;transform:translateY(-90px) scale(1.2)}}\n.paycard{position:absolute;left:0;right:0;bottom:0;height:300px;transform:translateY(110%);transition:transform .7s cubic-bezier(.2,.8,.2,1) .15s;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding:0 70px 34px;text-align:center;z-index:1}\n.paycard::before{content:\"\";position:absolute;inset:80px 0 0;background:#fff;z-index:-1}\n.paycard::after{content:\"\";position:absolute;left:-40px;right:-40px;top:20px;height:140px;z-index:-1;background:radial-gradient(circle at 8% 100%,#fff 90px,transparent 91px),radial-gradient(circle at 24% 80%,#fff 110px,transparent 111px),radial-gradient(circle at 44% 100%,#fff 100px,transparent 101px),radial-gradient(circle at 64% 75%,#fff 120px,transparent 121px),radial-gradient(circle at 82% 95%,#fff 100px,transparent 101px),radial-gradient(circle at 97% 85%,#fff 90px,transparent 91px)}\n.nightz.small .paycard{transform:none}\n.paycard h3{margin:0 0 10px;font:800 28px/1.25 var(--f-display);color:#1d1b4f}\n.paycard p{margin:0 0 26px;color:#6b6f86;font-size:17px}\n.paycard .btns{display:flex;gap:28px;width:100%}\n.paycard button{flex:1;border-radius:40px;padding:20px;font:800 20px/1 inherit}\n.paycard .b2{background:#fff;color:#ff7a1a;box-shadow:inset 0 0 0 3px #ff7a1a}\n.paycard .b1{background:#ff7a1a;color:#fff}\n/* parent gate + panel */\n.gate{position:absolute;inset:0;z-index:40;background:radial-gradient(circle at 30% 40%,#7d6bff,#5a48e6 70%);animation:gateIn .25s ease-out}\n@keyframes gateIn{from{opacity:0}}\n.gate-card{position:absolute;inset:0;display:grid;grid-template-columns:1fr 1fr;align-items:center;padding:0 60px}\n.gate-left{display:flex;flex-direction:column;align-items:center;gap:10px;color:#fff;text-align:center}\n.gate-dino{height:210px;width:auto;filter:drop-shadow(0 10px 10px rgba(30,20,90,.35))}\n.gate-left h3{margin:6px 0 0;font:900 42px/1.1 var(--f-zh);color:#fff}\n.gate-ask{margin:0;font:700 24px/1.3 var(--f-zh);color:#fff;opacity:.92}\n.gate-dots{display:flex;gap:26px;margin-top:22px}\n.gate-dots i{width:78px;height:64px;border-bottom:5px solid #fff;font:800 50px/64px var(--f-display);font-style:normal;color:#fff;text-align:center}\n.gate-keys{display:grid;grid-template-columns:repeat(3,112px);gap:22px 34px;justify-content:center}\n.gate-keys button{width:112px;height:112px;border-radius:50%;background:rgba(255,255,255,.2);font:800 50px/1 var(--f-display);color:#fff;touch-action:manipulation;transition:transform .08s,background .08s}\n.gate-keys button:active{transform:scale(.92);background:rgba(255,255,255,.38)}\n.gate-keys button[data-n=\"0\"]{grid-column:2}\n.gate-keys button.del{background:none;font-size:40px}\n.gate-card.shake .gate-dots{animation:gshake .4s}\n.gate-cancel{position:absolute;right:30px;top:26px;width:84px;height:84px;border-radius:50%;background:rgba(40,25,140,.55);display:grid;place-items:center}\n.gate-cancel svg{width:40px;height:40px}\n@keyframes gshake{20%,60%{transform:translateX(-10px)}40%,80%{transform:translateX(10px)}}\n.hold{display:none!important;position:relative;width:120px;height:120px;border-radius:50%;display:grid;place-items:center;touch-action:none}\n.hold svg.ring{position:absolute;inset:0;transform:rotate(-90deg)}\n.hold .core{width:92px;height:92px;border-radius:50%;background:var(--ink);color:#fff;display:grid;place-items:center;font-weight:900;font-size:16px}\n.parent{position:absolute;top:0;right:0;bottom:0;width:560px;background:#f7f8fc;z-index:45;box-shadow:-20px 0 50px -20px rgba(30,30,70,.5);display:flex;flex-direction:column;animation:slidein .35s cubic-bezier(.2,.9,.3,1)}\n@keyframes slidein{from{transform:translateX(100%)}}\n.p-head{display:flex;align-items:center;gap:12px;padding:20px 24px 12px}\n.p-head h3{margin:0;font-size:22px;font-weight:900}\n.p-head .sample{font-size:11px;font-weight:700;color:#8a5a00;background:#fff0c2;padding:3px 8px;border-radius:6px}\n.p-body{overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;touch-action:pan-y;padding:4px 24px 24px;display:flex;flex-direction:column;gap:14px}\n.p-card{background:#fff;border-radius:18px;padding:14px 16px;border:1px solid #e7e9f2}\n.p-kid{display:flex;align-items:center;gap:14px;width:100%;text-align:left}\n.p-chev{font:700 30px/1 var(--f-display);color:#b4b2c8;flex:none}\n.p-av{width:64px;height:64px;border-radius:50%;background:radial-gradient(circle at 50% 30%,#fff1d6,#ffcf94);box-shadow:0 0 0 3px #fff,0 0 0 5px #ffbe6a;overflow:hidden;flex:none}\n.p-av img{width:100%;height:auto;display:block}\n.p-kid-r{flex:1;display:flex;flex-direction:column;gap:6px}\n.p-kid-name{font:800 22px/1 var(--f-display);color:var(--ink)}\n.p-kid-meta{font-size:13px;color:var(--ink-soft);font-weight:700;display:flex;gap:4px;flex-wrap:wrap}\n.p-grow{display:flex;align-items:center;gap:6px}\n.p-grow img{width:28px;height:28px;object-fit:contain;filter:grayscale(1);opacity:.45}\n.p-grow img.on{filter:none;opacity:1}\n.p-gbar{width:18px;height:4px;border-radius:2px;background:#ffbe6a}\n.p-days{margin-left:6px;display:inline-flex;align-items:center;gap:4px;background:#ffeef1;color:#d9466a;font-size:12px;font-weight:900;padding:4px 9px;border-radius:99px}\n.p-days i{width:11px;height:10px;background:#ff5a7a;clip-path:path('M5.5 10S0 6.4 0 3.1A2.8 2.8 0 0 1 5.5 1.4A2.8 2.8 0 0 1 11 3.1C11 6.4 5.5 10 5.5 10z')}\n.p-edit{font-size:14px;font-weight:800;color:#2a5bb8;padding:8px 12px;border-radius:12px;background:#eef6ff}\n.p-live{background:linear-gradient(135deg,#fff7e8,#ffe9d6);border-color:#ffd7a8}\n.p-live.on{background:linear-gradient(135deg,#eafaf1,#d8f3e4);border-color:#a9e2c2}\n.p-live h4{color:#a25a00}.p-live.on h4{color:#1f7a4e}\n.p-live p{margin:0 0 8px;font-size:14.5px;line-height:1.45}\n.p-live .p-live-st{font-weight:800}\n.p-live .p-note{font-size:12px;color:var(--ink-soft);margin:8px 0 0}\n.p-btn1{background:linear-gradient(#ffb24a,#ff8a1a);color:#fff;font-size:16px;font-weight:900;padding:11px 20px;border-radius:14px;box-shadow:0 4px 0 #d96a00}\n.p-btn2{background:#eef1f8;color:var(--ink);font-size:14px;font-weight:800;padding:9px 16px;border-radius:12px}\n.p-done{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:8px}\n.p-done li{display:flex;justify-content:space-between;background:#f7f8fc;border-radius:12px;padding:9px 12px;font-size:14px}\n.p-done b{font-family:var(--f-display)}\n.p-mem{list-style:none;margin:0 0 10px;padding:0;display:flex;flex-direction:column;gap:6px}\n.p-mem li{display:flex;align-items:center;justify-content:space-between;gap:10px;background:#f7f8fc;border-radius:12px;padding:8px 8px 8px 12px;font-size:14px}\n.p-mem li.empty{color:var(--ink-soft)}\n.p-mem button{width:28px;height:28px;border-radius:50%;background:#fff;display:grid;place-items:center;flex:none}\n.p-mem button svg{width:12px;height:12px}\n.p-erase{color:#c0392b}\n.p-card h4{margin:0 0 10px;font-size:14px;color:var(--ink-soft);font-weight:700;letter-spacing:.04em}\n.p-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}\n.p-stat{background:#fff;border-radius:16px;padding:12px;border:1px solid #e7e9f2}\n.p-stat .v{font:800 30px/1 var(--f-display);color:var(--ink);font-variant-numeric:tabular-nums}\n.p-stat .v small{font-size:14px;font-family:var(--f-zh);color:var(--ink-soft);margin-left:2px}\n.p-stat .k{font-size:12.5px;color:var(--ink-soft);margin-top:4px;font-weight:700}\n.p-mood{display:flex;gap:12px;align-items:center}\n.p-mood .dino{width:64px;flex:none}\n.p-mood p{margin:0;font-size:14.5px;line-height:1.5}\n.bars{display:flex;align-items:flex-end;gap:12px;height:120px;padding-top:6px;border-bottom:1px solid #e7e9f2;position:relative}\n.bars .gl{position:absolute;left:0;right:0;border-top:1px dashed #e7e9f2;font-size:10px;color:#9a97b5}\n.bars .bar{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;gap:4px;position:relative;z-index:1}\n.bars .bar b{display:block;width:100%;max-width:34px;border-radius:8px 8px 3px 3px;background:#ffc98f}\n.bars .bar.today b{background:var(--tang)}\n.bars .bar span{font-size:11px;font-weight:700;color:var(--ink);font-variant-numeric:tabular-nums}\n.days-row{display:flex;gap:12px;margin-top:6px}\n.days-row span{flex:1;text-align:center;font-size:12px;color:var(--ink-soft);font-weight:700}\n.chips{display:flex;flex-wrap:wrap;gap:6px}\n.chips span{font:700 14px/1 var(--f-display);background:#eef6ff;color:#2a5bb8;padding:7px 11px;border-radius:99px}\n.tl{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:10px}\n.tl li{display:grid;grid-template-columns:56px 1fr;gap:10px;font-size:14px;line-height:1.45}\n.tl time{font:700 13px/1.6 var(--f-display);color:var(--ink-soft);font-variant-numeric:tabular-nums}\n.clips{display:flex;flex-direction:column;gap:8px}\n.clip{display:flex;align-items:center;gap:10px;background:#f4f1ff;border-radius:14px;padding:8px 12px;font-size:14px;text-align:left}\n.clip .pl{width:34px;height:34px;border-radius:50%;background:#7b5cff;display:grid;place-items:center;flex:none}\n.clip .pl svg{width:14px;height:14px}\n.clip .wave{flex:1;height:22px;background:repeating-linear-gradient(90deg,#c9bcff 0 3px,transparent 3px 6px);mask:linear-gradient(90deg,#000 0,#000 100%);border-radius:4px;opacity:.8}\n.clip em{font-style:normal;font-weight:700;color:var(--ink-soft);font-size:12px;font-variant-numeric:tabular-nums}\n\n/* ---------- TALK ---------- */\n.tbg{position:absolute;inset:0}\n.tbg svg{width:1280px;height:600px;display:block}\n#room>*{position:absolute}\n.tdwrap{position:absolute;left:260px;bottom:36px;width:280px;transform:translateX(-50%);z-index:5;transition-property:left;transition-timing-function:linear}\n.tdwrap.spin{animation:spin .7s ease-in-out}\n@keyframes spin{0%{transform:translateX(-50%) scaleX(1)}25%{transform:translateX(-50%) translateY(-30px) scaleX(0)}50%{transform:translateX(-50%) translateY(-40px) scaleX(-1)}75%{transform:translateX(-50%) translateY(-30px) scaleX(0)}100%{transform:translateX(-50%) scaleX(1)}}\n.tdwrap .tap{position:absolute;inset:0;cursor:pointer}\n.bubble{position:absolute;left:400px;top:46px;width:360px;background:rgba(255,255,255,.95);border-radius:30px;padding:18px 58px 16px 24px;box-shadow:0 10px 30px -12px rgba(30,30,80,.45);z-index:8;transition:opacity .25s,transform .25s;transform-origin:0 100%}\n.bubble::before{content:\"\";position:absolute;left:-14px;bottom:26px;border:14px solid transparent;border-right-color:rgba(255,255,255,.95);border-left:0}\n.bubble.hide{opacity:0;transform:scale(.85)}\n/* no speech bubbles on the stage (PRD 5.10). The transcript under the device is for testers only. */\n.stage .bubble,.stage .sbub,.stage .kidsay{display:none!important}\n.heard{align-self:stretch;width:100%;box-sizing:border-box;max-width:1280px;margin:8px auto 0;min-height:30px;padding:6px 16px;border-radius:14px;background:#f1f2f8;color:var(--ink);font:700 15px/1.3 var(--f-display);text-align:center}\n.heard b{color:var(--ink-soft);font-weight:800;margin-right:6px}\n.heard .kid{color:#7b5cff}\n.heard:empty::before{content:\"Transcript for testers: what Dino, a teacher or the pretend child says shows here. The child sees no text.\";color:var(--ink-soft);font-weight:600}\n.bubble .en{font:700 25px/1.25 var(--f-display);color:var(--ink);text-wrap:balance}\n.bubble .zh{font-size:15px;color:var(--ink-soft);margin-top:4px;font-weight:700}\n.bubble .spk{position:absolute;right:14px;top:16px;width:38px;height:38px;border-radius:50%;background:#eaf6ff;display:grid;place-items:center}\n.bubble .spk svg{width:22px;height:22px}\n.ctx-room .bubble{left:110px;top:22px;width:330px}\n.ctx-room .bubble::before{left:40px;bottom:-14px;border:14px solid transparent;border-top-color:rgba(255,255,255,.95);border-bottom:0}\n.ctx-room .bubble .en{font-size:21px}\n.ctx-tv .bubble{top:22px}\n.plan{position:absolute;inset:0;z-index:7;transition:opacity .35s;pointer-events:none}\n/* Dino's magic: a cloud puffs out of Dino and all his things circle round it; his pick stops at the front and comes forward big.\n   It runs only when Dino wants to suggest something (decided 3 Dec 2026). Rooms open only when the child says yes. */\n.magic{position:absolute;inset:0}\n.mcloud{position:absolute;left:820px;top:300px;width:300px;height:150px;transform:translate(-50%,-50%) scale(.2);opacity:0;transition:transform .55s cubic-bezier(.3,1.5,.5,1),opacity .4s,left .55s ease-out,top .55s ease-out}\n.mcloud i{position:absolute;border-radius:50%;background:radial-gradient(circle at 40% 35%,#fff,#f3ecff 60%,#e2d6ff);box-shadow:0 0 30px 8px rgba(255,255,255,.55)}\n.mcloud.on{opacity:.92;transform:translate(-50%,-50%) scale(1)}\n.mcloud.fade{opacity:.35}\n.orb{position:absolute;left:0;top:0;width:120px;height:120px;margin:-60px 0 0 -60px;border-radius:50%;background:radial-gradient(circle at 50% 40%,#fffdf5,#fff1c9 62%,#ffd98a);box-shadow:0 0 0 4px rgba(255,255,255,.9),0 12px 22px -8px rgba(60,30,0,.45);display:grid;place-items:center;opacity:0;cursor:pointer;pointer-events:auto}\n.orb img{width:84px;height:84px;object-fit:contain;filter:drop-shadow(0 5px 4px rgba(0,0,0,.25))}\n.orb .lb{position:absolute;top:100%;margin-top:6px;left:50%;transform:translateX(-50%);background:rgba(255,255,255,.95);border-radius:99px;padding:3px 12px;font-size:15px;font-weight:900;white-space:nowrap;box-shadow:0 3px 0 rgba(0,0,0,.12);opacity:0;transition:opacity .3s}\n.orb .tick{position:absolute;right:-4px;top:-4px;width:34px;height:34px}.orb .tick svg{width:100%;height:100%}\n.orb.done{filter:saturate(.45)}\n.orb.dim{filter:saturate(.35) brightness(.9);opacity:.55!important}\n.orb.big{transition:left .5s cubic-bezier(.3,1.4,.5,1),top .5s cubic-bezier(.3,1.4,.5,1),transform .5s cubic-bezier(.3,1.4,.5,1);box-shadow:0 0 0 5px #ffc94d,0 0 40px 14px rgba(255,210,90,.8),0 16px 26px -8px rgba(60,30,0,.5)}\n.orb.big .lb{opacity:1;background:var(--tang);color:#fff;font-size:18px}\n.orb.big img{animation:hop2 1.3s ease-in-out infinite}\n/* while Dino offers the two choices, the room's own buttons step back */\n.choosing #room button{opacity:0;pointer-events:none;transition:opacity .3s}\n.plan.hide{opacity:0}\n.plan.hide .sobj{pointer-events:none}\n.plan-h2{position:absolute;left:1065px;top:88px;transform:translateX(-50%);color:#fff;font-size:17px;font-weight:900;text-shadow:0 1px 6px rgba(0,0,0,.45);white-space:nowrap;pointer-events:none}\n.shelf{position:absolute;left:880px;top:118px;width:370px;height:460px;overflow-y:auto;overflow-x:hidden;display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:auto;gap:0 10px;padding:26px 4px 20px;pointer-events:auto;scrollbar-width:none;-webkit-mask:linear-gradient(transparent,#000 5%,#000 84%,rgba(0,0,0,.35));mask:linear-gradient(transparent,#000 5%,#000 84%,rgba(0,0,0,.35))}\n.shelf-hint{position:absolute;left:1065px;top:566px;transform:translateX(-50%);width:34px;height:20px;pointer-events:none;animation:ar 1.2s ease-in-out infinite}\n.shelf-hint::before{content:\"\";position:absolute;inset:0;border:solid #fff;border-width:0 4px 4px 0;width:14px;height:14px;transform:rotate(45deg);left:8px;top:-6px;filter:drop-shadow(0 1px 2px rgba(0,0,0,.5))}\n.shelf::-webkit-scrollbar{display:none}\n.shelf .more{grid-column:1/-1;height:30px;margin:6px 0 0}\n.shelf .sobj{height:170px;--s:96px}\n.shelf .sobj img{margin-bottom:24px}\n.shelf .ped{width:128px;height:40px;bottom:26px}\n.shelf .spacer{grid-column:1/-1;height:40px}\n.ped{position:absolute;left:50%;bottom:30px;width:150px;height:46px;transform:translateX(-50%);border-radius:50%;background:radial-gradient(ellipse at 50% 35%,#fff7dc 0 28%,#ffd98a 52%,#e8a94c 70%,#b9783a 72%,#8a5428 100%);box-shadow:0 0 30px 6px rgba(255,220,130,.45),0 10px 14px -6px rgba(60,30,10,.5);z-index:-1}\n.num{position:absolute;left:14px;top:8px;width:28px;height:28px;border-radius:50%;background:var(--c);color:#fff;font:800 16px/28px var(--f-display);text-align:center;box-shadow:0 3px 0 rgba(0,0,0,.2);z-index:2}\n.sobj{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding-bottom:4px;pointer-events:auto;animation:sobjin .5s cubic-bezier(.3,1.5,.5,1) backwards;isolation:isolate;--s:118px}\n.sobj:nth-child(2){animation-delay:.06s}.sobj:nth-child(3){animation-delay:.12s}.sobj:nth-child(4){animation-delay:.18s}.sobj:nth-child(5){animation-delay:.24s}.sobj:nth-child(6){animation-delay:.3s}\n@keyframes sobjin{from{opacity:0;transform:translateY(30px) scale(.6)}}\n.sobj img{width:var(--s);height:var(--s);margin-bottom:26px;object-fit:contain;filter:drop-shadow(0 12px 8px rgba(0,0,0,.32));transition:transform .2s}\n.sobj:active img{transform:scale(.94)}\n.sobj::before{content:\"\";position:absolute;left:50%;bottom:20px;width:180px;height:70px;transform:translateX(-50%);border-radius:50%;background:radial-gradient(closest-side,rgba(255,232,150,.75),rgba(255,220,120,0));animation:glowp 1.8s ease-in-out infinite;z-index:-2}\n.sobj .lb{position:absolute;bottom:0;background:rgba(255,255,255,.95);border-radius:99px;padding:4px 13px;font-size:15px;font-weight:900;white-space:nowrap;box-shadow:0 3px 0 rgba(0,0,0,.12)}\n.sobj.rec img{animation:hop2 1.1s ease-in-out infinite}\n.sobj.rec .lb{background:var(--tang);color:#fff}\n@keyframes hop2{0%,100%{transform:translateY(0)}40%{transform:translateY(-22px)}60%{transform:translateY(-22px) rotate(4deg)}}\n.sobj .arrow{position:absolute;top:-6px;left:50%;transform:translateX(-50%);width:0;height:0;border:14px solid transparent;border-top:20px solid var(--tang);animation:ar 1s ease-in-out infinite}\n@keyframes ar{50%{transform:translate(-50%,8px)}}\n.sobj.done img{filter:saturate(.55) brightness(.97) drop-shadow(0 12px 8px rgba(0,0,0,.25))}\n.sobj.done::before{opacity:.25;animation:none}\n.sobj .dstar{position:absolute;right:14px;top:8px;width:44px;height:44px;filter:drop-shadow(0 3px 2px rgba(0,0,0,.25))}\n.sobj .dstar svg{width:100%;height:100%}\n.shelf .more,.more-lb{position:relative;color:#fff;font-size:14px;font-weight:900;text-shadow:0 1px 4px rgba(0,0,0,.55);white-space:nowrap}\n.plan-h{display:flex;align-items:center;gap:8px;font-size:17px;font-weight:900;color:#fff;background:rgba(43,35,80,.5);border-radius:99px;padding:6px 16px 6px 8px;width:max-content;margin-bottom:12px;backdrop-filter:blur(6px)}\n.plan-h .dino{width:34px;height:34px;overflow:hidden;border-radius:50%;background:#fff3c4}\n.plan-h .dino svg{width:46px;margin:-2px 0 0 -6px}\n.cards{display:grid;grid-template-columns:1fr 1fr;gap:12px 14px;max-height:446px;overflow-y:auto;overflow-x:hidden;padding:14px 12px 16px;margin:-14px -12px 0;scrollbar-width:none;-webkit-mask:linear-gradient(#000 88%,transparent);mask:linear-gradient(#000 88%,transparent)}\n.cards::-webkit-scrollbar{display:none}\n.more{grid-column:1/-1;font-size:15px;font-weight:900;color:#fff;text-shadow:0 1px 4px rgba(0,0,0,.4);display:flex;align-items:center;gap:8px;margin-top:2px}\n.more::before,.more::after{content:\"\";flex:1;height:2px;background:rgba(255,255,255,.6);border-radius:2px}\n.pcard{position:relative;height:142px;border-radius:30px;background:#fff;box-shadow:0 7px 0 var(--cs),0 16px 30px -14px rgba(30,30,80,.5);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;transition:transform .15s}\n.pcard:active{transform:translateY(4px)}\n.pcard .ppic{width:82px;height:82px;border-radius:50%;background:var(--cbg);display:grid;place-items:center}\n.pcard .ppic svg{width:76px;height:76px}\n.pcard .ppic img{width:80px;height:80px;object-fit:contain;filter:drop-shadow(0 4px 4px rgba(0,0,0,.18))}\n.roomchip span.ic img{width:30px;height:30px;object-fit:contain}\n.pcard .pl{font-size:18px;font-weight:900;margin-top:4px}\n.pcard .pen{font:700 14px/1 var(--f-display);color:var(--ink-soft)}\n.pcard .pnum{position:absolute;left:10px;top:10px;width:28px;height:28px;border-radius:50%;background:var(--c);color:#fff;font:800 16px/28px var(--f-display);text-align:center}\n.pcard .pdone{position:absolute;right:8px;top:6px;width:52px;height:52px;display:none;filter:drop-shadow(0 3px 2px rgba(0,0,0,.2))}\n.pcard.done .pdone{display:block;animation:stamp .4s cubic-bezier(.3,1.6,.5,1)}\n.pcard.done .ppic{filter:saturate(.6);opacity:.75}\n@keyframes stamp{from{transform:scale(2.4) rotate(-30deg);opacity:0}}\n.pcard .prec{position:absolute;top:-12px;left:50%;transform:translateX(-50%);background:var(--tang);color:#fff;font-size:13px;font-weight:900;padding:4px 12px;border-radius:99px;white-space:nowrap;display:none}\n.pcard.rec{animation:recbob 1.2s ease-in-out infinite;box-shadow:0 0 0 5px #fff,0 0 0 10px var(--c),0 7px 0 10px var(--cs)}\n.pcard.rec .prec{display:block}\n@keyframes recbob{50%{transform:translateY(-6px)}}\n.pcard[data-room=game] .pnum{background:#ffb020}\n.mic{position:absolute;left:28px;bottom:26px;width:100px;height:100px;border-radius:999px;border:5px solid #fff;background:linear-gradient(#ff9b3d,#f26a00);box-shadow:0 7px 0 #c95300,0 18px 26px -8px rgba(120,40,0,.55);display:grid;place-items:center;z-index:9;transition:transform .12s;touch-action:manipulation}\n.mic .glyph{display:grid;place-items:center}\n.mic:active{transform:translateY(4px)}\n.mic svg{width:44px;height:44px}\n.mic-lbl{display:none;position:absolute;left:615px;bottom:18px;transform:translateX(-50%);background:rgba(90,60,40,.6);color:#fff;font-size:15px;font-weight:900;padding:5px 14px;border-radius:99px;z-index:9;white-space:nowrap}\n.mic .ring{position:absolute;inset:0;border-radius:inherit;border:4px solid #8f7bff;opacity:0}\n.mic.on{background:radial-gradient(circle at 50% 28%,#b9a8ff 0%,#8f7bff 45%,#5b62f0 100%);box-shadow:inset 0 3px 3px rgba(255,255,255,.6),inset 0 -7px 12px rgba(40,30,140,.4),0 7px 0 #4a46c8,0 18px 26px -8px rgba(40,30,120,.55)}\n.mic.on svg path,.mic.on svg rect{fill:#fff;stroke:#fff}\n.mic.on .ring{animation:ring 1.2s ease-out infinite}\n.mic.on .ring:nth-child(2){animation-delay:.4s}\n@keyframes ring{from{transform:scale(1);opacity:.9}to{transform:scale(1.5);opacity:0}}\n.waves{display:none;gap:5px;align-items:center;height:40px}\n.mic.on .waves{display:flex}\n.mic.on .glyph{display:none}\n.waves i{width:7px;border-radius:9px;background:#fff;animation:wv .5s ease-in-out infinite alternate}\n.waves i:nth-child(2){animation-delay:.1s}.waves i:nth-child(3){animation-delay:.2s}.waves i:nth-child(4){animation-delay:.3s}.waves i:nth-child(5){animation-delay:.15s}\n@keyframes wv{from{height:8px}to{height:36px}}\n.ctx-room .mic{left:28px;bottom:26px;width:96px;height:96px}\n.ctx-room .mic svg{width:40px;height:40px}\n.ctx-room .mic-lbl{display:none}\n.ctx-room .waves{gap:3px}.ctx-room .waves i{width:5px}\n.kidsay{position:absolute;z-index:9;left:136px;bottom:44px;display:flex;align-items:center;gap:8px;background:#7b5cff;color:#fff;font:700 20px/1 var(--f-display);padding:8px 18px 8px 8px;border-radius:99px;animation:pop .3s cubic-bezier(.3,1.6,.5,1)}\n.kidsay .av{width:38px;height:38px;border-radius:50%;overflow:hidden;background:#ffe2c7}\n.kidsay .av svg{width:100%;height:100%}\n.ctx-room .kidsay{left:132px;bottom:44px}\n@keyframes pop{from{transform:scale(.4);opacity:0}}\n.tbtn{position:absolute;z-index:9;width:70px;height:70px;border-radius:50%;background:rgba(255,255,255,.95);box-shadow:0 5px 0 rgba(0,0,0,.15);display:grid;place-items:center;top:22px;left:22px}\n.tbtn svg{width:36px;height:36px}\n.roomchip{position:absolute;z-index:9;top:28px;left:50%;transform:translateX(-50%);display:flex;align-items:center;gap:8px;background:rgba(255,255,255,.92);padding:7px 18px 7px 8px;border-radius:99px;font-size:18px;font-weight:900;box-shadow:0 4px 0 rgba(0,0,0,.1)}\n.roomchip span.ic{width:38px;height:38px;border-radius:50%;display:grid;place-items:center}\n.roomchip span.ic svg{width:28px;height:28px}\n.roomchip small{font:700 14px/1 var(--f-display);color:var(--ink-soft)}\n.iris{position:absolute;inset:0;z-index:50;pointer-events:none;clip-path:circle(0px at 50% 50%);transition:clip-path .45s cubic-bezier(.6,0,.4,1)}\n.flash{position:absolute;inset:0;z-index:51;background:#fff;opacity:0;pointer-events:none;transition:opacity .2s}\n\n/* music room */\n.deck{left:420px;top:128px;width:330px;height:440px}\n.deck-box{position:absolute;left:0;top:0;width:330px;height:300px;border-radius:30px;background:linear-gradient(#e0a16a,#b9763f);box-shadow:inset 0 -10px 0 rgba(0,0,0,.12),0 14px 24px -10px rgba(0,0,0,.5)}\n.deck-legs{position:absolute;left:40px;right:40px;top:290px;height:150px;background:linear-gradient(90deg,#7c4a26 0 20px,transparent 20px calc(100% - 20px),#7c4a26 calc(100% - 20px));}\n.deck-legs::before{content:\"\";position:absolute;left:-20px;right:-20px;top:0;height:16px;background:#8c5630;border-radius:6px}\n.record{position:absolute;left:26px;top:26px;width:248px;height:248px;border-radius:50%;background:repeating-radial-gradient(circle,#2b2440 0 3px,#3a3156 3px 5px);box-shadow:0 0 0 8px #1f1a30;cursor:pointer}\n.record .label{position:absolute;inset:62px;border-radius:50%;overflow:hidden;background:#bfe9ff}\n.record .label svg{width:100%;height:100%}\n.record .hole{position:absolute;left:50%;top:50%;width:12px;height:12px;margin:-6px;border-radius:50%;background:#e0a16a}\n.record.spin{animation:rot 2.6s linear infinite}\n@keyframes rot{to{transform:rotate(360deg)}}\n.arm{position:absolute;left:270px;top:18px;width:24px;height:200px;transform-origin:12px 12px;transform:rotate(-30deg);transition:transform .9s cubic-bezier(.5,0,.3,1.2)}\n.arm.on{transform:rotate(14deg)}\n.arm::before{content:\"\";position:absolute;left:0;top:0;width:24px;height:24px;border-radius:50%;background:#ffd21f;box-shadow:0 0 0 5px #e9b200}\n.arm i{position:absolute;left:9px;top:12px;width:7px;height:160px;background:#ffd21f;border-radius:4px}\n.arm b{position:absolute;left:-2px;top:166px;width:28px;height:36px;border-radius:8px;background:#ff8a3c}\n.deck-knob{position:absolute;bottom:14px;width:26px;height:26px;border-radius:50%;background:#fff3c4;box-shadow:0 3px 0 #a86a35}\n.notes-fx i{position:absolute;font:800 34px/1 var(--f-display);color:#fff;opacity:0;animation:note 2.4s ease-out infinite;text-shadow:0 2px 6px rgba(80,0,120,.4)}\n@keyframes note{0%{opacity:0;transform:translate(0,0) rotate(0)}20%{opacity:1}100%{opacity:0;transform:translate(var(--dx),-180px) rotate(var(--r))}}\n.notes-fx{left:0;top:0;width:1280px;height:600px;pointer-events:none;display:none}\n.playing .notes-fx{display:block}\n/* the songs are records standing on the wall shelf, each with its cover as the label.\n   Dino's pick: the row flashes past and stops; the chosen record comes down onto the player. */\n.rack{left:898px;top:142px;width:284px;height:104px;overflow:hidden;z-index:3;-webkit-mask:linear-gradient(90deg,transparent,#000 9%,#000 91%,transparent);mask:linear-gradient(90deg,transparent,#000 9%,#000 91%,transparent)}\n.rack .strip{position:absolute;left:0;top:10px;display:flex;gap:10px;will-change:transform}\n.disc{position:relative;width:90px;height:90px;flex:none;filter:drop-shadow(0 7px 4px rgba(40,10,60,.5))}\n.disc .v{position:absolute;inset:0;width:100%;height:100%;display:block}\n.disc .c{position:absolute;left:27%;top:27%;width:46%;height:46%;border-radius:50%;object-fit:cover;background:#e9dfc8}\n/* the pick light: a soft gold halo with a thin shimmering ring, and a beam of light from above. No hard outline. */\n.rlens{left:978px;top:135px;width:124px;height:124px;border-radius:50%;pointer-events:none;z-index:4;transition:opacity .45s;\n  background:radial-gradient(circle,rgba(255,244,205,0) 58%,rgba(255,226,150,.38) 68%,rgba(255,214,120,0) 76%);box-shadow:0 0 34px 10px rgba(255,214,120,.45)}\n.rlens::before{content:\"\";position:absolute;inset:8px;border-radius:50%;padding:3px;background:conic-gradient(from 0deg,#fff6d8,#f2b84b,#fff6d8,#e39a2e,#fff6d8);\n  -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;animation:rot 3.2s linear infinite}\n.rlens::after{content:\"\";position:absolute;left:50%;top:-177px;width:150px;height:237px;margin-left:-75px;pointer-events:none;\n  background:linear-gradient(rgba(255,240,190,.0),rgba(255,236,170,.20));clip-path:polygon(38% 0,62% 0,100% 100%,0 100%);filter:blur(6px)}\n.rlens.hit{animation:lenshit .5s ease-out}\n@keyframes lenshit{0%{transform:scale(1)}40%{transform:scale(1.2)}100%{transform:scale(1)}}\n.flydisc{z-index:8;pointer-events:none}\n.mgo{z-index:7;left:683px;top:310px;width:108px;height:108px;border-radius:50%;background:#3fae7a;box-shadow:0 7px 0 #2e8a5e;display:grid;place-items:center;animation:pop .35s cubic-bezier(.3,1.6,.5,1)}\n.mgo svg{width:54px;height:54px}\n.mu-play .mgo{display:none}\n.malt{z-index:7;left:1112px;top:286px;width:84px;height:84px;border-radius:50%;background:rgba(255,255,255,.95);box-shadow:0 6px 0 rgba(0,0,0,.14);display:grid;place-items:center}\n.malt svg{width:44px;height:44px}\n.mu-play .mic{opacity:.45}   /* quiet mode: the microphone is closed while the song plays */\n.deck3{left:556px;top:216px;width:368px;height:368px;z-index:3;filter:drop-shadow(0 18px 20px rgba(40,10,60,.45))}\n.deck3 .tt,.deck3 .arm3{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}\n/* the repaired player picture has a margin around it (the old one was cut off at the right corner): 720 px for the old 600 */\n.deck3 .tt{left:-6.667%;top:-6.667%;width:120%;height:120%;inset:auto;left:-6.667%;top:-6.667%}\n.recwrap{position:absolute;left:15.8%;top:6.8%;width:66.8%;height:66.8%;transform:scaleY(.86);cursor:pointer}\n.record3{width:100%;height:100%;position:relative;transition:opacity .2s}\n.record3 img{width:100%;height:100%;display:block}\n.record3 .label3{position:absolute;inset:33%;border-radius:50%;overflow:hidden}\n.record3 .label3 img{width:100%;height:100%;object-fit:cover;display:block}\n.record3.spin3{animation:rot 2.6s linear infinite}\n\n/* reading room: a shelf to choose from, then one full page */\n.bshelf{left:470px;top:84px;width:790px;height:500px;background:rgba(255,253,246,.94);border-radius:28px;box-shadow:0 20px 30px -14px rgba(60,20,0,.45);padding:14px 8px 0 18px;display:flex;flex-direction:column}\n.bshelf.look{left:440px;top:60px;width:840px;height:460px;background:none;box-shadow:none;padding:0;pointer-events:none;display:flex;flex-direction:column;gap:24px;justify-content:center;-webkit-mask:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent);mask:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent)}\n.bshelf.look .srow{overflow:hidden;height:186px;padding-top:4px}\n.bshelf.look .sbelt{display:flex;gap:18px;width:max-content;animation:sbelt 60s linear infinite}\n.bshelf.look .srow+.srow .sbelt{animation-direction:reverse;animation-duration:68s}\n.bshelf.look img{width:232px;height:174px;object-fit:cover;border-radius:16px;border:5px solid #fff;box-shadow:0 10px 18px -10px rgba(60,20,0,.5);background:#e9dfc8}\n@keyframes sbelt{to{transform:translateX(-50%)}}\n.pick{left:440px;top:130px;width:840px;height:300px;overflow:hidden;-webkit-mask:linear-gradient(90deg,transparent,#000 16%,#000 84%,transparent);mask:linear-gradient(90deg,transparent,#000 16%,#000 84%,transparent);transition:opacity .3s}\n.pick .strip{position:absolute;left:0;top:60px;display:flex;gap:20px;will-change:transform}\n.pick .strip img{width:240px;height:180px;border-radius:16px;object-fit:cover;background:#e9dfc8;box-shadow:0 8px 14px -6px rgba(60,20,0,.5);flex:none}\n.pklens{left:728px;top:172px;width:264px;height:204px;border-radius:24px;border:6px solid #fff;box-shadow:0 0 0 4px #3fae7a,0 0 34px 8px rgba(255,236,150,.9);pointer-events:none;z-index:4;transition:opacity .3s}\n.pkrays{left:860px;top:262px;width:0;height:0;z-index:3;pointer-events:none;opacity:0;transition:opacity .5s}\n.pkrays::before{content:\"\";position:absolute;left:-420px;top:-420px;width:840px;height:840px;border-radius:50%;background:repeating-conic-gradient(rgba(255,240,170,.75) 0 9deg,transparent 9deg 24deg);-webkit-mask:radial-gradient(circle,#000 20%,transparent 68%);mask:radial-gradient(circle,#000 20%,transparent 68%);animation:rot 16s linear infinite}\n.pkrays.on{opacity:1}\n.pkbig{left:600px;top:67px;width:520px;height:390px;border-radius:26px;overflow:hidden;z-index:5;background:#e9dfc8;border:8px solid #fff;box-shadow:0 22px 34px -14px rgba(60,20,0,.6);transform:scale(.3);opacity:0;transition:transform .5s cubic-bezier(.3,1.5,.5,1),opacity .25s}\n.pkbig.on{transform:scale(1);opacity:1}\n.pkbig img{width:100%;height:100%;object-fit:cover;display:block}\n.pkgo{z-index:7;left:805px;top:420px;width:110px;height:110px;border-radius:50%;background:#3fae7a;box-shadow:0 7px 0 #2e8a5e;display:grid;place-items:center;animation:pop .35s cubic-bezier(.3,1.6,.5,1)}\n.pkgo svg{width:54px;height:54px}\n.pkalt{z-index:7;left:1150px;top:220px;width:84px;height:84px;border-radius:50%;background:rgba(255,255,255,.95);box-shadow:0 6px 0 rgba(0,0,0,.14);display:grid;place-items:center;animation:pop .35s cubic-bezier(.3,1.6,.5,1)}\n.pkalt svg{width:44px;height:44px}\n/* the page x sits in the middle, sharp. Behind it y = the same picture stretched to the full width, blurred, at 60% over white: the picture seems to go on past its edges */\n.rbg{left:0;top:0;width:1280px;height:600px;overflow:hidden;background:#fff;opacity:0;transition:opacity .5s}\n.rbg.on{opacity:1}\n.rbg img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:blur(22px);transform:scale(1.12);opacity:0;transition:opacity 1.1s}\n.rbg img.on{opacity:.6}\n.reader{left:240px;top:0;width:800px;height:600px;background:#fff;overflow:hidden;box-shadow:0 0 46px rgba(40,30,20,.22);transition:transform .5s cubic-bezier(.3,1.1,.4,1),opacity .35s,border-radius .5s}\n.reader.in{transform:translate(220px,-38px) scale(.65);opacity:0;border-radius:26px}\n.rd-talk .reader{transform:translate(215px,0) scale(.7);border-radius:26px}\n.reader>img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;display:block}\n/* the page turn: a flat, soft peel that stays inside the page. A fold line travels from the right edge to the left.\n   Left of the line the old page is still there; right of it the next page shows; on the line the turned part lies folded back. */\n.rold{position:absolute;left:0;top:0;height:100%;overflow:hidden;z-index:2;background:#fff}\n.rold img{position:absolute;left:0;top:0;width:800px;height:600px;max-width:none}\n.rflap{position:absolute;top:0;height:100%;overflow:hidden;z-index:3;background:#fbf6ec;box-shadow:-10px 0 26px rgba(40,25,10,.28)}\n.rflap i{position:absolute;inset:0;background:linear-gradient(90deg,rgba(60,40,20,.06),rgba(255,255,255,.5) 40%,rgba(255,255,255,.2) 72%,rgba(60,40,20,.18))}\n.rcast{position:absolute;top:0;height:100%;width:90px;z-index:2;pointer-events:none;background:linear-gradient(90deg,rgba(40,25,10,.30),rgba(40,25,10,0))}\n.rnav{z-index:6;top:258px;width:84px;height:84px;border-radius:50%;background:rgba(255,255,255,.92);display:grid;place-items:center;box-shadow:0 6px 0 rgba(0,0,0,.14);transition:opacity .3s}\n.rnav svg{width:40px;height:40px}\n.rnav.prev{left:252px;width:64px;height:64px;top:268px;opacity:.85}.rnav.prev svg{width:30px;height:30px}.rnav.next{left:1118px}\n.rdots{z-index:6;left:240px;width:800px;bottom:10px;display:flex;justify-content:center;gap:8px;pointer-events:none;transition:opacity .3s}\n.rdots i{width:12px;height:12px;border-radius:50%;background:rgba(43,35,80,.25)}\n.rdots i.on{background:#3fae7a}\n.rd-talk .rnav,.rd-talk .rdots{opacity:0;pointer-events:none}\n.reading-on .roomchip{display:none}\n\n/* tv room */\n.sofa-back{left:40px;top:300px;width:600px;height:190px;border-radius:60px 60px 20px 20px;background:linear-gradient(#ff8f6b,#ea6a4a);box-shadow:inset 0 -14px 0 rgba(0,0,0,.08)}\n.sofa-front{left:30px;top:440px;width:620px;height:170px;z-index:6;pointer-events:none}\n.sofa-front .seat{position:absolute;left:30px;right:30px;top:0;height:70px;border-radius:30px;background:linear-gradient(#ffa184,#f47b5a)}\n.sofa-front .seat::after{content:\"\";position:absolute;left:50%;top:10px;bottom:10px;width:4px;background:rgba(0,0,0,.08)}\n.sofa-front .base{position:absolute;left:30px;right:30px;top:56px;height:60px;border-radius:0 0 26px 26px;background:#d65a3c}\n.sofa-front .armL,.sofa-front .armR{position:absolute;top:-60px;width:80px;height:180px;border-radius:40px;background:linear-gradient(#ff8f6b,#e0613f)}\n.sofa-front .armL{left:0}.sofa-front .armR{right:0}\n.pillow{left:430px;top:340px;width:120px;height:110px;z-index:4}\n.pillow svg{width:100%;height:100%}\n.pillow-lbl{left:420px;top:410px;width:140px;text-align:center;z-index:7;font-size:14px;font-weight:900;color:#fff;text-shadow:0 1px 3px rgba(0,0,0,.4)}\n.popcorn{left:330px;top:390px;width:80px;z-index:7}\n.tv{left:680px;top:96px;width:420px;height:330px}\n.tv .body{position:absolute;inset:0 0 50px 0;border-radius:40px;background:linear-gradient(#f0a35a,#d67a33);box-shadow:inset 0 -10px 0 rgba(0,0,0,.12),0 18px 30px -12px rgba(0,0,0,.6)}\n.tv .scr{position:absolute;left:24px;top:24px;right:24px;bottom:74px;border-radius:26px;overflow:hidden;background:#111;cursor:pointer}\n.tv .scr svg{width:100%;height:100%;display:block}\n.tv .ant{position:absolute;top:-60px;left:50%;width:120px;height:60px;transform:translateX(-50%)}\n.tv .legs{position:absolute;left:60px;right:60px;bottom:0;height:56px;background:linear-gradient(90deg,#7c4a26 0 18px,transparent 18px calc(100% - 18px),#7c4a26 calc(100% - 18px))}\n.tv .paused{position:absolute;inset:0;display:none;place-items:center;background:rgba(0,0,0,.35)}\n.tv .paused svg{width:80px;height:80px}\n.tv.is-paused .paused{display:grid}\n.sofa3{left:30px;top:286px;width:600px;height:auto;z-index:3;filter:drop-shadow(0 14px 14px rgba(0,0,0,.35))}\n.sofa3f{left:30px;top:286px;width:600px;height:309px;z-index:6;pointer-events:none;background:url(assets/v240/live/assets/p/sofa.png) 0 0/100% auto no-repeat;clip-path:inset(56% 0 0 0)}\n.pillow3{left:410px;top:352px;width:118px;z-index:4}\n.popcorn3{left:300px;top:418px;width:74px;z-index:7}\n.pillow-lbl{top:470px}\n.tv3{left:572px;top:14px;width:548px;height:548px}\n.tv3 .tvimg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;filter:drop-shadow(0 16px 18px rgba(0,0,0,.5))}\n.tv3 .scr{position:absolute;left:20%;top:31.5%;width:51.5%;height:46%;background:#111;cursor:pointer;z-index:1;border-radius:18px;overflow:hidden}\n.tv3 .scr img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}\n.tv3 .scr .snow{position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(255,255,255,.55) 0 2px,rgba(0,0,0,.25) 2px 4px);opacity:0;pointer-events:none}\n.tv3 .scr .go{position:absolute;left:50%;top:50%;width:92px;height:92px;margin:-46px 0 0 -46px;border-radius:50%;background:#3fae7a;box-shadow:0 5px 0 #2e8a5e;display:grid;place-items:center;animation:pop .35s cubic-bezier(.3,1.6,.5,1)}\n.tv3 .scr .go svg{width:48px;height:48px}\n.tv3 .scr .no{position:absolute;left:10px;top:10px;min-width:46px;height:46px;border-radius:23px;background:#ffd21f;color:#2b2350;font:800 28px/46px var(--f-display);text-align:center;box-shadow:0 3px 0 rgba(0,0,0,.25)}\n/* the series, in order: one picture per episode, numbered. Watched ones are ticked; today's one is lit. */\n.eplist{left:1136px;top:84px;width:128px;display:flex;flex-direction:column;gap:12px;z-index:5}\n.eplist button{position:relative;width:128px;height:76px;border-radius:16px;overflow:hidden;border:4px solid rgba(255,255,255,.55);background:#222;box-shadow:0 5px 0 rgba(0,0,0,.3);transition:transform .25s,border-color .25s,filter .25s;filter:brightness(.72)}\n.eplist button img{width:100%;height:100%;object-fit:cover;display:block}\n.eplist button b{position:absolute;left:4px;top:4px;min-width:30px;height:30px;border-radius:15px;background:#fff;color:#2b2350;font:800 19px/30px var(--f-display);text-align:center}\n.eplist button.seen::after{content:\"\";position:absolute;right:6px;bottom:6px;width:26px;height:26px;border-radius:50%;background:#3fae7a url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M6 12.5l4 4 8-9' fill='none' stroke='%23fff' stroke-width='3.4' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\") center/18px no-repeat}\n.eplist button.on{border-color:#ffd21f;transform:translateX(-14px) scale(1.14);filter:none;box-shadow:0 6px 0 rgba(0,0,0,.3),0 0 0 4px rgba(255,210,31,.35)}\n.eplist button.on b{background:#ffd21f}\n/* the cartoon has the stage: the lights go down in the same room, and the TV screen grows into one big screen.\n   Dino stays in the room, small, at the left edge. Nothing is cut off from the room, so it still feels like watching TV together. */\n.tvbg{left:0;top:0;width:1280px;height:600px;background:radial-gradient(ellipse at 62% 50%,rgba(20,14,40,.55),rgba(8,5,18,.86) 70%);opacity:0;transition:opacity .7s;z-index:7;pointer-events:none}\n.tvvid{left:270px;top:22px;width:988px;height:556px;z-index:8;background:#000;overflow:hidden;transform-origin:50% 50%;opacity:0;pointer-events:none;\n  transform:translate(59px,13px) scale(.285);border-radius:34px;transition:transform .7s cubic-bezier(.3,1.05,.4,1),opacity .3s;\n  box-shadow:0 0 0 9px #7a4a26,0 0 0 13px #4a2a14,0 0 90px 26px rgba(150,170,255,.30)}\n.tvvid video{width:100%;height:100%;display:block;object-fit:cover;background:#000}\n.tvvid .pz{position:absolute;inset:0;display:none;place-items:center;background:rgba(0,0,0,.28)}\n.tvvid .pz svg{width:120px;height:120px}\n.tv-on .tvbg{opacity:1}\n.tv-on .tvvid{opacity:1;pointer-events:auto;transform:none}\n.tv-on.tv-talk .tvvid{transform:translate(130px,0) scale(.72)}\n.tv-on.tv-talk .tvvid .pz{display:grid}\n.tv-on.tv-talk .tvbg{opacity:.75}\n.tv-on .roomchip{display:none}\n.msofa,.msofaf{left:-40px;top:290px;width:351px;height:181px;pointer-events:none;opacity:0;transition:opacity .5s}\n.msofa{z-index:8;background:url(assets/v240/live/assets/p/sofa.png) 0 0/100% auto no-repeat;filter:brightness(.82)}\n/* the sofa's right end tucks in behind the cartoon's frame */\n.msofaf{z-index:10;background:url(assets/v240/live/assets/p/sofa.png) 0 0/100% auto no-repeat;clip-path:inset(56% 56px 0 0);filter:brightness(.82)}\n.mpop{z-index:11;left:118px;top:367px;width:43px;pointer-events:none;opacity:0;transition:opacity .5s;filter:brightness(.9)}\n.tv-on:not(.tv-talk) .msofa,.tv-on:not(.tv-talk) .msofaf,.tv-on:not(.tv-talk) .mpop{opacity:1}\n.tv-on .tdwrap{z-index:9;filter:drop-shadow(0 0 22px rgba(150,170,255,.35))}\n.tv-play .mic{opacity:.45}   /* quiet mode: the microphone is closed while the cartoon plays */\n.tv3 .paused{position:absolute;inset:0;display:none;place-items:center;background:rgba(0,0,0,.35)}\n.tv3 .paused svg{width:70px;height:70px}\n.tv3.is-paused .paused{display:grid}\n.chan{left:1130px;width:120px;height:120px;border-radius:30px;overflow:hidden;border:5px solid rgba(255,255,255,.5);box-shadow:0 6px 0 rgba(0,0,0,.2)}\n.chan svg{width:100%;height:100%;display:block}\n.chan[aria-pressed=true]{border-color:#ffd21f}\n\n/* game room: a blanket tent. The games are stickers on the hung sheet; the sheet comes forward and becomes the game board. */\n.ctx-game .tdwrap{filter:none}\n.gshadow{left:0;top:0;width:0;height:0;z-index:4;pointer-events:none}\n/* Dino stands IN the tent: the tent's dim warm light on him, a glow from the sheet on his right side, a shadow under his feet */\n.ctx-game .dino .dimg{filter:brightness(.8) saturate(.92) sepia(.14) drop-shadow(10px 0 12px rgba(255,214,140,.5))}\n.ctx-game .tdwrap .shadow{opacity:1;background:radial-gradient(ellipse,rgba(14,8,22,.8),rgba(14,8,22,.38) 45%,rgba(14,8,22,0) 70%);filter:blur(3px)}\n.gsheet{left:498px;top:150px;width:400px;height:340px;z-index:3;overflow:hidden;border-radius:6px}\n.gstrip{position:absolute;left:0;top:100px;display:flex;gap:26px;align-items:center;will-change:transform}\n.gstk{width:124px;height:124px;flex:none;filter:drop-shadow(0 8px 6px rgba(60,30,10,.4));transition:opacity .3s}\n.gstk img{width:100%;height:100%;object-fit:contain;display:block}\n.gstk.soon{opacity:.5;filter:grayscale(.35) drop-shadow(0 6px 5px rgba(60,30,10,.3))}\n.gglow{left:588px;top:200px;width:220px;height:220px;z-index:2;border-radius:50%;pointer-events:none;opacity:0;transition:opacity .4s;background:radial-gradient(circle,rgba(255,236,160,.95),rgba(255,214,120,.5) 45%,rgba(255,214,120,0) 70%)}\n.gglow.on{opacity:1;animation:gpulse 1.6s ease-in-out infinite}\n@keyframes gpulse{50%{transform:scale(1.12)}}\n.ggo{z-index:7;left:650px;top:420px;width:96px;height:96px;border-radius:50%;background:#3fae7a;box-shadow:0 7px 0 #2e8a5e;display:grid;place-items:center;animation:pop .35s cubic-bezier(.3,1.6,.5,1)}\n.ggo svg{width:48px;height:48px}\n.galt{z-index:7;left:928px;top:282px;width:76px;height:76px;border-radius:50%;background:rgba(255,255,255,.95);box-shadow:0 6px 0 rgba(0,0,0,.14);display:grid;place-items:center;animation:pop .35s cubic-bezier(.3,1.6,.5,1)}\n.galt svg{width:40px;height:40px}\n.gdim{inset:0;background:rgba(14,10,30,.5);z-index:5;opacity:0;pointer-events:none;transition:opacity .6s}\n/* the board: the sheet, come forward. It starts exactly over the sheet on the wall and grows to most of the screen. */\n.gboard{left:236px;top:18px;width:1026px;height:564px;z-index:6;background:#fffaf0;border-radius:26px;overflow:hidden;transform-origin:0 0;\n  transform:translate(262px,132px) scale(0.3899,0.6028);opacity:0;pointer-events:none;\n  box-shadow:0 0 0 6px #e9dcc3,0 26px 60px -10px rgba(10,8,30,.7),0 0 90px 24px rgba(255,226,170,.42);transition:transform .75s cubic-bezier(.3,1.05,.4,1),opacity .25s}\n.gboard::before{content:\"\";position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 50% 40%,rgba(255,255,255,0) 55%,rgba(214,190,150,.28));z-index:1}\n.g-on .gdim{opacity:1}\n.g-on .gboard{opacity:1;pointer-events:auto;transform:none}\n.g-on.g-talk .gboard{transform:translate(150px,26px) scale(.76)}\n.g-on.g-talk .gboard>*{pointer-events:none}\n.g-on .gsheet,.g-on .gglow,.g-on .roomchip{opacity:0}\n.g-on .tdwrap{z-index:9}\n.g-on:not(.g-talk) .dino .dimg{filter:brightness(.86) saturate(.95) sepia(.1) drop-shadow(12px 0 14px rgba(255,226,170,.6))}\n/* the birthday balloons game, in 3D pictures: a party board, real balloons, chunky crayons, a cake with candles */\n.gboard.party{background:#fbf3e4 url(assets/v240/live/assets/g/board.jpg) center/cover no-repeat}\n.bb{position:absolute;width:176px;height:240px;z-index:2;transform-origin:50% 40%;animation:float 3.2s ease-in-out infinite;transition:left .6s,top .6s,width .6s,height .6s}\n.bb img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;transition:opacity .45s;filter:drop-shadow(0 10px 10px rgba(80,50,20,.28))}\n.bb img.col{opacity:0}\n.bb.filled img.col{opacity:1}\n.bb.filled img.blank{opacity:0}\n.bb .str{position:absolute;left:50%;top:96%;width:3px;height:74px;margin-left:-1px;background:linear-gradient(#b9b3c4,rgba(185,179,196,0));border-radius:2px;transform-origin:50% 0;animation:sway 3.2s ease-in-out infinite}\n@keyframes sway{50%{transform:rotate(5deg)}}\n/* the number sits on the balloon like a printed sticker */\n.bb b{position:absolute;left:50%;top:38%;width:76px;height:76px;margin:-38px 0 0 -38px;border-radius:50%;background:rgba(255,255,255,.94);box-shadow:0 3px 0 rgba(0,0,0,.14),inset 0 -4px 0 rgba(0,0,0,.05);\n  display:grid;place-items:center;font:800 50px/1 var(--f-display);color:#3a2f5c;transform:rotate(-4deg)}\n.bb::before{content:\"\";position:absolute;left:50%;top:44%;width:260px;height:260px;margin:-130px 0 0 -130px;border-radius:50%;pointer-events:none;opacity:0;transition:opacity .3s;\n  background:radial-gradient(circle,rgba(255,232,150,.95),rgba(255,206,110,.5) 42%,rgba(255,206,110,0) 68%)}\n.bb.hint::before{opacity:1;animation:gpulse 1s ease-in-out infinite}\n.bb.done{animation:bbdone .6s cubic-bezier(.3,1.6,.5,1),float 3.2s ease-in-out .6s infinite}\n@keyframes bbdone{0%{transform:scale(1)}40%{transform:scale(1.2) rotate(-5deg)}100%{transform:scale(1)}}\n/* the crayons stand in a little wooden tray on the table */\n.crayons{position:absolute;left:50%;bottom:10px;transform:translateX(-50%);display:flex;gap:34px;align-items:flex-end;z-index:3;padding:0 44px 16px;transition:opacity .4s,transform .4s}\n.crayons::before{content:\"\";position:absolute;left:0;right:0;bottom:0;height:66px;border-radius:22px;background:linear-gradient(#e2a467,#c07f45);box-shadow:inset 0 5px 0 rgba(255,255,255,.28),inset 0 -8px 0 rgba(0,0,0,.14),0 12px 18px -6px rgba(70,40,10,.5)}\n.cray{position:relative;width:56px;height:168px;transition:transform .25s cubic-bezier(.3,1.6,.5,1)}\n.cray img{width:100%;height:100%;object-fit:contain;display:block;filter:drop-shadow(0 6px 5px rgba(70,40,10,.35))}\n.cray::before{content:\"\";position:absolute;left:50%;top:44%;width:150px;height:200px;margin:-100px 0 0 -75px;border-radius:50%;pointer-events:none;opacity:0;transition:opacity .3s;\n  background:radial-gradient(ellipse,rgba(255,232,150,.95),rgba(255,206,110,.5) 42%,rgba(255,206,110,0) 68%)}\n.cray.on{transform:translateY(-30px)}\n.cray.hint{animation:crhint .8s ease-in-out infinite}\n.cray.hint::before{opacity:1}\n@keyframes crhint{50%{transform:translateY(-36px) rotate(-4deg)}}\n/* the cake */\n.cake{position:absolute;left:50%;bottom:22px;width:400px;height:287px;margin:0 0 0 -200px;transform-origin:50% 100%;z-index:2;opacity:0;transform:scale(.6);transition:opacity .4s,transform .5s cubic-bezier(.3,1.5,.5,1);pointer-events:none}\n.cake.on{opacity:1;transform:none;pointer-events:auto}\n.cake>img{position:absolute;inset:0;width:100%;height:100%;filter:drop-shadow(0 16px 14px rgba(70,40,10,.3))}\n.cslotb{position:absolute;top:-64px;width:64px;height:170px;z-index:2}\n.cslotb::before{content:\"\";position:absolute;left:50%;bottom:8px;width:58px;height:24px;margin-left:-29px;border-radius:50%;border:5px solid #ffb020;box-shadow:0 0 22px 6px rgba(255,214,120,.9);opacity:0;transition:opacity .3s}\n.cslotb.hint::before{opacity:1;animation:tlhint .8s ease-in-out infinite}\n.cslotb img{position:absolute;left:50%;bottom:18px;height:140px;margin-left:-11px;width:auto;opacity:0;transform:translateY(-46px);transition:opacity .25s,transform .4s cubic-bezier(.3,1.6,.5,1);filter:drop-shadow(0 4px 3px rgba(70,40,10,.3))}\n.cslotb.on img{opacity:1;transform:none}\n.cslotb.on::after{content:\"\";position:absolute;left:50%;top:0;width:60px;height:60px;margin-left:-30px;border-radius:50%;background:radial-gradient(circle,rgba(255,230,150,.75),rgba(255,214,120,0) 70%);animation:flick .5s ease-in-out infinite alternate}\n@keyframes flick{to{transform:scale(.86,1.12)}}\n/* blown out: the flame end of each candle is covered by a little puff of smoke that drifts up */\n.cake.out .cslotb.on::after{background:radial-gradient(circle,rgba(210,205,215,.9),rgba(210,205,215,0) 70%);animation:puff 1.2s ease-out forwards}\n.cake.out .cslotb img{clip-path:inset(17% 0 0 0)}\n@keyframes puff{to{transform:translateY(-46px) scale(1.6);opacity:0}}\n.g-play .mic{opacity:1}\n@keyframes float{50%{transform:translateY(-18px) rotate(2deg)}}\n@keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-12px)}75%{transform:translateX(12px)}}\n@keyframes poppd{to{transform:scale(1.6);opacity:0}}\n\n\n/* ---------- NEW: destinations on home ---------- */\n.dest{left:50%;bottom:20px;transform:translateX(-50%);display:flex;gap:14px}\n.dest button{width:124px;height:118px;border-radius:30px;background:rgba(255,255,255,.92);box-shadow:0 6px 0 #d9d2c0,0 12px 22px -8px rgba(60,30,10,.5);display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding-bottom:10px;font-size:15px;font-weight:900;position:relative;transition:transform .12s}\n.dest button:active{transform:translateY(4px)}\n.dest button img{position:absolute;top:-26px;left:50%;transform:translateX(-50%);width:96px;height:96px;object-fit:contain;filter:drop-shadow(0 6px 6px rgba(0,0,0,.25));animation:bob 2.4s ease-in-out infinite}\n.dest button:nth-child(2) img{animation-delay:-1.2s}\n.dest small{display:block;font:700 12px/1 var(--f-display);color:var(--ink-soft);margin-top:2px}\n/* shared sub-page chrome */\n.sub{position:absolute;inset:0;overflow:hidden}\n.sub .bgimg{position:absolute;inset:0;width:1280px;height:600px;object-fit:cover}\n.sub .back{position:absolute;left:22px;top:22px;z-index:20;width:70px;height:70px;border-radius:50%;background:rgba(255,255,255,.95);box-shadow:0 5px 0 rgba(0,0,0,.15);display:grid;place-items:center}\n.sub .back svg{width:36px;height:36px}\n.sub .title{position:absolute;left:50%;top:24px;transform:translateX(-50%);z-index:12;text-align:center;color:#fff;text-shadow:0 2px 10px rgba(40,20,60,.45)}\n.sub .title h2{margin:0;font:800 34px/1.1 var(--f-display)}\n.sub .title p{margin:4px 0 0;font-size:16px;font-weight:700;opacity:.95}\n.sbub{position:absolute;z-index:14;background:rgba(255,255,255,.96);border-radius:26px;padding:14px 52px 12px 20px;box-shadow:0 10px 26px -12px rgba(30,30,80,.45);transition:opacity .25s,transform .25s;max-width:380px}\n.sbub.hide{opacity:0;transform:scale(.9)}\n.sbub .en{font:700 22px/1.25 var(--f-display);color:var(--ink);text-wrap:balance}\n.sbub .zh{font-size:14px;color:var(--ink-soft);margin-top:3px;font-weight:700}\n.sbub .spk{position:absolute;right:12px;top:12px;width:34px;height:34px;border-radius:50%;background:#eaf6ff;display:grid;place-items:center}\n.sbub .spk svg{width:20px;height:20px}\n.smic{position:absolute;z-index:16;width:92px;height:92px;border-radius:50%;border:4px solid #fff;background:linear-gradient(#ff9b3d,#f26a00);box-shadow:0 6px 0 #c95300,0 16px 24px -8px rgba(120,40,0,.55);display:grid;place-items:center;touch-action:manipulation}\n.smic img{display:block;width:40%;height:auto;margin-top:-2%;transform:rotate(-12deg);filter:drop-shadow(0 3px 3px rgba(120,40,0,.45));pointer-events:none}\n.smic svg{width:42px;height:42px}\n.smic.on{background:radial-gradient(circle at 50% 28%,#b9a8ff 0%,#8f7bff 45%,#5b62f0 100%);box-shadow:inset 0 3px 3px rgba(255,255,255,.6),0 6px 0 #4a46c8;animation:pulse .9s ease-in-out infinite}\n.smic.on svg rect,.smic.on svg path{fill:#fff;stroke:#fff}\n.talkimg{animation:talkbob .3s ease-in-out infinite alternate}\n.subdino{position:absolute;z-index:10}\n/* ---------- classroom: school street ---------- */\n#classroom .cw{position:absolute;left:0;top:0;width:1750px;height:750px;transform-origin:0 0;transition:transform 1.2s cubic-bezier(.45,0,.25,1)}\n#classroom .cbg{position:absolute;left:0;top:-120px;width:1750px;max-width:none;height:auto}\n.cflash{position:absolute;inset:0;z-index:40;background:#fff6d8;opacity:0;pointer-events:none;transition:opacity .35s}\n.stch{position:absolute;transform:translateX(-50%);z-index:5;display:flex;flex-direction:column;align-items:center}\n.stch>img{display:block;height:392px;margin-top:-26px;width:auto;max-width:none;filter:drop-shadow(0 12px 10px rgba(0,0,0,.35));transform-origin:50% 100%}\n.stch.on>img{animation:hi .7s ease-in-out 2}\n@keyframes hi{50%{transform:translateY(-14px) rotate(-3deg)}}\n.stch .nm{position:absolute;left:50%;top:-8px;transform:translateX(-50%);background:var(--c);color:#fff;font:800 19px/1 var(--f-display);padding:6px 15px;border-radius:99px;box-shadow:0 4px 0 rgba(0,0,0,.18);white-space:nowrap}\n.stch .tp{position:absolute;left:50%;top:22px;transform:translateX(-50%);display:flex;align-items:center;gap:4px;background:rgba(255,255,255,.92);color:var(--c);font-size:13px;font-weight:900;padding:3px 10px 3px 4px;border-radius:99px;white-space:nowrap}\n.stch .tp img{width:24px;height:24px;object-fit:contain}\n.sdoor{position:absolute;transform:translate(-50%,-50%);border-radius:48% 48% 12px 12px;z-index:3}\n.sdoor::after{content:\"\";position:absolute;inset:-16%;border-radius:inherit;transition:background .4s;pointer-events:none}\n.sdoor.glow::after{background:radial-gradient(closest-side,rgba(255,230,150,.8),rgba(255,210,110,.25) 60%,rgba(255,200,90,0));animation:dg 1.4s ease-in-out infinite}\n@keyframes dg{50%{opacity:.55}}\n.sdoor .go{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) scale(0);background:var(--tang);color:#fff;font-size:20px;font-weight:900;padding:10px 20px;border-radius:99px;box-shadow:0 5px 0 var(--tang-deep);white-space:nowrap;transition:transform .35s cubic-bezier(.3,1.6,.5,1);z-index:2}\n.sdoor.glow .go{transform:translate(-50%,-50%) scale(1);animation:goflash 1.1s ease-in-out .4s infinite}\n@keyframes goflash{0%,100%{transform:translate(-50%,-50%) scale(1);box-shadow:0 5px 0 var(--tang-deep),0 0 0 0 rgba(255,214,120,.9)}50%{transform:translate(-50%,-50%) scale(1.12);box-shadow:0 5px 0 var(--tang-deep),0 0 0 16px rgba(255,214,120,0)}}\n.sdino{position:absolute;width:200px;z-index:6;transition:left 1.2s cubic-bezier(.45,0,.25,1)}\n/* ---------- classroom ---------- */\n.tpick{position:absolute;left:0;right:0;top:120px;display:flex;justify-content:center;gap:30px;z-index:10}\n.tcard{position:relative;width:300px;height:380px;border-radius:34px;background:linear-gradient(170deg,var(--c1),var(--c2));box-shadow:0 8px 0 var(--c3),0 22px 36px -16px rgba(30,20,60,.6);overflow:hidden;transition:transform .2s,box-shadow .2s;text-align:left}\n.tcard img.t{position:absolute;left:50%;bottom:92px;transform:translateX(-50%);height:300px;width:auto;filter:drop-shadow(0 10px 10px rgba(0,0,0,.2))}\n.tcard .info{position:absolute;left:0;right:0;bottom:0;height:110px;background:rgba(255,255,255,.92);padding:14px 20px;display:flex;flex-direction:column;gap:4px}\n.tcard .nm{font:800 30px/1 var(--f-display);color:var(--ink)}\n.tcard .tg{font-size:15px;font-weight:700;color:var(--ink-soft)}\n.tcard .topic{display:flex;align-items:center;gap:6px;font-size:14px;font-weight:900;color:var(--c3)}\n.tcard .topic img{width:30px;height:30px;object-fit:contain}\n.tcard .wave{position:absolute;right:16px;top:16px;width:44px;height:44px;border-radius:50%;background:rgba(255,255,255,.85);display:grid;place-items:center}\n.tcard .wave svg{width:24px;height:24px}\n.tcard.sel{transform:translateY(-10px) scale(1.03);box-shadow:0 0 0 6px #fff,0 0 0 12px var(--c3),0 22px 36px -16px rgba(30,20,60,.6)}\n.tcard.sel img.t{animation:hop .9s cubic-bezier(.3,0,.4,1) 1}\n.gobtn{position:absolute;left:50%;bottom:26px;transform:translateX(-50%);z-index:12;height:76px;padding:0 56px;border-radius:99px;background:linear-gradient(#ffb23c,#ff7a00);color:#fff;font-size:28px;font-weight:900;letter-spacing:.06em;box-shadow:0 7px 0 #d15f00}\n.gobtn:disabled{filter:grayscale(.7);opacity:.6}\n.lesson .teacher{position:absolute;left:150px;bottom:10px;height:470px;max-width:none;z-index:8;filter:drop-shadow(0 14px 14px rgba(0,0,0,.3))}\n.chalk{position:absolute;left:430px;top:110px;width:420px;height:300px;z-index:9;border-radius:30px;background:#fffdf6;box-shadow:0 0 0 12px #c98a52,0 18px 30px -10px rgba(0,0,0,.5);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;cursor:pointer}\n.chalk img{width:190px;height:190px;object-fit:contain;animation:pop .45s cubic-bezier(.3,1.6,.5,1)}\n.chalk .w{font:800 46px/1 var(--f-display);color:var(--ink)}\n.chalk .wz{font-size:18px;font-weight:700;color:var(--ink-soft)}\n.ldots{position:absolute;left:640px;top:428px;transform:translateX(-50%);z-index:9;display:flex;gap:10px}\n.ldots i{width:18px;height:18px;border-radius:50%;background:rgba(255,255,255,.7);box-shadow:0 2px 0 rgba(0,0,0,.15)}\n.ldots i.on{background:#ffc93c}\n.classmate{right:70px;bottom:20px;width:200px}\n/* the new lesson: one picture, the teacher in it, the things to learn where they stand */\n.tl-tch{position:absolute;left:66px;bottom:2px;height:478px;max-width:none;z-index:8;filter:drop-shadow(0 14px 14px rgba(0,0,0,.3));transform-origin:50% 100%}\n.tl-tch.talkimg{animation:hi .7s ease-in-out 1}\n.tl-obj{position:absolute;z-index:6;border-radius:50%;background:transparent}\n.tl-ring{position:absolute;z-index:7;border-radius:50%;pointer-events:none;opacity:0;border:6px solid #fff;box-shadow:0 0 0 4px #ffb020,0 0 34px 10px rgba(255,214,120,.85),inset 0 0 22px rgba(255,236,170,.55);transition:opacity .25s}\n.tl-ring.on{opacity:1}\n.tl-ring.hint{opacity:1;animation:tlhint .8s ease-in-out infinite}\n@keyframes tlhint{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.14);opacity:.45}}\n.tl-bg{position:absolute;inset:0;width:1280px;height:600px;object-fit:cover;transition:opacity .7s}\n.tl-bg.out{opacity:0}\n.tl-pose{position:absolute;left:28px;bottom:2px;height:478px;max-width:none;z-index:8;opacity:0;transition:opacity .25s;filter:drop-shadow(0 14px 14px rgba(0,0,0,.3));pointer-events:none}\n.tl-pose.on{opacity:1}\n.tl-tch{transition:opacity .25s}\n.tl-tch.off{opacity:0}\n.tl-do{position:absolute;left:560px;top:170px;z-index:15;background:rgba(255,255,255,.96);border-radius:26px;padding:12px 26px;font:800 30px/1.1 var(--f-display);color:#2f6fd6;box-shadow:0 8px 0 rgba(0,0,0,.12);opacity:0;transform:scale(.6);transition:opacity .2s,transform .3s cubic-bezier(.3,1.6,.5,1);pointer-events:none}\n.tl-do.on{opacity:1;transform:scale(1)}\n.tl-seat.doit{animation:seatdo .9s ease-in-out 2}\n@keyframes seatdo{0%,100%{transform:rotate(0) translateY(0)}25%{transform:rotate(-7deg) translateY(-12px)}60%{transform:rotate(6deg) translateY(-4px)}}\n.tl-pick{position:absolute;left:50%;top:92px;transform:translateX(-50%);z-index:20;display:flex;gap:8px;background:rgba(255,255,255,.92);padding:8px 12px;border-radius:99px;box-shadow:0 5px 0 rgba(0,0,0,.12)}\n.tl-pick button{width:40px;height:40px;border-radius:50%;background:#eef1f8;font:800 18px/1 var(--f-display);color:var(--ink)}\n.tl-pick button.on{background:#2f6fd6;color:#fff}\n.tl-pick button.done{background:#d9f3e4;color:#1f9a7c}\n.tl-ring.yes{animation:tlyes .6s ease-out}\n@keyframes tlyes{0%{transform:scale(1)}40%{transform:scale(1.12);box-shadow:0 0 0 4px #ffb020,0 0 60px 22px rgba(255,214,120,1),inset 0 0 22px rgba(255,236,170,.55)}100%{transform:scale(1)}}\n/* the teacher is listening: an ear with rings beside the teacher. No button to press. */\n.tl-ear{position:absolute;left:300px;top:236px;width:74px;height:74px;border-radius:50%;background:#fff;z-index:15;display:grid;place-items:center;box-shadow:0 5px 0 rgba(0,0,0,.14);opacity:0;transform:scale(.5);transition:opacity .2s,transform .25s cubic-bezier(.3,1.6,.5,1);pointer-events:none}\n.tl-ear svg{width:40px;height:40px}\n.tl-ear.on{opacity:1;transform:scale(1)}\n.tl-ear.on::before,.tl-ear.on::after{content:\"\";position:absolute;inset:0;border-radius:50%;border:4px solid #5ea8ff;animation:ring 1.2s ease-out infinite}\n.tl-ear.on::after{animation-delay:.5s}\n/* Dino in class: he sits on his little chair in the right corner and listens. The teacher is on the left.\n   A tap on the mic and he gets up and comes to the front to talk; then he goes back to his chair. */\n.tl-chair{position:absolute;left:1042px;bottom:8px;width:118px;z-index:9;pointer-events:none;filter:drop-shadow(0 8px 8px rgba(0,0,0,.3))}\n.tl-seat{position:absolute;left:1006px;bottom:6px;height:262px;z-index:10;pointer-events:none;transform-origin:50% 100%;transition:opacity .3s,transform .3s;filter:drop-shadow(0 8px 8px rgba(0,0,0,.3));animation:seatidle 3.6s ease-in-out infinite}\n.tl-seat.away{opacity:0;transform:translateX(-60px) scale(.9)}\n.tl-seat.yay{animation:seatyay .7s ease-in-out}\n@keyframes seatidle{0%,100%{transform:rotate(0)}50%{transform:rotate(-1.6deg) translateY(-2px)}}\n@keyframes seatyay{0%,100%{transform:translateY(0)}30%{transform:translateY(-22px) rotate(-3deg)}60%{transform:translateY(0)}80%{transform:translateY(-8px)}}\n.tl-dino{left:958px;bottom:20px;width:170px;z-index:13;opacity:0;pointer-events:none;transition:left .4s ease,bottom .4s ease,width .4s ease,opacity .3s}\n/* he stands up just in front of his chair, at his usual size: the lesson stays in view */\n.tl-dino.big{left:900px;bottom:14px;width:220px;opacity:1}\n/* the mic is Dino's: it sits beside his chair on the right, away from the teacher */\n.tl-mic{left:auto;right:16px;bottom:14px;width:80px;height:80px;z-index:16}\n.tl-mic svg{width:36px;height:36px}\n.tl-dim{position:absolute;inset:0;z-index:11;background:rgba(30,20,50,.22);opacity:0;pointer-events:none;transition:opacity .35s}\n.tl-dim.on{opacity:1}\n/* ---------- world ---------- */\n.spot{position:absolute;z-index:9;display:flex;flex-direction:column;align-items:center;gap:4px;transform:translate(-50%,-50%)}\n.spot .ring{width:118px;height:118px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#fff6e0);box-shadow:0 0 0 6px rgba(255,255,255,.6),0 10px 20px -6px rgba(40,20,60,.5);display:grid;place-items:center;overflow:hidden;animation:bob 2.6s ease-in-out infinite}\n.spot .ring img{width:100%;height:100%;object-fit:cover}\n.spot .ring img.obj{width:84%;height:84%;object-fit:contain}\n.spot .lb{background:var(--tang);color:#fff;font-size:16px;font-weight:900;padding:6px 14px;border-radius:99px;box-shadow:0 4px 0 var(--tang-deep);white-space:nowrap}\n.spot:nth-of-type(2) .ring{animation-delay:-.8s}.spot:nth-of-type(3) .ring{animation-delay:-1.6s}\n.spot::before{content:\"\";position:absolute;inset:-10px -10px 30px;border-radius:50%;box-shadow:0 0 0 0 rgba(255,255,255,.7);animation:halo 2s ease-out infinite;pointer-events:none}\n@keyframes halo{to{box-shadow:0 0 0 26px rgba(255,255,255,0)}}\n.gspot{position:absolute;z-index:9;transform:translate(-50%,-50%);border-radius:50%;cursor:pointer}\n.gspot .glow{position:absolute;inset:-18%;border-radius:50%;background:radial-gradient(closest-side,rgba(255,236,150,.85),rgba(255,214,90,.35) 55%,rgba(255,200,60,0));mix-blend-mode:screen;animation:glowp 1.8s ease-in-out infinite}\n@keyframes glowp{0%,100%{opacity:.55;transform:scale(.92)}50%{opacity:1;transform:scale(1.08)}}\n.gspot .sp{position:absolute;width:14px;height:14px;background:#fff;clip-path:polygon(50% 0,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 38%);animation:twk 1.6s ease-in-out infinite;filter:drop-shadow(0 0 4px #ffe680)}\n.gspot .s1{left:10%;top:10%}.gspot .s2{right:6%;top:30%;animation-delay:-.5s;width:10px;height:10px}.gspot .s3{left:40%;bottom:4%;animation-delay:-1s;width:11px;height:11px}\n@keyframes twk{0%,100%{opacity:0;transform:scale(.4) rotate(0)}50%{opacity:1;transform:scale(1) rotate(45deg)}}\n.gspot .lb{position:absolute;left:50%;top:100%;transform:translateX(-50%);margin-top:4px;background:rgba(255,255,255,.95);color:var(--ink);font-size:15px;font-weight:900;padding:5px 14px;border-radius:99px;white-space:nowrap;box-shadow:0 4px 0 rgba(0,0,0,.12)}\n.wdino{left:690px;bottom:8px;width:200px;transform:translateX(-50%)}\n.stage2{position:absolute;inset:0;z-index:18;background:rgba(40,25,70,.35);backdrop-filter:blur(6px);animation:fadein .3s}\n@keyframes fadein{from{opacity:0}}\n.stage2 .close{position:absolute;right:24px;top:22px;width:64px;height:64px;border-radius:50%;background:#fff;display:grid;place-items:center;box-shadow:0 5px 0 rgba(0,0,0,.15);z-index:5}\n.stage2 .close svg{width:28px;height:28px}\n.s2dino{position:absolute;left:150px;bottom:20px;width:230px;z-index:3}\n.pack{position:absolute;left:640px;top:150px;width:330px;cursor:pointer;filter:drop-shadow(0 18px 20px rgba(0,0,0,.4));z-index:3}\n.pack.wig{animation:shake .4s}\n.packhint{position:absolute;left:805px;top:96px;transform:translateX(-50%);color:#fff;font-size:18px;font-weight:900;background:rgba(0,0,0,.3);padding:6px 16px;border-radius:99px;z-index:3}\n.found{position:absolute;left:470px;right:40px;bottom:24px;height:110px;display:flex;gap:14px;justify-content:center;z-index:3}\n.found span{width:100px;height:100px;border-radius:26px;background:rgba(255,255,255,.85);display:grid;place-items:center;box-shadow:0 4px 0 rgba(0,0,0,.12)}\n.found span img{width:80px;height:80px;object-fit:contain}\n.found span.empty{background:rgba(255,255,255,.3);border:3px dashed rgba(255,255,255,.7)}\n.flyitem{position:absolute;z-index:6;width:230px;height:230px;object-fit:contain;filter:drop-shadow(0 12px 14px rgba(0,0,0,.35))}\n.postcard{position:absolute;left:470px;top:90px;width:560px;height:430px;background:#fffdf6;border-radius:18px;padding:16px 16px 60px;box-shadow:0 22px 40px -14px rgba(0,0,0,.55);transform:rotate(-2.5deg);z-index:3;animation:cardin .5s cubic-bezier(.3,1.4,.5,1)}\n@keyframes cardin{from{transform:rotate(8deg) translateX(200px);opacity:0}}\n.postcard img.ph{width:100%;height:100%;object-fit:cover;border-radius:10px;display:block}\n.postcard .cap{position:absolute;left:24px;right:24px;bottom:14px;font:800 24px/1.2 'Baloo 2',var(--f-zh);color:#c0563b}\n.postcard .stamp{position:absolute;right:-18px;top:-18px;width:86px;height:100px;background:#fff;border:4px dashed #ff9a3c;border-radius:6px;display:grid;place-items:center;transform:rotate(9deg);font-size:12px;font-weight:900;color:#ff7a1a;text-align:center;line-height:1.2}\n.postcard .stamp b{display:block;font-size:30px}\n.pcnav{position:absolute;z-index:4;width:78px;height:78px;border-radius:50%;background:#fff;display:grid;place-items:center;box-shadow:0 6px 0 rgba(0,0,0,.15);top:280px}\n.pcnav svg{width:38px;height:38px}\n.pcdots{position:absolute;left:750px;top:540px;transform:translateX(-50%);display:flex;gap:10px;z-index:4}\n.pcdots i{width:14px;height:14px;border-radius:50%;background:rgba(255,255,255,.55)}.pcdots i.on{background:#fff}\n.diary{position:absolute;left:450px;top:80px;right:40px;height:460px;z-index:3}\n.polaroid{position:absolute;width:330px;background:#fff;padding:12px 12px 56px;border-radius:8px;box-shadow:0 16px 30px -12px rgba(0,0,0,.5);cursor:pointer;transition:transform .25s}\n.polaroid img{width:100%;aspect-ratio:4/3;object-fit:cover;display:block;border-radius:4px}\n.polaroid .cap{position:absolute;left:14px;right:14px;bottom:12px;font:800 20px/1.2 'Baloo 2',var(--f-zh);color:var(--ink)}\n.polaroid .pin{position:absolute;left:50%;top:-12px;width:26px;height:26px;margin-left:-13px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ff9a9a,#e8473f);box-shadow:0 3px 4px rgba(0,0,0,.3)}\n.polaroid.on{transform:scale(1.06) rotate(0deg)!important;z-index:2}\n.qbox{position:absolute;left:450px;bottom:30px;z-index:4;display:flex;align-items:center;gap:14px;background:rgba(255,255,255,.95);border-radius:99px;padding:8px 26px 8px 8px;font:800 22px/1 var(--f-display);color:var(--ink)}\n.qbox .smic{position:relative;width:70px;height:70px}\n.qbox .smic svg{width:34px;height:34px}\n\n\n@keyframes pp{from{transform:scale(.3);opacity:0}}\n\n.lang-en .bubble .zh,.lang-en .sbub .zh,.lang-en .mzh,.lang-en .chalk .wz,.lang-en .bubble .nozh{display:none}\n.lang-en .roomchip small,.lang-bi .roomchip small{display:none}\n/* annotations */\n.show-tags [data-tag]{outline:3px dashed var(--tag);outline-offset:3px}\n.show-tags [data-tag]::after{content:attr(data-tag);position:absolute;left:-6px;top:-14px;background:var(--tag);color:#fff;font:800 14px/1 var(--f-display);padding:4px 7px;border-radius:8px;z-index:99;pointer-events:none;letter-spacing:.04em}\n\n/* ---------- CONSOLE ---------- */\n.console{background:var(--panel);border-radius:24px;padding:20px 22px;display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:18px 26px;border:1px solid var(--line)}\n.ctl h2{margin:0 0 8px;font-size:13px;font-weight:700;color:var(--ink-soft);letter-spacing:.08em}\n.seg{display:flex;flex-wrap:wrap;gap:6px}\n.seg button{padding:8px 13px;border-radius:12px;background:#f1f2f8;font-size:14px;font-weight:700;color:var(--ink)}\n.seg button[aria-pressed=true]{background:var(--ink);color:#fff}\n.seg button.go{background:#fff1e4;color:var(--tang-deep)}\n.rule{margin:8px 0 0;font-size:13px;color:var(--ink-soft);line-height:1.5;min-height:2.9em}\n.rule b{color:var(--ink)}\n.notes{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px}\n.ncard{background:var(--panel);border-radius:24px;padding:18px 22px;border:1px solid var(--line);min-width:0}\n.ncard h3{margin:0 0 10px;font-size:17px;font-weight:900}\n.ncard dl{margin:0;display:grid;grid-template-columns:auto 1fr;gap:8px 12px;font-size:14px;line-height:1.5}\n.ncard dt{font:800 13px/1.7 var(--f-display);color:#fff;background:var(--tag);border-radius:7px;padding:0 7px;height:max-content;text-align:center}\n.ncard dd{margin:0;color:var(--ink)}\n.ncard p{margin:10px 0 0;font-size:13.5px;color:var(--ink-soft);line-height:1.6}\n/* ===== MEMORY WORLD (drag home to other islands) ===== */\n.strip{touch-action:pan-y;position:absolute;left:0;top:0;width:4190px;height:600px;transition:transform .55s cubic-bezier(.3,.7,.3,1);will-change:transform}\n.strip.nt{transition:none}\n.strip>.world{width:1280px;height:600px;right:auto;bottom:auto}\n.skyext{position:absolute;left:1280px;top:0;right:0;height:600px;pointer-events:none;\n  }\n.skyext{background:linear-gradient(#4fa9e4 0,#7cc0ec 45%,#b9def5 100%)}\n.skyext img{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;max-width:none}\n.wpath{position:absolute;left:0;top:0;width:4190px;height:600px;pointer-events:none;overflow:visible}\n.wpath path{fill:none;stroke:rgba(255,247,220,.9);stroke-width:5;stroke-linecap:round;stroke-dasharray:2 16;filter:drop-shadow(0 0 6px rgba(255,220,140,.9));animation:wdash 1.6s linear infinite}\n@keyframes wdash{to{stroke-dashoffset:-36}}\n.wisl{position:absolute;transform:translate(-50%,-50%);z-index:3;cursor:pointer;background:none;border:0;padding:0}\n.wisl img{display:block;width:100%;height:auto;max-width:none;filter:drop-shadow(0 22px 18px rgba(90,40,60,.28));animation:wbob 4.4s ease-in-out infinite;transition:transform .5s cubic-bezier(.3,1.4,.5,1);pointer-events:none}\n.wisl:nth-of-type(even) img{animation-delay:-2.2s}\n@keyframes wbob{50%{translate:0 -10px}}\n.wisl::after{content:\"\";position:absolute;left:10%;right:10%;bottom:6%;height:22%;border-radius:50%;background:radial-gradient(closest-side,rgba(255,236,170,.55),rgba(255,230,150,0));animation:mglow2 2.4s ease-in-out infinite;z-index:-1}\n@keyframes mglow2{50%{opacity:.4}}\n.wisl .tag{position:absolute;left:50%;top:100%;transform:translateX(-50%);margin-top:-14px;background:rgba(255,255,255,.96);border-radius:99px;padding:6px 16px;font-size:17px;font-weight:900;color:var(--ink);white-space:nowrap;box-shadow:0 4px 0 rgba(0,0,0,.12)}\n.wisl .tag small{font-size:12px;font-weight:700;color:var(--ink-soft);margin-left:6px}\n.wisl.now .tag{background:var(--tang);color:#fff}.wisl.now .tag small{color:#ffe7d4}\n.wisl.go img{transform:scale(1.25)}\n.wdrag{cursor:default}#whint{display:none!important}\n.whint{position:absolute;right:18px;top:150px;z-index:20;display:flex;align-items:center;background:rgba(43,35,80,.38);color:#fff;padding:6px 14px 10px;border-radius:99px;pointer-events:none;transition:opacity .4s}\n.whint b{font:800 60px/1 var(--f-display);margin:0 -4px;animation:whint 1.4s ease-in-out infinite;opacity:.35}\n.whint b:nth-child(2){animation-delay:.2s}.whint b:nth-child(3){animation-delay:.4s}\n@keyframes whint{30%{opacity:1;transform:translateX(6px)}}\n.growfilm{position:absolute;inset:0;z-index:40;background:#bfe3f7;overflow:hidden;transition:opacity .45s}\n.growfilm.out{opacity:0}\n.growfilm img,.growfilm video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;max-width:none}\n.growfilm video{opacity:0;transition:opacity .15s}.growfilm video.on{opacity:1}\n.growfilm .skip{position:absolute;right:24px;bottom:22px;width:54px;height:54px;border-radius:50%;background:rgba(255,255,255,.85);font-size:30px;font-weight:900;color:var(--ink);line-height:1}\n.portal{position:absolute;inset:0;z-index:95;background:#f3c3a6;opacity:0;transition:opacity .22s}\n.portal .pposter{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;max-width:none}\n.portal video{opacity:0;transition:opacity .12s}.portal video.on{opacity:1}\n#wpre{position:absolute;left:-9999px;top:0;width:2px;height:2px;opacity:0;pointer-events:none}\n.portal.show{opacity:1}\n.portal video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\n.portal .flash{position:absolute;inset:0;background:#fff6e6;opacity:0;transition:opacity .35s}\n.portal .flash.on{opacity:1}\n.portal .skip{position:absolute;right:24px;bottom:22px;background:rgba(255,255,255,.88);border-radius:99px;padding:9px 18px;font-size:15px;font-weight:900;color:var(--ink)}\n.mscene{position:absolute;inset:0;z-index:90;overflow:hidden;opacity:0;transition:opacity .5s;background:#000}\n.mscene.show{opacity:1}\n.mscene .sbg{position:absolute;inset:0;width:1280px;height:600px;object-fit:cover;max-width:none;transition:opacity .7s}\n.mscene .sdn{position:absolute;left:150px;bottom:6px;transform:translateX(-50%);height:420px;width:auto;max-width:none;filter:drop-shadow(0 14px 10px rgba(0,0,0,.35));transform-origin:50% 100%;animation:breathe 2.6s ease-in-out infinite}\n.mscene .sdn.baby{height:250px;left:170px}\n.mscene .sdn.hop{animation:shop .6s cubic-bezier(.3,0,.4,1)}\n@keyframes shop{40%{translate:0 -34px}}\n.mscene .tl-ring{z-index:3}.mscene .tl-obj{z-index:2;border-radius:50%}.mscene .sbub{z-index:4;position:absolute;left:330px;top:46px;max-width:450px;background:rgba(255,255,255,.97);border-radius:26px;padding:15px 22px 15px;box-shadow:0 12px 26px -12px rgba(30,30,80,.55);transition:opacity .25s,transform .25s}\n.mscene .sbub::before{content:\"\";position:absolute;left:-14px;top:42px;border:12px solid transparent;border-right:16px solid rgba(255,255,255,.97)}\n.mscene .sbub.hide{opacity:0;transform:scale(.92)}\n.mscene .sbub .en{font-size:24px;font-weight:800;line-height:1.25;color:var(--ink)}\n.mscene .sbub .mzh{font-size:15px;font-weight:700;color:var(--ink-soft);margin-top:4px}\n.mscene .stop{position:absolute;left:22px;top:20px;z-index:5;display:flex;align-items:center;gap:12px}\n.mscene .sback{width:60px;height:60px;border-radius:50%;background:#fff;display:grid;place-items:center;box-shadow:0 5px 0 rgba(0,0,0,.15)}\n.mscene .sback svg{width:30px;height:30px}\n.mscene .schip{background:rgba(255,255,255,.94);border-radius:99px;padding:9px 18px;font-size:18px;font-weight:900;color:var(--ink);box-shadow:0 4px 0 rgba(0,0,0,.12)}\n.mscene .stopics{position:absolute;right:22px;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:12px;z-index:5}\n.mscene .stopics button{width:138px;height:66px;border-radius:18px;overflow:hidden;border:3px solid rgba(255,255,255,.75);box-shadow:0 4px 10px rgba(0,0,0,.25);position:relative;padding:0;opacity:.82;transition:transform .2s,opacity .2s}\n.mscene .stopics button.on{border-color:var(--tang);opacity:1;box-shadow:0 0 0 4px rgba(255,122,26,.35),0 4px 10px rgba(0,0,0,.25)}\n.mscene .stopics button.next{animation:snext 1s ease-in-out infinite}\n@keyframes snext{50%{transform:scale(1.08)}}\n.mscene .stopics img{width:100%;height:100%;object-fit:cover;max-width:none}\n.mscene .stopics span{position:absolute;left:8px;bottom:4px;font-size:13px;color:#fff;font-weight:900;text-shadow:0 1px 3px rgba(0,0,0,.8)}\n.mscene .sphoto{position:absolute;right:190px;top:255px;width:200px;background:#fff;padding:9px 9px 32px;border-radius:6px;box-shadow:0 14px 24px -8px rgba(0,0,0,.45);transform:rotate(5deg);transition:opacity .5s,transform .5s;z-index:3}\n.mscene .sphoto.hide{opacity:0;transform:rotate(14deg) translateY(30px)}\n.mscene .sphoto img{display:block;width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:3px;max-width:none;background:#fff6ea}\n.mscene .sphoto img.cut{object-fit:contain}\n.mscene .sphoto span{position:absolute;left:0;right:0;bottom:7px;text-align:center;font-size:13px;font-weight:700;color:var(--ink-soft)}\n.mscene .smic{position:absolute;left:50%;bottom:24px;transform:translateX(-50%);width:86px;height:86px;border-radius:50%;background:radial-gradient(circle at 50% 26%,#ffc46e,#ff8a24 46%,#ee6400);border:3px solid #fff;box-shadow:0 6px 0 #d45a00,0 14px 24px -8px rgba(200,80,0,.55);display:grid;place-items:center;z-index:5}\n.mscene .smic svg{width:40px;height:40px}\n.mscene .smic.listen{animation:slisten .8s ease-in-out infinite}\n@keyframes slisten{50%{box-shadow:0 6px 0 #d45a00,0 0 0 16px rgba(255,150,60,.35)}}\n.mscene .smic::after{content:\"\";position:absolute;inset:-9px;border-radius:50%;border:2px solid rgba(255,150,60,.6);animation:tglow 2.6s ease-out infinite;pointer-events:none}\n\n#classroom .sdino,#dworld .sdino{pointer-events:none}\n.plan.hide .shelf,.plan.hide .sobj,.plan.hide *{pointer-events:none!important}\n.stuff button.jb{background:#fff;border:4px solid #fff;border-radius:30px;box-shadow:0 5px 0 #9fd0ee,0 10px 18px -8px rgba(40,90,140,.45)}\n.stuff button.jb:nth-child(2){box-shadow:0 5px 0 #ffc2da,0 10px 18px -8px rgba(160,60,110,.4)}\n.stuff button.jb:nth-child(3){box-shadow:0 5px 0 #a8e6d8,0 10px 18px -8px rgba(30,120,100,.4)}\n.stuff button.jb:active{box-shadow:0 1px 0 #9fd0ee}\n/* Pad and other tall screens: on the home page the pad picture fills the screen; the 1280x600 stage sits on the part\n   of it that is the phone picture (rows 618-1727 of 1800), so the two line up. Other pages keep the blurred frame. */\n.dl-live-root.app.tallhome .dl-live-body{background:#4fa9e4 url(assets/v240/live/assets/home2d-pad.jpg) center/cover no-repeat}\n.dl-live-root.app.tallhome .dl-live-body::before{display:none}\n.dl-live-root.app.tallhome .board{place-items:start center}\n.dl-live-root.app.tallhome .device{margin-top:var(--padtop,0px)}\n.dl-live-root.app.tallhome .screen{background:transparent!important}\n.dl-live-root.app.tallhome #strip{-webkit-mask-image:linear-gradient(transparent 0,#000 70px,#000 calc(100% - 40px),transparent 100%);mask-image:linear-gradient(transparent 0,#000 70px,#000 calc(100% - 40px),transparent 100%)}\n\n/* talk page, lobby: Dino at the designer's size (239 of 375 tall = 382 of 600), 40/812 from the left, feet 60/375 from the bottom */\n.ctx-lobby .tdwrap{left:211px!important;bottom:96px!important;width:220px!important}\n.ctx-lobby .tdwrap .shadow{display:block!important;left:50%;bottom:-2%;width:78%;height:7%;z-index:-1;background:radial-gradient(closest-side,rgba(30,70,20,.5),rgba(30,70,20,.22) 60%,rgba(30,70,20,0))}\n/* lobby: no mic while Dino talks; a calm blue-purple sound wave instead */\n.ctx-lobby #mic,.ctx-lobby #micLbl{display:none}\n\n.swave{display:none;position:absolute;left:0;right:0;bottom:0;height:80px;z-index:8;pointer-events:none;align-items:center;justify-content:center;gap:5px;padding:0 20px;\n  background:linear-gradient(rgba(255,255,255,0),rgba(255,255,255,.38) 50%,rgba(255,255,255,.6));transition:opacity .4s}\n.ctx-lobby .swave{display:flex}\n.swave.off{opacity:0}\n.swave i{display:block;width:7px;border-radius:7px;height:6px;box-shadow:0 0 6px rgba(255,255,255,.9);transition:height .09s linear}\n/* the camera move from home into the talk page */\n.zoomcam{position:absolute;inset:0;z-index:50;overflow:hidden;pointer-events:none;background:#9fdcff}\n.zoomcam .zm,.zoomcam .zg,.zoomcam .zb{position:absolute;inset:0;transform-origin:0 0}\n.zoomcam .zb{filter:blur(14px)}\n.zoomcam .zm img.bg.edge{-webkit-mask-image:linear-gradient(90deg,transparent,#000 60px,#000 calc(100% - 60px),transparent),linear-gradient(transparent,#000 40px,#000 calc(100% - 40px),transparent);-webkit-mask-composite:source-in;mask-image:linear-gradient(90deg,transparent,#000 60px,#000 calc(100% - 60px),transparent),linear-gradient(transparent,#000 40px,#000 calc(100% - 40px),transparent);mask-composite:intersect}\n.zoomcam img.bg{position:absolute;left:0;top:0;width:1280px;height:600px;object-fit:cover}\n.zoomcam .zd{position:absolute;transform:translate(-50%,-100%)}\n.zoomcam .zd img{display:block;width:100%}\n.dl-live-root.app.talkbg .dl-live-body{background-image:var(--talkbg)}\n\n/* Mic, 10 Dec 2026: cream button, cocoa mic, mint ring only while listening (designer's spec, 56px button on the 812 canvas = 88px here) */\n.dmic,.mic,.smic,.mscene .smic{width:88px!important;height:88px!important;border:0!important;border-radius:50%!important;background:#FAEDD2!important;\n  box-shadow:inset 0 -3px 0 #EAD3AC,0 3px 6px rgba(92,60,36,.22)!important;animation:micin .35s ease-out both!important;overflow:visible;opacity:1!important}\n.qbox .smic{width:70px!important;height:70px!important}\n.dmic svg,.mic svg,.smic svg,.mscene .smic svg,.mic .glyph svg{width:39px!important;height:54px!important;filter:none!important}\n.qbox .smic svg{width:31px!important;height:43px!important}\n.dmic::after,.mscene .smic::after,.mic::after,.smic::after{content:\"\";position:absolute;inset:-9.5px;border-radius:50%;border:4.7px solid #73CEC1;opacity:1;animation:micglow 1.8s ease-in-out infinite!important;pointer-events:none}\n.mic.on::after,.smic.on::after,.smic.listen::after,.mscene .smic.listen::after{animation-duration:.8s!important}\n@keyframes micin{from{scale:.5;opacity:0}to{scale:1;opacity:1}}\n@keyframes micglow{0%,100%{box-shadow:0 0 6px 1px rgba(115,206,193,.45)}50%{box-shadow:0 0 20px 7px rgba(115,206,193,.8)}}\n/* rooms: the mic shows only while the content plays (reading, song, cartoon, game) so the child can wake Dino for help; never while Dino talks */\n#talk:has(#talkDino.talking) #mic,.ctx-room #mic,.ctx-lobby #mic,#dworld .smic,.tl-mic.on{display:none!important}\n#dMic svg{display:none}\n#dMic{padding-inline:32px!important}\n.ctx-room.reading-on:not(.rd-talk) #mic,.ctx-room.mu-play #mic,.ctx-room.tv-play #mic,.ctx-room.g-on:not(.g-talk) #mic{display:grid!important}\n.mic .ring,.mic .waves,.mic.on .waves{display:none!important}\n.mic.on .glyph{display:grid!important}\n.mic svg path,.smic svg path,.dmic svg path{fill:none!important}\n.mic svg rect,.smic svg rect,.dmic svg rect{fill:#5C3C24!important}.mic svg path,.smic svg path,.dmic svg path{stroke:#5C3C24!important}\n.dmic{left:50%!important;right:auto!important;bottom:18px!important;transform:translateX(-50%);width:auto!important;height:auto!important;border-radius:999px!important;\n  padding:14px 36px 14px 28px!important;display:flex!important;align-items:center;gap:14px}   /* home: a \"Talk to Dino\" pill at the bottom centre (Heidi chose option D, 10 Dec 2026) */\n.dmic svg{width:40px!important;height:56px!important}\n.dmic .lbl{font:800 30px/1 var(--f-display);color:#5C3C24;white-space:nowrap}\n.dmic::after{inset:-10px!important;border-radius:999px!important;border-width:5px!important}\n.dmic:active{transform:translateX(-50%) translateY(3px)}\n.ctx-lobby.needtap #mic{left:50%!important;right:auto!important;bottom:19px!important;transform:translateX(-50%)}\n.mscene .smic{display:none!important}   /* Islands are conversation-only. */\n.ctx-lobby.needtap .swave{-webkit-mask-image:linear-gradient(to right,#000 calc(50% - 76px),transparent calc(50% - 60px),transparent calc(50% + 60px),#000 calc(50% + 76px));mask-image:linear-gradient(to right,#000 calc(50% - 76px),transparent calc(50% - 60px),transparent calc(50% + 60px),#000 calc(50% + 76px))}   /* the wave leaves room for the mic */\n/* Keep the testing shortcut outside the child’s device. */\n#picnic-launcher{position:fixed;inset:auto 0 0;display:flex;justify-content:center;padding:8px 0 max(8px,env(safe-area-inset-bottom));background:var(--board);z-index:10;border-top:1px solid var(--line)}\nhtml:not(.app):has(#picnic-tester[hidden]) .dl-live-body{box-sizing:border-box;height:calc(100dvh - 71px - env(safe-area-inset-bottom,0px));overflow-y:auto;margin:0}\nhtml:not(.app):has(#picnic-tester[hidden]){overflow:hidden}\n#test-picnic{display:flex;align-items:center;gap:12px;padding:7px 18px 7px 8px;border:2px solid white;border-radius:99px;background:#275b50;color:white;box-shadow:0 4px 16px #1b263b38;font:800 18px/1.2 var(--f-display)}\n#test-picnic img{width:60px;height:36px;object-fit:cover;border-radius:99px}\n#test-picnic:hover{background:#19483e}\n#picnic-tester:not([hidden]) ~ #picnic-launcher{display:none}\nhtml:not(.app) .board:has(#picnic-tester:not([hidden])) .device{width:100%;max-width:max(440px,calc((100dvh - 245px)*1280/600));align-self:center;box-sizing:border-box}\n@media(max-height:550px){\n  #picnic-tester:not([hidden]){margin:0;padding:8px 12px;font-size:13px}\n  #picnic-tester .picnic-tools button,#picnic-tester form button,#picnic-tester #picnic-reply{padding:5px 8px}\n  #picnic-tester .picnic-tools,#picnic-tester .picnic-pages{gap:4px}\n  #picnic-tester .picnic-dialogue{margin:5px 0}\n  #picnic-tester .picnic-mic-status:empty{display:none}\n}\n\n.wisl.picnic-tile img {\n  aspect-ratio: 2 / 1;\n  object-fit: cover;\n  border: 8px solid #fff9e9;\n  border-radius: 32px;\n  box-shadow: 0 9px 0 #b67a48;\n}\n\n.picnic-stage { position: absolute; inset: 0; isolation: isolate; color: #5c3c24; font-family: \"Arial Rounded MT Bold\", \"Trebuchet MS\", sans-serif; }\n.picnic-background { position: absolute; inset: 0; width: 100%; height: 100%; max-width: none; }\n.picnic-dino { position: absolute; left: 4.9%; bottom: 16%; width: 22.7%; height: 63.7%; object-fit: contain; object-position: 50% 100%; filter: drop-shadow(0 5px 4px #5c3c2436); }\n.picnic-dino.cheer { animation: picnic-cheer .6s ease-in-out; }\n@keyframes picnic-cheer { 50% { transform: translateY(-25px) rotate(-4deg); } }\n.picnic-dino-drop, .picnic-child-drop { display: none; position: absolute; width: 22%; height: 25%; transform: translate(-50%, -50%); border-radius: 50%; border: 4px dashed #275b55; background: #73cec120; pointer-events: none; }\n.picnic-stage.drag-dino .picnic-dino-drop,\n.picnic-stage.drag-child .picnic-child-drop,\n.picnic-stage.choose-dino .picnic-dino-drop,\n.picnic-stage.choose-child .picnic-child-drop { display: block; }\n.picnic-stage.choose-dino .picnic-dino-drop:not(:disabled),\n.picnic-stage.choose-child .picnic-child-drop:not(:disabled) { pointer-events: auto; z-index: 3; }\n.picnic-stage.giving .picnic-dino-drop,\n.picnic-stage.serving .picnic-child-drop { border: 5px solid #73cec1; box-shadow: 0 0 0 3px #275b554d; }\n.picnic-food { position:absolute; inset:0; pointer-events:none }\n.picnic-serving { position: absolute; translate: 0 0; transform: translate(-50%, -50%); padding: 0; margin: 0; border: 0; background: transparent; aspect-ratio: 1; }\n.picnic-serving img { display: block; width: 100%; pointer-events: none; }\n.picnic-serving .picnic-half-left { clip-path: inset(0 50% 0 0); transform: translateX(22%); }\n.picnic-serving .picnic-half-right { clip-path: inset(0 0 0 50%); transform: translateX(-22%); }\n.picnic-serving.movable { pointer-events: auto; touch-action: none; cursor: grab; z-index: 1; }\n.picnic-serving.movable.suggested { border-radius: 18px; box-shadow: inset 0 0 0 3px #45644c; background: #faedd28a; }\n.picnic-serving.movable.selected { border-radius: 18px; box-shadow: inset 0 0 0 4px #275b55; background: #faedd28a; }\n.picnic-serving.movable:active { cursor: grabbing; z-index: 4; }\n.picnic-stage :focus-visible { outline: 4px solid #275b55; outline-offset: 4px; }\n.picnic-back,.picnic-ready {\n  position:absolute; top:22px; width:64px; height:64px; display:grid; place-items:center;\n  padding:0; border:0; border-radius:50%; color:#5c3c24; background:#faedd2; z-index:2;\n  box-shadow:0 3px 9px #5c3c2436;\n}\n.picnic-back { left:24px }\n.picnic-ready { right:24px; background:#347564; color:white }\n.picnic-stage [hidden],#picnic-tester [hidden],#picnic-tester[hidden],\n#picnic-tester:not([hidden]) + #heard { display:none!important }\n.picnic-stage.invite-drag:not(.drag-dino) :is(.picnic-dino-drop,.picnic-child-drop) {\n  display:block; pointer-events:none; border:4px dashed #408d80; opacity:.65;\n}\n.picnic-stage.invite-drag .suggested { animation:picnic-lift 2.8s ease-in-out infinite }\n.picnic-stage.invite-drag:has(.movable:active) .suggested { animation:none }\n@keyframes picnic-lift { 0%,60%,100% {scale:1} 15%,40% {scale:1.1} }\n@media (prefers-reduced-motion: reduce) { .picnic-stage * { animation:none!important } }\n#picnic-tester { width:100%; max-width:1280px; margin:10px auto; box-sizing:border-box;\n  padding:16px 20px; border:1px solid var(--line); border-radius:18px; background:var(--panel); color:var(--ink); font-size:15px }\n.picnic-tools,.picnic-pages,.picnic-demo form { display:flex; align-items:center; flex-wrap:wrap; gap:8px }\n.picnic-tools { justify-content:space-between }\n#picnic-tester button,#picnic-reply { border:0; background:#edf0f5; color:inherit; padding:9px 13px; border-radius:12px; font:inherit }\n#picnic-tester button:is([aria-pressed=\"true\"],[type=\"submit\"]) { background:#346954; color:white }\n#picnic-reply { flex:1; min-width:145px; background:white; border:1px solid #c8d0da }\n.picnic-dialogue { font-weight:700; margin:12px 0 }\n.picnic-drag-hint,.picnic-mic-status { color:var(--ink-soft); font-size:14px; margin:6px 0 }\n\n\n:host {\n  display: block;\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  overflow: hidden;\n  contain: layout style;\n}\n.dl-live-root, .dl-live-body {\n  position: relative;\n  width: 100%;\n  height: 100%;\n  margin: 0 !important;\n  padding: 0 !important;\n  overflow: hidden !important;\n  background: #4fa9e4 url(assets/v240/live/assets/home2d.jpg) center/cover no-repeat !important;\n}\n.dl-live-body::before {\n  display: none !important;\n}\n.dl-live-root .board {\n  position: absolute !important;\n  inset: 0 !important;\n  width: 100% !important;\n  height: 100% !important;\n  max-width: none !important;\n  margin: 0 !important;\n  padding: 0 !important;\n  display: flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  gap: 0 !important;\n}\n.dl-live-root .board > *:not(.device) {\n  display: none !important;\n}\n.dl-live-root .turn {\n  display: none !important;\n}\n.dl-live-root .device {\n  position: relative !important;\n  width: 100% !important;\n  height: 100% !important;\n  padding: 0 !important;\n  margin: 0 !important;\n  background: transparent !important;\n  box-shadow: none !important;\n  border-radius: 0 !important;\n  display: flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n}\n.dl-live-root .screen {\n  position: relative !important;\n  width: 100% !important;\n  height: 100% !important;\n  aspect-ratio: auto !important;\n  border-radius: 0 !important;\n  overflow: hidden !important;\n  background: #9fdcff !important;\n}\n.dl-live-root .stage {\n  position: absolute !important;\n  width: 1280px !important;\n  height: 600px !important;\n  transform-origin: 0 0 !important;\n}\n";
  const LIVE_HTML = "<div class=\"board\">\n  <div class=\"board-head\">\n    <h1>Dino-Live</h1><span class=\"ver\">V11 · Ages 3–4 · EN/ZH</span>\n    <p>Click around to try it. To ask for a change, refer to the area number (turn on \"Show area numbers\" below).</p>\n    <button class=\"app-go\" id=\"appGo\">Full screen (phone / tablet)</button>\n  </div>\n\n  <div class=\"device\"><div class=\"screen\" id=\"screen\"><div class=\"stage\" id=\"stage\">\n\n    <!-- HOME -->\n    <section class=\"page\" id=\"home\">\n      <div class=\"strip wdrag\" id=\"strip\">\n      <div class=\"world\" id=\"world\">\n        <div class=\"map\" id=\"map\"></div>\n        <div class=\"house-glow\"></div>\n        <div class=\"egg\" id=\"egg\" data-warm=\"0\" hidden></div>\n        <div class=\"home-dino\" id=\"homeWrap\">\n          <div class=\"mood-bubble\" id=\"moodBubble\"></div>\n          <div class=\"dino\" id=\"homeDino\"></div>\n          <div class=\"shadow\"></div>\n        </div>\n        <div class=\"night\"><div class=\"night-stars\" id=\"nightStars\"></div></div>\n        <div class=\"confetti-rain\" id=\"rain\"></div>\n        <div class=\"fx\" id=\"homeFx\"></div>\n      </div>\n      <div class=\"skyext\"></div>\n      <svg class=\"wpath\" id=\"wpath\"></svg>\n      <div id=\"wisls\"></div>\n      </div>\n      <div class=\"whint\" id=\"whint\" role=\"img\" aria-label=\"往這邊拖，去小島探險\"><b>›</b><b>›</b><b>›</b></div>\n      <div class=\"hud\">\n        <button class=\"parent-btn\" id=\"parentBtn\" data-tag=\"H5\">家長</button>\n        <div class=\"stuff\" data-tag=\"H3\">\n          <button class=\"jb\" data-tab=\"outfit\" aria-label=\"衣服\"><span class=\"ic\"></span></button>\n          <button class=\"jb\" data-tab=\"deco\" aria-label=\"小屋\"><span class=\"ic\"></span></button>\n          <button class=\"jb\" data-tab=\"gadget\" aria-label=\"寶貝\"><span class=\"ic\"></span></button>\n        </div>\n        <button class=\"dmic\" id=\"dMic\" aria-label=\"和 Dino 說話\"><svg viewBox=\"0 0 25 34\" aria-hidden=\"true\"><rect x=\"6.5\" y=\"0.5\" width=\"12\" height=\"20\" rx=\"6\" fill=\"#5C3C24\"/><path d=\"M2.2 14.5a10.3 10.3 0 0 0 20.6 0\" stroke=\"#5C3C24\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M12.5 25v6.5\" stroke=\"#5C3C24\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M7.5 32.3h10\" stroke=\"#5C3C24\" stroke-width=\"3.2\" stroke-linecap=\"round\"/></svg><span class=\"lbl\">Talk to Dino</span></button>\n        <div class=\"callbar\" data-tag=\"H4\">\n          <button class=\"talk-btn\" id=\"talkBtn\" aria-label=\"和 Dino 說話\"><svg class=\"vcam\" viewBox=\"0 3.5 48 40\"><rect x=\"17\" y=\"6\" width=\"14\" height=\"23\" rx=\"7\" fill=\"#fff\"/><path d=\"M11 22a13 13 0 0 0 26 0\" stroke=\"#fff\" stroke-width=\"3.6\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M24 35v6M18 41h12\" stroke=\"#fff\" stroke-width=\"3.6\" stroke-linecap=\"round\"/></svg><svg class=\"vhand\" viewBox=\"0 0 48 48\"><path d=\"M17 26V13a2.6 2.6 0 0 1 5.2 0v10M22.2 22V10.5a2.6 2.6 0 0 1 5.2 0V22M27.4 22v-9a2.6 2.6 0 0 1 5.2 0v10M32.6 24v-5a2.6 2.6 0 0 1 5.2 0v9c0 7-4.6 12-11 12h-1.6c-4 0-6.6-2-8.6-5l-5-7.6a2.5 2.5 0 0 1 4-3L17 27\" fill=\"#fff\" stroke=\"#fff\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/></svg><img id=\"btnFace\" src=\"assets/v240/live/assets/n/DH.png\" alt=\"\" hidden><span class=\"dino\" id=\"btnDino\" hidden></span><span id=\"micGlyph\" hidden></span><span class=\"tl\" id=\"talkTxt\" hidden>和 Dino 說話</span></button>\n        </div>\n      </div>\n      <div class=\"sheet-scrim\" id=\"sheetScrim\" hidden></div>\n      <div class=\"sheet\" id=\"sheet\" hidden data-tag=\"H6\"><i class=\"grab\" aria-hidden=\"true\"></i>\n        <div class=\"sheet-top\">\n          <h3>Dino 的寶貝</h3>\n          <div class=\"tabs\" role=\"tablist\">\n            <button role=\"tab\" data-t=\"outfit\" aria-label=\"衣服\"><img src=\"assets/v240/live/assets/p/hud1-2d.svg\" alt=\"\"></button>\n            <button role=\"tab\" data-t=\"deco\" aria-label=\"小屋\"><img src=\"assets/v240/live/assets/p/hud2-2d.svg\" alt=\"\"></button>\n            <button role=\"tab\" data-t=\"gadget\" aria-label=\"小道具\"><img src=\"assets/v240/live/assets/p/hud3-2d.svg\" alt=\"\"></button>\n          </div>\n          <button class=\"x\" id=\"sheetX\" aria-label=\"關閉\"></button>\n        </div>\n        <div class=\"items\" id=\"items\"></div>\n      </div>\n      <div class=\"gate\" id=\"gate\" hidden>\n        <div class=\"gate-card\">\n          <div class=\"gate-left\">\n            <img class=\"gate-dino\" src=\"assets/v240/live/assets/D1.png\" alt=\"\">\n            <h3>家長專區</h3>\n            <p class=\"gate-ask\">請輸入您的出生年份</p>\n            <div class=\"gate-dots\" id=\"gateDots\"><i></i><i></i><i></i><i></i></div>\n          </div>\n          <div class=\"gate-keys\" id=\"gateKeys\"></div>\n          <div class=\"hold\" id=\"hold\"><svg class=\"ring\" viewBox=\"0 0 120 120\"><circle id=\"holdRing\" cx=\"60\" cy=\"60\" r=\"55\"/></svg></div>\n          <button class=\"gate-cancel\" id=\"gateCancel\" aria-label=\"返回\"><svg viewBox=\"0 0 24 24\"><path d=\"M6 6l12 12M18 6L6 18\" stroke=\"#fff\" stroke-width=\"3.6\" stroke-linecap=\"round\"/></svg></button>\n        </div>\n      </div>\n      <aside class=\"parent\" id=\"parent\" hidden data-tag=\"H7\"></aside>\n      <div class=\"portal\" id=\"portal\" hidden><img class=\"pposter\" id=\"pposter\" alt=\"\"><video id=\"pvid\" muted playsinline preload=\"auto\"></video><div class=\"flash\"></div><button class=\"skip\" id=\"pskip\">跳過 ›</button></div>\n      <div class=\"mscene\" id=\"mscene\" hidden data-tag=\"H8\"></div>\n    </section>\n\n    <!-- TALK -->\n    <section class=\"page ctx-lobby\" id=\"talk\" hidden>\n      <div class=\"tbg\" id=\"tbg\"></div>\n      <div id=\"room\"></div>\n      <div class=\"tdwrap\" id=\"tdWrap\"><div class=\"dino\" id=\"talkDino\"></div><div class=\"shadow\"></div><div class=\"tap\" id=\"tdTap\"></div></div>\n      <div class=\"bubble hide\" id=\"bubble\" data-tag=\"T2\"><div class=\"en\" id=\"bEn\"></div><div class=\"zh\" id=\"bZh\"></div><button class=\"spk\" id=\"bSpk\" aria-label=\"再聽一次\"></button></div>\n      <div class=\"plan hide\" id=\"plan\" data-tag=\"T3\"></div>\n      <button class=\"mic\" id=\"mic\" data-tag=\"T4\" aria-label=\"點擊說話\"><span class=\"ring\"></span><span class=\"ring\"></span><span class=\"glyph\" id=\"micIc\"></span><span class=\"waves\"><i></i><i></i><i></i><i></i><i></i></span></button>\n      <div class=\"mic-lbl\" id=\"micLbl\">點擊說話</div>\n      <div class=\"swave off\" id=\"swave\"></div>\n      <button class=\"tbtn\" id=\"backBtn\" data-tag=\"T1\" aria-label=\"返回\"></button>\n      <div class=\"fx\" id=\"talkFx\"></div>\n    </section>\n\n    <div class=\"dark\" id=\"dark\"></div>\n    <div class=\"nightz\" id=\"night\" hidden><span class=\"star\" style=\"left:120px;top:70px\">★</span><span class=\"star\" style=\"left:250px;top:180px;animation-delay:.6s\">★</span><span class=\"star\" style=\"left:1080px;top:90px;animation-delay:1.1s\">★</span><span class=\"star\" style=\"left:1160px;top:230px;animation-delay:.3s\">★</span><span class=\"star\" style=\"left:990px;top:40px;animation-delay:1.6s;font-size:18px\">★</span>\n      <img class=\"sleepimg\" src=\"assets/v240/live/assets/sleep-moon.jpg\" alt=\"\">\n      <div class=\"paycard\"><h3>Dino 睡著了！明天再來，或開通 Dino Live 隨時陪 Dino 玩</h3><p>免費每天 10 分鐘。開通 Dino Live，想玩多久就玩多久。</p><div class=\"btns\"><button class=\"b2\" id=\"payTomorrow\">明天再來</button><button class=\"b1\" id=\"payLive\">開通 Dino Live ✦</button></div></div>\n    </div>\n    <section class=\"page sub\" id=\"classroom\" hidden data-tag=\"C1\"></section>\n    <section class=\"page sub\" id=\"dworld\" hidden data-tag=\"W1\"></section>\n    <div class=\"iris\" id=\"iris\"></div>\n    <div class=\"flash\" id=\"flash\"></div>\n  </div></div></div>\n  <section id=\"picnic-tester\" aria-label=\"Picnic tester\" hidden></section>\n  <div class=\"heard\" id=\"heard\"></div>\n  <div class=\"caption\" id=\"caption\"></div>\n  <div class=\"turn\" aria-label=\"Turn sideways\"><i></i><span>轉過來 · Turn sideways</span></div>\n\n  <section class=\"console\" aria-label=\"Prototype console\">\n    <div class=\"ctl\"><h2>Page</h2><div class=\"seg\" data-k=\"page\"><button data-v=\"home\">Home (top-down)</button><button data-v=\"talk\">Talk (face to face)</button><button data-v=\"world\">Dino's Room</button></div></div>\n    <div class=\"ctl\"><h2>Dino growth stage</h2><div class=\"seg\" data-k=\"stage\"><button data-v=\"egg\">Egg</button><button data-v=\"kid\">Dino</button></div><p class=\"rule\" id=\"stageRule\"></p></div>\n    <div class=\"ctl\"><h2>Free time (10 minutes a day)</h2><div class=\"seg\"><button id=\"timeUp\">Free time is up</button><button id=\"wakeUp\">Next day (Dino awake)</button></div><p class=\"rule\">Pretend today's 10 free minutes are used up. Anything playing finishes first; back in the lobby Dino says goodbye and asks the child to turn off the light A card drops from the top and the room dims: the child taps the light on the card (if nobody does, Dino does it after 7 seconds). Click: dark, Dino asleep on the moon, which quickly zooms small as the Dino Live card comes in. \"開通 Dino Live\" opens the hold-for-2-seconds parent gate first. Dino himself never talks about paying. Dino Live has no time limit.</p></div>\n    <div class=\"ctl\"><h2>Where Dino is (home page wandering)</h2><div class=\"seg\" data-k=\"spot\"><button data-v=\"auto\">Auto wander</button><button data-v=\"home\">Treehouse</button><button data-v=\"pond\">Pond</button><button data-v=\"gym\">Lighthouse</button></div><p class=\"rule\">Dino walks between three places: the treehouse, the pond and the lighthouse. The talk page background is a close-up of the place where he is standing.</p></div>\n    <div class=\"ctl\"><h2>Jump to a room</h2><div class=\"seg\" data-k=\"room\"><button class=\"go\" data-v=\"reading\">Book Room</button><button class=\"go\" data-v=\"tv\">Cartoon Room</button><button class=\"go\" data-v=\"music\">Music Room</button><button class=\"go\" data-v=\"game\">Game Room</button><button class=\"go\" data-v=\"isle\">Island trip</button><button class=\"go\" data-v=\"picnic\">Picnic Island</button><button data-v=\"reset\">Reset today's plan</button></div></div>\n    <div class=\"ctl\"><h2>Language</h2><div class=\"seg\" data-k=\"lang\"><button data-v=\"zh\">Chinese</button><button data-v=\"en\">English</button></div><p class=\"rule\">Dino always speaks English (for learning). Chinese mode adds a line of Chinese translation underneath; English mode shows no Chinese.</p></div>\n    <div class=\"ctl\"><h2>App language (the book's second voice)</h2><select id=\"bookLang\" style=\"font:700 14px/1 inherit;padding:8px 10px;border-radius:12px;border:0;background:#f1f2f8;color:var(--ink)\"><option value=\"auto\">Same as \"Language\" above</option><option value=\"\">English</option><option value=\"ar-AE\">Arabic</option><option value=\"de-DE\">German</option><option value=\"es-ES\">Spanish</option><option value=\"fr-FR\">French</option><option value=\"hi-IN\">Hindi</option><option value=\"id-ID\">Indonesian</option><option value=\"it-IT\">Italian</option><option value=\"ja-JP\">Japanese</option><option value=\"ko-KR\">Korean</option><option value=\"nl-NL\">Dutch</option><option value=\"pl-PL\">Polish</option><option value=\"pt-PT\">Portuguese</option><option value=\"ru-RU\">Russian</option><option value=\"th-TH\">Thai</option><option value=\"tr-TR\">Turkish</option><option value=\"vi-VN\">Vietnamese</option><option value=\"zh-CN\">Chinese (Simplified)</option><option value=\"zh-TW\">Chinese (Traditional)</option></select><p class=\"rule\">Books are read by the recorded teacher's voice, not by Dino. English always plays first; then the same page in the app language, so the child hears English and then their own language. An English app plays English only. No recordings yet for Malay and Hong Kong Cantonese.</p></div>\n    <div class=\"ctl\"><h2>Display</h2><div class=\"seg\"><button id=\"tagToggle\" aria-pressed=\"false\">Show area numbers</button><button id=\"soundToggle\" aria-pressed=\"true\">Sound: on</button></div></div>\n  </section>\n\n  <section class=\"notes\">\n    <div class=\"ncard\"><h3>Home · top-down companion</h3><dl>\n      <dt>H1</dt><dd>Child's avatar + Dino's growth path (egg → Dino) + days together</dd>\n      <dt>H2</dt><dd>Dino itself: wanders around planet Ora on its own; the bubble above its head shows its mood with icons only (heart / tired / Zzz / lantern / misses you). Tap Dino and it acts cute.</dd>\n      <dt>H3</dt><dd>Dino's treasures: outfits, home decorations and gadgets, unlocked by learning. Whatever is equipped appears on the map.</dd>\n      <dt>H4</dt><dd>The single main button, \"Talk to Dino\": the camera zooms in to face to face.</dd>\n      <dt>H5</dt><dd>Parent entry, deliberately small and dim; opens only after a 2-second press (so children do not tap it by accident).</dd>\n      <dt>H6</dt><dd>Treasure drawer (slides up from the bottom).</dd>\n      <dt>H7</dt><dd>Parent growth panel: days together, daily learning, times spoken, words learned, milestones, the child's recordings.</dd>\n    </dl></div>\n    <div class=\"ncard\"><h3>Talk page · face to face</h3><dl>\n      <dt>T1</dt><dd>Top left: back to home (from the lobby) / back to the lobby (from a room)</dd>\n      <dt>T2</dt><dd>Dino's speech bubble: large English text + small Chinese text + listen again</dd>\n      <dt>T3</dt><dd>Dino's magic: only when Dino suggests something. A cloud puffs out of him, all his things circle round it, and his pick stops at the front, big. The full show once per visit, then a quick spin. A touch brings a picture to the front; only a yes opens the room</dd>\n      <dt>T4</dt><dd>Talk button. If the child does not speak, Dino does not start on its own; it only waves as a reminder.</dd>\n    </dl><p>When the child picks one, Dino walks off screen, the camera transitions to that room, and Dino walks in and \"transforms\" into a new outfit.</p></div>\n    <div class=\"ncard\"><h3>Four rooms</h3><dl>\n      <dt>R1</dt><dd>Book Room: Dino reads along in a beret; big page-turn buttons; tap the speaker to hear the original audio</dd>\n      <dt>R2</dt><dd>Cartoon Room: Dino sits on the sofa in teddy-bear pyjamas, with \"Rina's seat\" saved next to it. Two buttons beside the TV change the cartoon</dd>\n      <dt>R3</dt><dd>Music Room: Dino puts on headphones and drops the needle, and dances when the record spins. Tap the record to see the lyrics</dd>\n      <dt>R4</dt><dd>Game Room: Dino wears a sports cap, and you pop balloons together to learn colours</dd>\n    </dl></div>\n  </section>\n  <footer id=\"picnic-launcher\">\n    <button type=\"button\" id=\"test-picnic\" aria-controls=\"picnic-tester\">\n      <img src=\"assets/v240/live/assets/w/i_picnic.png\" alt=\"\"><span>Test Picnic Island</span>\n      <svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2.5\" aria-hidden=\"true\"><path d=\"M4 12h15m-6-6 6 6-6 6\"/></svg>\n    </button>\n  </footer>\n</div>\n\n";

  // Run picnic-assets & picnic (register window.DinoPicnicAssets & window.DinoPicnic)
  window.DinoPicnicAssets = {"backgrounds": {"01-garden-gate": "assets/v240/live/assets/picnic/01-garden-gate.jpg", "02-snack-table": "assets/v240/live/assets/picnic/02-snack-table.jpg", "03-meadow": "assets/v240/live/assets/picnic/03-meadow.jpg", "04-picnic-plates": "assets/v240/live/assets/picnic/04-picnic-plates.jpg"}, "sprites": {"apple": "assets/v240/live/assets/picnic/apple.png", "banana": "assets/v240/live/assets/picnic/banana.png", "crackers": "assets/v240/live/assets/picnic/crackers.png", "sandwich": "assets/v240/live/assets/picnic/sandwich.png", "strawberries": "assets/v240/live/assets/picnic/strawberries.png", "watermelon": "assets/v240/live/assets/picnic/watermelon.png"}, "positions": {"dinoPlate": {"x": 0.544, "y": 0.581, "size": 0.118}, "childPlate": {"x": 0.79, "y": 0.581, "size": 0.118}, "loose": {"x": 0.77, "y": 0.817, "size": 0.118}, "fallbackTray": {"xSlots": [0.38, 0.47, 0.56, 0.67, 0.76, 0.85], "y": 0.801, "size": 0.073}, "plateSlots": [[], [{"dx": 0, "dy": 0, "size": 0.118}], [{"dx": -0.043, "dy": 0, "size": 0.085}, {"dx": 0.043, "dy": 0, "size": 0.085}], [{"dx": -0.041, "dy": -0.036, "size": 0.064}, {"dx": 0.041, "dy": -0.036, "size": 0.064}, {"dx": 0, "dy": 0.044, "size": 0.064}], [{"dx": -0.036, "dy": -0.046, "size": 0.064}, {"dx": 0.036, "dy": -0.046, "size": 0.064}, {"dx": -0.036, "dy": 0.051, "size": 0.064}, {"dx": 0.036, "dy": 0.051, "size": 0.064}], [{"dx": -0.055, "dy": -0.043, "size": 0.054}, {"dx": 0, "dy": -0.043, "size": 0.054}, {"dx": 0.055, "dy": -0.043, "size": 0.054}, {"dx": -0.031, "dy": 0.052, "size": 0.056}, {"dx": 0.031, "dy": 0.052, "size": 0.056}], [{"dx": -0.055, "dy": -0.043, "size": 0.054}, {"dx": 0, "dy": -0.043, "size": 0.054}, {"dx": 0.055, "dy": -0.043, "size": 0.054}, {"dx": -0.055, "dy": 0.052, "size": 0.054}, {"dx": 0, "dy": 0.052, "size": 0.054}, {"dx": 0.055, "dy": 0.052, "size": 0.054}], [{"dx": -0.064, "dy": -0.043, "size": 0.045}, {"dx": -0.021, "dy": -0.043, "size": 0.045}, {"dx": 0.021, "dy": -0.043, "size": 0.045}, {"dx": 0.064, "dy": -0.043, "size": 0.045}, {"dx": -0.048, "dy": 0.052, "size": 0.045}, {"dx": 0, "dy": 0.052, "size": 0.045}, {"dx": 0.048, "dy": 0.052, "size": 0.045}]], "basketSlots": [{"x": 0.797, "y": 0.354, "size": 0.033}, {"x": 0.822, "y": 0.354, "size": 0.033}, {"x": 0.847, "y": 0.354, "size": 0.033}, {"x": 0.797, "y": 0.383, "size": 0.033}, {"x": 0.822, "y": 0.383, "size": 0.033}, {"x": 0.847, "y": 0.383, "size": 0.033}]}};

  (() => {
  const foods = {
    apple: ['apple slices', /apple|蘋果|苹果/i],
    strawberries: ['strawberries', /strawberr|草莓/i],
    sandwich: ['a sandwich', /sandwich|三明治/i],
    banana: ['a banana', /banana|香蕉/i],
    watermelon: ['watermelon', /watermelon|西瓜/i],
    crackers: ['crackers', /cracker|餅乾|饼干/i],
  };
  const backgrounds = ['01-garden-gate', '02-snack-table', '03-meadow', '04-picnic-plates'];
  const openings = [
    'I brought a picnic blanket. Will you come with me?',
    'What looks good to you?',
    'There’s our blanket! What can you see from here?',
    'Two plates! One for you and one for me. What should I have?',
  ];
  const prompts = [
    'Look at that basket. Shall we take it?',
    'Would you like apple slices or strawberries?',
    'I can see a big tree. Shall we look down at our picnic?',
    'I like little sandwiches. Shall we put one on my plate?',
  ];
  const onward = [
    'Let’s see what we can pack.', 'Let’s find our picnic spot.',
    'Let’s look at our picnic.', 'I’d like a little sandwich. Let’s fill our plates.',
  ];
  const next = /^(?:next|yes|okay|ok|let.?s go|go on|show me|i.m ready|繼續|继续|好)[.! ]*$/i;
  const skip = /^(?:skip|skip it|no thanks|i.m done|跳過|跳过)[.! ]*$/i;
  const ready = /^(?:ready to eat|i.m ready to eat|let.?s eat|done|all done|that.s enough)[.! ]*$/i;
  const allFoods = /^(?:(?:(?:i (?:want|choose|would like)|can i (?:have|try)|let.s try)\s+)?(?:all(?: (?:of them|the foods|six(?: foods)?))?|everything|a little of everything)(?:,? please)?|(?:我)?(?:想)?(?:全都要|都要|要全部))[.!?。！ ]*$/i;
  const noFood = /^(?:none|nothing(?: for me)?|no food(?: for me)?|i (?:don.t want (?:anything|any food)|want nothing)|(?:我)?(?:什么|什麼)?(?:都)?不(?:想)?要(?:吃|食物)?)[.!?。！ ]*$/i;
  const decline = /^(?:no|no,? thanks|no,? thank you|不用(?:了)?|不要(?:了)?)[.!?。！ ]*$/i;
  const acceptShare = /^(?:please|share a sandwich|yes,? please|可以|好啊|好呀)[.!?。！ ]*$/i;
  const keepAll = /^(?:i (?:want to|will|.ll) keep (?:everything|it all)|i don.t want to share|no sharing|我想自己吃|我不想分享)[.!?。！ ]*$/i;
  const half = /\b(?:share|split|half|each)\b|一半|分一半|一起吃|分享/i;
  const recipients = [
    ['Mom', /\b(?:mom|mum|mother)\b|妈妈|媽媽/i],
    ['Dad', /\b(?:dad|father)\b|爸爸/i],
    ['your friend', /\b(?:friend|buddy)\b|朋友/i],
    ['your sister', /\bsister\b|姐姐|妹妹/i],
    ['your brother', /\bbrother\b|哥哥|弟弟/i],
    ['you', /\b(?:for me|to me|i.ll keep|i keep|my plate)\b|给我|給我|我自己/i],
    ['Dino', /\b(?:dino|for you|to you|with you|your plate)\b|给你|給你/i],
  ];
  const plateLimit = Object.keys(foods).length;
  const foodList = new Intl.ListFormat('en', { style: 'long', type: 'conjunction' });
  window.DinoPicnic = function openPicnic(host, assets, dinoImage, speak, onBack, tester) {
    let page = 0;
    let choice = null;
    let selection = null;
    const served = [];
    const shares = new Map();
    let sandwichOffer = false;
    let splitDinoSandwich = false;
    let turns = 0;
    let prompted = false;
    let ended = false;
    let active = true;
    let timer;
    let revision = 0;
    let recognizer;
    let listening = false;
    let speechPage = -1;

    host.innerHTML = `<div class="picnic-stage">
      <img class="picnic-background" alt="">
      <img class="picnic-dino" alt="Dino">
      <button class="picnic-dino-drop" type="button" aria-label="Put selected food on Dino’s plate" disabled></button>
      <button class="picnic-child-drop" type="button" aria-label="Put selected food on your plate" disabled></button>
      <div class="picnic-food"></div>
      <button class="picnic-back" type="button" aria-label="Back to islands"><svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true"><path d="m15 5-7 7 7 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
      <button class="picnic-ready" type="button" aria-label="Ready to eat" hidden><svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true"><path d="m4 12 5 5L20 6" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
    </div>`;
    tester.hidden = false;
    tester.innerHTML = `<div class="picnic-tools"><strong>Picnic tester</strong>
      <div class="picnic-pages" aria-label="Jump to page">
        ${['Gate','Food','Meadow','Plates','Serve','Share'].map((name,i)=>`<button type="button" data-page-index="${i}">${i+1} · ${name}</button>`).join('')}
      </div>
      <button class="picnic-reset" type="button">Restart</button></div>
      <div class="picnic-dialogue" role="status"></div>
      <div class="picnic-drag-hint" hidden></div>
      <div class="picnic-demo"><form>
        <input id="picnic-reply" aria-label="Child’s reply" autocomplete="off" maxlength="180" placeholder="Type a reply as the child">
        <button type="submit">Send</button>
        <button class="picnic-mic" type="button" aria-pressed="false">Test voice</button>
        <button class="picnic-no-food" type="button" hidden>No food for me</button>
        <span class="picnic-share-actions" hidden>
          <button class="picnic-accept-share" type="button">Yes, please</button>
          <button class="picnic-decline-share" type="button">No, thanks</button>
        </span>
        <button class="picnic-finish" type="button" hidden>All done</button>
      </form><div class="picnic-mic-status" aria-live="polite"></div></div>
      <button class="picnic-exit" type="button" hidden>Back to islands</button>`;
    const pick = (selector) => host.querySelector(selector) || tester.querySelector(selector);
    const pages = tester.querySelectorAll('[data-page-index]');
    function jump(index, reset = false) {
      interrupt();
      if (recognizer) {
        recognizer.onresult = recognizer.onend = recognizer.onerror = null;
        recognizer.abort();
        recognizer = null;
      }
      setListening(false);
      if (reset || index < 4 || ended || choice === 'none' && index === 4) {
        choice = null;
        served.length = 0;
        shares.clear();
        splitDinoSandwich = false;
      }
      ended = sandwichOffer = false;
      input.value = voiceStatus.textContent = '';
      transcript.hidden = mic.hidden = false;
      pick('.picnic-exit').hidden = pick('.picnic-share-actions').hidden = pick('.picnic-finish').hidden = true;
      openPage(index);
    }
    pages.forEach((button,i) => { button.onclick = () => jump(i); });
    pick('.picnic-reset').onclick = () => jump(0,true);
    const board = pick('.picnic-stage');
    const body = pick('.picnic-food');
    const caption = pick('.picnic-dialogue');
    const mic = pick('.picnic-mic');
    const transcript = pick('.picnic-demo');
    const input = pick('#picnic-reply');
    const voiceStatus = pick('.picnic-mic-status');
    const { dinoPlate, childPlate } = assets.positions;
    const dinoTarget = pick('.picnic-dino-drop');
    const childTarget = pick('.picnic-child-drop');
    dinoTarget.style.cssText = `left:${dinoPlate.x * 100}%;top:${(dinoPlate.y + .027) * 100}%`;
    childTarget.style.cssText = `left:${childPlate.x * 100}%;top:${(childPlate.y + .027) * 100}%`;
    dinoTarget.onclick = () => placeSelected('Dino');
    childTarget.onclick = () => placeSelected('child');
    pick('.picnic-dino').src = dinoImage;
    pick('.picnic-back').onclick = onBack;
    pick('.picnic-exit').onclick = onBack;
    pick('.picnic-ready').onclick = () => moveOn('Let’s tuck in!');
    pick('.picnic-no-food').onclick = skipFood;
    pick('.picnic-accept-share').onclick = () => answerSandwichOffer(true);
    pick('.picnic-decline-share').onclick = () => answerSandwichOffer(false);
    pick('.picnic-finish').onclick = () => finishVisit();

    function interrupt() {
      clearTimeout(timer);
      revision += 1;
      window.speechSynthesis?.cancel();
    }

    function afterLine(line, callback) {
      interrupt();
      const current = revision;
      caption.textContent = line;
      const voice = speak(line);
      const finish = () => {
        if (!active || current !== revision) return;
        clearTimeout(timer);
        revision += 1;
        callback?.();
      };
      if (voice) voice.addEventListener('end', finish, { once: true });
      if (callback) timer = setTimeout(finish, Math.min(8500, Math.max(1250, line.length * 65)));
    }

    function waitForReply() {
      if (listening || document.activeElement === input || ended || page > 3) return;
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (!active || listening || document.activeElement === input) return;
        if (prompted) {
          moveOn(onward[page]);
        } else {
          prompted = true;
          afterLine(prompts[page], waitForReply);
        }
      }, 18000);
    }

    function moveOn(line) {
      afterLine(line, () => {
        if (!listening) openPage(page + 1);
      });
    }

    function openPage(index) {
      page = index;
      selection = null;
      turns = 0;
      prompted = false;
      board.dataset.page = `${page + 1}`;
      pages.forEach((button,i) => button.setAttribute('aria-pressed', String(i === page)));
      const background = backgrounds[Math.min(index, 3)];
      pick('.picnic-background').src = assets.backgrounds[background];
      renderFood();
      if (page < 4) afterLine(openings[page], waitForReply);
      if (page === 4) {
        if (choice === 'none') {
          moveOn('Okay. Let’s sit down together.');
          return;
        }
        const invitation = choice === 'all' ? 'Let’s try a little of everything! Drag a food to either plate.' :
          choice ? `Can you drag ${foods[choice][0]} to one of our plates?` :
          'Choose a food and drag it to either plate.';
        afterLine(invitation);
      }
      if (page === 5) beginSharing();
    }

    function skipFood() {
      if (page !== 4) return;
      choice = 'none';
      selection = null;
      for (let i = served.length - 1; i >= 0; i--) {
        if (!shares.has(served[i])) served.splice(i, 1);
      }
      renderFood();
      moveOn('Okay. Let’s sit down together.');
    }

    function beginSharing() {
      sandwichOffer = !served.length || choice === 'none';
      pick('.picnic-share-actions').hidden = !sandwichOffer;
      pick('.picnic-finish').hidden = sandwichOffer;
      if (sandwichOffer) {
        afterLine('Would you like half of my sandwich? We can share it.');
        return;
      }
      const recap = shares.size ? 'We filled our picnic plates together!' :
        served.length === plateLimit ? 'A little of everything for you, and a sandwich for me!' :
        served.length === 1 && served[0] === 'sandwich' ? 'Two little sandwiches. One for you and one for me!' :
          `You chose ${foodList.format(served.map((food) => foods[food][0]))}. I chose a sandwich.`;
      afterLine(`${recap} You can drag food to my plate, or tell me who it’s for.`);
    }

    function answerSandwichOffer(yes) {
      if (!sandwichOffer || ended) return;
      sandwichOffer = false;
      pick('.picnic-share-actions').hidden = true;
      if (!yes) {
        finishVisit('Of course. We can just sit together. I liked coming here with you!');
        return;
      }
      splitDinoSandwich = true;
      renderFood();
      pick('.picnic-finish').hidden = false;
      afterLine('Here’s half for you, and I’ll keep half. One for you, one for me!');
    }

    function finishVisit(message = 'I liked having a picnic with you. See you on our next island!') {
      if (ended) return;
      ended = true;
      selection = null;
      afterLine(message);
      pick('.picnic-exit').hidden = false;
      pick('.picnic-finish').hidden = true;
      pick('.picnic-share-actions').hidden = true;
      mic.hidden = true;
      transcript.hidden = true;
      renderFood();
    }

    function shareReply(line) {
      if (sandwichOffer) {
        if (skip.test(line) || noFood.test(line) || decline.test(line) || ready.test(line) ||
            /\b(?:no|don.t|not)\b|不/i.test(line)) answerSandwichOffer(false);
        else if (next.test(line) || acceptShare.test(line) || /\b(?:yes|half|split|share)\b|一半|分享/i.test(line)) answerSandwichOffer(true);
        else afterLine('Would you like half of my sandwich? You can say yes or no.');
        return;
      }
      if (skip.test(line) || ready.test(line) || next.test(line) || decline.test(line) || noFood.test(line) || keepAll.test(line)) {
        finishVisit();
        return;
      }
      const clauses = line.split(/\s+(?:and|then)\s+|[，,；;]/i).filter((part) => part.trim());
      const who = (part) => recipients.find(([, pattern]) => pattern.test(part))?.[0];
      const plans = clauses.length > 1 && clauses.every((part) => who(part)) ? clauses : [line];
      const responses = [];
      for (const plan of plans) {
        const split = half.test(plan);
        const person = who(plan) || (split ? 'Dino' : null);
        const options = served.filter((food) => foods[food][1].test(plan));
        if (person === 'Dino' && split && foods.sandwich[1].test(plan) &&
            (!options.length || /your sandwich|你的三明治/i.test(plan))) {
          splitDinoSandwich = true;
          responses.push('Half my sandwich for you, and half for me.');
          continue;
        }
        if (!person) continue;
        for (const food of options) {
          const name = foods[food][0];
          if (person === 'you') {
            shares.delete(food);
            responses.push(`You can keep ${name}.`);
          } else {
            shares.set(food, { person, split });
            if (person === 'Dino') responses.push(split ? `Let’s share ${name}. Some for you and some for me.` : `You’re giving me ${name}. Thank you!`);
            else responses.push(split ? `Let’s split ${name}. Some for ${person}, and some for you.` : `Let’s save ${name} in the basket for ${person}.`);
          }
        }
      }
      if (responses.length) {
        selection = null;
        renderFood();
        afterLine(responses.join(' '));
      } else if (half.test(line) || /\b(?:give|save|for|keep)\b|给|給|留/i.test(line)) {
        afterLine('Which food would you like to share, and who is it for?');
      } else {
        afterLine('I’m glad we had a picnic. Is there anything you’d like to share, or are you all done?');
      }
    }

    function reply(value) {
      const line = value.trim();
      if (!line || ended) return;
      interrupt();
      const matches = Object.keys(foods).filter((food) => foods[food][1].test(line));
      const food = matches.length === 1 && !/\b(?:not|no|don.t|without)\b/i.test(line) ? matches[0] : null;
      turns += 1;
      if (page === 0) {
        if (turns === 1 && !next.test(line) && !skip.test(line) && /picnic|park|garden|family/i.test(line)) {
          afterLine('What do you like to bring on a picnic?', waitForReply);
        } else moveOn(onward[0]);
      } else if (page === 1) {
        if (noFood.test(line) || decline.test(line)) {
          choice = 'none';
          moveOn(`Okay, we can still have a picnic together. ${onward[1]}`);
        } else if (allFoods.test(line)) {
          choice = 'all';
          moveOn(`A little of everything for you! ${onward[1]}`);
        } else if (food) {
          choice = food;
          moveOn(`${foods[food][0]} for you! ${onward[1]}`);
        } else if (next.test(line) || skip.test(line)) {
          moveOn(onward[1]);
        } else {
          prompted = true;
          afterLine(matches.length > 1 ? 'Which one would you like for your plate?' :
            'On this table I see strawberries and little sandwiches. Which would you choose?', waitForReply);
        }
      } else if (page === 2) {
        if (turns === 1 && !next.test(line) && !skip.test(line)) {
          const detail = /flower/i.test(line) ? 'I see the little flowers too.' : /tree/i.test(line) ?
            'I see the big tree too.' : 'I like this little spot.';
          afterLine(`${detail} Ready to see what’s in our basket?`, waitForReply);
        } else moveOn(onward[2]);
      } else if (page === 3) {
        moveOn(choice === 'sandwich' ? 'I like sandwiches too. We can each have one!' : onward[3]);
      } else if (page === 4) {
        if (noFood.test(line) || decline.test(line)) {
          skipFood();
        } else if (skip.test(line) || next.test(line) || ready.test(line) || served.length >= plateLimit) {
          moveOn('Let’s sit down for our picnic.');
        } else if (allFoods.test(line)) {
          choice = 'all';
          renderFood();
          afterLine('You can add a little of each. Tell me when your plate is ready.');
        } else if (food && !served.includes(food)) {
          choice = food;
          renderFood();
          afterLine(`You picked ${foods[food][0]}. Put it on your plate when you’re ready.`);
        } else if (food) {
          afterLine('That’s on your plate already. Would you like something else?');
        } else {
          afterLine('You can add another food, or tell me when you’re ready to eat.');
        }
      } else shareReply(line);
    }

    function renderFood() {
      body.replaceChildren();
      pick('.picnic-ready').hidden = page !== 4 || !served.length || choice === 'none';
      pick('.picnic-no-food').hidden = page !== 4 || choice === 'none';
      const hint = pick('.picnic-drag-hint');
      hint.hidden = true;
      board.classList.remove('giving', 'serving', 'drag-dino', 'drag-child');
      dinoTarget.disabled = !selection;
      childTarget.disabled = selection?.action !== 'serve';
      board.classList.toggle('choose-dino', !dinoTarget.disabled);
      board.classList.toggle('choose-child', !childTarget.disabled);
      board.classList.toggle('invite-drag', page === 4 && !served.length && choice !== 'none' && !selection);
      if (page < 4) return;
      const positions = assets.positions;
      function put(food, spec, action, part) {
        const piece = document.createElement(action ? 'button' : 'div');
        piece.className = `picnic-serving${action ? ' movable' : ''}`;
        piece.style.cssText = `left:${spec.x * 100}%;top:${spec.y * 100}%;width:${spec.size * 100}%`;
        const picture = new Image();
        picture.src = assets.sprites[food];
        picture.alt = part ? `Half serving of ${foods[food][0]}` : foods[food][0];
        if (part) picture.className = `picnic-half-${part}`;
        picture.draggable = false;
        piece.append(picture);
        body.append(piece);
        if (!action) return;
        piece.type = 'button';
        const giving = action === 'give';
        piece.classList.toggle('suggested', !giving && food === (foods[choice] ? choice : 'apple') && !served.length && !selection);
        const selected = selection?.food === food && selection.action === action;
        piece.classList.toggle('selected', selected);
        piece.setAttribute('aria-pressed', `${selected}`);
        piece.setAttribute('aria-label', giving ? `Select ${foods[food][0]} to give to Dino` : `Select ${foods[food][0]} from the tray`);
        bindFoodMove(piece, food, spec, action);
      }
      const dino = [{ food: 'sandwich', part: splitDinoSandwich ? 'right' : null }];
      const child = splitDinoSandwich ? [{ food: 'sandwich', part: 'left' }] : [];
      const basket = [];
      for (const food of served) {
        const share = shares.get(food);
        if (!share || share.split) child.push({ food, part: share ? 'left' : null });
        if (share) (share.person === 'Dino' ? dino : basket).push({ food, part: share.split ? 'right' : null });
      }
      for (const [pieces, plate] of [[dino, positions.dinoPlate], [child, positions.childPlate]]) {
        pieces.forEach(({ food, part }, index) => {
          const { dx, dy, size } = positions.plateSlots[pieces.length][index];
          const canGive = (page === 5 || page === 4 && choice !== 'none') && !ended && pieces === child && !part;
          put(food, { x: plate.x + dx, y: plate.y + dy, size }, canGive ? 'give' : null, part);
        });
      }
      basket.forEach(({ food, part }, index) => {
        put(food, positions.basketSlots[index], false, part);
      });
      if (page === 4 && served.length < plateLimit && choice !== 'none') {
        hint.textContent = 'Drag food to either plate, or tap a food then a plate.';
        hint.hidden = false;
        const tray = positions.fallbackTray;
        Object.keys(foods).forEach((food, index) => {
          if (!served.includes(food)) put(food, { ...tray, x: tray.xSlots[index] }, 'serve');
        });
      } else if (page === 5 && !ended && child.some((item) => !item.part)) {
        hint.textContent = 'Drag a food to Dino’s plate, or tap the food then his plate.';
        hint.hidden = false;
      }
      if (selection) {
        hint.textContent = selection.action === 'serve' ? 'Now tap your plate or Dino’s plate.' : 'Now tap Dino’s plate.';
        hint.hidden = false;
      }
    }

    function serve(food, recipient) {
      if (page !== 4 || choice === 'none' || served.length >= plateLimit || served.includes(food)) return;
      selection = null;
      served.push(food);
      if (recipient === 'Dino') shares.set(food, { person: 'Dino', split: false });
      renderFood();
      const dino = pick('.picnic-dino');
      dino.classList.add('cheer');
      dino.addEventListener('animationend', () => dino.classList.remove('cheer'), { once: true });
      if (served.length === plateLimit) moveOn('Our plates are ready! Let’s have our picnic.');
      else if (recipient === 'Dino') afterLine(`You gave me ${foods[food][0]}. Thank you!`);
      else afterLine('That looks good! Would you like to add more, or are you ready to eat?');
    }

    function giveToDino(food) {
      if (page < 4 || ended || !served.includes(food) || shares.has(food)) return;
      selection = null;
      shares.set(food, { person: 'Dino', split: false });
      renderFood();
      const thanks = `You gave me ${foods[food][0]}. Thank you!`;
      if (page === 4 && served.length === plateLimit) moveOn(thanks);
      else afterLine(thanks);
    }

    function placeSelected(recipient) {
      if (!selection || (selection.action === 'give' && recipient !== 'Dino')) return;
      placeFood(selection.food, selection.action, recipient);
    }

    function placeFood(food, action, recipient) {
      if (action === 'serve') serve(food, recipient);
      else if (recipient === 'Dino') giveToDino(food);
    }

    function bindFoodMove(piece, food, spec, action) {
      let drag;
      let suppressClick = false;
      const fromTray = action === 'serve';
      const plateAt = (x, y) => {
        for (const [recipient, plate] of [['Dino', dinoPlate], ['child', childPlate]]) {
          if (recipient === 'child' && !fromTray) continue;
          if (Math.abs(x - plate.x) < .118 && Math.abs(y - plate.y - .027) < .15) return recipient;
        }
        return null;
      };
      const clearDrag = () => {
        drag = null;
        piece.style.translate = '';
        board.classList.remove('giving', 'serving', 'drag-dino', 'drag-child');
      };
      piece.onclick = () => {
        if (suppressClick) return;
        selection = selection?.food === food && selection.action === action ? null : { food, action };
        renderFood();
        if (selection) (fromTray ? childTarget : dinoTarget).focus({ preventScroll: true });
      };
      piece.onpointerdown = (event) => {
        if (event.isPrimary === false || event.button !== 0) return;
        suppressClick = false;
        drag = { id: event.pointerId, x: event.clientX, y: event.clientY, moved: false };
        piece.setPointerCapture(event.pointerId);
      };
      piece.onpointermove = (event) => {
        if (!drag || drag.id !== event.pointerId) return;
        const dx = event.clientX - drag.x;
        const dy = event.clientY - drag.y;
        if (!drag.moved && Math.hypot(dx, dy) < 6) return;
        drag.moved = true;
        const box = board.getBoundingClientRect();
        const target = plateAt((event.clientX - box.left) / box.width, (event.clientY - box.top) / box.height);
        board.classList.add('drag-dino');
        board.classList.toggle('drag-child', fromTray);
        board.classList.toggle('giving', target === 'Dino');
        board.classList.toggle('serving', target === 'child');
        piece.style.translate = `${dx * board.offsetWidth / box.width}px ${dy * board.offsetHeight / box.height}px`;
      };
      piece.onpointerup = (event) => {
        if (!drag || drag.id !== event.pointerId) return;
        const dx = event.clientX - drag.x;
        const dy = event.clientY - drag.y;
        suppressClick = drag.moved || Math.hypot(dx, dy) >= 6;
        clearDrag();
        if (!suppressClick) return;
        const box = board.getBoundingClientRect();
        const x = (event.clientX - box.left) / box.width;
        const y = (event.clientY - box.top) / box.height;
        const recipient = plateAt(x, y) || plateAt(spec.x + dx / box.width, spec.y + dy / box.height);
        if (recipient) placeFood(food, action, recipient);
      };
      piece.onpointercancel = () => {
        suppressClick = true;
        clearDrag();
      };
    }

    function setListening(value) {
      listening = value;
      mic.classList.toggle('listen', value);
      mic.setAttribute('aria-pressed', `${value}`);
    }

    function typeInstead(message) {
      voiceStatus.textContent = message;
      input.focus();
    }

    mic.onclick = () => {
      const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!Recognition) { typeInstead('Voice input is unavailable in this browser.'); return; }
      if (listening) { recognizer?.stop(); return; }
      interrupt();
      let heard = false;
      recognizer = new Recognition();
      speechPage = page;
      setListening(true);
      recognizer.lang = 'en-US';
      recognizer.onresult = (event) => {
        if (!active || speechPage !== page) return;
        heard = true;
        setListening(false);
        reply(event.results[0][0].transcript);
      };
      recognizer.onerror = () => {
        if (active) typeInstead('Voice input is unavailable. You can type a reply.');
      };
      recognizer.onend = () => {
        if (!active) return;
        setListening(false);
        if (!heard) waitForReply();
      };
      try { recognizer.start(); }
      catch { setListening(false); typeInstead('Voice input is unavailable. You can type a reply.'); }
    };

    input.onfocus = interrupt;
    input.onblur = () => {
      if (active && page < 4) waitForReply();
    };
    pick('form').onsubmit = (event) => {
      event.preventDefault();
      const value = input.value;
      input.value = '';
      input.blur();
      reply(value);
    };
    openPage(0);
    return () => { active = false; interrupt(); recognizer?.abort(); tester.hidden = true; tester.replaceChildren(); };
  };
})();


  let mountedShadow = null;
  global.mountRealDinoLiveShadow = function(hostEl) {
    if (mountedShadow && hostEl.shadowRoot === mountedShadow) {
      global.DINO_LIVE_PROTO && global.DINO_LIVE_PROTO.refit();
      return mountedShadow;
    }
    const shadow = hostEl.shadowRoot || hostEl.attachShadow({ mode: "open" });
    shadow.innerHTML = "";
    const styleEl = document.createElement("style");
    styleEl.textContent = LIVE_CSS + "\n.parent .p-head{padding-top:46px!important;}\n";
    shadow.appendChild(styleEl);

    const rootWrap = document.createElement("div");
    rootWrap.className = "dl-live-root app";
    const bodyWrap = document.createElement("div");
    bodyWrap.className = "dl-live-body";
    bodyWrap.innerHTML = LIVE_HTML;
    rootWrap.appendChild(bodyWrap);
    shadow.appendChild(rootWrap);

    const realDoc = document;
    const headProxy = {
      appendChild(node) {
        if (node && node.tagName === "SCRIPT") return realDoc.head.appendChild(node);
        return shadow.appendChild(node);
      }
    };
    const shadowDoc = new Proxy(realDoc, {
      get(target, prop) {
        if (prop === "querySelector") return (s) => shadow.querySelector(s);
        if (prop === "querySelectorAll") return (s) => shadow.querySelectorAll(s);
        if (prop === "getElementById") return (id) => shadow.getElementById(id);
        if (prop === "documentElement") return rootWrap;
        if (prop === "body") return bodyWrap;
        if (prop === "head") return headProxy;
        const val = Reflect.get(target, prop);
        return typeof val === "function" ? val.bind(target) : val;
      }
    });

    (function(document) {
      
(()=>{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const stage=$('#stage'), screenEl=$('#screen');
function fit(){
  const sw = screenEl.clientWidth || 820, sh = screenEl.clientHeight || 385;
  const sc = Math.min(sw / 1280, sh / 600);
  const ox = Math.max(0, (sw - 1280 * sc) / 2);
  const oy = Math.max(0, (sh - 600 * sc) / 2);
  stage.style.left = ox + 'px';
  stage.style.top = oy + 'px';
  stage.style.transform = `scale(${sc})`;
}
/* pad picture is 2400x1800; the phone picture inside it spans rows 618..1727 */
function padFit(){const de=document.documentElement,home=document.getElementById('home');
  const vw=innerWidth,vh=innerHeight,tall=de.classList.contains('app')&&vw/vh<1.9&&home&&!home.hidden;
  de.classList.toggle('tallhome',!!tall);if(!tall)return;
  const k=Math.max(vw/2400,vh/1800),imgTop=(vh-1800*k)/2,bandMid=imgTop+(618+1727)/2*k,devH=vw*600/1280;
  de.style.setProperty('--padtop',Math.max(0,Math.min(vh-devH,bandMid-devH/2))+'px')}
try{new MutationObserver(padFit).observe(document.getElementById('home'),{attributes:true,attributeFilter:['hidden']})}catch(e){}
try{new ResizeObserver(fit).observe(screenEl)}catch(e){addEventListener('resize',fit)}
fit();
function appMode(on){document.documentElement.classList.toggle('app',on);fit();requestAnimationFrame(fit)}
if(/[?&]app\b/.test(location.search))appMode(true);
$('#appGo').addEventListener('click',()=>{appMode(true);const d=document.documentElement;try{(d.requestFullscreen||d.webkitRequestFullscreen).call(d)?.catch?.(()=>{})}catch(e){}
 try{screen.orientation.lock('landscape').catch(()=>{})}catch(e){}});
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&!/[?&]app\b/.test(location.search))appMode(false)});
const wait=ms=>new Promise(r=>setTimeout(r,ms));
function rng(seed){return()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646}}

/* ================= ICONS ================= */
const IC={
 mic:`<svg viewBox="0 0 48 48"><defs><linearGradient id="mg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4fa8ff"/><stop offset="1" stop-color="#8f6bff"/></linearGradient></defs><rect x="16" y="4" width="16" height="26" rx="8" fill="url(#mg)"/><path d="M10 22a14 14 0 0 0 28 0" stroke="url(#mg)" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="22" y="36" width="4" height="8" rx="2" fill="url(#mg)"/></svg>`,
 micS:`<svg viewBox="0 0 48 48"><rect x="16" y="4" width="16" height="26" rx="8" fill="#6a7bff"/><path d="M10 22a14 14 0 0 0 28 0" stroke="#6a7bff" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="22" y="36" width="4" height="8" rx="2" fill="#6a7bff"/></svg>`,
 camO:`<svg viewBox="0 0 48 48"><path d="M8 16h7l3-5h12l3 5h7a3 3 0 0 1 3 3v18a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V19a3 3 0 0 1 3-3z" fill="#ff7a1a"/><circle cx="24" cy="27" r="8" fill="#fff"/><circle cx="24" cy="27" r="4.5" fill="#ff7a1a"/></svg>`,
 pic:`<svg viewBox="0 0 48 48"><rect x="6" y="9" width="36" height="30" rx="5" fill="#5b9dff"/><circle cx="17" cy="19" r="4" fill="#ffd21f"/><path d="M6 33l11-10 8 7 6-5 11 9v1a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4z" fill="#6fd06a"/></svg>`,
 micW:`<svg viewBox="0 0 48 48"><rect x="16" y="4" width="16" height="26" rx="8" fill="#fff"/><path d="M10 22a14 14 0 0 0 28 0" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="22" y="36" width="4" height="8" rx="2" fill="#fff"/></svg>`,
 home:`<svg viewBox="0 0 48 48"><path d="M6 24 24 8l18 16" stroke="#ff7a1a" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 21v19h24V21" fill="#ffd21f"/><rect x="20" y="28" width="9" height="12" rx="3" fill="#ff7a1a"/></svg>`,
 back:`<svg viewBox="0 0 48 48"><path d="M29 10 15 24l14 14" stroke="#1cb0a8" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
 star:`<svg viewBox="0 0 48 48"><path d="M24 3l6.2 13 14.3 1.8-10.5 9.9 2.7 14.1L24 34.9 11.3 41.8 14 27.7 3.5 17.8 17.8 16z" fill="#ffc93c" stroke="#e79a00" stroke-width="2.5" stroke-linejoin="round"/></svg>`,
 lock:`<svg viewBox="0 0 24 24"><rect x="4" y="10" width="16" height="11" rx="3" fill="#fff"/><path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="#fff" stroke-width="2.5" fill="none"/></svg>`,
 speaker:`<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="#3a8bff"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="#3a8bff" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`,
 close:`<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" stroke="#2b2350" stroke-width="3" stroke-linecap="round"/></svg>`,
 play:`<svg viewBox="0 0 24 24"><path d="M7 4.5v15l12-7.5z" fill="#fff"/></svg>`,
 pause:`<svg viewBox="0 0 24 24"><rect x="6" y="4" width="4.5" height="16" rx="2" fill="#fff"/><rect x="13.5" y="4" width="4.5" height="16" rx="2" fill="#fff"/></svg>`,
 prev:`<svg viewBox="0 0 24 24"><rect x="4" y="5" width="3" height="14" rx="1.5" fill="#fff"/><path d="M20 5v14L8 12z" fill="#fff"/></svg>`,
 next:`<svg viewBox="0 0 24 24"><rect x="17" y="5" width="3" height="14" rx="1.5" fill="#fff"/><path d="M4 5v14l12-7z" fill="#fff"/></svg>`,
 left:`<svg viewBox="0 0 48 48"><path d="M30 10 16 24l14 14" stroke="#c0563b" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
 right:`<svg viewBox="0 0 48 48"><path d="M18 10l14 14-14 14" stroke="#c0563b" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
 heart:`<svg viewBox="0 0 32 28"><path d="M16 27S2 18.5 2 9.2A7 7 0 0 1 16 5a7 7 0 0 1 14 4.2C30 18.5 16 27 16 27z" fill="#ff5a7a"/><ellipse cx="9" cy="9" rx="3" ry="2" fill="#fff" opacity=".6"/></svg>`,
 shirt:`<svg viewBox="0 0 48 48"><path d="M16 6l-11 7 5 9 5-3v23h18V19l5 3 5-9-11-7c-1 4-4 6-8 6s-7-2-8-6z" fill="#ff7a1a" stroke="#d65a00" stroke-width="2" stroke-linejoin="round"/><circle cx="24" cy="27" r="4" fill="#ffd21f"/></svg>`,
 house:`<svg viewBox="0 0 48 48"><circle cx="24" cy="18" r="15" fill="#4fb35a"/><circle cx="16" cy="14" r="6" fill="#6fd06a"/><rect x="15" y="24" width="18" height="20" rx="5" fill="#a66a3c"/><path d="M20 44V35a4 4 0 0 1 8 0v9z" fill="#6b3f22"/><circle cx="24" cy="29" r="2.5" fill="#ffe08a"/></svg>`,
 gadget:`<svg viewBox="0 0 48 48"><circle cx="31" cy="15" r="9" fill="#bfe9ff" stroke="#5bb8f0" stroke-width="3"/><circle cx="38" cy="30" r="5" fill="#bfe9ff" stroke="#5bb8f0" stroke-width="2.5"/><circle cx="27" cy="34" r="3.5" fill="#bfe9ff" stroke="#5bb8f0" stroke-width="2"/><path d="M8 42l12-12" stroke="#ff7a1a" stroke-width="5" stroke-linecap="round"/><circle cx="22" cy="28" r="6" fill="none" stroke="#ff7a1a" stroke-width="4"/></svg>`,
 book:`<svg viewBox="0 0 90 90"><path d="M45 22C34 14 20 13 8 16v52c12-3 26-2 37 6z" fill="#fff" stroke="#3fae7a" stroke-width="4" stroke-linejoin="round"/><path d="M45 22c11-8 25-9 37-6v52c-12-3-26-2-37 6z" fill="#fff" stroke="#3fae7a" stroke-width="4" stroke-linejoin="round"/><circle cx="26" cy="38" r="8" fill="#ffd21f"/><path d="M16 60l10-12 8 8 6-6v16c-8-2-16-3-24-1z" fill="#6fd06a"/><path d="M54 36h18M54 46h18M54 56h12" stroke="#bfe1cf" stroke-width="4" stroke-linecap="round"/></svg>`,
 tv:`<svg viewBox="0 0 90 90"><path d="M32 18l13 12 13-12" stroke="#5b7cff" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="8" y="28" width="74" height="50" rx="14" fill="#5b7cff"/><rect x="15" y="34" width="50" height="38" rx="9" fill="#bfe9ff"/><circle cx="31" cy="50" r="6" fill="#ffd21f"/><path d="M15 66q12-12 22-4t28-6v6q0 10-9 10H24q-9 0-9-6z" fill="#6fd06a"/><circle cx="73" cy="42" r="4" fill="#ffd21f"/><circle cx="73" cy="56" r="4" fill="#fff"/></svg>`,
 music:`<svg viewBox="0 0 90 90"><circle cx="40" cy="48" r="34" fill="#2b2440"/><circle cx="40" cy="48" r="26" fill="none" stroke="#4a3f6e" stroke-width="2"/><circle cx="40" cy="48" r="12" fill="#ff7ab8"/><circle cx="40" cy="48" r="3" fill="#fff"/><path d="M66 10v30" stroke="#a35cff" stroke-width="5" stroke-linecap="round"/><path d="M66 10q10 2 14 10" stroke="#a35cff" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="60" cy="42" rx="8" ry="6" fill="#a35cff"/></svg>`,
 game:`<svg viewBox="0 0 90 90"><path d="M30 50q2 12-6 30M58 46q-4 14 6 34" stroke="#999" stroke-width="2" fill="none"/><ellipse cx="30" cy="30" rx="18" ry="22" fill="#ff5a5a"/><ellipse cx="58" cy="26" rx="17" ry="21" fill="#4fa8ff"/><ellipse cx="46" cy="44" rx="15" ry="18" fill="#ffd21f"/><ellipse cx="24" cy="22" rx="4" ry="6" fill="#fff" opacity=".6"/><ellipse cx="52" cy="18" rx="4" ry="6" fill="#fff" opacity=".6"/></svg>`,
 bubble:`<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="16" fill="#e6f6ff" stroke="#5bb8f0" stroke-width="3"/><path d="M15 19a10 10 0 0 1 8-7" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none"/></svg>`,
 horn:`<svg viewBox="0 0 48 48"><path d="M8 18h8l18-10v32L16 30H8z" fill="#ffb21f" stroke="#e08a00" stroke-width="2.5" stroke-linejoin="round"/><path d="M38 16q5 8 0 16" stroke="#e08a00" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
 lens:`<svg viewBox="0 0 48 48"><circle cx="20" cy="20" r="12" fill="#e6f6ff" stroke="#6b4a32" stroke-width="5"/><path d="M29 29l12 12" stroke="#6b4a32" stroke-width="6" stroke-linecap="round"/></svg>`,
 plane:`<svg viewBox="0 0 48 48"><path d="M4 26l40-16-12 30-8-10z" fill="#4fa8ff" stroke="#2a6fd0" stroke-width="2.5" stroke-linejoin="round"/><path d="M24 30l20-20" stroke="#2a6fd0" stroke-width="2.5"/></svg>`,
 lights:`<svg viewBox="0 0 48 48"><path d="M2 12q22 18 44 0" stroke="#6b4a32" stroke-width="2" fill="none"/><circle cx="10" cy="19" r="4.5" fill="#ffd21f"/><circle cx="20" cy="23" r="4.5" fill="#ff7ab8"/><circle cx="30" cy="23" r="4.5" fill="#4fa8ff"/><circle cx="39" cy="18" r="4.5" fill="#6fd06a"/></svg>`,
 swing:`<svg viewBox="0 0 48 48"><path d="M4 6h40" stroke="#6b4a32" stroke-width="5" stroke-linecap="round"/><path d="M14 6v26M34 6v26" stroke="#c49a6c" stroke-width="2.5"/><rect x="10" y="30" width="28" height="7" rx="3" fill="#ff7a1a"/></svg>`,
 flowers:`<svg viewBox="0 0 48 48"><ellipse cx="24" cy="40" rx="20" ry="6" fill="#8b5a33"/><circle cx="12" cy="28" r="6" fill="#ff8fb1"/><circle cx="24" cy="24" r="6" fill="#ffd21f"/><circle cx="36" cy="28" r="6" fill="#b48cff"/><circle cx="12" cy="28" r="2" fill="#fff"/><circle cx="24" cy="24" r="2" fill="#fff"/><circle cx="36" cy="28" r="2" fill="#fff"/></svg>`,
 tent:`<svg viewBox="0 0 48 48"><path d="M24 6 4 42h40z" fill="#ff7a1a"/><path d="M24 6l-6 36h12z" fill="#ffd21f"/></svg>`,
 lantern:`<svg viewBox="0 0 32 40"><path d="M16 0v6" stroke="#b8302a" stroke-width="2"/><ellipse cx="16" cy="20" rx="13" ry="13" fill="#ff3d3d"/><path d="M16 7v26M8 10q-4 10 0 20M24 10q4 10 0 20" stroke="#ffb02e" stroke-width="1.6" fill="none"/><rect x="10" y="5" width="12" height="4" rx="1" fill="#ffc93c"/><rect x="10" y="31" width="12" height="4" rx="1" fill="#ffc93c"/></svg>`,
};
const KID_AV=`<svg viewBox="0 0 66 66"><circle cx="33" cy="70" r="28" fill="#7b5cff"/><circle cx="33" cy="34" r="20" fill="#ffd9b8"/><path d="M13 32q0-20 20-20t20 20q-6-10-20-10t-20 10z" fill="#4a2c1f"/><circle cx="15" cy="20" r="7" fill="#4a2c1f"/><circle cx="51" cy="20" r="7" fill="#4a2c1f"/><circle cx="26" cy="35" r="2.6" fill="#2b2350"/><circle cx="40" cy="35" r="2.6" fill="#2b2350"/><path d="M28 43q5 4 10 0" stroke="#d2604a" stroke-width="2.4" fill="none" stroke-linecap="round"/><ellipse cx="21" cy="41" rx="3.5" ry="2" fill="#ff9a9a" opacity=".6"/><ellipse cx="45" cy="41" rx="3.5" ry="2" fill="#ff9a9a" opacity=".6"/></svg>`;
const EGG_SVG=`<svg viewBox="0 0 84 104"><ellipse cx="42" cy="100" rx="30" ry="5" fill="rgba(30,50,20,.25)"/><path d="M42 4C20 4 6 38 6 62c0 22 16 38 36 38s36-16 36-38C78 38 64 4 42 4z" fill="#fff6dc" stroke="#e9d6a6" stroke-width="3"/><circle cx="28" cy="40" r="7" fill="#ffb36b"/><circle cx="56" cy="30" r="5" fill="#ffd21f"/><circle cx="58" cy="64" r="8" fill="#8fd7ff"/><circle cx="26" cy="72" r="5" fill="#ff9ec4"/><ellipse cx="30" cy="22" rx="6" ry="10" fill="#fff" opacity=".7" transform="rotate(25 30 22)"/><path class="crack c1" d="M18 52l8 6 6-8 8 7" stroke="#b8925a" stroke-width="3" fill="none" stroke-linejoin="round"/><path class="crack c2" d="M46 56l8-6 6 8 8-5" stroke="#b8925a" stroke-width="3" fill="none" stroke-linejoin="round"/></svg>`;

/* ================= DINO ================= */
function dinoSVG(view){return `<svg viewBox="${view||'-10 -24 220 300'}" aria-hidden="true"><g class="d-all">
<g class="d-tail"><path d="M136 196C170 206 192 186 186 164 176 180 160 186 134 180z" fill="var(--dy)" stroke="var(--dys)" stroke-width="2"/></g>
<g class="d-spikes" fill="#8a3b2a"><circle cx="62" cy="40" r="17"/><circle cx="40" cy="64" r="15"/><circle cx="30" cy="94" r="12"/></g>
<g class="d-leg d-leg-l"><rect x="76" y="204" width="20" height="30" rx="9" fill="var(--dy)"/><path d="M64 240q0-14 16-14h10q12 0 12 14v4q0 5-5 5H69q-5 0-5-5z" fill="#fff" stroke="#2c2f4a" stroke-width="3"/><path d="M69 236h27" stroke="#ff4d4d" stroke-width="4" stroke-linecap="round"/><path d="M66 245h34" stroke="#2c2f4a" stroke-width="3"/></g>
<g class="d-leg d-leg-r"><rect x="104" y="204" width="20" height="30" rx="9" fill="var(--dy)"/><path d="M98 240q0-14 16-14h10q12 0 12 14v4q0 5-5 5h-28q-5 0-5-5z" fill="#fff" stroke="#2c2f4a" stroke-width="3"/><path d="M103 236h27" stroke="#ff4d4d" stroke-width="4" stroke-linecap="round"/><path d="M100 245h34" stroke="#2c2f4a" stroke-width="3"/></g>
<g class="d-body"><ellipse cx="100" cy="170" rx="50" ry="48" fill="var(--dy)"/>
<path d="M54 152Q60 134 82 130H118Q140 134 146 152L150 200Q100 214 50 200Z" fill="var(--shirt)"/>
<g class="o o-default"><rect x="112" y="160" width="20" height="16" rx="4" fill="#fff" opacity=".35"/></g>
<g class="o o-music"><path d="M96 164v22" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M96 164q10 2 14 10" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="91" cy="187" rx="7" ry="5.5" fill="#fff"/></g>
<g class="o o-reading"><path d="M86 140 100 147 86 154ZM114 140 100 147 114 154Z" fill="#e8473f"/><circle cx="100" cy="147" r="4" fill="#b8302a"/><circle cx="100" cy="170" r="3" fill="#fff"/><circle cx="100" cy="184" r="3" fill="#fff"/></g>
<g class="o o-stars" fill="#fff"><path d="M80 164l3 6 6 1-4.5 4 1 6-5.5-3-5.5 3 1-6-4.5-4 6-1z"/><path d="M118 176l2.5 5 5 .8-3.6 3.4.8 5-4.7-2.4-4.7 2.4.8-5-3.6-3.4 5-.8z"/><circle cx="104" cy="160" r="3"/><circle cx="92" cy="190" r="3"/></g>
<g class="o o-game"><text x="100" y="193" text-anchor="middle" font-size="38" font-weight="800" fill="#fff" font-family="Baloo 2,sans-serif">1</text></g>
<g class="o o-festival"><path d="M54 178 66 170 78 178 90 170 102 178 114 170 126 178 138 170 148 178" stroke="#ffd23c" stroke-width="5" fill="none"/><circle cx="100" cy="158" r="5" fill="#ffd23c"/></g>
<path d="M52 196Q100 212 148 196L146 214Q124 222 104 212H96Q76 222 54 214Z" fill="var(--shorts)"/></g>
<g class="d-arm d-arm-l"><ellipse cx="50" cy="172" rx="11" ry="22" fill="var(--dy)"/><rect x="39" y="178" width="22" height="8" rx="3" fill="#2f9be8"/><circle cx="58" cy="150" r="13" fill="var(--shirt)"/></g>
<g class="d-arm d-arm-r"><ellipse cx="150" cy="172" rx="11" ry="22" fill="var(--dy)"/><circle cx="142" cy="150" r="13" fill="var(--shirt)"/></g>
<g class="d-head"><circle cx="100" cy="84" r="64" fill="var(--dy)"/>
<ellipse cx="78" cy="42" rx="24" ry="11" fill="#fff" opacity=".35" transform="rotate(-18 78 42)"/>
<ellipse cx="56" cy="120" rx="10" ry="6" fill="#ff8a8a" opacity=".55"/><ellipse cx="144" cy="120" rx="10" ry="6" fill="#ff8a8a" opacity=".55"/>
<rect x="34" y="80" width="132" height="12" rx="6" fill="#2f9be8"/>
<rect x="48" y="64" width="50" height="48" rx="20" fill="#e6f8ff" stroke="#73d2ff" stroke-width="6"/>
<rect x="102" y="64" width="50" height="48" rx="20" fill="#e6f8ff" stroke="#73d2ff" stroke-width="6"/>
<rect x="94" y="82" width="12" height="8" fill="#73d2ff"/>
<g class="eyes eyes-open"><ellipse cx="73" cy="89" rx="12" ry="15" fill="#fff"/><ellipse cx="127" cy="89" rx="12" ry="15" fill="#fff"/><circle cx="75" cy="92" r="8" fill="#2a2340"/><circle cx="129" cy="92" r="8" fill="#2a2340"/><circle cx="78" cy="88" r="3" fill="#fff"/><circle cx="132" cy="88" r="3" fill="#fff"/></g>
<g class="eyes eyes-lids"><path d="M60 91a13 14 0 0 1 26 0z" fill="var(--dy)"/><path d="M114 91a13 14 0 0 1 26 0z" fill="var(--dy)"/><path d="M60 91h26M114 91h26" stroke="#2a2340" stroke-width="3" stroke-linecap="round"/></g>
<g class="eyes eyes-joy" stroke="#2a2340" stroke-width="5" fill="none" stroke-linecap="round"><path d="M62 95Q73 79 84 95"/><path d="M116 95Q127 79 138 95"/></g>
<g class="eyes eyes-closed" stroke="#2a2340" stroke-width="5" fill="none" stroke-linecap="round"><path d="M62 88Q73 98 84 88"/><path d="M116 88Q127 98 138 88"/></g>
<g class="eyes eyes-sad"><path d="M58 60 84 53M142 60 116 53" stroke="#8a3b2a" stroke-width="5" stroke-linecap="round"/><path d="M62 104q6 10 0 14q-6-4 0-14z" fill="#7fd3ff"/></g>
<path d="M58 72q6-5 14-5" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none" opacity=".9"/>
<g class="m m-open"><path d="M84 122Q100 144 116 122Q100 128 84 122Z" fill="#7a2330"/><ellipse cx="100" cy="134" rx="7" ry="4" fill="#ff7a8a"/></g>
<g class="m m-smile"><path d="M86 124Q100 136 114 124" stroke="#2a2340" stroke-width="4.5" fill="none" stroke-linecap="round"/></g>
<g class="m m-o"><ellipse cx="100" cy="128" rx="6" ry="5" fill="#7a2330"/></g>
<g class="m m-sad"><path d="M88 132Q100 122 112 132" stroke="#2a2340" stroke-width="4.5" fill="none" stroke-linecap="round"/></g>
<g class="a a-sweat"><path d="M162 36q9 13 0 20q-9-7 0-20z" fill="#7fd3ff"/></g>
<g class="a a-headphones"><path d="M38 84Q36 6 100 8Q164 6 162 84" stroke="#ff5fa2" stroke-width="10" fill="none" stroke-linecap="round"/><rect x="22" y="66" width="26" height="40" rx="12" fill="#ff5fa2"/><rect x="152" y="66" width="26" height="40" rx="12" fill="#ff5fa2"/><rect x="27" y="72" width="9" height="28" rx="4.5" fill="#ffc6e0"/></g>
<g class="a a-beret"><ellipse cx="112" cy="30" rx="48" ry="17" fill="#e8473f" transform="rotate(10 112 30)"/><circle cx="118" cy="11" r="6" fill="#b8302a"/></g>
<g class="a a-cap"><path d="M44 52Q100-6 156 52Q100 36 44 52Z" fill="#2f6df6"/><path d="M46 52Q30 38 12 46Q22 58 48 56Z" fill="#1f4fc0"/><circle cx="100" cy="16" r="5" fill="#1f4fc0"/><text x="104" y="44" text-anchor="middle" font-size="20" font-weight="800" fill="#fff" font-family="Baloo 2,sans-serif">D</text></g>
<g class="a a-ears"><path d="M44 50Q100 4 156 50" stroke="#8c5a3c" stroke-width="7" fill="none"/><circle cx="50" cy="32" r="17" fill="#8c5a3c"/><circle cx="50" cy="32" r="8" fill="#ffb3c7"/><circle cx="150" cy="32" r="17" fill="#8c5a3c"/><circle cx="150" cy="32" r="8" fill="#ffb3c7"/></g>
<g class="a a-nightcap"><path d="M46 46Q70-4 130 2Q176 8 186 58Q166 40 150 40Q100 30 46 46Z" fill="#6f8cff"/><circle cx="186" cy="60" r="10" fill="#fff"/><path d="M44 46Q100 26 154 44" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round"/><circle cx="96" cy="16" r="3" fill="#fff"/><circle cx="136" cy="20" r="2.5" fill="#fff"/></g>
<g class="a a-crown"><path d="M64 34 70 4 86 22 100-2 114 22 130 4 136 34Z" fill="#ffc93c" stroke="#e79a00" stroke-width="3" stroke-linejoin="round"/><circle cx="100" cy="24" r="5" fill="#ff4d6d"/><circle cx="80" cy="28" r="3.5" fill="#3ab0ff"/><circle cx="120" cy="28" r="3.5" fill="#3ab0ff"/></g>
<g class="a a-shell"><path d="M36 66Q40 0 100-4Q160 0 164 66L152 54 140 66 126 52 112 66 100 52 86 66 72 52 58 66 46 54Z" fill="#fff8e8" stroke="#e6d6b2" stroke-width="3" stroke-linejoin="round"/><circle cx="74" cy="22" r="6" fill="#ffb36b"/><circle cx="124" cy="30" r="7" fill="#8fd7ff"/></g>
</g></g></svg>`}
const DIMG={default:'assets/v240/live/assets/2d/OV.png',music:'assets/v240/live/assets/2d/D2.png',reading:'assets/v240/live/assets/2d/D3.png',tv:'assets/v240/live/assets/2d/D4.png',game:'assets/v240/live/assets/2d/D5.png',festival:'assets/v240/live/assets/2d/D6.png',sleep:'assets/v240/live/assets/2d/D7.png',xmas:'assets/v240/live/assets/2d/D8.png',halloween:'assets/v240/live/assets/2d/D9.png',panda:'assets/v240/live/assets/2d/D10.png',kilt:'assets/v240/live/assets/2d/D11.png',suit:'assets/v240/live/assets/2d/D12.png',cowboy:'assets/v240/live/assets/2d/D13.png','st-happy':'assets/v240/live/assets/2d/S1.png','st-tired':'assets/v240/live/assets/2d/S2.png','st-sleep':'assets/v240/live/assets/2d/S3.png','st-miss':'assets/v240/live/assets/2d/S4.png'};
const BIMG={default:'assets/v240/live/assets/b/B2.png',happy:'assets/v240/live/assets/b/B12.png',sleep:'assets/v240/live/assets/b/B6.png',miss:'assets/v240/live/assets/b/B10.png',tired:'assets/v240/live/assets/b/B5.png',music:'assets/v240/live/assets/b/B9.png',reading:'assets/v240/live/assets/b/B8.png',game:'assets/v240/live/assets/b/B4.png',tv:'assets/v240/live/assets/b/B7.png',festival:'assets/v240/live/assets/b/B3.png'};
const BKEY=k=>({'st-happy':'happy','st-sleep':'sleep','st-tired':'tired','st-miss':'miss'}[k]||(BIMG[k]?k:'default'));
(function(){let c='.dino.rast[data-stage=baby] svg{display:none}';for(const k in DIMG)c+=`.dino.rast[data-stage=baby][data-outfit=${k}] .bimg-${BKEY(k)}{display:block}`;const st=document.createElement('style');st.textContent=c;document.head.appendChild(st)})();
(function(){let c='';for(const k in DIMG)c+=`.dino.rast[data-outfit=${k}]:not([data-stage=baby]) svg{display:none}.dino.rast[data-outfit=${k}]:not([data-stage=baby]) .dimg-${k}{display:block}`;const st=document.createElement('style');st.textContent=c;document.head.appendChild(st)})();
function makeDino(el,o){el.classList.add('dino');el.innerHTML=dinoSVG(o&&o.view)+(o&&o.svgonly?'':Object.entries(DIMG).map(([k,u])=>`<img class="dimg dimg-${k}" src="${u}" alt="" draggable="false">`).join('')+Object.entries(BIMG).map(([k,u])=>`<img class="dimg bimg-${k}" src="${u}" alt="" draggable="false">`).join(''));if(!(o&&o.svgonly))el.classList.add('rast');Object.assign(el.dataset,{face:'open',mouth:'smile',act:'idle',outfit:'default',stage:'kid'},o&&o.data||{});return el}
const setD=(el,o)=>Object.assign(el.dataset,o);

/* ================= STATE ================= */
const S={page:'home',stage:'kid',mood:'happy',spot:'home',loc:'home',wander:true,outfit:'default',
  deco:{swing:false,lights:false,signpost:false},sound:true,done:{reading:false,tv:false,music:false,game:false},
  room:null,busy:false,listen:false,kidIdx:0,warm:0,eff:{min:15,since:0,tod:'day'}};
/* safety: never let 'busy' lock the UI for more than 7s */
(function(){let b=false,bt=0;Object.defineProperty(S,'busy',{get(){if(b&&Date.now()-bt>7000)b=false;return b},set(v){b=!!v;bt=Date.now()},configurable:true})})();
let RUN=0;
/* One Dino on home: awake and wandering. The mood states (tired, sleepy, festival, misses you) were removed on 30 Nov 2026;
   the code keeps the name 'happy' for the one state that is left. */
const MOODS={
 happy:{face:'open',mouth:'open',act:'idle',speed:120,every:6500},
};
const STAGES={egg:'<b>Egg:</b> The first visit. One knock on the egg: the camera zooms in, a short film shows baby Dino coming out and growing up, and then Dino says hi and asks the child\'s name. There is no separate baby Dino in version 1.',kid:'<b>Dino:</b> From the first visit on. Can change outfits and use items.'};
const SPOTS={
 home:{x:430,y:398,loc:'home'}, pond:{x:500,y:524,loc:'pond'}, gym:{x:838,y:292,loc:'gym'}
};   /* three places on the home map: treehouse, pond, lighthouse (9 Dec 2026) */
const WANDER=['home','pond','gym'];

/* ================= SOUND ================= */
let AC=null;
function ac(){if(!S.sound)return null;try{if(!AC)AC=new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){AC=null}return AC}
function tone(f,t,d,type,v){const a=ac();if(!a)return;const o=a.createOscillator(),g=a.createGain();o.type=type||'triangle';o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v||.14,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(a.destination);o.start(t);o.stop(t+d+.05)}
function chime(){const a=ac();if(!a)return;const t=a.currentTime;[1047,1319,1568,2093].forEach((f,i)=>tone(f,t+i*.07,.35,'sine',.1))}
function popSnd(){const a=ac();if(!a)return;const t=a.currentTime;const o=a.createOscillator(),g=a.createGain();o.frequency.setValueAtTime(900,t);o.frequency.exponentialRampToValueAtTime(120,t+.12);g.gain.setValueAtTime(.25,t);g.gain.exponentialRampToValueAtTime(.001,t+.15);o.connect(g).connect(a.destination);o.start(t);o.stop(t+.2)}
/* a page turning: a short soft rush of air */
function swish(){const a=ac();if(!a||!S.sound)return;const n=Math.floor(a.sampleRate*.28),buf=a.createBuffer(1,n,a.sampleRate),d=buf.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/n)**2;
  const src=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();src.buffer=buf;f.type='bandpass';f.frequency.setValueAtTime(900,a.currentTime);f.frequency.linearRampToValueAtTime(3200,a.currentTime+.28);f.Q.value=.8;g.gain.value=.16;src.connect(f);f.connect(g);g.connect(a.destination);src.start()}
function boop(){const a=ac();if(!a)return;const t=a.currentTime;tone(523,t,.15,'sine',.12);tone(784,t+.08,.2,'sine',.12)}
let voice=null;
function speak(txt){if(!S.sound)return;try{const ss=window.speechSynthesis;if(!ss)return;ss.cancel();const u=new SpeechSynthesisUtterance(txt);u.lang='en-US';u.rate=.92;u.pitch=1.35;const vs=ss.getVoices();voice=voice||vs.find(v=>/en(-|_)US/i.test(v.lang)&&/female|samantha|google us/i.test(v.name))||vs.find(v=>/^en/i.test(v.lang));if(voice)u.voice=voice;ss.speak(u);return u}catch(e){}}
function hush(){try{window.speechSynthesis&&speechSynthesis.cancel()}catch(e){}try{bookQuiet()}catch(e){}}

/* ================= FX ================= */
function burst(layer,x,y,opt){
  opt=opt||{};const n=opt.n||12,cols=opt.cols||['#ffd21f','#ff5a7a','#4fa8ff','#6fd06a','#b48cff','#ff9a3c'];
  for(let i=0;i<n;i++){const e=document.createElement('i');const s=opt.size||(8+Math.random()*10);
    e.style.cssText=`position:absolute;left:${x}px;top:${y}px;width:${s}px;height:${s}px;border-radius:${opt.round?'50%':'3px'};background:${cols[i%cols.length]}`;
    if(opt.star){e.style.background='none';e.innerHTML=IC.star;e.style.width=e.style.height=(opt.size||22)+'px'}
    layer.appendChild(e);const ang=Math.random()*Math.PI*2,d=(opt.dist||120)*(.5+Math.random()*.7);
    const an=e.animate([{transform:'translate(-50%,-50%) scale(.3) rotate(0)',opacity:1},{transform:`translate(calc(-50% + ${Math.cos(ang)*d}px),calc(-50% + ${Math.sin(ang)*d+(opt.grav||0)}px)) scale(1) rotate(${Math.random()*540}deg)`,opacity:0}],{duration:opt.dur||900,easing:'cubic-bezier(.2,.7,.4,1)'});
    an.onfinish=()=>e.remove()}
}
function floatUp(layer,x,y,html,size){const e=document.createElement('div');e.innerHTML=html;e.style.cssText=`position:absolute;left:${x}px;top:${y}px;width:${size||30}px`;layer.appendChild(e);
  const dx=(Math.random()-.5)*60;const an=e.animate([{transform:'translate(-50%,0) scale(.4)',opacity:0},{transform:'translate(-50%,-20px) scale(1)',opacity:1,offset:.2},{transform:`translate(calc(-50% + ${dx}px),-110px) scale(1)`,opacity:0}],{duration:1500,easing:'ease-out'});an.onfinish=()=>e.remove()}
function poofAt(layer,x,y){
  for(let i=0;i<7;i++){const c=document.createElement('i');const s=50+Math.random()*50;const a=i/7*Math.PI*2;
    c.style.cssText=`position:absolute;left:${x+Math.cos(a)*50}px;top:${y+Math.sin(a)*60}px;width:${s}px;height:${s}px;border-radius:50%;background:#fff`;layer.appendChild(c);
    const an=c.animate([{transform:'translate(-50%,-50%) scale(.2)',opacity:.95},{transform:'translate(-50%,-50%) scale(1.3)',opacity:0}],{duration:800,easing:'ease-out'});an.onfinish=()=>c.remove()}
  burst(layer,x,y,{n:12,star:true,size:26,dist:170,dur:1000});chime();
}

/* ================= HOME MAP ================= */
function horizonY(x){const dx=x-640;return 1450-1370*Math.sqrt(Math.max(0,1-(dx*dx)/(1400*1400)))}
function tree(x,y,s){s=s||1;return `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="6" rx="30" ry="8" fill="rgba(20,60,20,.25)"/><rect x="-8" y="-24" width="16" height="30" rx="6" fill="#8b5a33"/><circle cy="-46" r="34" fill="#3f9e4a"/><circle cx="-14" cy="-58" r="18" fill="#5cc45f"/><circle cx="16" cy="-40" r="14" fill="#358a40"/></g>`}
function bush(x,y,s){s=s||1;return `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="-14" r="16" fill="#3f9e4a"/><circle cx="12" cy="-2" r="19" fill="#4fb35a"/><circle cx="0" cy="-12" r="14" fill="#6fd06a"/></g>`}
function cloud(x,y,s,o){s=s||1;return `<g transform="translate(${x} ${y}) scale(${s})" opacity="${o||.95}" fill="#fff"><circle r="22"/><circle cx="24" cy="-8" r="26"/><circle cx="50" r="20"/><rect x="-10" y="0" width="70" height="20" rx="10"/></g>`}
function creature(x,y,c,s){return `<g transform="translate(${x} ${y}) scale(${s||1})"><ellipse cy="2" rx="18" ry="5" fill="rgba(20,60,20,.25)"/><ellipse cx="-7" cy="-2" rx="6" ry="4" fill="${c}"/><ellipse cx="7" cy="-2" rx="6" ry="4" fill="${c}"/><ellipse cy="-24" rx="20" ry="22" fill="${c}"/><circle cx="-7" cy="-28" r="5" fill="#fff"/><circle cx="7" cy="-28" r="5" fill="#fff"/><circle cx="-6" cy="-27" r="2.6" fill="#2a2340"/><circle cx="8" cy="-27" r="2.6" fill="#2a2340"/><path d="M-4-17q4 3 8 0" stroke="#2a2340" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="-12" cy="-44" r="4" fill="${c}"/><circle cx="12" cy="-44" r="4" fill="${c}"/></g>`}
function mapSVG(){
  const r=rng(11);let tufts='',fl='',edge='';
  for(let i=0;i<110;i++){const x=r()*1280,y=Math.max(horizonY(x)+20,120)+r()*500;if(y>600)continue;tufts+=`<path d="M${x.toFixed(0)} ${y.toFixed(0)}q3-10 6 0q3-8 6 0" stroke="#3f9e3a" stroke-width="2.5" fill="none" opacity=".45"/>`}
  const fc=['#fff','#ffd84d','#ff8fb1','#b48cff','#ff9a5a'];
  for(let i=0;i<70;i++){const x=r()*1280,y=Math.max(horizonY(x)+16,110)+r()*480;if(y>598)continue;const c=fc[i%5];fl+=`<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)})"><circle r="4.5" fill="${c}"/><circle cx="-4" cy="-3" r="3" fill="${c}"/><circle cx="4" cy="-3" r="3" fill="${c}"/><circle r="2" fill="#ffb21f"/></g>`}
  for(let x=-20;x<=1300;x+=58){const y=horizonY(x)+6;if(x>150&&x<330)continue;edge+=bush(x,y,.8+((x*7)%5)/10)}
  const trees=[[60,300,1],[110,250,.85],[1220,300,1],[1170,250,.8],[1240,470,1.1],[40,460,1.1],[1250,590,1.2],[30,600,1.1],[860,180,.7],[470,170,.7]].map(t=>tree(...t)).join('');
  const lan=[]; for(let i=0;i<11;i++){const x=60+i*116,y=74+Math.sin(i/10*Math.PI)*34;lan.push(`<g transform="translate(${x-12} ${y})"><svg width="26" height="34" viewBox="0 0 32 40">${IC.lantern.replace(/<\/?svg[^>]*>/g,'')}</svg></g>`)}
  return `<svg viewBox="0 0 1280 600" aria-hidden="true">
<defs><linearGradient id="hs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd6ff"/><stop offset="1" stop-color="#e9f9ff"/></linearGradient>
<radialGradient id="hg" cx=".5" cy=".12" r=".9"><stop offset="0" stop-color="#a6e873"/><stop offset=".45" stop-color="#78cf5c"/><stop offset="1" stop-color="#4aa94a"/></radialGradient>
<radialGradient id="pond" cx=".4" cy=".4" r=".7"><stop offset="0" stop-color="#9be3ff"/><stop offset="1" stop-color="#4bb6ea"/></radialGradient></defs>
<rect width="1280" height="600" fill="url(#hs)"/>
<g><circle cx="905" cy="48" r="22" fill="#ffc6e8"/><ellipse cx="905" cy="48" rx="40" ry="9" fill="none" stroke="#fff" stroke-width="3" opacity=".8" transform="rotate(-14 905 48)"/></g>
<circle cx="560" cy="34" r="6" fill="#fff" opacity=".8"/><circle cx="1040" cy="22" r="4" fill="#fff" opacity=".8"/>
${cloud(470,52,.9)}${cloud(700,36,.7,.85)}${cloud(1020,80,.6,.8)}
<ellipse cx="640" cy="1450" rx="1400" ry="1370" fill="url(#hg)"/>
<ellipse cx="640" cy="1450" rx="1400" ry="1370" fill="none" stroke="#c8f59a" stroke-width="5" opacity=".8"/>
${edge}${tufts}
<g fill="none" stroke-linecap="round" stroke-linejoin="round">
<path d="M230 372C380 380 500 400 640 414S900 330 1040 262M640 414C620 460 610 500 612 520M640 414C760 420 860 424 950 424M640 414C700 480 740 530 770 610" stroke="#e8cf8f" stroke-width="46"/>
<path d="M230 372C380 380 500 400 640 414S900 330 1040 262M640 414C620 460 610 500 612 520M640 414C760 420 860 424 950 424M640 414C700 480 740 530 770 610" stroke="#f8e7b8" stroke-width="34"/></g>
<g><ellipse cx="470" cy="512" rx="118" ry="50" fill="#bfe9ff"/><ellipse cx="470" cy="510" rx="108" ry="43" fill="url(#pond)"/>
<ellipse cx="430" cy="500" rx="16" ry="6" fill="#5cc45f"/><ellipse cx="510" cy="522" rx="13" ry="5" fill="#5cc45f"/><circle cx="436" cy="497" r="4" fill="#ff8fb1"/>
<g><ellipse cx="0" cy="0" rx="9" ry="4" fill="#ff9a3c"><animateMotion dur="7s" repeatCount="indefinite" path="M440 515q40-20 80 0t-80 0"/></ellipse></g></g>
${fl}
<g id="deco-flowers"><ellipse cx="400" cy="318" rx="58" ry="16" fill="#8b5a33"/>${[[360,306,'#ff8fb1'],[384,300,'#ffd21f'],[408,304,'#b48cff'],[432,300,'#ff8fb1'],[372,318,'#ffd21f'],[420,318,'#fff']].map(([x,y,c])=>`<g transform="translate(${x} ${y})"><path d="M0 0v10" stroke="#3f9e3a" stroke-width="2.5"/><circle r="7" fill="${c}"/><circle r="2.6" fill="#ffb21f"/></g>`).join('')}</g>
<g><ellipse cx="230" cy="372" rx="90" ry="16" fill="rgba(20,60,20,.25)"/>
<path d="M180 370Q186 300 188 230H272Q274 300 280 370Z" fill="#a66a3c"/><path d="M196 360Q200 300 202 240" stroke="#8b5530" stroke-width="5" fill="none"/>
<path d="M210 370V316a20 20 0 0 1 40 0v54z" fill="#6b3f22"/><circle cx="242" cy="344" r="3" fill="#ffd21f"/>
<circle cx="230" cy="262" r="15" fill="#ffe7a8" stroke="#8b5530" stroke-width="5"/><path d="M230 248v28M216 262h28" stroke="#8b5530" stroke-width="3"/>
<circle cx="230" cy="170" r="98" fill="#3f9e4a"/><circle cx="150" cy="200" r="54" fill="#3f9e4a"/><circle cx="312" cy="200" r="54" fill="#3f9e4a"/>
<circle cx="196" cy="130" r="40" fill="#5cc45f"/><circle cx="280" cy="150" r="30" fill="#5cc45f"/><circle cx="140" cy="186" r="22" fill="#6fd06a"/><circle cx="230" cy="96" r="20" fill="#6fd06a"/>
<circle cx="330" cy="190" r="8" fill="#ff5a5a"/><circle cx="168" cy="230" r="7" fill="#ff5a5a"/><circle cx="262" cy="118" r="7" fill="#ff5a5a"/></g>
<g id="deco-lights"><path d="M126 232Q230 280 334 232" stroke="#6b4a32" stroke-width="2" fill="none"/>${[0,1,2,3,4,5,6,7,8].map(i=>{const t=i/8,x=126+208*t,y=232+48*4*t*(1-t)*.98;return `<circle cx="${x}" cy="${y+5}" r="6" fill="${['#ffd21f','#ff7ab8','#4fa8ff','#6fd06a'][i%4]}"><animate attributeName="opacity" values="1;.4;1" dur="${1.2+i%3*.4}s" repeatCount="indefinite"/></circle>`}).join('')}</g>
<g id="deco-swing"><path d="M104 214v70M136 214v70" stroke="#c49a6c" stroke-width="3"/><rect x="96" y="282" width="48" height="10" rx="4" fill="#ff7a1a"/><ellipse cx="120" cy="320" rx="30" ry="6" fill="rgba(20,60,20,.2)"/></g>
<g><ellipse cx="338" cy="376" rx="40" ry="10" fill="rgba(20,60,20,.2)"/><rect x="300" y="354" width="78" height="22" rx="10" fill="#8fb4ff"/><rect x="304" y="350" width="26" height="14" rx="7" fill="#fff"/></g>
<g><ellipse cx="1040" cy="256" rx="84" ry="18" fill="rgba(20,60,20,.25)"/><path d="M984 244v14M1096 244v14M1040 248v14" stroke="#2a3a7a" stroke-width="6" stroke-linecap="round"/>
<ellipse cx="1040" cy="244" rx="74" ry="22" fill="#2a6fd0"/><ellipse cx="1040" cy="242" rx="60" ry="16" fill="#4aa3ff"/>
<rect x="912" y="260" width="64" height="30" rx="6" fill="#ff8fb1" transform="rotate(-8 944 275)"/>
<g transform="translate(930 220)"><rect x="-4" y="-3" width="30" height="6" rx="3" fill="#888"/><rect x="-10" y="-9" width="9" height="18" rx="3" fill="#ff5a5a"/><rect x="23" y="-9" width="9" height="18" rx="3" fill="#ff5a5a"/></g>
<g transform="translate(1130 300)"><path d="M0 0v-50" stroke="#c49a6c" stroke-width="4"/><path d="M0-50l26 8-26 8z" fill="#ffd21f"/></g></g>
<g><ellipse cx="1140" cy="410" rx="78" ry="14" fill="rgba(20,60,20,.25)"/><path d="M1140 300v60" stroke="#999" stroke-width="5"/>
<path d="M1070 304a70 46 0 0 1 140 0z" fill="#fff"/><path d="M1093 304a47 46 0 0 1 47-46a47 46 0 0 1 47 46z" fill="#ff7ab8"/><path d="M1117 304a23 46 0 0 1 23-46a23 46 0 0 1 23 46z" fill="#fff"/>
<rect x="1080" y="340" width="120" height="60" rx="14" fill="#ffd1e6"/><rect x="1080" y="340" width="120" height="16" rx="8" fill="#ff7ab8"/>
<circle cx="1102" cy="404" r="10" fill="#555"/><circle cx="1178" cy="404" r="10" fill="#555"/>
<g transform="translate(1140 372)"><path d="M-10-4 0 18 10-4z" fill="#f0b46a"/><circle cy="-8" r="11" fill="#ffe1f0"/><circle cx="-5" cy="-14" r="6" fill="#fff"/></g></g>
${creature(1050,428,'#b48cff',.95)}${creature(1004,430,'#7fd3ff',.85)}
${trees}
<g id="fest">
<path d="M0 70Q640 150 1280 70" stroke="#c0563b" stroke-width="2" fill="none"/>${lan.join('')}
</g></svg>`}

/* ================= HOME ================= */
const homeWrap=$('#homeWrap'),homeDino=makeDino($('#homeDino')),world=$('#world'),homeFx=$('#homeFx');
(()=>{const doc=new DOMParser().parseFromString(mapSVG(),'image/svg+xml');const g=id=>{const n=doc.getElementById(id);return n?new XMLSerializer().serializeToString(n):''};
 $('#map').innerHTML=`<img src="assets/v240/live/assets/home2d.jpg" alt="">`+`<svg viewBox="0 0 1280 600" aria-hidden="true"><g transform="translate(6 -178) scale(1.78)">${g('deco-lights')}</g><g transform="translate(250 0) scale(.8)">${g('deco-flowers')}</g><g transform="translate(70 36)">${g('deco-swing')}</g>${g('fest')}</svg>`})();
const MICIMG='<svg viewBox="0 0 25 34" aria-hidden="true"><rect x="6.5" y="0.5" width="12" height="20" rx="6" fill="#5C3C24"/><path d="M2.2 14.5a10.3 10.3 0 0 0 20.6 0" stroke="#5C3C24" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M12.5 25v6.5" stroke="#5C3C24" stroke-width="3" stroke-linecap="round"/><path d="M7.5 32.3h10" stroke="#5C3C24" stroke-width="3.2" stroke-linecap="round"/></svg>';
$('#micGlyph').innerHTML=IC.micS;
makeDino($('#btnDino'),{svgonly:true,data:{mouth:'open'}});
$('#egg').innerHTML='<img src="assets/v240/live/assets/n/EGT.png" alt="Dino 蛋">';
/* Decorations: pictures that belong in the home picture. [centre x, bottom y, height] on the 1280 x 600 stage. */
const DECO_AT={swing:[186,332,190],lights:[330,230,120],signpost:[624,330,84]};
/* Fairy lights, placed by eye on the 2D home picture home2d.jpg (stage pixels). */
function lightsSvg(){const X=x=>x,Y=y=>y;let wires='',bulbs='',n=0;
  const bulb=(x,y,r)=>{const d=((n++*0.37)%2.6).toFixed(2);bulbs+=`<g class="tw" style="animation-delay:-${d}s"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r*2.6}" fill="url(#lgGlow)"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r*.75}" fill="#fff6d2"/></g>`};
  // strings: [x0,y0, cx,cy, x1,y1, bulbs]
  [[205,236,300,276,405,256,6],[460,236,505,250,550,228,4],[285,182,330,150,392,96,3],[400,92,450,112,494,150,3]]
  .forEach(([x0,y0,cx,cy,x1,y1,k])=>{wires+=`<path d="M${X(x0)} ${Y(y0)}Q${X(cx)} ${Y(cy)} ${X(x1)} ${Y(y1)}"/>`;
    for(let i=0;i<k;i++){const t=(i+.5)/k,u=1-t;bulb(X(u*u*x0+2*u*t*cx+t*t*x1),Y(u*u*y0+2*u*t*cy+t*t*y1),2.6)}});
  // twinkles in the leaves
  [[40,70],[90,40],[150,100],[200,30],[260,60],[330,25],[470,40],[530,80],[590,30],[630,70],[110,130],[560,110]].forEach(([x,y],i)=>bulb(X(x),Y(y),i%3?2.4:3.1));
  return `<svg id="dk-lights" class="dk-lights" viewBox="0 0 1280 600" aria-hidden="true"><defs><radialGradient id="lgGlow"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".95"/><stop offset=".35" stop-color="#ffc864" stop-opacity=".55"/><stop offset="1" stop-color="#ffb040" stop-opacity="0"/></radialGradient></defs>
    <g fill="none" stroke="rgba(70,45,30,.55)" stroke-width="1.1">${wires}</g>${bulbs}</svg>`}
function buildDeco(){const L=document.createElement('div');L.className='decoL';L.innerHTML=Object.entries(DECO_AT).map(([k,[x,b,h]])=>k==='lights'?lightsSvg():
  `<img id="dk-${k}" class="dk-${k}" src="assets/v240/live/assets/p/h_${k}.png" alt="" style="left:${x}px;top:${k==='swing'?b-h:b-h}px;height:${h}px">`).join('');
  $('#map').appendChild(L)}
buildDeco();const stuffBtns=$$('.stuff button');['hud1','hud2','hud3'].forEach((n,i)=>stuffBtns[i].querySelector('.ic').innerHTML=`<img src="assets/v240/live/assets/p/${n}-2d.svg" alt="" class="hudimg" draggable="false">`);
(()=>{const r=rng(3);let h='';for(let i=0;i<40;i++)h+=`<i style="left:${r()*100}%;top:${r()*100}%;animation-delay:${r()*2}s;transform:scale(${.5+r()})"></i>`;$('#nightStars').innerHTML=h;
 let c='';const cs=['#ffd21f','#ff5a7a','#4fa8ff','#6fd06a','#b48cff'];for(let i=0;i<34;i++)c+=`<i style="left:${r()*100}%;background:${cs[i%5]};animation-duration:${4+r()*4}s;animation-delay:${-r()*8}s"></i>`;$('#rain').innerHTML=c})();

function effOutfit(){if(S.mood==='sleep')return'sleep';if(S.mood==='festival')return'festival';return S.outfit}
function moodIcon(){return{happy:IC.heart,tired:`<svg viewBox="0 0 40 24"><path d="M8 2q8 12 0 18q-8-6 0-18z" fill="#7fd3ff"/><circle cx="22" cy="16" r="3" fill="#9a97b5"/><circle cx="30" cy="16" r="3" fill="#9a97b5"/><circle cx="38" cy="16" r="2.4" fill="#9a97b5"/></svg>`,
 sleep:'<span class="zzz">Zzz</span>',festival:`<svg viewBox="0 0 32 40">${IC.lantern.replace(/<\/?svg[^>]*>/g,'')}</svg>`,
 miss:`<svg viewBox="0 0 64 30"><g transform="translate(0 -2) scale(.5)">${KID_AV.replace(/<\/?svg[^>]*>/g,'')}</g><g transform="translate(34 2) scale(.9)">${IC.heart.replace(/<\/?svg[^>]*>/g,'')}</g></svg>`}[S.mood]}
function applyHome(){
  const m=MOODS[S.mood];const st=$('#home');
  st.classList.toggle('is-sleep',S.mood==='sleep');st.classList.toggle('is-festival',S.mood==='festival');
  const map=$('#map');map.classList.add('no-lights','no-swing','no-flowers');
  for(const k in DECO_AT){const im=$('#dk-'+k);if(im)im.classList.toggle('on',!!S.deco[k])}
  const egg=S.stage==='egg';$('#egg').hidden=!egg;homeWrap.hidden=egg;
  setD(homeDino,{face:m.face,mouth:m.mouth,outfit:effOutfit(),stage:S.stage});homeLook();
  $('#moodBubble').innerHTML=moodIcon();
  $('#talkTxt').textContent=egg?'摸摸蛋':'和 Dino 說話';$('#micGlyph').hidden=egg;$('#home').classList.toggle('is-egg',egg);
  setD($('#btnDino'),{outfit:effOutfit(),stage:'kid',face:S.mood==='sleep'?'sleep':'open',mouth:S.mood==='sleep'?'o':'open'});
  renderGrow();syncConsole();
}
function renderGrow(){
  const idx=['egg','kid'].indexOf(S.stage);
  const st=[['egg','assets/v240/live/assets/n/EG.png','蛋'],['kid','assets/v240/live/assets/n/DH.png','小 Dino']];
  const g=$('#grow');if(!g)return;g.innerHTML=st.map(([k,img,l],i)=>`${i?`<span class="g-bar"><b style="width:${i<=idx?100:(i===idx+1?60:0)}%"></b></span>`:''}<span class="g-step st-${k} ${i===idx?'on':i<idx?'past':''}" title="${l}"><img src="${img}" alt="${l}"></span>`).join('');
}
function homeLook(flash){
  const walking=homeDino.dataset.act==='walk';let o=effOutfit();
  if(flash)o=flash;
  else if(!walking){if(S.mood==='tired')o='st-tired';else if(S.mood==='sleep')o='st-sleep';else if(S.mood==='miss')o='st-miss'}
  homeDino.dataset.outfit=o;homeWrap.classList.toggle('lying',o==='st-sleep');
}
function walkTo(key,instant){
  const sp=SPOTS[key];const cx=parseFloat(homeWrap.style.left)||sp.x,cy=parseFloat(homeWrap.style.top)||sp.y;
  const d=Math.hypot(sp.x-cx,sp.y-cy);const dur=instant?0:d/(MOODS[S.mood].speed||100);
  homeWrap.style.transitionDuration=dur+'s';
  if(Math.abs(sp.x-cx)>4)homeDino.classList.toggle('flip',sp.x<cx);
  if(dur>0.05)setD(homeDino,{act:'walk'});homeLook();
  homeWrap.style.left=sp.x+'px';homeWrap.style.top=sp.y+'px';S.spot=key;S.loc=sp.loc;
  clearTimeout(S.arriveT);S.arriveT=setTimeout(()=>arrive(key),dur*1000+40);syncConsole();
}
function arrive(key){
  let act=MOODS[S.mood].act;
  let flash=null;
  if(S.mood==='happy'||S.mood==='festival'){if(key==='gym')act='hop';else if(Math.random()<.5){act='jump';if(S.mood==='happy')flash='st-happy';setTimeout(()=>{if(homeDino.dataset.act==='jump'){setD(homeDino,{act:'idle'});homeLook()}},1600)}}
  setD(homeDino,{act});homeLook(flash);
}
function placeForMood(instant){
  walkTo(SPOTS[S.spot]?S.spot:'home',instant);
}
let wanderT;
function wanderLoop(){clearTimeout(wanderT);const m=MOODS[S.mood];
  wanderT=setTimeout(()=>{if(S.page==='home'&&S.wander&&S.stage!=='egg'&&m.every&&$('#sheet').hidden&&!S.busy&&!S.play){const opts=WANDER.filter(k=>k!==S.spot);walkTo(opts[Math.floor(Math.random()*opts.length)])}wanderLoop()},m.every||5000)}
let pokeN=0,pokeT;
homeWrap.addEventListener('click',e=>{if(e.target.closest('.dmic'))return;
  const r=homeWrap.getBoundingClientRect(),sr=stage.getBoundingClientRect(),k=1280/sr.width;
  const x=(r.left+r.width/2-sr.left)*k,y=(r.top-sr.top)*k+20;
  if(S.mood==='sleep'){floatUp(homeFx,x,y,'<span style="font:800 26px var(--f-display);color:#c9d2ff">z</span>',30);return}
  /* 1 jump with hearts, 2 a spin, 3 a ticklish giggle, 4 a wave towards the mic: "come and talk" */
  clearTimeout(S.arriveT);clearTimeout(pokeT);const n=pokeN++%4;let ms=1250;
  if(n===0){for(let i=0;i<3;i++)setTimeout(()=>floatUp(homeFx,x,y,IC.heart,30),i*160);boop();setD(homeDino,{act:'jump',face:'joy',mouth:'open'});homeLook('st-happy')}
  if(n===1){setD(homeDino,{act:'spin'});homeLook('st-happy');burst(homeFx,x,y+40,{n:10,star:true,size:18});const a=ac();if(a){const t=a.currentTime;[523,659,784,1047].forEach((f,i)=>tone(f,t+i*.08,.2,'sine',.1))}ms=900}
  if(n===2){setD(homeDino,{act:'wiggle'});homeLook('st-happy');giggle();setTimeout(giggle,450);for(let i=0;i<4;i++)setTimeout(()=>floatUp(homeFx,x-30+i*20,y,IC.heart,22),i*120);ms=1200}
  if(n===3){setD(homeDino,{act:'wave'});homeLook();boop();ms=1600}
  const m=$('#dMic');m.classList.remove('pulse');void m.offsetWidth;m.classList.add('pulse');
  pokeT=setTimeout(()=>{setD(homeDino,{act:MOODS[S.mood].act,face:MOODS[S.mood].face,mouth:MOODS[S.mood].mouth});homeLook()},ms);
});
/* The start (PRD 6.4): ONE knock on the egg. The camera zooms in to the egg, the grow-up film plays on the
   same meadow as the talk screen, and when it ends Dino is standing where the egg was and says hi.
   No baby avatar in version 1: the baby is only in the film. */
const GROW_FILM=['assets/v240/live/assets/w/grow.mp4','assets/v240/live/assets/w/grow.webm','assets/v240/live/assets/w/grow_first.jpg'];
function touchEgg(){if(S.growing||S.busy)return;S.growing=true;S.busy=true;const e=$('#egg');
  e.dataset.warm=2;e.classList.remove('shake');void e.offsetWidth;e.classList.add('shake');boop();floatUp(homeFx,662,400,IC.heart,26);
  setTimeout(hatch,650)}
async function hatch(){const t=++RUN;$('#sheet').hidden=true;
  world.classList.remove('nozoom');world.style.transformOrigin='662px 408px';world.style.transform='scale(2.6)';
  await wait(600);$('#flash').style.opacity=1;await wait(220);
  S.stage='kid';S.spot='home';S.loc='home';S.warm=0;$('#egg').dataset.warm=0;homeWrap.style.left=SPOTS.home.x+'px';homeWrap.style.top=SPOTS.home.y+'px';applyHome();
  S.page='talk';$('#home').hidden=true;talk.hidden=false;world.classList.add('nozoom');world.style.transform='';
  $('#plan').classList.add('hide');hideBubble();buildLobby();ac();tdWrap.style.visibility='hidden';
  const film=playGrow();$('#flash').style.opacity=0;await film;
  tdWrap.style.visibility='';S.growing=false;S.busy=false;syncConsole();if(t!==RUN)return;firstHello(t)}
function playGrow(){return new Promise(done=>{
  const L=document.createElement('div');L.className='growfilm';L.innerHTML=`<img src="${GROW_FILM[2]}" alt=""><video muted playsinline preload="auto"></video>`;talk.appendChild(L);
  const v=L.querySelector('video');let over=false;
  const end=()=>{if(over)return;over=true;L.classList.add('out');setTimeout(()=>{L.remove();done()},500)};
  v.onplaying=()=>v.classList.add('on');v.onended=end;v.onerror=end;
  v.ontimeupdate=()=>{if(v.duration&&v.currentTime>2&&!L.querySelector('.skip')){const b=document.createElement('button');b.className='skip';b.setAttribute('aria-label','Skip');b.textContent='›';b.onclick=end;L.appendChild(b)}};
  v.src=v.canPlayType('video/mp4; codecs="avc1.42E01E"')?GROW_FILM[0]:GROW_FILM[1];setTimeout(end,16000);
  const pr=v.play();if(pr)pr.catch(end)})}
/* First hello (persona 4.7): hi, his name, asks theirs. Nothing else. */
async function firstHello(t){clearTimeout(nudgeT);setD(talkDino,{act:'wave',face:'joy'});say("Hi! I'm Dino. What's your name?",'嗨！我叫 Dino。你叫什麼名字呀？');
  await wait(3200);if(t!==RUN)return;setD(talkDino,{act:'idle',face:'open'});S.firstMeet=true}
$('#egg').addEventListener('click',touchEgg);
$('#talkBtn').addEventListener('click',()=>{if(S.stage==='egg')touchEgg();else enterTalk()});
$('#dMic').addEventListener('click',e=>{e.stopPropagation();if(S.stage==='egg')touchEgg();else enterTalk()});

/* stuff sheet */
const ITEMS={
 outfit:[{id:'default',nm:'橘色小 T',st:'原本的'},{id:'music',nm:'音樂耳機',st:''},{id:'reading',nm:'小畫家帽',st:''},{id:'tv',nm:'小熊睡衣',st:''},{id:'game',nm:'運動帽',st:''},{id:'xmas',nm:'聖誕毛衣',st:''},{id:'halloween',nm:'南瓜裝',st:''},{id:'panda',nm:'熊貓裝',st:''},{id:'kilt',nm:'蘇格蘭裙',st:''},{id:'suit',nm:'小西裝',st:''},{id:'cowboy',nm:'牛仔裝',st:''},{id:'festival',nm:'節日皇冠',st:'節日當天解鎖',locked:true}],
 deco:[{id:'swing',nm:'鞦韆',img:'h_swing'},{id:'lights',nm:'小燈串',img:'h_lights'},{id:'signpost',nm:'路牌',img:'h_signpost'}],
 gadget:[{id:'bubble',nm:'泡泡棒',ic:'bubble',img:'hud3'},{id:'plane',nm:'紙飛機',ic:'plane',img:'gad4'},{id:'snow',nm:'下雪',ic:'bubble',img:'gad_snow'},{id:'fw',nm:'煙火',ic:'bubble',img:'gad_fw'}]};
let sheetTab='outfit';
function openSheet(t){if(S.stage==='egg'){touchEgg();return}sheetTab=t;const sh=$('#sheet');sh.classList.remove('closing');sh.style.transform='';sh.hidden=false;$('#sheetScrim').hidden=false;renderSheet()}
function closeSheet(){const sh=$('#sheet');if(sh.hidden)return;sh.classList.add('closing');sh.style.transform='translateY(100%)';$('#sheetScrim').hidden=true;
  setTimeout(()=>{sh.hidden=true;sh.classList.remove('closing');sh.style.transform=''},250)}
/* swipe the sheet down to close it; side-to-side swipes scroll the pictures */
(()=>{const sh=$('#sheet');let y0=null,x0=0,t0=0,dy=0,id=null,dir=null;
  sh.addEventListener('pointerdown',e=>{if(e.target.closest('.x'))return;y0=e.clientY;x0=e.clientX;t0=performance.now();dy=0;id=e.pointerId;dir=null});
  sh.addEventListener('pointermove',e=>{if(y0===null||e.pointerId!==id)return;const k=1280/stage.getBoundingClientRect().width,ddy=(e.clientY-y0)*k,ddx=(e.clientX-x0)*k;
    if(!dir){if(Math.abs(ddy)>10&&Math.abs(ddy)>Math.abs(ddx))dir='y';else if(Math.abs(ddx)>10)dir='x';else return;if(dir==='y'){sh.classList.add('dragging');try{sh.setPointerCapture(id)}catch(_){}}}
    if(dir!=='y')return;dy=Math.max(0,ddy);sh.style.transform=`translateY(${dy}px)`});
  const end=e=>{if(y0===null||(e&&e.pointerId!==id))return;const fast=dy/(performance.now()-t0)>.5;y0=null;sh.classList.remove('dragging');
    if(dir==='y'&&(dy>110||(fast&&dy>40)))closeSheet();else if(dir==='y'){sh.style.transition='transform .2s';sh.style.transform='';setTimeout(()=>sh.style.transition='',220)}dir=null};
  sh.addEventListener('pointerup',end);sh.addEventListener('pointercancel',end);
  $('#sheetScrim').addEventListener('click',closeSheet)})();
function renderSheet(){
  $$('.tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.t===sheetTab));
  $('#items').innerHTML=ITEMS[sheetTab].filter(it=>!it.locked||sheetTab==='outfit').map(it=>{ /* MVP: earning new pieces comes in the next version (PRD 2.2) */
    let on=false,st=it.st||'';
    if(sheetTab==='outfit'){on=effOutfit()===it.id;if(!it.locked)st=on?'穿著中':'點一下換上'}
    if(sheetTab==='deco'&&!it.locked){on=S.deco[it.id];st=on?'已擺放':'點一下擺上'}
    if(sheetTab==='gadget'&&!it.locked)st='點一下使用';
    const thumb=sheetTab==='outfit'&&DIMG[it.id]?`<img class="othumb" src="${DIMG[it.id]}" alt="">`:it.img?`<img class="pthumb" src="assets/v240/live/assets/p/${it.img}.png" alt="">`:sheetTab==='outfit'?`<span class="dino" data-outfit="${it.id}" data-stage="kid" data-face="open" data-mouth="open">${dinoSVG('0 -24 200 200')}</span>`:IC[it.ic];
    return `<button class="item ${on?'on':''} ${it.locked?'locked':''}" data-id="${it.id}" aria-label="${it.nm}" ${it.locked?'aria-disabled="true"':''}><span class="thumb">${thumb}</span>${it.locked?`<span class="lock">${IC.lock}</span>`:''}<span class="tick"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span class="nm">${it.nm}</span><span class="st">${st}</span></button>`}).join('');
}
$$('.stuff button').forEach(b=>b.addEventListener('click',()=>openSheet(b.dataset.tab)));
$$('.tabs button').forEach(b=>b.addEventListener('click',()=>{sheetTab=b.dataset.t;renderSheet()}));
$('#sheetX').innerHTML=IC.close;$('#sheetX').addEventListener('click',closeSheet);
$('#items').addEventListener('click',e=>{const b=e.target.closest('.item');if(!b||b.classList.contains('locked'))return;const id=b.dataset.id;
  const r=homeWrap.getBoundingClientRect(),sr=stage.getBoundingClientRect(),k=1280/sr.width;const x=(r.left+r.width/2-sr.left)*k,y=(r.top+r.height/2-sr.top)*k;
  if(sheetTab==='outfit'){if(S.mood==='sleep'||S.mood==='festival'){S.mood='happy'}S.outfit=id;closeSheet();poofAt(homeFx,x,y);setTimeout(()=>{applyHome();setD(homeDino,{act:'squish'});setTimeout(()=>setD(homeDino,{act:MOODS[S.mood].act}),520)},250);return}
  if(sheetTab==='deco'){S.deco[id]=!S.deco[id];applyHome();renderSheet();const at=DECO_AT[id];if(S.deco[id]&&at){burst(homeFx,at[0],at[1]-at[2]/2,{n:16,star:true,size:22});chime()}else boop();return}
  if(sheetTab==='gadget'){closeSheet();setTimeout(()=>useGadget(id),260)}});
/* Snow: soft flakes drift down over the whole home screen until it is turned off again. */
function setSnow(on){S.snow=on;clearTimeout(S.snowT);if(on)S.snowT=setTimeout(()=>setSnow(false),14000);let L=$('#snowL');
  if(on&&!L){L=document.createElement('div');L.id='snowL';L.className='snowL';L.setAttribute('aria-hidden','true');
    L.innerHTML=Array.from({length:70},(_,i)=>{const z=Math.random(),sz=(4+z*9).toFixed(1),dur=(9+(1-z)*9).toFixed(1);
      return `<i style="left:${(Math.random()*1300-10).toFixed(0)}px;width:${sz}px;height:${sz}px;opacity:${(.55+z*.45).toFixed(2)};--sw:${(20+Math.random()*50).toFixed(0)}px;animation-duration:${dur}s,${(3+Math.random()*3).toFixed(1)}s;animation-delay:-${(Math.random()*dur).toFixed(1)}s,-${(Math.random()*4).toFixed(1)}s"></i>`}).join('');
    $('#home').appendChild(L)}
  if(L)L.classList.toggle('on',on)}
/* Fireworks: the sky turns to dusk and big bursts open all over it; while they go, a tap anywhere sends up one more. */
const FWC=[['#ffd36b','#fff1b8'],['#ff6fa8','#ffc2dc'],['#6fd3ff','#d4f3ff'],['#b98bff','#e6d6ff'],['#8ef08e','#dcffd0'],['#ff9a4a','#ffd9b0']];
function fwCanvas(){let c=$('#fwC');if(!c){const sky=document.createElement('div');sky.id='fwSky';sky.className='fwSky';$('#home').appendChild(sky);
    c=document.createElement('canvas');c.id='fwC';c.className='fwC';c.width=1280;c.height=600;c.setAttribute('aria-hidden','true');$('#home').appendChild(c);c._parts=[];c._rockets=[]}return c}
function fwOne(x,y,kind){const c=fwCanvas(),pal=FWC[Math.floor(Math.random()*FWC.length)];
  c._rockets.push({x:x+(Math.random()*40-20),y:610,tx:x,ty:y,vy:-(9+Math.random()*2),pal,kind:kind||['peony','ring','willow','double'][Math.floor(Math.random()*4)]});
  const a=ac();if(a){const t=a.currentTime;tone(300,t,.5,'sine',.035);tone(600,t+.1,.45,'sine',.02)}fwRun()}
function fwBurst(r){const c=$('#fwC'),P=c._parts,[c1,c2]=r.pal,add=(n,sp,col,o={})=>{for(let i=0;i<n;i++){const ang=i/n*Math.PI*2+Math.random()*.08,v=sp*(o.ring?1:.55+Math.random()*.45);
    P.push({x:r.x,y:r.y,px:r.x,py:r.y,vx:Math.cos(ang)*v,vy:Math.sin(ang)*v,life:1,fade:o.fade||.0105,g:o.g||.05,drag:o.drag||.968,col,w:o.w||2.6,tw:o.tw})}};
  if(r.kind==='ring'){add(56,8.4,c1,{ring:true,w:2.4});add(26,3.6,c2,{tw:true,w:2})}
  else if(r.kind==='willow'){add(70,7.4,'#ffd36b',{g:.07,drag:.975,fade:.0085,w:1.8,tw:true})}
  else if(r.kind==='double'){add(64,9,c1,{w:2.2});add(36,4.6,c2,{tw:true,w:2})}
  else add(90,9.2,c1,{w:2.2,tw:Math.random()<.5});
  c._flash={x:r.x,y:r.y,a:1,col:c1};
  const a=ac();if(a){const t=a.currentTime;tone(70,t,.35,'triangle',.16);tone(140,t,.12,'square',.03);[1568,2093,1760,2349].forEach((f,i)=>tone(f,t+.18+i*.09,.05,'sine',.03))}}
const FWS={};function fwSprite(col){if(FWS[col])return FWS[col];const c=document.createElement('canvas');c.width=c.height=32;const g=c.getContext('2d'),gr=g.createRadialGradient(16,16,0,16,16,16);
  gr.addColorStop(0,'#fff');gr.addColorStop(.12,'#fff');gr.addColorStop(.3,col);gr.addColorStop(.55,col+'88');gr.addColorStop(1,col+'00');g.fillStyle=gr;g.fillRect(0,0,32,32);return FWS[col]=c}
function fwRun(){const c=$('#fwC');if(c._raf)return;const g=c.getContext('2d');
  const step=()=>{g.globalCompositeOperation='destination-out';g.fillStyle='rgba(0,0,0,.26)';g.fillRect(0,0,1280,600);g.globalCompositeOperation='source-over';g.lineCap='round';
    if(c._flash){const f=c._flash,gr=g.createRadialGradient(f.x,f.y,0,f.x,f.y,220);gr.addColorStop(0,`rgba(255,240,200,${.35*f.a})`);gr.addColorStop(1,'rgba(255,240,200,0)');g.fillStyle=gr;g.fillRect(f.x-220,f.y-220,440,440);f.a-=.12;if(f.a<=0)c._flash=null}
    c._rockets=c._rockets.filter(r=>{const ox=r.x,oy=r.y;r.y+=r.vy;r.x+=(r.tx-r.x)*.04;r.vy*=.99;
      g.strokeStyle='rgba(255,230,170,.9)';g.lineWidth=3;g.beginPath();g.moveTo(ox,oy+10);g.lineTo(r.x,r.y);g.stroke();
      for(let k=0;k<2;k++)c._parts.push({x:r.x,y:r.y+6,px:r.x,py:r.y+6,vx:Math.random()-.5,vy:1+Math.random(),life:.5,fade:.03,g:.02,drag:.95,col:'#ffcf7a',w:1.6});
      if(r.y<=r.ty){fwBurst(r);return false}return true});
    c._parts=c._parts.filter(q=>{q.vx*=q.drag;q.vy=q.vy*q.drag+q.g*.45;q.x+=q.vx;q.y+=q.vy;q.life-=q.fade*1.35;if(q.life<=0)return false;
      let al=Math.min(1,q.life*1.4);if(q.tw&&q.life<.55)al*=Math.random()<.5?.2:1;g.globalAlpha=al;
      const sp=fwSprite(q.col),r=q.w*(3+q.life*3);g.drawImage(sp,q.x-r,q.y-r,r*2,r*2);g.globalAlpha=1;return true});
    if(c._rockets.length||c._parts.length||c._flash)c._raf=requestAnimationFrame(step);else{c._raf=0;g.clearRect(0,0,1280,600)}};c._raf=requestAnimationFrame(step)}
function fireworks(){fwCanvas();const gen=S.fxGen;const sky=$('#fwSky');sky.classList.add('on');clearTimeout(S.fwSkyT);S.fwSkyT=setTimeout(()=>sky.classList.remove('on'),11500);S.fwUntil=Date.now()+11000;
  const shots=[[640,120,'peony'],[260,150,'ring'],[1020,140,'double'],[450,90,'willow'],[860,80,'peony'],[150,110,'double'],[1150,100,'ring'],[640,170,'willow'],[360,200,'peony'],[930,190,'peony']];
  shots.forEach(([x,y,k],i)=>setTimeout(()=>{if(gen===S.fxGen)fwOne(x+Math.random()*60-30,y+Math.random()*30-15,k)},250+i*850));
  setTimeout(()=>{if(gen!==S.fxGen)return;fwOne(380,120,'peony');fwOne(640,90,'double');fwOne(900,120,'ring')},9000)}
$('#home').addEventListener('pointerdown',e=>{if(!S.fwUntil||Date.now()>S.fwUntil||e.target.closest('button,.bub,.plane,#sheet,.home-dino'))return;
  const sr=stage.getBoundingClientRect(),k=1280/sr.width,x=(e.clientX-sr.left)*k,y=(e.clientY-sr.top)*k;fwOne(x,Math.max(70,Math.min(y,360)))});
/* Gadgets (PRD H3): Dino takes the gadget out and something happens that the child can touch. */
function dinoAt(){const r=homeWrap.getBoundingClientRect(),sr=stage.getBoundingClientRect(),k=1280/sr.width;return{x:(r.left+r.width/2-sr.left)*k,y:(r.top+r.height*.45-sr.top)*k,top:(r.top-sr.top)*k,k}}
function holdItem(src,ms){$$('.held').forEach(e=>e.remove());const h=document.createElement('img');h.className='held';h.src=src;h.alt='';homeWrap.appendChild(h);setTimeout(()=>h.remove(),ms)}
function popSound(){const a=ac();if(!a)return;const t=a.currentTime;tone(1200+Math.random()*500,t,.08,'sine',.12);tone(1900,t+.03,.06,'sine',.06)}
function giggle(){const a=ac();if(!a)return;const t=a.currentTime;[988,880,988,784].forEach((f,i)=>tone(f,t+i*.09,.08,'sine',.11))}
/* Only one gadget effect at a time: a new one fades the old one out. */
function stopGadgets(){setSnow(false);S.fwUntil=0;S.fxGen=(S.fxGen||0)+1;const sky=$('#fwSky');if(sky)sky.classList.remove('on');
  const c=$('#fwC');if(c){c._rockets=[];c._parts.forEach(q=>q.fade=Math.max(q.fade,.04))}
  $$('#homeFx .bub,#homeFx .plane').forEach(b=>{b.getAnimations().forEach(a=>a.pause());b.style.transition='opacity .4s';b.style.opacity='0';setTimeout(()=>b.remove(),420)})}
function useGadget(id){stopGadgets();const gen=S.fxGen;const d=dinoAt();S.play=true;clearTimeout(S.playT);S.playT=setTimeout(()=>S.play=false,7000);clearTimeout(S.arriveT);
  if(id==='bubble'){holdItem('assets/v240/live/assets/p/hud3.png',5200);setD(homeDino,{act:'idle'});homeLook('st-happy');
    const one=(x,y,big)=>{const b=document.createElement('div');b.className='bub';const sz=big?90+Math.random()*70:40+Math.random()*60;
      b.style.cssText=`left:${x-sz/2}px;top:${y-sz/2}px;width:${sz}px;height:${sz}px;--h:${Math.floor(Math.random()*360)}deg`;
      const dx=(Math.random()*2-1)*260,dy=-(260+Math.random()*320),wob=30+Math.random()*40,dur=7000+Math.random()*4000,kf=[];
      for(let j=0;j<=8;j++){const t=j/8;kf.push({transform:`translate(${(dx*t+Math.sin(t*Math.PI*3)*wob).toFixed(1)}px,${(dy*t).toFixed(1)}px) scale(${j?1+Math.sin(t*9)*.04:.2},${j?1-Math.sin(t*9)*.04:.2})`,opacity:j===8?0:1,offset:t})}
      kf[1].offset=.05;const an=b.animate(kf,{duration:dur,easing:'linear',fill:'forwards'});an.onfinish=()=>b.remove();
      b.addEventListener('pointerdown',e=>{e.stopPropagation();const r=b.getBoundingClientRect(),sr=stage.getBoundingClientRect(),k=1280/sr.width;
        an.pause();b.classList.add('pop');popSound();burst(homeFx,(r.left+r.width/2-sr.left)*k,(r.top+r.height/2-sr.top)*k,{n:10,star:true,size:16});setTimeout(()=>b.remove(),280)});
      homeFx.appendChild(b)};
    for(let i=0;i<14;i++)setTimeout(()=>{if(gen!==S.fxGen)return;one(d.x-60+Math.random()*30,d.y-20+Math.random()*20,i%4===0);if(i%3===0)boop()},i*200);
    for(let i=0;i<16;i++)setTimeout(()=>{if(gen===S.fxGen)one(40+Math.random()*1200,540+Math.random()*80,i%3===0)},600+i*330);
    setTimeout(()=>homeLook(),5200);return}
  if(id==='plane'){setD(homeDino,{act:'wave'});const pl=document.createElement('img');pl.className='plane';pl.src='assets/v240/live/assets/p/gad4.png';pl.alt='';
    const fly=()=>{const x0=d.x,y0=d.y-30;pl.style.offsetPath=`path("M${x0} ${y0} C ${x0+240} ${y0-260}, ${x0+560} ${y0-60}, ${x0+420} ${y0-200} S ${x0-120} ${y0-320}, ${x0-260} ${y0-120} S ${x0-60} ${y0+10}, ${x0} ${y0}")`;
      pl.animate([{offsetDistance:'0%'},{offsetDistance:'100%'}],{duration:4200,easing:'ease-in-out'}).onfinish=()=>pl.remove();const a=ac();if(a){const t=a.currentTime;tone(330,t,.5,'sine',.05);tone(660,t+.2,.6,'sine',.04)}};
    pl.addEventListener('pointerdown',e=>{e.stopPropagation();pl.getAnimations().forEach(an=>an.playbackRate=2.2);burst(homeFx,d.x,d.y-200,{n:10,star:true,size:18});boop()});
    homeFx.appendChild(pl);fly();setTimeout(()=>setD(homeDino,{act:MOODS[S.mood].act}),1600);return}
  if(id==='snow'){setSnow(true);setD(homeDino,{act:'wave'});chime();setTimeout(()=>setD(homeDino,{act:MOODS[S.mood].act}),2000);return}
  if(id==='fw'){setD(homeDino,{act:'dance'});homeLook('st-happy');fireworks();setTimeout(()=>{setD(homeDino,{act:MOODS[S.mood].act});homeLook()},7000);return}
}
/* parent */
let holdT,holdStart;
/* Grown-up check for phones and tablets: three numbers written as words, tapped on big keys. A 3-year-old cannot read them. */
let gateGot=[];
function gateShow(){$$('#gateDots i').forEach((i,k)=>i.textContent=gateGot[k]??'')}
function openGate(){gateGot=[];gateShow();
  $('#gateKeys').innerHTML=[1,2,3,4,5,6,7,8,9,0].map(n=>`<button data-n="${n}">${n}</button>`).join('')+'<button class="del" data-n="del" aria-label="刪除">⌫</button>';$('#gate').hidden=false}
$('#gateKeys').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.n==='del'){gateGot.pop();gateShow();return}
  if(gateGot.length>=4)return;gateGot.push(+b.dataset.n);gateShow();if(gateGot.length<4)return;
  const y=+gateGot.join(''),age=new Date().getFullYear()-y;
  if(age<18||age>100){const c=$('.gate-card');c.classList.remove('shake');void c.offsetWidth;c.classList.add('shake');setTimeout(()=>{gateGot=[];gateShow()},450);return}
  setTimeout(()=>{$('#gate').hidden=true;if(gateFor==='pay'){gateFor='parent';if(window.__dinoLiveHost&&window.__dinoLiveHost.openAppPaywall){window.__dinoLiveHost.openAppPaywall('gate')}else{S.live=true}}else openParent()},250)});
$('#parentBtn').addEventListener('click',()=>{gateFor='parent';openParent()});
$('#gateCancel').addEventListener('click',()=>{$('#gate').hidden=true;gateFor='parent'});
const hold=$('#hold');
function holdTick(){const p=Math.min(1,(performance.now()-holdStart)/2000);$('#holdRing').style.strokeDashoffset=345.6*(1-p);if(p>=1){$('#gate').hidden=true;if(gateFor==='pay'){gateFor='parent';if(window.__dinoLiveHost&&window.__dinoLiveHost.openAppPaywall){window.__dinoLiveHost.openAppPaywall('gate')}else{S.live=true}}else openParent();return}holdT=requestAnimationFrame(holdTick)}
hold.addEventListener('pointerdown',e=>{e.preventDefault();holdStart=performance.now();holdT=requestAnimationFrame(holdTick)});
['pointerup','pointerleave','pointercancel'].forEach(ev=>hold.addEventListener(ev,()=>{cancelAnimationFrame(holdT);$('#holdRing').style.strokeDashoffset=345.6}));
let gateFor='parent';
const night=$('#night');
async function timeUp(){
  if(S.page!=='talk'){await enterTalk();await wait(3500)}
  if(S.room){await backToLobby(true);await wait(500)}
  const t=++RUN;clearTimeout(nudgeT);hush();
  setD(talkDino,{act:'idle',face:'tired'});say("We had so much fun today!",'我們今天玩得好開心！');await wait(2300);if(t!==RUN)return;
  say("Yaaawn... See you tomorrow!",'呵～明天見！',{act:'wave'});await wait(2300);if(t!==RUN)return;
  setD(talkDino,{act:'idle',face:'tired'});
  $('#dark').classList.add('dim');
  const card=document.createElement('div');card.className='lightcard';card.innerHTML='<div class="glow"></div><img src="assets/v240/live/assets/lamp-on.png" alt=""><div class="unlit"><img src="assets/v240/live/assets/lamp-off.png" alt=""></div><span class="tap"></span>';$('#stage').appendChild(card);
  void card.offsetWidth;card.classList.add('in');
  say("Can you turn off the light?",'你可以幫我關燈嗎？');
  let off=false;const lightOff=()=>{if(off)return;off=true;card.classList.add('tug','off');boop();$('#dark').classList.add('on');setTimeout(()=>card.classList.remove('tug'),120)};
  card.addEventListener('pointerdown',lightOff);
  const end=Date.now()+7000;while(!off&&Date.now()<end){if(t!==RUN){card.parentNode&&card.parentNode.removeChild(card);$('#dark').classList.remove('dim');return}await wait(40)}
  if(!off){say("I'll do it! Click!",'我來關！喀！');await wait(700);lightOff()}
  await wait(250);say("Night night!",'晚安！');card.classList.add('out');await wait(400);card.parentNode&&card.parentNode.removeChild(card);
  S.asleep=true;night.classList.remove('small');const img=night.querySelector('.sleepimg');img.classList.remove('pop');void img.offsetWidth;img.classList.add('pop');night.hidden=false;
  await wait(100);$('#dark').classList.remove('on','dim');
  await wait(1100);if(!S.asleep)return;night.classList.add('small');
}
function zzz(x,y){const z=document.createElement('span');z.className='zz';z.textContent='z';z.style.left=x+'px';z.style.top=y+'px';night.appendChild(z);setTimeout(()=>z.parentNode&&z.parentNode.removeChild(z),2500)}
setInterval(()=>{if(S.asleep&&!night.hidden){night.classList.contains('small')?zzz(690+Math.random()*20,40):zzz(700+Math.random()*30,150)}},1600);
$('.sleepimg').addEventListener('click',()=>{boop();const sm=night.classList.contains('small');for(let i=0;i<3;i++)setTimeout(()=>zzz((sm?680:690)+i*16,sm?60:190),i*260)});
$('#payTomorrow').addEventListener('click',()=>{night.classList.remove('small')});
$('#payLive').addEventListener('click',()=>{gateFor='pay';openGate()});
$('#timeUp').addEventListener('click',timeUp);
$('#wakeUp').addEventListener('click',()=>{++RUN;S.asleep=false;night.hidden=true;night.classList.remove('small');$('#dark').classList.remove('on');$$('.lightcard').forEach(l=>l.parentNode.removeChild(l));$('#dark').classList.remove('dim');if(S.page==='talk'){S.busy=false;exitTalk()}});
/* The parent page: everything for grown-ups; the parent button opens it straight away, no gate (PRD 6.6). The profile is the app's own: one photo and name that open the app's profile page. Nothing for the child here.
   Your child; this week; Dino Live (paid through the app's own purchase); what Dino remembers. Sample data in the demo. */
const PMEM=[['最喜歡的顏色是藍色','Favourite colour: blue'],['喜歡球和泰迪熊','Likes balls and teddy bears'],['週六要去公園','Going to the park on Saturday'],['怕黑，睡前喜歡聽故事','Afraid of the dark; likes a story at bedtime']];
let pMem=PMEM.slice();S.live=S.live||false;
function openParent(){
  if(window.__dinoLiveHost&&window.__dinoLiveHost.isLivePlus){S.live=!!window.__dinoLiveHost.isLivePlus();}
  const kidName=(window.__dinoLiveHost&&window.__dinoLiveHost.getKidName&&window.__dinoLiveHost.getKidName())||'Rina';
  const safeKidName=String(kidName).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const mins=[12,15,0,18,22,11,8],days=['一','二','三','四','五','六','日'],max=25;
  $('#parent').innerHTML=`<div class="p-head"><h3>家長專區</h3><span class="sample">示例資料</span><button class="x" id="pX" aria-label="關閉">${IC.close}</button></div>
  <div class="p-body">
   <button class="p-card p-kid" id="pProfile"><div class="p-av"><img src="assets/v240/live/assets/n/AV.png" alt=""></div><div class="p-kid-r"><div class="p-kid-name">${safeKidName}</div><div class="p-kid-meta">App 的個人資料</div></div><span class="p-chev" aria-hidden="true">›</span></button>
   <div class="p-card p-live ${S.live?'on':''}" id="pLive" style="cursor:pointer">${S.live?`<h4>Dino Live</h4><p class="p-live-st">已開通：想玩多久就玩多久。</p><button class="p-btn2" id="pManage">管理訂閱</button>`
     :`<h4>Dino Live</h4><p class="p-live-st">現在：免費版，每天 10 分鐘。</p><p class="p-live-what">開通 Dino Live，想玩多久就玩多久。</p><button class="p-btn1" id="pBuy">開通 Dino Live ✦</button><p class="p-note">付款會打開 App 原有的購買頁面。</p>`}</div>
   <div class="p-stats"><div class="p-stat"><div class="v">12<small>天</small></div><div class="k">陪伴 Dino</div></div><div class="p-stat"><div class="v">86<small>分鐘</small></div><div class="k">本週學習</div></div><div class="p-stat"><div class="v">38<small>個</small></div><div class="k">學過的單字</div></div></div>
   <div class="p-card"><h4>本週每天學習（分鐘）</h4><div class="bars">${[0,10,20].map(v=>`<div class="gl" style="bottom:${v/max*100}%">${v||''}</div>`).join('')}${mins.map((m,i)=>`<div class="bar ${i===6?'today':''}"><span>${m||''}</span><b style="height:${m/max*100}%"></b></div>`).join('')}</div><div class="days-row">${days.map((d,i)=>`<span>${i===6?'今天':d}</span>`).join('')}</div></div>
   <div class="p-card"><h4>學會的單字 · 38 個</h4><div class="chips">${['apple','cat','sun','moon','red','blue','boat','star','tree','bird','fish','book'].map(w=>`<span>${w}</span>`).join('')}</div></div>
   <div class="p-card"><h4>本週讀完 · 聽完</h4><ul class="p-done"><li><span>繪本</span><b>5 本</b></li><li><span>兒歌</span><b>9 首</b></li><li><span>動畫</span><b>2 集</b></li></ul></div>
   <div class="p-card"><h4>Dino 記得的事</h4><ul class="p-mem" id="pMem"></ul><button class="p-btn2 p-erase" id="pErase">全部清除</button></div>
   <div class="p-card"><h4>成長里程碑</h4><ul class="tl"><li><time>10/21</time><span>Dino 蛋孵化了，Rina 和 Dino 第一次見面</span></li><li><time>10/25</time><span>第一次說出完整句子：「I like apples.」</span></li><li><time>10/30</time><span>連續學習 5 天，解鎖 Dino 的音樂耳機</span></li><li><time>11/02</time><span>讀完第 5 本繪本《Good Night, Moon》</span></li></ul></div>
   <div class="p-card"><h4>聽聽 Rina 說的英語</h4><div class="clips"><button class="clip"><span class="pl">${IC.play}</span><span>“Hello, Dino!”</span><span class="wave"></span><em>0:03</em></button><button class="clip"><span class="pl">${IC.play}</span><span>“The cat says meow.”</span><span class="wave"></span><em>0:04</em></button></div></div>
  </div>`;
  const drawMem=()=>{const ul=$('#pMem');ul.innerHTML=pMem.length?pMem.map((m,k)=>`<li><span>${S.lang==='zh'?m[0]:m[1]}</span><button data-k="${k}" aria-label="刪除">${IC.close}</button></li>`).join(''):'<li class="empty"><span>沒有記得的事</span></li>';
    ul.querySelectorAll('button').forEach(b=>b.onclick=()=>{pMem.splice(+b.dataset.k,1);drawMem()})};
  drawMem();
  $('#parent').hidden=false;$('#pX').addEventListener('click',()=>{$('#parent').hidden=true});
  $('#pProfile').onclick=()=>{if(window.__dinoLiveHost&&window.__dinoLiveHost.openAppProfile){window.__dinoLiveHost.openAppProfile()}};
  $('#pErase').onclick=()=>{if(confirm('Erase everything Dino remembers about your child?')){pMem=[];drawMem()}};
  const goPaywall=(e)=>{if(e)e.stopPropagation();if(window.__dinoLiveHost&&window.__dinoLiveHost.openAppPaywall){window.__dinoLiveHost.openAppPaywall('parent')}else{S.live=true;openParent()}};
  const goManage=(e)=>{if(e)e.stopPropagation();if(window.__dinoLiveHost&&window.__dinoLiveHost.openAppMembership){window.__dinoLiveHost.openAppMembership()}};
  if($('#pBuy'))$('#pBuy').onclick=goPaywall;
  if($('#pManage'))$('#pManage').onclick=goManage;
  if($('#pLive'))$('#pLive').onclick=()=>{if(S.live)goManage();else goPaywall()};
  $$('#parent .clip').forEach((c,i)=>c.addEventListener('click',()=>speak(i?'The cat says meow.':'Hello, Dino!')));
  if(S.lang!=='zh')trTree($('#parent'));
}
/* ================= TALK ================= */
const talk=$('#talk'),tdWrap=$('#tdWrap'),talkDino=makeDino($('#talkDino')),room=$('#room'),talkFx=$('#talkFx');
$('#micIc').innerHTML=MICIMG;$('#bSpk').innerHTML=IC.speaker;
const ROOMINFO={
 reading:{zh:'讀繪本',en:'Read',name:'繪本屋',ename:'Book Room',c:'#3fae7a',cs:'#2e8a5e',cbg:'#e3f6ea',img:'assets/v240/live/assets/n/I1.png',ic:IC.book,line:["Let's read a book first!",'我們先一起看繪本吧！']},
 tv:{zh:'看動畫',en:'Watch',name:'動畫屋',ename:'TV Room',c:'#5b7cff',cs:'#3f5fd6',cbg:'#e6ecff',img:'assets/v240/live/assets/n/I2.png',ic:IC.tv,line:["Let's watch a cartoon together!",'我們一起看動畫吧！']},
 music:{zh:'聽音樂',en:'Music',name:'音樂屋',ename:'Music Room',c:'#a35cff',cs:'#7f3ed6',cbg:'#f1e6ff',img:'assets/v240/live/assets/n/I3.png',ic:IC.music,line:["Let's listen to music and dance!",'我們一起聽音樂、跳舞吧！']},
 game:{zh:'一起玩',en:'Play',name:'遊戲屋',ename:'Game Room',c:'#ffb020',cs:'#d98a00',cbg:'#fff3d6',img:'assets/v240/live/assets/n/I4.png',ic:IC.game,line:["Let's play a game!",'我們來玩遊戲吧！']},
};
const ORDER=['reading','tv','music','game'];
const POS={lobby:{x:260,b:36,w:280},reading:{x:240,b:40,w:300},tv:{x:250,b:58,w:205},music:{x:290,b:36,w:300},game:{x:292,b:44,w:206}};
function placeTD(ctx,x){const p=POS[ctx];tdWrap.style.transitionDuration='0s';tdWrap.style.left=(x==null?p.x:x)+'px';tdWrap.style.bottom=p.b+'px';tdWrap.style.width=p.w+'px';void tdWrap.offsetWidth}
async function tdWalk(x,ms,t){tdWrap.style.transitionDuration=ms/1000+'s';const cur=parseFloat(tdWrap.style.left);talkDino.classList.toggle('flip',x<cur);setD(talkDino,{act:'walk'});tdWrap.style.left=x+'px';await wait(ms);if(t!==RUN)return false;setD(talkDino,{act:'idle'});talkDino.classList.remove('flip');return true}

let talkTimer;
function heard(who,en,kid){const h=document.getElementById('heard');if(!h)return;h.innerHTML='';const b=document.createElement('b');b.textContent=who+':';const t=document.createElement('span');t.textContent=en;if(kid)t.className='kid';h.append(b,t)}
function say(en,zh,opt){opt=opt||{};heard('Dino',en);const b=$('#bubble');$('#bEn').textContent=en;$('#bZh').textContent=zh||'';b.classList.remove('hide');b.dataset.en=en;
  talkDino.classList.add('talking');clearTimeout(talkTimer);talkTimer=setTimeout(()=>talkDino.classList.remove('talking'),Math.max(1200,en.length*70));
  if(opt.act)setD(talkDino,{act:opt.act});speak(en)}
$('#bSpk').addEventListener('click',()=>{const en=$('#bubble').dataset.en;if(en)say(en,$('#bZh').textContent)});
function hideBubble(){$('#bubble').classList.add('hide');talkDino.classList.remove('talking')}

/* close-ups of home spots (trial: the ferris wheel and the treehouse). Each is the same sunset hill and path as the home picture,
   with one big thing from that spot beside it, so the talk screen looks like the place Dino walked to. */
const BGIMG={ora:'assets/v240/live/assets/Z2_ora.jpg',home:'assets/v240/live/assets/Z2_home.jpg',gym:'assets/v240/live/assets/Z2_gym.jpg',meadow:'assets/v240/live/assets/Z2_meadow.jpg',pond:'assets/v240/live/assets/Z2_pond.jpg',queue:'assets/v240/live/assets/Z2_queue.jpg',music:'assets/v240/live/assets/C7.jpg',reading:'assets/v240/live/assets/C2.jpg',tv:'assets/v240/live/assets/C6.jpg',game:'assets/v240/live/assets/C8.jpg'};
function setBG(key){const u=BGIMG[key];$('#tbg').innerHTML=u?`<img src="${u}" alt="">`+['d1','d2','d3'].map(d=>`<img class="dof ${d}" src="${u}" alt="">`).join(''):BG[key]()}
function lobbyOutfit(){return effOutfit()}
function nextRec(){if(S.mood==='tired'&&!S.done.tv)return'tv';if(S.mood==='sleep'&&!S.done.reading)return'reading';return ORDER.find(k=>!S.done[k])||null}
const SUBINFO={class:{zh:'歡樂教室',img:'assets/v240/live/assets/n/I5.png'},world:{zh:'Dino 的房間',img:'assets/v240/live/assets/n/I6.png'},isle:{zh:'去小島',img:'assets/v240/live/assets/w/i_beach.png'}};
const MAGIC=['reading','tv','music','game','isle','world'];
function magicInfo(k){return SUBINFO[k]||ROOMINFO[k]}
function renderPlan(){S.offer=null;$('#plan').classList.add('hide');$('#plan').innerHTML=''}
/* Dino's magic. full: the whole show (cloud, things pop out, a long spin); otherwise a quick spin of about a second. */
async function showOff(t,pick,full){
  if(!pick)return;const P=$('#plan');const cx=820,cy=290,rx=310,ry=150,N=MAGIC.length,pi=MAGIC.indexOf(pick);
  P.innerHTML=`<div class="magic"><div class="mcloud" id="mCloud">${[[40,40,120],[110,10,130],[180,40,110],[70,70,160]].map(([x,y,w])=>`<i style="left:${x}px;top:${y}px;width:${w}px;height:${w*.7}px"></i>`).join('')}</div>${MAGIC.map(k=>{const r=magicInfo(k);return `<div class="orb ${!SUBINFO[k]&&S.done[k]?'done':''}" data-k="${k}"><img src="${r.img}" alt=""><span class="lb">${r.zh}</span></div>`}).join('')}</div>`;
  P.classList.remove('hide');const cl=$('#mCloud'),orbs=[...P.querySelectorAll('.orb')];
  setD(talkDino,{act:'point',face:'joy',mouth:'open'});
  if(full){cl.style.left='420px';cl.style.top='230px';void cl.offsetWidth;cl.classList.add('on');const a=ac();if(a&&S.sound){const t0=a.currentTime;[392,523,659,784,1047].forEach((f,i)=>tone(f,t0+i*.06,.4,'sine',.07))}
    await wait(120);cl.style.left=cx+'px';cl.style.top=cy+'px';await wait(550);if(t!==RUN)return}
  else{cl.style.left=cx+'px';cl.style.top=cy+'px';void cl.offsetWidth;cl.classList.add('on')}
  const place=(base,pop)=>orbs.forEach((o,i)=>{const a=base+i*2*Math.PI/N,d=(Math.sin(a)+1)/2,sc=.62+.38*d;const pp=pop==null?1:Math.max(0,Math.min(1,pop*N-i));
    o.style.left=cx+Math.cos(a)*rx+'px';o.style.top=cy+Math.sin(a)*ry+'px';o.style.transform=`scale(${sc*(.3+.7*pp)})`;o.style.opacity=(.55+.45*d)*pp;o.style.zIndex=Math.round(d*10)});
  const turns=full?2:1,dur=full?2600:1000,start=-Math.PI/2,end=Math.PI/2-pi*2*Math.PI/N+turns*2*Math.PI;
  const endN=start+((end-start)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)+turns*2*Math.PI;
  const t0=performance.now();let lastTick=0;
  await new Promise(ok=>{const step=now=>{if(t!==RUN)return ok();const k=Math.min(1,(now-t0)/dur),e=1-Math.pow(1-k,3);const base=start+(endN-start)*e;
      place(base,full?Math.min(1,k*2.2):null);const tk=Math.floor((base-start)/(2*Math.PI/N));if(tk!==lastTick){lastTick=tk;const a=ac();if(a&&S.sound)tone(700+(tk%3)*120,a.currentTime,.05,'triangle',.04)}
      if(k<1)requestAnimationFrame(step);else ok()};requestAnimationFrame(step)});
  if(t!==RUN)return;offerPick(t,pick);
}
function offerPick(t,pick){const P=$('#plan');const cl=$('#mCloud');if(cl)cl.classList.add('fade');
  P.querySelectorAll('.orb').forEach(o=>{const me=o.dataset.k===pick;o.classList.toggle('big',me);o.classList.toggle('dim',!me);
    if(me){o.style.left='820px';o.style.top='330px';o.style.transform='scale(1.7)';o.style.zIndex=20;o.style.opacity=1}});
  chime();S.offer=pick;const r=magicInfo(pick);
  const ask=OFFERQ[pick]||[r.zh+'? Shall we go?',r.zh+'？要去嗎？'];setD(talkDino,{act:'point',face:'joy'});say(ask[0],ask[1]);
  clearTimeout(nudgeT);nudgeT=setTimeout(()=>{if(t===RUN&&S.offer===pick&&!S.listen&&!S.room){say("Let's go!",'走吧！');setTimeout(()=>{if(t===RUN&&S.offer===pick)goOffer()},900)}},6500)}
const OFFERQ={reading:['A book! Shall we read?','看繪本！我們去讀書好嗎？'],tv:['A cartoon! Shall we watch?','看動畫！我們去看好嗎？'],music:['Music! Shall we dance?','聽音樂！我們去跳舞好嗎？'],game:['A game! Shall we play?','玩遊戲！我們去玩好嗎？'],isle:["An island! Shall we fly there?",'小島！我們飛過去好嗎？'],world:["My room! Want to see it?",'我的房間！想去看看嗎？']};
function goOffer(){const k=S.offer;if(!k)return;S.after=null;if(S.room===k){againRoom(k,RUN);return}const el=$(`.orb[data-k="${k}"]`);S.offer=null;if(k==='isle')wFromTalk(null,el);else if(SUBINFO[k])openSub(k,el);else goRoom(k,el)}
/* A tap on a thing moves it to the front; going still needs the child's yes. */
$('#plan').addEventListener('click',e=>{const o=e.target.closest('.orb');if(!o||!S.offer||S.busy||S.room)return;if(o.dataset.k===S.offer)return;boop();
  offerPick(RUN,o.dataset.k)});
function renderStars(){} /* no stars in version 1 */

function setCtx(ctx){talk.className='page '+(ctx==='lobby'?'ctx-lobby':'ctx-room ctx-'+ctx);S.room=ctx==='lobby'?null:ctx;
  $('#backBtn').innerHTML=ctx==='lobby'?IC.home:IC.back;$('#backBtn').setAttribute('aria-label',ctx==='lobby'?'回首頁':'回大廳');updateCaption()}

/* each home spot has its own ground-level view, drawn from that exact place on the map (same path, same things left and right) */
const SPOTBG=k=>BGIMG[k]||BGIMG.home;
function setSpotBG(k){const u=SPOTBG(k);document.documentElement.style.setProperty('--talkbg',`url(${u})`);$('#tbg').innerHTML=`<img src="${u}" alt="" style="filter:blur(2.5px);transform:scale(1.03)">`}
function buildLobby(){setCtx('lobby');room.innerHTML='';if(SPOTS[S.spot])setSpotBG(S.spot);else setBG(S.mood==='sleep'?'home':S.loc);renderPlan();renderStars();placeTD('lobby');
  setD(talkDino,{outfit:lobbyOutfit(),stage:S.stage,face:MOODS[S.mood].face==='sleep'?'tired':MOODS[S.mood].face,mouth:'smile',act:'idle'})}

const GREET={happy:{ora:["Hi Rina! What a sunny day on Ora!",'嗨 Rina！Ora 星球今天好晴朗！'],home:["Hi Rina! Welcome to my treehouse!",'嗨 Rina！歡迎來我的樹屋！'],gym:["Hi Rina! Look at the big wheel!",'嗨 Rina！你看這個大摩天輪！'],meadow:["Hi Rina! Look at all the flowers!",'嗨 Rina！你看好多花！'],pond:["Hi Rina! Look at the little pond!",'嗨 Rina！你看這個小池塘！'],queue:["Hi Rina! I'm waiting for ice cream!",'嗨 Rina！我在排隊買冰淇淋！']},
 tired:["Hi Rina... I'm a little tired today.",'嗨 Rina，我今天有點累了。'],sleep:["Yawn... Hi Rina! You woke me up!",'呵～嗨 Rina！你把我叫醒啦！'],festival:["Happy festival, Rina! Look at my crown!",'Rina 節日快樂！看我的皇冠！'],miss:["Rina! I missed you so much!",'Rina！我好想你喔！']};
async function greet(t){
  const g=S.mood==='happy'?GREET.happy[S.loc]:GREET[S.mood];
  if(S.mood==='miss'){setD(talkDino,{face:'joy',mouth:'open',act:'cheer'});burst(talkFx,260,260,{n:16,round:true,dist:200})}
  else setD(talkDino,{act:'wave',face:S.mood==='tired'||S.mood==='sleep'?'tired':'joy'});
  say(g[0],g[1]);await wait(2600);if(t!==RUN)return;
  setD(talkDino,{face:S.mood==='tired'?'tired':'open',act:'point'});
  const rec=nextRec();
  if(rec){const lead=S.mood==='tired'?["Let's do something cozy.",'我們做點輕鬆的事吧。']:S.mood==='sleep'?["It's almost bedtime.",'快到睡覺時間了。']:["I made a plan for us today!",'我幫我們安排好今天的計劃了！'];
    say(S.shown?"Let's see!":"Look what I can do!",S.shown?'我們來看看！':'你看我會變魔法！');await wait(1300);if(t!==RUN)return;showOff(t,rec,!S.shown);S.shown=true}
  else{say("We finished today's plan! We did it all!",'今天的計劃全部完成！我們都做到了！',{act:'cheer'});await wait(3200);if(t!==RUN)return;setD(talkDino,{act:'idle'});nudgeLater(t)}
}
let nudgeT;
function nudgeLater(t){clearTimeout(nudgeT);nudgeT=setTimeout(()=>{if(t!==RUN||S.room||S.listen||S.page!=='talk')return;if(S.offer)return;const rec=nextRec();if(rec){showOff(t,rec,!S.shown);S.shown=true}else{setD(talkDino,{act:'wave'});say("Rina, press the mic and talk to me!",'Rina，按麥克風跟我說話！')}},10000)}

/* Tap the mic: the camera zooms in and moves right in one move, carrying Dino (he never walks) from his spot on the map
   to his talk place on the left; half way the map softly turns into the ground-level view of the same spot. No flash. */
const TALKAT={x:211,y:504,w:220}; // where the talk Dino's feet are and how wide he is (stage px)
function zoomRun(spotKey,reverse,ms){return new Promise(ok=>{
  const sp=SPOTS[spotKey],r=homeWrap.getBoundingClientRect(),sr=stage.getBoundingClientRect(),k=1280/sr.width;
  const w0=r.width*k||92,sx=sp.x,sy=sp.y,ex=TALKAT.x,ey=TALKAT.y,S1=TALKAT.w/w0;
  const P=[(S1*sx-ex)/(S1-1),(S1*sy-ey)/(S1-1)];
  const z=document.createElement('div');z.className='zoomcam';
  const dsrc=(homeDino.querySelector('img.dimg:not([style*="none"])')||{}).src||'assets/v240/live/assets/2d/OV.png';
  z.innerHTML=`<div class="zb"><img class="bg" src="assets/v240/live/assets/home2d.jpg"></div><div class="zm"><img class="bg" src="assets/v240/live/assets/home2d.jpg"><img class="bg edge" src="assets/v240/live/assets/home2d.jpg"></div><div class="zg"><img class="bg" src="${SPOTBG(spotKey)}" style="filter:blur(2.5px);transform:scale(1.03)"></div><div class="zd"><img src="${dsrc}"></div>`;
  /* pad (taller screen): the zoom also fills the bands above and below the picture, fading from the soft home map to the soft ground view,
     exactly as the bands look on the home page and on the talk page, so no seam shows */
  const tall=document.documentElement.classList.contains('app')&&innerWidth/innerHeight<1.9;let bandG=null,padCam=null;
  if(tall){const sr2=stage.getBoundingClientRect(),kk=sr2.width/1280;z.style.cssText=`position:fixed;left:0;top:0;width:${innerWidth}px;height:${innerHeight}px;z-index:2147483000;overflow:hidden;background:none`;
    const band=(u)=>{const d=document.createElement('div');d.style.cssText=`position:absolute;inset:-40px;background:url(${u}) center/cover no-repeat;filter:blur(18px) brightness(.7)`;return d};
    const bandM=document.createElement('div');bandM.style.cssText=`position:absolute;inset:0;background:#4fa9e4 url(assets/v240/live/assets/home2d-pad.jpg) center/cover no-repeat`;
    bandG=band(SPOTBG(spotKey));bandG.style.opacity=0;
    padCam={el:bandM,ox:sr2.left+kk*P[0],oy:sr2.top+kk*P[1]};bandM.style.transformOrigin=`${padCam.ox}px ${padCam.oy}px`;
    const inner=document.createElement('div');inner.style.cssText=`position:absolute;left:${sr2.left}px;top:${sr2.top}px;width:1280px;height:600px;transform-origin:0 0;transform:scale(${kk});overflow:hidden`;
    while(z.firstChild)inner.appendChild(z.firstChild);z.append(bandM,bandG,inner);document.body.appendChild(z)}
  else stage.appendChild(z);
  const zb=z.querySelector('.zb'),zm=z.querySelector('.zm'),zfull=zm.querySelector('img:not(.edge)'),zg=z.querySelector('.zg'),zd=z.querySelector('.zd'),gi=zg.querySelector('img');
  const ez=t=>{let lo=0,hi=1;for(let i=0;i<22;i++){const m=(lo+hi)/2,x=1.8*m*(1-m)**2+1.2*m*m*(1-m)+m**3;x<t?lo=m:hi=m}const m=(lo+hi)/2;return 3*m*m*(1-m)+m**3};
  const io=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,cl=(a,b,t)=>Math.max(0,Math.min(1,(t-a)/(b-a)));
  const D=+(new URLSearchParams(location.search).get('zoomms'))||ms||900,t0=performance.now(); // ?zoomms= slows it down for checking
  function f(now){let t=Math.min(1,(now-t0)/D);const tt=reverse?1-t:t;const u=ez(tt),zz=Math.exp(Math.log(S1)*u),h=io(cl(.39,.89,tt));
    zm.style.transform=`translate(${P[0]*(1-zz)}px,${P[1]*(1-zz)}px) scale(${zz})`;zb.style.transform=`translate(640px,300px) scale(${1.9*zz}) translate(-640px,-300px)`;zb.style.opacity=1-h;if(bandG)bandG.style.opacity=h;if(padCam){zb.style.opacity=0;zfull.style.opacity=1;padCam.el.style.transform=`scale(${zz})`;padCam.el.style.filter=`blur(${18*h}px) brightness(${1-.3*h})`}zfull.style.opacity=1-Math.min(1,(zz-1)/.25);zm.style.filter=`blur(${5*h}px)`;zm.style.opacity=1-h;
    zg.style.opacity=h;zg.style.transformOrigin=`${ex}px ${ey}px`;zg.style.transform=`scale(${1+.25*(1-u)})`;gi.style.filter=`blur(${2.5+3*(1-h)}px)`;
    zd.style.left=(P[0]+(sx-P[0])*zz)+'px';zd.style.top=(P[1]+(sy-P[1])*zz)+'px';zd.style.width=(w0*zz)+'px';
    if(t<1)requestAnimationFrame(f);else ok(z)}
  requestAnimationFrame(f)})}
async function enterTalk(){
  if(S.busy)return;S.busy=true;const t=++RUN;$('#sheet').hidden=true;
  if(!SPOTS[S.spot]){S.spot='home'}
  homeWrap.style.visibility='hidden';const z=await zoomRun(S.spot,false);
  S.page='talk';$('#home').hidden=true;talk.hidden=false;homeWrap.style.visibility='';document.documentElement.classList.add('talkbg');
  $('#plan').classList.add('hide');hideBubble();buildLobby();ac();
  requestAnimationFrame(()=>{z.style.transition='opacity .25s';z.style.opacity=0;setTimeout(()=>z.remove(),260)});
  S.busy=false;syncConsole();await wait(250);greet(t);
}
async function exitTalk(){
  if(S.busy)return;S.busy=true;const t=++RUN;stopRoom();hush();clearTimeout(nudgeT);
  say('Bye bye, Rina!','掰掰，Rina！',{act:'wave'});await wait(450);hideBubble();
  S.page='home';talk.hidden=true;$('#home').hidden=false;applyHome();homeWrap.style.visibility='hidden';document.documentElement.classList.remove('talkbg');
  const z=await zoomRun(S.spot,true,600);homeWrap.style.visibility='';z.remove();
  setD(homeDino,{act:'wave'});S.busy=false;await wait(1200);if(t===RUN)setD(homeDino,{act:MOODS[S.mood].act});S.busy=false;syncConsole();
}

/* sound wave on the talk page: shows only while someone talks, one calm blue-purple colour */
(function(){const w=$('#swave'),N=104,P=['#7fe0c4','#7cc4f2','#a9a4ff','#7cc4f2','#7fe0c4'];
  const mix=(a,b,t)=>{const p=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16));const A=p(a),B=p(b);return 'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*t)).join(',')+')'};
  for(let i=0;i<N;i++){const e=document.createElement('i'),x=i/(N-1)*4,k=Math.floor(Math.min(x,3.999));e.style.background=mix(P[k],P[k+1],x-k);w.appendChild(e)}
  const bars=[...w.children];let tt=0;
  setInterval(()=>{const on=S.page==='talk'&&(talkDino.classList.contains('talking')||S.listen);w.classList.toggle('off',!on);if(!on)return;tt+=.11;const env=.55+.45*Math.sin(tt*1.7)*Math.sin(tt*.6+1);
    bars.forEach((b,i)=>{const u=i/(N-1),bell=Math.pow(Math.sin(Math.PI*u),1.4),n=Math.abs(Math.sin(i*.37+tt*3.1)*Math.cos(i*.13-tt*2.3))+.25*Math.abs(Math.sin(i*1.7+tt*5));b.style.height=Math.max(6,58*bell*env*n+6)+'px'})},90)})();
$('#backBtn').addEventListener('click',()=>{if(S.room||$('#talk').className.includes('ctx-room')){backToLobby(true)}else{if(S.busy)S.busy=false;exitTalk()}});
$('#tdTap').addEventListener('click',()=>{if(S.busy)return;if(S.room==='tv'&&TV.on){tvToggle();return}boop();const r=tdWrap.getBoundingClientRect(),sr=stage.getBoundingClientRect(),k=1280/sr.width;for(let i=0;i<3;i++)setTimeout(()=>floatUp(talkFx,(r.left+r.width/2-sr.left)*k,(r.top-sr.top)*k+60,IC.heart,34),i*150);
  if(!S.room||S.room==='reading'||S.room==='game'){const a=talkDino.dataset.act;setD(talkDino,{act:'jump'});setTimeout(()=>setD(talkDino,{act:a==='jump'?'idle':a}),1250)}});

async function iris(color,x,y,cover){const ir=$('#iris');ir.style.background=color;
  if(cover){ir.style.transition='none';ir.style.clipPath=`circle(0px at ${x}px ${y}px)`;void ir.offsetWidth;ir.style.transition='';ir.style.clipPath=`circle(1500px at ${x}px ${y}px)`}
  else{ir.style.clipPath=`circle(0px at ${x}px ${y}px)`}await wait(460)}

async function transformDino(outfit){tdWrap.classList.remove('spin');void tdWrap.offsetWidth;tdWrap.classList.add('spin');
  const r=tdWrap.getBoundingClientRect(),sr=stage.getBoundingClientRect(),k=1280/sr.width;poofAt(talkFx,(r.left+r.width/2-sr.left)*k,(r.top+r.height/2-sr.top)*k);
  await wait(330);setD(talkDino,{outfit});await wait(400);tdWrap.classList.remove('spin')}

async function goRoom(key,fromEl){
  S.after=null;S.offer=null;if(S.busy)return;if(S.page!=='talk'){await enterTalk();await wait(400)}if(S.room===key)return;
  S.busy=true;const t=++RUN;clearTimeout(nudgeT);stopRoom();hush();
  const info=ROOMINFO[key];let cx=640,cy=300;
  if(fromEl){const r=fromEl.getBoundingClientRect(),sr=stage.getBoundingClientRect(),k=1280/sr.width;cx=(r.left+r.width/2-sr.left)*k;cy=(r.top+r.height/2-sr.top)*k}
  $('#plan').classList.add('hide');if(!fromEl||!fromEl.classList.contains('orb'))say(info.line[0].replace("Let's","OK! Let's"),'好！'+info.line[1]);
  setD(talkDino,{face:'joy',mouth:'open'});await wait(1100);if(t!==RUN)return;hideBubble();
  if(!await tdWalk(1450,1000,t))return;
  await iris(info.c,cx,cy,true);if(t!==RUN)return;
  setCtx(key);setBG(key);ROOMS[key].build();placeTD(key,-200);setD(talkDino,{face:'open',mouth:'smile'});
  await iris(info.c,640,300,false);if(t!==RUN)return;
  if(!await tdWalk(POS[key].x,900,t))return;
  await transformDino(key);if(t!==RUN)return;
  S.busy=false;ROOMS[key].start(t);
}
async function backToLobby(auto){
  if(S.busy&&!auto)return;S.busy=true;const t=++RUN;stopRoom();hush();hideBubble();
  if(!await tdWalk(-260,900,t))return;
  await iris('#ffb46b',100,300,true);if(t!==RUN)return;
  buildLobby();placeTD('lobby',-200);$('#plan').classList.add('hide');
  await iris('#ffb46b',640,300,false);if(t!==RUN)return;
  if(!await tdWalk(POS.lobby.x,900,t))return;
  await transformDino(lobbyOutfit());if(t!==RUN)return;
  S.busy=false;
  const rec=nextRec();
  if(rec){say('What next? Hmm…','接下來做什麼呢？嗯…',{act:'point'});await wait(1300);if(t!==RUN)return;showOff(t,rec,!S.shown);S.shown=true}
  else{say("We finished today's plan! We did it all!",'今天的計劃全部完成！我們都做到了！',{act:'cheer'});setD(talkDino,{face:'joy'});for(let i=0;i<3;i++)setTimeout(()=>burst(talkFx,300+i*300,200,{n:18,dist:200}),i*300);setTimeout(()=>{if(t===RUN&&!S.room)setD(talkDino,{act:'idle'})},3000);nudgeLater(t)}
}
async function finishRoom(key,t,cheer){
  if(t!==RUN)return;S.done[key]=true;setD(talkDino,{act:'cheer',face:'joy'});say(cheer?cheer[0]:'Great job, Rina!',cheer?cheer[1]:'Rina 好棒！');
  burst(talkFx,640,300,{n:22,dist:260});chime();renderStars();
  /* Dino stays in the room and talks: the child can chat, ask for another, or name another room (decided 3 Dec 2026). */
  S.after=key;await wait(2200);if(t!==RUN)return;setD(talkDino,{act:'point',face:'open'});
  offerTwo(t,key);
}
/* After the cheer: Dino asks, by voice only: another one, or the next thing on the plan.
   Yes or silence takes Dino's pick, straight from room to room. No goes back to the lobby. (Decided 3 Dec 2026.) */
const AGAINQ={reading:['Another book','再看一本'],tv:['Another one','再看一集'],music:['Another song','再聽一首'],game:['Play again','再玩一次']};
const OFFERNAME={reading:['a book','看繪本'],tv:['a cartoon','看動畫'],music:['some music','聽音樂'],game:['a game','玩遊戲']};
function offerTwo(t,key){const next=nextRec();const P=$('#plan');const ag=AGAINQ[key];
  if(!next){say(ag[0]+'?',ag[1]+'？');clearTimeout(nudgeT);nudgeT=setTimeout(()=>{if(t===RUN&&S.after===key&&!S.listen)backToLobby(true)},8000);return}
  /* talking only: no pictures in the room; the room's own buttons step back while Dino asks */
  talk.classList.add('choosing');S.offer=next;
  say(`${ag[0]}, or ${OFFERNAME[next][0]}?`,`${ag[1]}，還是${OFFERNAME[next][1]}？`);
  clearTimeout(nudgeT);nudgeT=setTimeout(()=>{if(t===RUN&&S.after===key&&!S.listen){say("Let's go!",'走吧！');setTimeout(()=>{if(t===RUN&&S.after===key)goOffer()},900)}},8000)}
function againRoom(k,t){S.after=null;S.offer=null;talk.classList.remove('choosing');$('#plan').classList.add('hide');say('OK! Another one!','好！再一個！');setTimeout(()=>{if(t===RUN)ROOMS[k].start(t)},1200)}
const KID_AFTER=[['Another one!',(k,t)=>againRoom(k,t)],
 ['Yes!',(k,t)=>{say('Yay! Let\'s go!','耶！走吧！');setTimeout(()=>{if(t===RUN)goOffer()},800)}],
 ['No.',(k,t)=>{S.after=null;S.offer=null;$('#plan').classList.add('hide');say('OK!','好！');setTimeout(()=>{if(t===RUN)backToLobby(true)},700)}]];let kidAfterN=0;
const KID_OFFER=[['No, music!',t=>offerPick(t,S.offer==='music'?'game':'music')],['Yes!',t=>{say('Yay! Let\'s go!','耶！走吧！');setTimeout(()=>{if(t===RUN)goOffer()},800)}]];let kidOfferN=0;

/* mic */
const KID_LOBBY=[{kid:'Hello, Dino!',fn:t=>{setD(talkDino,{act:'wave',face:'joy'});say('Hello, Rina! What do you want to do?','哈囉 Rina！你想做什麼呢？');setTimeout(()=>{if(t===RUN)setD(talkDino,{act:'idle',face:'open'})},2400)}},
 {kid:'Music, please!',fn:()=>goRoom('music')},{kid:'I want to go somewhere!',fn:()=>wFromTalk(null)},{kid:'I want a book about animals!',fn:()=>{S.bookLike='animals';goRoom('reading')}}];
const KID_ROOM={reading:['Again!','OK! Again!','好！再聽一次！'],tv:['So funny!','Ha ha! So funny!','哈哈！好好笑！'],music:['I like this song!','Me too! Let\'s dance!','我也喜歡！一起跳舞！'],game:['Help!','You got it!','你答對了！']};
$('#mic').addEventListener('click',async()=>{
  if(!S.room&&S.firstMeet&&!S.listen&&!S.busy){S.firstMeet=false;S.listen=true;const t=RUN;ac();hush();$('#mic').classList.add('on');setD(talkDino,{act:'listen'});await wait(1800);$('#mic').classList.remove('on');S.listen=false;if(t!==RUN)return;
    kidSays(talk,'Rina!','left:auto;right:300px;bottom:40px');await wait(900);if(t!==RUN)return;setD(talkDino,{act:'cheer',face:'joy'});say('Hi Rina! How old are you?','Rina，你好呀！你幾歲啦？');await wait(3000);if(t!==RUN)return;setD(talkDino,{act:'idle',face:'open'});nudgeLater(t);return}
  if(S.listen||S.busy)return;if(S.room==='tv'&&TV.on&&TV.playing)tvPause();if(S.room==='music'&&MUS.playing)musPause();if(S.room==='game'&&GM.on)gamePause();S.listen=true;const t=RUN;ac();hush();clearTimeout(nudgeT);clearTimeout(BK.pickT);
  $('#mic').classList.add('on');$('#micLbl').textContent='Dino 在聽…';const prevAct=talkDino.dataset.act;
  if(!S.room||S.room==='reading'||S.room==='game')setD(talkDino,{act:'listen'});
  if(S.room==='reading'&&BK.i>=0)readStage(false);
  say('I am listening...','我在聽喔…',{});talkDino.classList.remove('talking');
  await wait(2300);$('#mic').classList.remove('on');$('#micLbl').textContent='點擊說話';S.listen=false;if(t!==RUN)return;
  const ctx=S.room;let line;
  if(!ctx&&S.offer){const a=KID_OFFER[kidOfferN++%KID_OFFER.length];kidSays(talk,a[0]);await wait(800);if(t!==RUN)return;a[1](t);return}
  if(ctx&&S.after===ctx){const a=KID_AFTER[kidAfterN++%KID_AFTER.length];kidSays(talk,a[0]);await wait(800);if(t!==RUN)return;a[1](ctx,t);return}
  if(!ctx){line=KID_LOBBY[S.kidIdx%KID_LOBBY.length];S.kidIdx++}
  else line={kid:ctx==='reading'&&BK.i<0?(BK.shelf?SHELF_SAY[shelfSayN++%SHELF_SAY.length]:BK.pick>=0?PICK_SAY[pickSayN++%PICK_SAY.length]:KIDTOPIC[(++kidTopicN)%KIDTOPIC.length][1]):ctx==='tv'&&!TV.on?'Play!':ctx==='music'&&!MUS.on?MUTOPIC[(++muTopicN)%MUTOPIC.length][1]:KID_ROOM[ctx][0]};
  heard('Child',line.kid,true);const k=document.createElement('div');k.className='kidsay';k.innerHTML=`<span class="av">${KID_AV}</span>${line.kid}`;talk.appendChild(k);setTimeout(()=>k.remove(),2600);
  await wait(700);if(t!==RUN)return;
  if(!ctx){line.fn(t)}
  else{if(ctx==='game'){ROOMS.game.voice(t)}else if(ctx==='reading'){readVoice(t,line.kid)}else if(ctx==='tv'){tvVoice(t)}else if(ctx==='music'){musVoice(t)}else{say(KID_ROOM[ctx][1],KID_ROOM[ctx][2]);if(ctx==='reading'){setD(talkDino,{act:'jump',face:'joy'});setTimeout(()=>{if(t===RUN)setD(talkDino,{act:'point',face:'open'})},1300)}}}
  if(!ctx)setTimeout(()=>{if(t===RUN&&talkDino.dataset.act==='listen')setD(talkDino,{act:prevAct==='listen'?'idle':prevAct})},50);
});

/* ================= BACKGROUNDS ================= */
function flowersRow(seed,y0,y1,n){const r=rng(seed);let s='';const c=['#fff','#ffd84d','#ff8fb1','#b48cff'];for(let i=0;i<n;i++){const x=r()*1280,y=y0+r()*(y1-y0),sz=4+r()*5;s+=`<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)})"><circle r="${sz}" fill="${c[i%4]}"/><circle r="${sz*.4}" fill="#ffb21f"/></g>`}return s}
const BG={
 ora:()=>`<svg viewBox="0 0 1280 600" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="a1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6cc6ff"/><stop offset=".75" stop-color="#dff5ff"/></linearGradient><linearGradient id="a2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#93dc6c"/><stop offset="1" stop-color="#4fae4a"/></linearGradient></defs>
  <rect width="1280" height="600" fill="url(#a1)"/><circle cx="1060" cy="96" r="90" fill="#fff6b8" opacity=".35"/><circle cx="1060" cy="96" r="56" fill="#fff3a0"/>
  <g><circle cx="190" cy="70" r="16" fill="#ffc6e8"/><ellipse cx="190" cy="70" rx="30" ry="7" fill="none" stroke="#fff" stroke-width="3" transform="rotate(-14 190 70)"/></g>
  ${cloud(330,110,1.2)}${cloud(700,70,.9,.9)}${cloud(980,190,.7,.8)}
  <g transform="translate(860 230)"><path d="M-80 0Q0-14 80 0Q40 46 0 74Q-36 46-80 0Z" fill="#b9845a"/><ellipse rx="80" ry="15" fill="#7fd06a"/><rect x="-14" y="-40" width="8" height="34" fill="#8b5a33"/><circle cx="-10" cy="-50" r="24" fill="#4fb35a"/><path d="M30-4l10-18 10 18z" fill="#ff7ab8"/></g>
  <path d="M0 360Q180 260 360 320T720 310T1060 290T1280 320V600H0Z" fill="#b5e595"/>
  <path d="M0 420Q320 360 640 396T1280 384V600H0Z" fill="url(#a2)"/>${flowersRow(5,420,590,60)}
  ${tree(70,440,1.6)}${bush(1220,430,1.4)}</svg>`,
 home:()=>`<svg viewBox="0 0 1280 600" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="b1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6b169"/><stop offset="1" stop-color="#e48a46"/></linearGradient><linearGradient id="b2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd89a"/><stop offset="1" stop-color="#ff9e6e"/></linearGradient><clipPath id="bw"><circle cx="740" cy="230" r="140"/></clipPath></defs>
  <rect width="1280" height="600" fill="url(#b1)"/><path d="M0 0Q200 120 120 600H0Z" fill="#d97a3a" opacity=".5"/><path d="M1280 0Q1080 140 1180 600H1280Z" fill="#d97a3a" opacity=".5"/>
  <g clip-path="url(#bw)"><rect x="590" y="80" width="300" height="300" fill="url(#b2)"/><circle cx="790" cy="270" r="40" fill="#fff2b0"/><path d="M590 320Q700 250 890 300V380H590Z" fill="#c9774a"/><path d="M590 340Q740 300 890 340V380H590Z" fill="#a85f38"/></g>
  <circle cx="740" cy="230" r="140" fill="none" stroke="#b5622e" stroke-width="24"/><path d="M600 230H880M740 90V370" stroke="#b5622e" stroke-width="8" opacity=".6"/>
  <rect x="60" y="150" width="320" height="16" rx="6" fill="#a35a2a"/>${[[80,'#e8473f',70],[104,'#3fae7a',80],[128,'#4fa8ff',64],[156,'#ffd21f',76]].map(([x,c,h])=>`<rect x="${x}" y="${150-h}" width="22" height="${h}" rx="4" fill="${c}"/>`).join('')}
  <ellipse cx="270" cy="118" rx="26" ry="32" fill="#fff6dc"/><circle cx="262" cy="108" r="6" fill="#ffb36b"/><rect x="320" y="118" width="40" height="32" rx="8" fill="#c0563b"/><circle cx="340" cy="104" r="18" fill="#5cc45f"/>
  <rect x="60" y="270" width="250" height="16" rx="6" fill="#a35a2a"/><rect x="90" y="200" width="70" height="70" rx="8" fill="#fff" stroke="#a35a2a" stroke-width="6"/><circle cx="125" cy="234" r="18" fill="#ffd21f"/>
  <path d="M0 450Q640 420 1280 450V600H0Z" fill="#c9773d"/><ellipse cx="520" cy="540" rx="400" ry="54" fill="#ffcf8a"/><ellipse cx="520" cy="540" rx="300" ry="36" fill="none" stroke="#f0a35a" stroke-width="8" stroke-dasharray="20 14"/>
  <path d="M440 30Q640 90 840 30" stroke="#6b4a32" stroke-width="2" fill="none"/>${[0,1,2,3,4,5,6].map(i=>`<circle cx="${440+i*66.6}" cy="${30+Math.sin(i/6*Math.PI)*28+6}" r="7" fill="${['#ffd21f','#ff7ab8','#4fa8ff','#6fd06a'][i%4]}"/>`).join('')}</svg>`,
 gym:()=>`<svg viewBox="0 0 1280 600" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="c1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d6f5ef"/><stop offset="1" stop-color="#b6e6dc"/></linearGradient></defs>
  <rect width="1280" height="600" fill="url(#c1)"/>${[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>`<path d="M${40+i*110} 40l30 0-15 26z" fill="${['#ff7ab8','#ffd21f','#4fa8ff','#6fd06a'][i%4]}"/>`).join('')}<path d="M0 40H1280" stroke="#6b4a32" stroke-width="3"/>
  <g>${[0,1,2,3,4,5,6,7].map(i=>`<rect x="40" y="${110+i*40}" width="200" height="8" rx="4" fill="#c98a52"/>`).join('')}<rect x="40" y="100" width="12" height="360" rx="5" fill="#a86a35"/><rect x="228" y="100" width="12" height="360" rx="5" fill="#a86a35"/></g>
  <circle cx="660" cy="130" r="44" fill="#fff" stroke="#2b2350" stroke-width="6"/><path d="M660 130V100M660 130l20 12" stroke="#2b2350" stroke-width="5" stroke-linecap="round"/>
  <path d="M0 460H1280V600H0Z" fill="#f1c98d"/>${[0,1,2,3,4,5,6,7,8,9].map(i=>`<path d="M${i*140} 460l-60 140" stroke="#e0b277" stroke-width="3"/>`).join('')}
  <rect x="330" y="480" width="380" height="70" rx="16" fill="#4fa8ff"/><rect x="330" y="480" width="380" height="18" rx="9" fill="#7fc3ff"/>
  <g transform="translate(560 420)"><ellipse cx="0" cy="40" rx="120" ry="14" fill="rgba(0,0,0,.12)"/><ellipse rx="110" ry="30" fill="#2a6fd0"/><ellipse rx="92" ry="22" fill="#4aa3ff"/><path d="M-90 12v28M90 12v28" stroke="#2a3a7a" stroke-width="8" stroke-linecap="round"/></g>
  <g transform="translate(330 400)"><rect x="-4" y="-4" width="60" height="8" rx="4" fill="#888"/><rect x="-16" y="-16" width="14" height="32" rx="5" fill="#ff5a5a"/><rect x="54" y="-16" width="14" height="32" rx="5" fill="#ff5a5a"/></g>
  <circle cx="760" cy="420" r="34" fill="#ffd21f"/><path d="M730 410q30 12 60 0" stroke="#e8a600" stroke-width="3" fill="none"/></svg>`,
 queue:()=>`<svg viewBox="0 0 1280 600" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="d1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ed6ff"/><stop offset="1" stop-color="#e7f8ff"/></linearGradient></defs>
  <rect width="1280" height="600" fill="url(#d1)"/>${cloud(180,90,1.1)}${cloud(820,60,.9)}
  <path d="M0 380Q640 330 1280 380V600H0Z" fill="#86d465"/><path d="M0 460Q640 430 1280 460V600H0Z" fill="#6cc357"/>${flowersRow(9,470,590,40)}
  <g transform="translate(480 190)"><path d="M100 0v130" stroke="#999" stroke-width="8"/><path d="M-30 20a130 80 0 0 1 260 0z" fill="#fff"/><path d="M20 20a80 80 0 0 1 160 0z" fill="#ff7ab8"/><path d="M70 20a30 80 0 0 1 60 0z" fill="#fff"/>
   <rect x="-10" y="110" width="220" height="120" rx="26" fill="#ffd1e6"/><rect x="-10" y="110" width="220" height="30" rx="15" fill="#ff7ab8"/><rect x="30" y="160" width="140" height="44" rx="12" fill="#fff"/><text x="100" y="191" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="24" fill="#ff5fa2">ICE CREAM</text>
   <circle cx="30" cy="236" r="18" fill="#555"/><circle cx="170" cy="236" r="18" fill="#555"/><g transform="translate(100 -10)"><path d="M-18 0 0 44 18 0z" fill="#f0b46a"/><circle cy="-8" r="22" fill="#ffe1f0"/><circle cx="-8" cy="-22" r="12" fill="#bde8ff"/></g></g>
  ${creature(470,452,'#b48cff',1.5)}${creature(400,456,'#7fd3ff',1.35)}${tree(1220,430,1.5)}</svg>`,
 music:()=>`<svg viewBox="0 0 1280 600" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="e1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b1d6e"/><stop offset=".6" stop-color="#8a3fb8"/><stop offset="1" stop-color="#ff7ab8"/></linearGradient><radialGradient id="e2"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
  <rect width="1280" height="600" fill="url(#e1)"/>
  <path d="M300 0 160 600H460Z" fill="#fff" opacity=".07"/><path d="M640 0 480 600H800Z" fill="#fff" opacity=".07"/><path d="M1000 0 860 600H1160Z" fill="#fff" opacity=".07"/>
  ${[[120,120],[1100,90],[900,200],[220,300],[1200,330],[760,60]].map(([x,y],i)=>`<text x="${x}" y="${y}" font-size="${30+i*4}" fill="#fff" opacity=".18" font-weight="800">${i%2?'♪':'♫'}</text>`).join('')}
  <g transform="translate(600 60)"><path d="M0-60v30" stroke="#ccc" stroke-width="3"/><circle r="30" fill="#d9e4ff"/>${[0,1,2,3].map(i=>`<path d="M-30 ${-15+i*10}H30" stroke="#9fb0e0" stroke-width="2"/>`).join('')}<circle r="80" fill="url(#e2)"/></g>
  <ellipse cx="560" cy="560" rx="560" ry="70" fill="#2a1450" opacity=".55"/><ellipse cx="560" cy="560" rx="460" ry="50" fill="none" stroke="#ffd21f" stroke-width="4" stroke-dasharray="4 18" opacity=".8"/>
  ${[0,1,2,3,4,5,6,7,8,9,10,11,12].map(i=>`<circle cx="${60+i*96}" cy="${20+(i%2)*14}" r="6" fill="${['#ffd21f','#ff7ab8','#4fa8ff','#6fd06a'][i%4]}"><animate attributeName="opacity" values="1;.3;1" dur="${1+i%3*.3}s" repeatCount="indefinite"/></circle>`).join('')}</svg>`,
 reading:()=>`<svg viewBox="0 0 1280 600" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="f1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eaf6dc"/><stop offset="1" stop-color="#cfe8b8"/></linearGradient></defs>
  <rect width="1280" height="600" fill="url(#f1)"/>
  <g>${[60,180,300].map(y=>`<rect x="30" y="${y+90}" width="340" height="14" rx="5" fill="#a86a35"/>`).join('')}${[[40,60],[66,70],[92,56],[120,72],[150,62],[176,70],[210,58],[236,66],[268,72],[300,60],[330,68]].map(([x,h],i)=>[150,270,390].map((y,j)=>`<rect x="${x}" y="${y-h}" width="22" height="${h}" rx="4" fill="${['#e8473f','#3fae7a','#4fa8ff','#ffd21f','#b48cff','#ff9a3c'][(i+j*2)%6]}"/>`).join('')).join('')}</g>
  <g transform="translate(1180 40)"><rect x="-70" y="0" width="140" height="170" rx="70" fill="#bfe9ff" stroke="#fff" stroke-width="10"/><circle cx="20" cy="50" r="20" fill="#fff3a0"/></g>
  <path d="M0 500H1280V600H0Z" fill="#e2b07a"/><ellipse cx="640" cy="560" rx="520" ry="44" fill="#ffe2b0"/>
  <g transform="translate(1210 500)"><path d="M-30 0h60l-8 -60h-44z" fill="#c0563b"/><circle cy="-90" r="40" fill="#5cc45f"/><circle cx="-26" cy="-70" r="24" fill="#3fae4a"/></g></svg>`,
 tv:()=>`<svg viewBox="0 0 1280 600" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3e4a8a"/><stop offset="1" stop-color="#6574c0"/></linearGradient><radialGradient id="g2"><stop offset="0" stop-color="#ffd98a" stop-opacity=".7"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient></defs>
  <rect width="1280" height="600" fill="url(#g1)"/><g transform="translate(470 40)"><rect width="170" height="160" rx="20" fill="#1e2660" stroke="#a7b2ec" stroke-width="10"/><path d="M110 40a32 32 0 1 0 22 52a26 26 0 1 1-22-52z" fill="#fff3a0"/><circle cx="40" cy="40" r="3" fill="#fff"/><circle cx="60" cy="110" r="2.5" fill="#fff"/><circle cx="140" cy="130" r="2" fill="#fff"/></g>
  <circle cx="90" cy="230" r="200" fill="url(#g2)"/><path d="M70 100h40l20 60H50z" fill="#ffd98a"/><path d="M90 160v200" stroke="#c9b17a" stroke-width="8"/>
  <path d="M0 470H1280V600H0Z" fill="#8a5a3c"/><ellipse cx="640" cy="560" rx="600" ry="50" fill="#a87250"/><ellipse cx="640" cy="560" rx="500" ry="36" fill="none" stroke="#c48a62" stroke-width="6" stroke-dasharray="16 12"/></svg>`,
 game:()=>`<svg viewBox="0 0 1280 600" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="h1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3c0"/><stop offset="1" stop-color="#ffd56b"/></linearGradient><pattern id="h2" width="60" height="60" patternUnits="userSpaceOnUse"><circle cx="15" cy="15" r="6" fill="#fff" opacity=".6"/><circle cx="45" cy="45" r="4" fill="#ffb020" opacity=".3"/></pattern></defs>
  <rect width="1280" height="600" fill="url(#h1)"/><rect width="1280" height="480" fill="url(#h2)"/>
  <path d="M0 30Q640 110 1280 30" stroke="#c0563b" stroke-width="3" fill="none"/>${[0,1,2,3,4,5,6,7,8,9,10,11,12,13].map(i=>{const t=i/13,x=t*1280,y=30+80*4*t*(1-t)*.5*1;return `<path d="M${x-22} ${y}h44l-22 34z" fill="${['#ff5a5a','#4fa8ff','#6fd06a','#b48cff','#ff9a3c'][i%5]}"/>`}).join('')}
  <path d="M0 480H1280V600H0Z" fill="#3cc4b4"/>${[0,1,2,3,4,5,6,7,8,9,10].map(i=>`<rect x="${i*128}" y="480" width="64" height="120" fill="#5fd6c6"/>`).join('')}
  <g transform="translate(140 430)"><rect width="60" height="60" rx="8" fill="#ff5a5a"/><text x="30" y="44" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="38" fill="#fff">A</text></g>
  <g transform="translate(60 450)"><rect width="56" height="56" rx="8" fill="#4fa8ff"/><text x="28" y="42" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="34" fill="#fff">B</text></g></svg>`,
};

/* ================= ROOMS ================= */
let roomTimers=[];
function rt(fn,ms){const id=setInterval(fn,ms);roomTimers.push(id);return id}
function stopRoom(){S.after=null;talk.classList.remove('choosing');roomTimers.forEach(clearInterval);roomTimers=[];gameQuiet();tvQuiet();musStop();bookQuiet();BK.i=-1;talk.classList.remove('reading-on','rd-talk');talk.classList.remove('playing')}
function chip(key){const r=ROOMINFO[key];return `<div class="roomchip"><span class="ic" style="background:${r.cbg}"><img src="${r.img}" alt=""></span>${r.name}<small>${r.ename}</small></div>`}

/* --- music: the real songs. Songs have no video, so Dino dancing is the thing to watch: he stays big.
       Each song is a record with its cover as the label. --- */
window.SONGLIST=null;let songP;function loadSongs(){return songP=songP||loadJS('assets/v240/live/data/songs.js')}
const MUS={i:-1,pick:-1,on:false,playing:false,a:null};
const RACKL=898,RACKT=142,RACKW=284,DISC=90,DSTEP=100,RECX=737,RECY=364,RECW=246,NOTEX=536;   /* the shelf of records, and the record on the player */
const SONGSEEN={};try{Object.assign(SONGSEEN,JSON.parse(localStorage.dlSongs||'{}'))}catch(e){}
function songHeard(i){SONGSEEN[SONGLIST[i].id]=1;SONGSEEN.last=i;try{localStorage.dlSongs=JSON.stringify(SONGSEEN)}catch(e){}}
/* Dino's choice, from the whole bank. First the nursery songs, in their order; then the other simple songs and chants.
   When the child says what they like, a simple item on that topic goes first, wherever it is in the bank. */
function songSeq(){const a=SONGLIST.map((c,i)=>i);return a.filter(i=>SONGLIST[i].n>=0).sort((x,y)=>SONGLIST[x].n-SONGLIST[y].n)
  .concat(a.filter(i=>SONGLIST[i].n<0&&SONGLIST[i].y&&(SONGLIST[i].k==='song'||SONGLIST[i].k==='chant')))}
function songPick(o){o=o||{};const seq=songSeq(),fresh=i=>!SONGSEEN[SONGLIST[i].id];
  const next=L=>{if(!L.length)return -1;const at=o.after==null?-1:L.indexOf(o.after),n=L.length;
    for(const pass of [1,0])for(let k=1;k<=n;k++){const i=L[(at+k+n)%n];if(i!==o.after&&(!pass||fresh(i)))return i}return -1};
  if(o.topic){const on=i=>(SONGLIST[i].g||[]).includes(o.topic),rest=SONGLIST.map((c,i)=>i).filter(i=>!seq.includes(i)&&on(i)&&SONGLIST[i].s<=180);
    const i=next(seq.filter(on).concat(rest));if(i>=0)return i}
  if(o.after!=null){const i=next(seq);return i<0?seq[0]:i}
  for(const i of seq)if(fresh(i))return i;const last=seq.indexOf(SONGSEEN.last);return seq[(last+1)%seq.length]}
function discHTML(i){return `<div class="disc" data-i="${i}"><img class="v" src="assets/v240/live/assets/p/record.png" alt=""><img class="c" src="${SONGLIST[i].cover}" alt=""></div>`}
function musBuild(){MUS.i=-1;MUS.pick=-1;MUS.on=false;MUS.playing=false;talk.classList.remove('mu-play','playing');
  room.innerHTML=chip('music')+`
  <div class="notes-fx" id="nfx">${[...Array(10)].map((_,i)=>`<i style="left:${NOTEX+Math.random()*420}px;top:${150+Math.random()*220}px;--dx:${(Math.random()-.5)*160}px;--r:${(Math.random()-.5)*60}deg;animation-delay:${i*.24}s">${i%2?'♪':'♫'}</i>`).join('')}</div>
  <div class="rack" id="rack"><div class="strip" id="rkStrip"></div></div><div class="rlens" id="rkLens" style="opacity:0"></div>
  <div class="deck3"><img class="tt" src="assets/v240/live/assets/p/turntable2.png" alt=""><div class="recwrap" id="recwrap"><div class="record3" id="rec" style="opacity:0"><img src="assets/v240/live/assets/p/record.png" alt=""><div class="label3"><img id="recLabel" alt=""></div></div></div><img class="arm3" id="arm" src="assets/v240/live/assets/p/arm.png" alt=""></div>`;
  loadSongs()}
/* the pick. It is drawn live from the covers, so it can stop on any song in the bank. */
async function musShow(t,target,line){await loadSongs();if(t!==RUN||S.room!=='music')return;musHalt();MUS.pick=target;
  $$('.mgo,.malt,.flydisc').forEach(x=>x.remove());$('#rec').style.opacity=0;if(line)say(line[0],line[1]);setD(talkDino,{act:'point',face:'open',mouth:'smile'});
  const pool=SONGLIST.map((c,i)=>i).filter(i=>SONGLIST[i].n>=0&&i!==target),N=12,seq=[];for(let k=0;k<N;k++)seq.push(pool[(k*5+target)%pool.length]);seq.push(target,pool[1],pool[2],pool[3]);
  const st=$('#rkStrip'),lens=$('#rkLens');st.innerHTML=seq.map(discHTML).join('');lens.style.opacity=1;
  await Promise.race([Promise.all([...st.querySelectorAll('img.c')].map(im=>im.complete?1:new Promise(ok=>{im.onload=im.onerror=ok}))),wait(3500)]);if(t!==RUN||S.room!=='music')return;
  const mid=RACKW/2-DISC/2,x1=mid-N*DSTEP,x0=x1+N*DSTEP+260;let tick=0;const tk=setInterval(()=>{const a=ac();if(a&&S.sound)tone(700+(tick++%3)*120,a.currentTime,.05,'triangle',.05)},110);
  await st.animate([{transform:`translateX(${x0}px)`},{transform:`translateX(${x1}px)`}],{duration:2800,easing:'cubic-bezier(.1,.55,.1,1)',fill:'forwards'}).finished;clearInterval(tk);if(t!==RUN||S.room!=='music')return;
  chime();lens.classList.add('hit');setD(talkDino,{act:'cheer',face:'joy'});say('This one!','這一首！');await wait(560);lens.classList.remove('hit');if(t!==RUN||S.room!=='music')return;
  /* the chosen record leaves the shelf and lands on the player */
  const src=st.children[N];src.style.visibility='hidden';lens.style.opacity=0;const fly=document.createElement('div');fly.className='disc flydisc';fly.innerHTML=src.innerHTML;room.appendChild(fly);
  const A={left:RACKL+mid,top:RACKT+10,size:DISC},B={left:RECX-RECW/2,top:RECY-RECW/2,size:RECW};
  await fly.animate([{left:A.left+'px',top:A.top+'px',width:A.size+'px',height:A.size+'px',transform:'scaleY(1) rotate(0deg)'},{left:(A.left+B.left)/2+'px',top:Math.min(A.top,B.top)-30+'px',width:(A.size+B.size)/2+'px',height:(A.size+B.size)/2+'px',transform:'scaleY(.95) rotate(160deg)',offset:.5},
    {left:B.left+'px',top:B.top+'px',width:B.size+'px',height:B.size+'px',transform:'scaleY(.86) rotate(360deg)'}],{duration:800,easing:'ease-in-out',fill:'forwards'}).finished.catch(()=>{});
  if(t!==RUN||S.room!=='music'){fly.remove();return}
  $('#recLabel').src=SONGLIST[target].cover;$('#rec').style.opacity=1;await wait(120);fly.remove();boop();
  const mk=(cls,label,html)=>{const b=document.createElement('button');b.className=cls;b.setAttribute('aria-label',label);b.innerHTML=html;room.appendChild(b);return b};
  mk('mgo','Play',ICGO).onclick=()=>musToggle();$('#recwrap').onclick=()=>musToggle();
  mk('malt','Another song',ICALT).onclick=()=>{if(S.busy)return;boop();hideBubble();musShow(++RUN,songPick({after:target}),["OK! Another one!",'好！換一首！'])};
  await wait(4500);if(t===RUN&&MUS.pick===target&&!MUS.on&&!S.listen)musStart(target)}
function musStart(i){if(S.busy||!SONGLIST)return;const t=++RUN;MUS.i=i;MUS.on=true;hush();hideBubble();
  const a=new Audio(SONGLIST[i].audio);MUS.a=a;a.onended=()=>musDone(t);musPlay()}
function musPlay(){if(!MUS.on||!MUS.a||MUS.playing)return;MUS.playing=true;hideBubble();$('#arm').classList.add('on');MUS.a.muted=!S.sound;
  const pr=MUS.a.play();if(pr&&pr.catch)pr.catch(()=>musPause());talk.classList.add('mu-play','playing');$('#rec').classList.add('spin3');setD(talkDino,{act:'dance',face:'joy',mouth:'open'})}
function musPause(){MUS.playing=false;if(MUS.a)try{MUS.a.pause()}catch(e){}const r=$('#rec');if(r)r.classList.remove('spin3');talk.classList.remove('mu-play','playing');setD(talkDino,{act:'idle',face:'open',mouth:'smile'})}
function musToggle(){if(S.busy||S.listen)return;if(!MUS.on){if(MUS.pick>=0)musStart(MUS.pick);return}MUS.playing?musPause():musPlay()}
function musHalt(){musPause();if(MUS.a){MUS.a.onended=null;MUS.a=null}MUS.on=false;MUS.i=-1;const a=$('#arm');if(a)a.classList.remove('on')}
function musStop(){musHalt();MUS.pick=-1}
function musDone(t){if(t!==RUN||!MUS.on)return;songHeard(MUS.i);musHalt();finishRoom('music',t)}
/* the child talks in the music room */
const MUTOPIC=[['animals','An animal song!','Animals! I know one!','動物！我知道一首！'],['numbers','A counting song!',"Let's count!",'來數數！'],['transport','A song about cars!','Vroom! Here we go!','噗噗！出發！']];let muTopicN=0;
async function musVoice(t){if(!MUS.on){const k=MUTOPIC[muTopicN%MUTOPIC.length];setD(talkDino,{act:'cheer',face:'joy'});say(k[2],k[3]);await wait(1400);if(t!==RUN||MUS.on)return;musShow(++RUN,songPick({topic:k[0],after:MUS.pick<0?null:MUS.pick}));return}
  say(KID_ROOM.music[1],KID_ROOM.music[2]);setD(talkDino,{act:'jump',face:'joy'});await wait(1700);if(t!==RUN||!MUS.on)return;musPlay()}
/* --- reading: the real books. A recorded voice reads; Dino sits small in his corner and listens --- */
const BOOKPIC='https://static.dinoai.ai/picturebook/',BOOKTTS='https://static.dinoai.ai/picturebook/tts/';
window.BOOKS=null;window.BOOKAUDIO={};
function loadJS(src){return new Promise((ok)=>{const e=document.createElement('script');e.src=src;e.onload=()=>ok(true);e.onerror=()=>{console.warn('[DinoLive] optional script skipped:',src);ok(false)};document.head.appendChild(e)})}
let booksP;function loadBooks(){return booksP=booksP||loadJS('assets/v240/live/data/books.js')}
const audP={};function loadBookAudio(l){if(audP[l])return audP[l];BOOKAUDIO[l]=[];if(l!=='zh-CN'&&l!=='zh-TW')return Promise.resolve(false);return audP[l]=loadJS('assets/v240/live/data/book-audio.'+l+'.js').catch(()=>false)}
const BK={i:-1,pg:0,lv:0,seq:0,a:null,busy:false};
/* the book's second voice = the app language. The demo's Chinese is Traditional, so 'Chinese' means zh-TW. '' = an English app: English only. */
S.bookLang='auto';function bookLang(){return S.bookLang==='auto'?(S.lang==='en'?'':'zh-TW'):S.bookLang}
const DCORNER={x:128,b:126,w:160};   /* Dino's corner while content has the stage: at the left edge, above the mic */
const DBIG={x:215,b:40,w:300};      /* Dino at full size beside the page, when he talks */
/* who has the stage in a book: the page (Dino small at the edge) or Dino (he grows, the page steps back) */
function readStage(page){talk.classList.toggle('rd-talk',!page);tdSize(page?DCORNER:DBIG)}
function tdSize(o){tdWrap.style.transitionProperty='left,width,bottom';tdWrap.style.transitionTimingFunction='ease';tdWrap.style.transitionDuration='.45s';
  tdWrap.style.left=o.x+'px';tdWrap.style.bottom=o.b+'px';tdWrap.style.width=o.w+'px';setTimeout(()=>{tdWrap.style.transitionProperty='';tdWrap.style.transitionTimingFunction=''},480)}
function bookQuiet(){BK.seq++;if(BK.a){BK.a.pause();BK.a=null}}
const BKDONE={};try{Object.assign(BKDONE,JSON.parse(localStorage.dlBooksRead||'{}'))}catch(e){}
function bookRead(i){BKDONE[BOOKS[i].c]=1;try{localStorage.dlBooksRead=JSON.stringify(BKDONE)}catch(e){}}
/* Dino's choice. Level 0 comes first: the next book the child has not read, in order.
   Higher levels are only reached when the child says what they like and level 0 has no unread book on it. */
function pickBook(o){o=o||{};const all=BOOKS.map((b,i)=>i),L0=all.filter(i=>BOOKS[i].l===0);
  const next=(L,ok)=>{const n=L.length,at=o.after==null?-1:L.indexOf(o.after);for(let k=1;k<=n;k++){const i=L[(at+k+n)%n];if(i!==o.after&&ok(BOOKS[i]))return i}return -1};
  const fresh=b=>!BKDONE[b.c];let i=-1;
  if(o.topic){const on=b=>(b.g||[]).includes(o.topic);
    i=next(L0,b=>on(b)&&fresh(b));if(i<0)i=next(all.filter(k=>BOOKS[k].l>0),b=>on(b)&&fresh(b));if(i<0)i=next(all,on)}
  if(i<0)i=next(L0,fresh);if(i<0)i=next(L0,()=>true);return i<0?L0[0]:i}
function cover(i){return BOOKPIC+BOOKS[i].c+'/images/cover.webp'}
function readBuild(){BK.i=-1;BK.pick=-1;talk.classList.remove('reading-on','rd-talk');room.innerHTML=chip('reading');loadBooks()}
/* Book Room (Heidi, 4 Dec 2026). Dino is the agent: he picks, the child answers by voice.
   Yes (or the big play button) opens the book. No, "another one" (or the another-one button) makes him pick again.
   About 5 s of silence after he says why opens his pick. "What books do you have?", or a second no, brings out his shelf:
   covers slide past slowly and nothing on it can be tapped. Naming a book ("the one with the cat") makes Dino find it and open it.
   The recorded voice reads each page; the child turns the pages. */
const TOPICEN={animals:'animals',food:'food',toys:'toys',play:'playing',transport:'cars',nature:'nature',family:'family',body:'your body',school:'school'};
const TOPICZH={animals:'動物',food:'吃的',toys:'玩具',play:'玩遊戲',transport:'車子',nature:'大自然',family:'家人',body:'身體',school:'學校'};
function bookWhy(i){const b=BOOKS[i],k=S.bookLike;
  if(k&&(b.g||[]).includes(k))return [`You like ${TOPICEN[k]||k}! This one is called ${b.t}!`,`你喜歡${TOPICZH[k]||k}！這本叫 ${b.t}！`];
  return [`This one is called ${b.t}!`,`這本叫 ${b.t}！`]}
function bookFind(word,among){const has=i=>(BOOKS[i].w||[]).includes(word)||BOOKS[i].t.toLowerCase().split(/\W+/).includes(word),all=BOOKS.map((b,i)=>i);
  return (among||[]).find(has)??all.find(i=>BOOKS[i].l===0&&has(i))??all.find(has)??-1}
function bookShelf(t){if(t!==RUN)return;clearTimeout(BK.pickT);bookQuiet();BK.i=-1;BK.pick=-1;BK.shelf=true;BK.no=0;hideBubble();talk.classList.remove('reading-on','rd-talk');tdSize(POS.reading);
  const L0=BOOKS.map((b,i)=>i).filter(i=>BOOKS[i].l===0).sort((a,b)=>(BKDONE[BOOKS[a].c]?1:0)-(BKDONE[BOOKS[b].c]?1:0));
  const like=S.bookLike?L0.filter(i=>(BOOKS[i].g||[]).includes(S.bookLike)):[],show=[...new Set(like.concat(L0))].slice(0,16);BK.shown=show;
  const row=L=>`<div class="srow"><div class="sbelt">${L.concat(L).map(i=>`<img src="${cover(i)}" alt="">`).join('')}</div></div>`;
  room.innerHTML=chip('reading')+`<div class="bshelf look" id="shelf" aria-hidden="true">${row(show.slice(0,8))}${row(show.slice(8,16))}</div>`;
  setD(talkDino,{act:'point',face:'open'});say('Here are my books! Look! Which one do you like?','這些是我的書！你看！你喜歡哪一本？');
  BK.pickT=setTimeout(()=>{if(t!==RUN||!BK.shelf||S.listen)return;say("Hmm... I'll pick one for you!",'嗯…我來幫你選一本！');
    setTimeout(()=>{if(t===RUN&&BK.shelf)pickRun(++RUN,pickBook({topic:S.bookLike}))},1500)},12000)}
function bookNo(target){BK.no=(BK.no||0)+1;hideBubble();if(BK.no>=2){bookShelf(++RUN);return}
  pickRun(++RUN,pickBook({after:target,topic:S.bookLike}),["OK! Another one!",'好！換一本！'])}
async function bookFound(t,i,word){clearTimeout(BK.pickT);BK.shelf=false;BK.pick=i;setD(talkDino,{act:'cheer',face:'joy'});say(`The ${word} one! Here it is!`,`有 ${word} 的那本！在這裡！`);
  room.innerHTML=chip('reading')+`<div class="pkrays on"></div><div class="pkbig" id="pkBig"><img src="${cover(i)}" alt=""></div>`;setTimeout(()=>{const b=$('#pkBig');if(b)b.classList.add('on')},30);chime();
  await wait(2000);if(t===RUN)openBook(i)}
const ICALT=`<svg viewBox="0 0 48 48" fill="none" stroke="#c0563b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M38 20a15 15 0 1 0 1 9"/><path d="M40 8v12H28"/></svg>`;
const ICGO=`<svg viewBox="0 0 48 48"><path d="M17 10v28l22-14z" fill="#fff" stroke="#fff" stroke-width="5" stroke-linejoin="round"/></svg>`;
/* the pick: covers fly past, slow down, and stop on the book Dino chose. It is drawn live, so it can end on any book. */
async function pickRun(t,target,line){await loadBooks();if(t!==RUN||S.room!=='reading')return;clearTimeout(BK.pickT);BK.i=-1;BK.pick=target;BK.shelf=false;talk.classList.remove('reading-on','rd-talk');
  const L=BOOKS.map((b,i)=>i).filter(i=>BOOKS[i].l===BOOKS[target].l&&i!==target);const N=14,seq=[];for(let k=0;k<N;k++)seq.push(L[Math.floor(Math.random()*L.length)]);seq.push(target,L[0],L[1%L.length]);
  room.innerHTML=chip('reading')+`<div class="pick" id="pick"><div class="strip" id="pkStrip">${seq.map(i=>`<img src="${cover(i)}" alt="">`).join('')}</div></div><div class="pklens" id="pkLens"></div><div class="pkrays" id="pkRays"></div>
   <div class="pkbig" id="pkBig"><img src="${cover(target)}" alt=""></div>`;
  setD(talkDino,{act:'point',face:'open'});if(line)say(line[0],line[1]);
  await Promise.race([Promise.all([...$$('#pkStrip img')].map(im=>im.complete?1:new Promise(ok=>{im.onload=im.onerror=ok}))),wait(1800)]);if(t!==RUN)return;
  const x0=420-120+300,x1=420-(N*260+120),st=$('#pkStrip');let tick=0;const tk=setInterval(()=>{const a=ac();if(a&&S.sound)tone(880+(tick++%3)*110,a.currentTime,.05,'triangle',.05)},110);
  await st.animate([{transform:`translateX(${x0}px)`},{transform:`translateX(${x1}px)`}],{duration:3000,easing:'cubic-bezier(.1,.55,.1,1)',fill:'forwards'}).finished;clearInterval(tk);if(t!==RUN)return;
  await wait(250);if(t!==RUN)return;$('#pick').style.opacity=0;$('#pkLens').style.opacity=0;$('#pkRays').classList.add('on');$('#pkBig').classList.add('on');chime();burst(talkFx,860,262,{n:26,dist:300,star:false});
  setD(talkDino,{act:'cheer',face:'joy'});say('This one!','這一本！');await wait(1000);if(t!==RUN)return;
  const why=bookWhy(target);setD(talkDino,{act:'point',face:'joy'});say(why[0],why[1]);
  const go=document.createElement('button');go.className='pkgo';go.id='pkGo';go.setAttribute('aria-label','Read');go.innerHTML=ICGO;room.appendChild(go);
  const alt=document.createElement('button');alt.className='pkalt';alt.id='pkAlt';alt.setAttribute('aria-label','Another book');alt.innerHTML=ICALT;room.appendChild(alt);
  go.onclick=$('#pkBig').onclick=()=>openBook(target);alt.onclick=()=>{if(S.busy||S.listen)return;boop();bookNo(target)};
  BK.pickT=setTimeout(()=>{if(t===RUN&&BK.pick===target&&BK.i<0&&!S.listen)openBook(target)},7000)}  /* about 5 s after he finishes saying why */
async function openBook(i){if(S.busy||!BOOKS||!BOOKS[i])return;const t=++RUN;clearTimeout(BK.pickT);BK.pick=-1;BK.shelf=false;BK.no=0;hush();hideBubble();boop();BK.i=i;BK.pg=0;BK.busy=false;
  loadBookAudio('en');if(bookLang())loadBookAudio(bookLang());
  room.innerHTML=`<div class="rbg" id="rBg"><img alt=""><img alt=""></div><div class="reader in" id="reader"><img id="rImg" alt=""></div><div class="rdots" id="rDots"></div>
   <button class="rnav prev" id="rPrev" aria-label="Back">${IC.left}</button><button class="rnav next" id="rNext" aria-label="Next">${IC.right}</button>`;
  talk.classList.add('reading-on');readStage(true);setD(talkDino,{act:'idle',face:'open',mouth:'smile'});
  $('#rNext').onclick=()=>readTurn(1);$('#rPrev').onclick=()=>readTurn(-1);
  const rd=$('#reader');let sx=null;rd.onpointerdown=e=>{sx=e.clientX};
  rd.onpointerup=e=>{if(sx==null)return;const dx=e.clientX-sx;sx=null;if(Math.abs(dx)>40){readTurn(dx<0?1:-1);return}
    const r=rd.getBoundingClientRect(),f=(e.clientX-r.left)/r.width;if(f>.7)readTurn(1);else if(f<.3)readTurn(-1);else readPlay()};
  readShow();await new Promise(ok=>{const im=$('#rImg');if(im.complete)ok();else{im.onload=im.onerror=ok;setTimeout(ok,2500)}});if(t!==RUN||BK.i!==i)return;
  $('#rBg').classList.add('on');$('#reader').classList.remove('in');await wait(750);if(t===RUN&&BK.i===i)readPlay()}
function readShow(){const b=BOOKS[BK.i],im=$('#rImg'),u=BOOKPIC+b.c+'/images/'+b.p[BK.pg][0]+'.webp';im.src=u;
  const g=$$('#rBg img'),nx=g[0].classList.contains('on')?1:0;g[nx].src=u;g[nx].classList.add('on');g[1-nx].classList.remove('on');
  $('#rDots').innerHTML=b.p.map((_,k)=>`<i class="${k===BK.pg?'on':''}"></i>`).join('');$('#rPrev').style.visibility=BK.pg?'visible':'hidden';
  if(b.p[BK.pg+1])new Image().src=BOOKPIC+b.c+'/images/'+b.p[BK.pg+1][0]+'.webp'}
function playClip(name,seq){return new Promise(ok=>{if(!name||!S.sound||seq!==BK.seq)return ok();const a=new Audio(BOOKTTS+name+'.mp3');BK.a=a;a.onended=a.onerror=()=>ok();a.play().catch(()=>ok())})}
/* the recorded voice reads the page: English first, then the family's language if one is chosen. Dino only listens. */
async function readPlay(){if(BK.i<0)return;bookQuiet();const seq=BK.seq,i=BK.i,pg=BK.pg,ls=['en'].concat(bookLang()?[bookLang()]:[]);
  setD(talkDino,{act:'listen',face:'open'});
  for(const l of ls){try{await loadBookAudio(l)}catch(e){continue}if(seq!==BK.seq)return;if(!BOOKAUDIO[l])continue;await playClip((BOOKAUDIO[l][i]||[])[pg],seq);if(seq!==BK.seq)return;if(ls.length>1)await wait(450)}
  if(seq===BK.seq){BK.a=null;setD(talkDino,{act:'idle'})}}
/* the peel. p = 0: the old page covers everything.  p = 1: it is fully turned and the next page shows. */
function peelBuild(url){const old=document.createElement('div');old.className='rold';old.innerHTML=`<img src="${url}" alt="">`;
  const flap=document.createElement('div');flap.className='rflap';flap.innerHTML='<i></i>';
  const cast=document.createElement('div');cast.className='rcast';return {old,flap,cast}}
function peelSet(L,p){const e=.5-Math.cos(Math.PI*p)/2;                  /* a slow, even swing: gentle start, gentle landing */
  const f=800*(1-e),w=800-f;                                                 /* f = where the fold line is; w = how much has turned */
  L.old.style.width=f+'px';L.flap.style.left=(f-w)+'px';L.flap.style.width=w+'px';L.cast.style.left=f+'px';
  const k=Math.sin(Math.PI*e);L.cast.style.opacity=(.2+.5*k).toFixed(3);L.flap.style.boxShadow=`-${(5+7*k).toFixed(1)}px 0 ${(14+12*k).toFixed(1)}px rgba(40,25,10,${(.10+.10*k).toFixed(3)})`}
async function readTurn(d){if(BK.busy||S.busy||BK.i<0)return;const t=RUN,b=BOOKS[BK.i];if(d<0&&!BK.pg)return;
  if(d>0&&BK.pg===b.p.length-1){bookQuiet();bookRead(BK.i);BK.i=-1;readStage(false);await wait(500);finishRoom('reading',t);return}
  BK.busy=true;bookQuiet();swish();const rd=$('#reader'),im=$('#rImg'),src=k=>BOOKPIC+b.c+'/images/'+b.p[k][0]+'.webp';
  /* the leaf carries the page that moves: the old page when going on, the earlier page when going back */
  const url=src(d>0?BK.pg:BK.pg+d);await new Promise(ok=>{const pi=new Image();pi.onload=pi.onerror=ok;pi.src=url;setTimeout(ok,2500)});if(t!==RUN||!$('#rImg')){BK.busy=false;return}
  const L=peelBuild(url),els=[L.old,L.cast,L.flap];
  if(d>0){peelSet(L,0);rd.append(...els);BK.pg+=d;readShow()}else{peelSet(L,1);rd.append(...els)}
  await new Promise(ok=>{const T=1150,t0=performance.now();(function fr(now){let p=Math.max(0,Math.min(1,(now-t0)/T));peelSet(L,d>0?p:1-p);if(p<1&&L.old.isConnected)requestAnimationFrame(fr);else ok()})(t0)});
  if(d<0&&t===RUN&&$('#rImg')){BK.pg+=d;readShow();await new Promise(ok=>{if(im.complete)ok();else{im.onload=im.onerror=ok;setTimeout(ok,1500)}})}
  els.forEach(x=>x.remove());BK.busy=false;await wait(200);if(t===RUN&&BK.i>=0)readPlay()}
/* the child talks in the book room: Dino comes back to full size, answers, then gives the page the stage again */
const PICK_SAY=['No!','What books do you have?','Yes!','Another one!','No!'];let pickSayN=0;
const SHELF_SAY=['The one with the cat!','The one with the dog!'];let shelfSayN=0;
const KIDTOPIC=[['animals','I like animals!','Animals! I know a good one!','動物！我知道一本很棒的！'],['food','I am hungry!','Yummy! A food book!','好吃！來看食物的書！'],['toys','I like toys!','Toys! Me too!','玩具！我也喜歡！']];let kidTopicN=0;
async function readVoice(t,said){said=(said||'').toLowerCase();
  if(BK.i<0&&(BK.shelf||BK.pick>=0)){const m=said.match(/one with (?:the |a )?([a-z]+)/);
    if(m){const i=bookFind(m[1],BK.shown);if(i>=0){bookFound(t,i,m[1]);return}}
    if(BK.shelf){setD(talkDino,{act:'point',face:'open'});say('Which one? Tell me!','哪一本？告訴我！');return}
    if(/what books/.test(said)){bookShelf(++RUN);return}
    if(/^(yes|ok|yeah)/.test(said)){setD(talkDino,{act:'cheer',face:'joy'});say("Yay! Let's read!",'耶！我們來讀！');await wait(1000);if(t===RUN)openBook(BK.pick);return}
    if(/^no|another/.test(said)){bookNo(BK.pick);return}}
  if(BK.i<0){const k=KIDTOPIC[kidTopicN%KIDTOPIC.length];S.bookLike=k[0];setD(talkDino,{act:'cheer',face:'joy'});say(k[2],k[3]);await wait(1500);if(t!==RUN||BK.i>=0)return;pickRun(++RUN,pickBook({topic:k[0],after:BK.pick<0?null:BK.pick}));return}
  setD(talkDino,{act:'jump',face:'joy'});say(KID_ROOM.reading[1],KID_ROOM.reading[2]);await wait(1700);if(t!==RUN||BK.i<0)return;hideBubble();readStage(true);await wait(550);if(t===RUN&&BK.i>=0)readPlay()}
/* --- tv: the real cartoons. Dino picks the episode on the TV set; then the cartoon gets the stage --- */
window.CARTOONS=null;let tvP;function loadCartoons(){return tvP=tvP||loadJS('assets/v240/live/data/cartoons.js')}
const TV={i:-1,pick:-1,on:false,playing:false};
const TVSEAT={x:89,b:160,w:120};   /* Dino's seat on the small sofa while the cartoon plays */
const TVSEEN={};try{Object.assign(TVSEEN,JSON.parse(localStorage.dlTvSeen||'{}'))}catch(e){}
function tvSeen(i){TVSEEN[CARTOONS[i].id]=1;TVSEEN.last=i;try{localStorage.dlTvSeen=JSON.stringify(TVSEEN)}catch(e){}}
/* a series is watched in order: 1, 2, 3 ... Dino's choice is the episode after the last one watched; after the last, back to 1 */
function tvPick(){const n=CARTOONS.length;return TVSEEN.last==null?0:(TVSEEN.last+1)%n}
function tvBuild(){TV.i=-1;TV.pick=-1;TV.on=false;TV.playing=false;talk.classList.remove('tv-on','tv-talk','tv-play');
  room.innerHTML=chip('tv')+`<img class="sofa3" src="assets/v240/live/assets/p/sofa.png" alt="">
  <img class="pillow3" src="assets/v240/live/assets/p/pp2.png" alt=""><div class="pillow-lbl">Rina 的位子</div>
  <div class="tv3" id="tv"><div class="scr" id="scr"><img id="tvCov" alt=""><div class="snow" id="tvSnow"></div><span class="no" id="tvNo"></span></div><img class="tvimg" src="assets/v240/live/assets/p/tv.png" alt=""></div>
  <div class="eplist" id="epList"></div>
  <div class="sofa3f"></div><img class="popcorn3" src="assets/v240/live/assets/p/pp1.png" alt="">
  <div class="tvbg" id="tvBg"></div><div class="msofa"></div><div class="msofaf"></div><img class="mpop" src="assets/v240/live/assets/p/pp1.png" alt=""><div class="tvvid" id="tvVid"><video id="tvV" playsinline preload="auto"></video><div class="pz">${IC.play}</div></div>`;
  loadCartoons()}
function epListDraw(on){const el=$('#epList');if(!el)return;el.innerHTML=CARTOONS.map((c,i)=>`<button data-i="${i}" class="${TVSEEN[c.id]?'seen':''} ${i===on?'on':''}" aria-label="Episode ${c.ep}: ${c.t}"><img src="${c.cover}" alt=""><b>${c.ep}</b></button>`).join('');
  el.onclick=e=>{const b=e.target.closest('button');if(!b||S.busy||TV.on)return;boop();hideBubble();tvShow(++RUN,+b.dataset.i,["OK! This one!",'好！看這一集！'])}}
/* put one episode on the TV: its picture and number, a play button, and the same number lit in the list */
async function tvShow(t,target,line,walk){await loadCartoons();if(t!==RUN||S.room!=='tv')return;TV.pick=target;const cov=$('#tvCov'),snow=$('#tvSnow'),c=CARTOONS[target];
  $$('#scr .go').forEach(x=>x.remove());if(line)say(line[0],line[1]);setD(talkDino,{face:'open',mouth:'smile'});
  if(walk){epListDraw(-1);cov.src=CARTOONS[0].cover;$('#tvNo').textContent='';await wait(700);
    for(let i=0;i<=target;i++){if(t!==RUN||S.room!=='tv')return;epListDraw(i);cov.src=CARTOONS[i].cover;$('#tvNo').textContent=CARTOONS[i].ep;snow.animate([{opacity:.8},{opacity:0}],{duration:180});
      const a=ac();if(a&&S.sound)tone(520+i*70,a.currentTime,.07,'triangle',.06);if(i<target)await wait(420)}}
  else{epListDraw(target);cov.src=c.cover;$('#tvNo').textContent=c.ep;snow.animate([{opacity:.8},{opacity:0}],{duration:180})}
  if(t!==RUN||S.room!=='tv')return;if(walk){chime();setD(talkDino,{face:'joy',mouth:'open'});say('Episode '+c.ep+'!','第 '+c.ep+' 集！')}
  const v=$('#tvV');v.poster=c.cover;v.src=c.video;v.load();
  const go=document.createElement('button');go.className='go';go.setAttribute('aria-label','Watch');go.innerHTML=ICGO;$('#scr').appendChild(go);
  $('#scr').onclick=()=>tvStart(target);
  await wait(5000);if(t===RUN&&TV.pick===target&&!TV.on&&!S.listen)tvStart(target)}
/* the TV screen grows into the cartoon; Dino goes small to his corner and watches */
async function tvStart(i){if(S.busy||TV.on||!CARTOONS)return;const t=++RUN;TV.i=i;TV.on=true;TV.pick=-1;hush();hideBubble();boop();
  const v=$('#tvV');v.muted=!S.sound;v.onended=()=>tvEnd(t);v.onclick=null;$('#tvVid').onclick=tvToggle;
  talk.classList.add('tv-on');tdSize(TVSEAT);setD(talkDino,{act:'idle',face:'open',mouth:'smile'});await wait(650);if(t!==RUN)return;tvPlay()}
function tvPlay(){const v=$('#tvV');if(!v||!TV.on)return;talk.classList.remove('tv-talk');tdSize(TVSEAT);hideBubble();
  v.muted=!S.sound;const pr=v.play();TV.playing=true;talk.classList.add('tv-play');if(pr&&pr.catch)pr.catch(()=>tvPause())}
function tvPause(){const v=$('#tvV');if(!v||!TV.on)return;v.pause();TV.playing=false;talk.classList.remove('tv-play');talk.classList.add('tv-talk');tdSize(DBIG)}
function tvToggle(){if(S.busy||S.listen)return;if(TV.playing)tvPause();else tvPlay()}
function tvQuiet(){const v=$('#tvV');if(v){try{v.pause()}catch(e){}}TV.playing=false;TV.on=false;TV.i=-1;TV.pick=-1;talk.classList.remove('tv-on','tv-talk','tv-play')}
async function tvEnd(t){if(t!==RUN||!TV.on)return;tvSeen(TV.i);TV.playing=false;talk.classList.remove('tv-play');talk.classList.add('tv-talk');tdSize(DBIG);await wait(500);if(t!==RUN)return;
  TV.on=false;finishRoom('tv',t)}
/* the child talks in the cartoon room */
async function tvVoice(t){if(!TV.on){setD(talkDino,{face:'joy',mouth:'open'});say("OK! Let's watch!",'好！開始看！');await wait(1200);if(t!==RUN||TV.on||TV.pick<0)return;tvStart(TV.pick);return}
  say(KID_ROOM.tv[1],KID_ROOM.tv[2]);setD(talkDino,{face:'joy',mouth:'open'});await wait(1700);if(t!==RUN||!TV.on)return;setD(talkDino,{face:'open',mouth:'smile'});tvPlay()}
/* --- game room: many games, played in order. Dino picks on the hung sheet; the sheet comes forward and is the board.
       While the child plays, Dino sits small at the edge and cheers; a tap on the mic pauses the game and brings him forward.
       Every game follows the same rules: there is always a hint, nothing is ever wrong, no text on the board. --- */
const STK=k=>`<img src="assets/v240/live/assets/g/stk-${k}.png" alt="" draggable="false">`;
const GAMES=[{id:'balloons',name:"Dino's birthday balloons",ready:true,stk:STK('balloons')},{id:'puzzle',name:'Puzzle',stk:STK('puzzle')},{id:'ball',name:'Ball',stk:STK('ball')},{id:'star',name:'Stars',stk:STK('star')},{id:'fish',name:'Fish',stk:STK('fish')}];
const GM={i:-1,pick:-1,on:false,paused:false,redo:false,run:0};
const GSEEN={};try{Object.assign(GSEEN,JSON.parse(localStorage.dlGames||'{}'))}catch(e){}
/* in order: the game after the last one played, among the games that are built. Smarter picking comes in the next version. */
function gamePick(after){const L=GAMES.map((g,i)=>i).filter(i=>GAMES[i].ready),at=L.indexOf(after==null?(GSEEN.last==null?-1:GSEEN.last):after);return L[(at+1)%L.length]}
function gameBuild(){GM.i=-1;GM.pick=-1;GM.on=false;GM.paused=false;GM.redo=false;GM.run++;talk.classList.remove('g-on','g-talk');
  room.innerHTML=chip('game')+`<div class="gglow" id="gGlow"></div><div class="gsheet" id="gSheet"><div class="gstrip" id="gStrip"></div></div><div class="gdim"></div><div class="gboard" id="gBoard"></div>`}
/* the pick: the stickers slide along the sheet and stop on Dino's choice. Drawn live, so it can stop on any game. */
async function gameShow(t,target,line){if(t!==RUN||S.room!=='game')return;GM.pick=target;$$('.ggo,.galt').forEach(x=>x.remove());const st=$('#gStrip'),glow=$('#gGlow');glow.classList.remove('on');
  if(line)say(line[0],line[1]);setD(talkDino,{act:'point',face:'open',mouth:'smile'});
  const others=GAMES.map((g,i)=>i).filter(i=>i!==target),N=9,seq=[];for(let k=0;k<N;k++)seq.push(others[k%others.length]);seq.push(target,others[(N+1)%others.length],others[(N+2)%others.length]);
  st.innerHTML=seq.map(i=>`<div class="gstk ${GAMES[i].ready?'':'soon'}">${GAMES[i].stk}</div>`).join('');
  const step=146,mid=200-60,x1=mid-N*step,x0=x1+N*step+260;let tick=0;const tk=setInterval(()=>{const a=ac();if(a&&S.sound)tone(660+(tick++%3)*120,a.currentTime,.05,'triangle',.05)},120);
  await st.animate([{transform:`translateX(${x0}px)`},{transform:`translateX(${x1}px)`}],{duration:2600,easing:'cubic-bezier(.1,.55,.1,1)',fill:'forwards'}).finished;clearInterval(tk);if(t!==RUN||S.room!=='game')return;
  [...st.children].forEach((e,k)=>{if(k!==N)e.style.opacity=.28});st.children[N].animate([{transform:'scale(1)'},{transform:'scale(1.32)'}],{duration:380,easing:'cubic-bezier(.3,1.6,.5,1)',fill:'forwards'});
  glow.classList.add('on');chime();setD(talkDino,{act:'cheer',face:'joy'});say('This one!','這一個！');await wait(500);if(t!==RUN||S.room!=='game')return;
  const mk=(cls,label,html,fn)=>{const b=document.createElement('button');b.className=cls;b.setAttribute('aria-label',label);b.innerHTML=html;b.onclick=fn;room.appendChild(b);return b};
  mk('ggo','Play',ICGO,()=>gameStart(target));$('#gSheet').onclick=()=>gameStart(target);
  if(GAMES.filter(g=>g.ready).length>1)mk('galt','Another game',ICALT,()=>{if(S.busy)return;boop();hideBubble();gameShow(++RUN,gamePick(target),["OK! Another one!",'好！換一個！'])});
  await wait(4500);if(t===RUN&&GM.pick===target&&!GM.on&&!S.listen)gameStart(target)}
/* the sheet comes forward and is the board; Dino goes small to the edge */
async function gameStart(i){if(S.busy||GM.on||!GAMES[i]||!GAMES[i].ready)return;const t=++RUN;GM.i=i;GM.on=true;GM.pick=-1;GM.paused=false;GM.redo=false;const run=++GM.run;hush();hideBubble();boop();$$('.ggo,.galt').forEach(x=>x.remove());
  talk.classList.add('g-on');tdSize(DCORNER);setD(talkDino,{act:'idle',face:'open',mouth:'smile'});await wait(800);if(t!==RUN)return;
  try{await GAMEPLAY[GAMES[i].id](t,run,$('#gBoard'))}catch(e){if(e!=='stop')throw e;return}
  if(t!==RUN||run!==GM.run)return;GSEEN[GAMES[i].id]=1;GSEEN.last=i;try{localStorage.dlGames=JSON.stringify(GSEEN)}catch(e){}
  talk.classList.add('g-talk');tdSize(DBIG);await wait(500);if(t!==RUN)return;GM.on=false;finishRoom('game',t,GCHEER[gCheerN++%GCHEER.length])}
function gameQuiet(){GM.on=false;GM.i=-1;GM.pick=-1;GM.paused=false;GM.run++;talk.classList.remove('g-on','g-talk')}
/* every wait in a game goes through these, so a tap on the mic can stop the step at once and start it again afterwards */
function gGate(t,run){if(t!==RUN||run!==GM.run)throw 'stop'}
async function gWait(t,run,ms){const end=Date.now()+ms;while(Date.now()<end){gGate(t,run);await wait(60)}gGate(t,run)}
async function gSay(t,run,en,zh,o){gGate(t,run);say(en,zh,o);await gWait(t,run,Math.max(1300,en.length*78))}
async function gSteps(t,run,steps,reset){for(let k=0;k<steps.length;){try{await steps[k]();k++}catch(e){if(e!=='redo')throw e;reset&&reset();while(GM.paused){if(t!==RUN||run!==GM.run)throw 'stop';await wait(80)}GM.redo=false;await wait(250)}}}
/* while the game is paused for Dino, the play loop just waits; nothing is lost and nothing starts again */
const GCHEER=[['Awesome!','太棒了！'],['Good job!','做得好！'],['Wow! So pretty!','哇！好漂亮！']];let gCheerN=0;
/* the mic in a game: the game pauses, Dino comes forward and answers, then the step starts again */
const GASK=[["Help!","Tap a crayon. Then tap a balloon!",'點一支蠟筆，再點一個氣球！'],["What colour?","Any colour you like!",'你喜歡什麼顏色都可以！'],['I like balloons!','Me too!','我也喜歡！']];let gAskN=0;
async function gameVoice(t){if(!GM.on){setD(talkDino,{act:'cheer',face:'joy'});say("OK! Let's play!",'好！開始玩！');await wait(1200);if(t!==RUN||GM.on||GM.pick<0)return;gameStart(GM.pick);return}
  const a=GASK[gAskN++%GASK.length];setD(talkDino,{act:'point',face:'joy'});say(a[1],a[2]);await wait(Math.max(2200,a[1].length*75));if(t!==RUN||!GM.on)return;
  hideBubble();talk.classList.remove('g-talk');tdSize(DCORNER);setD(talkDino,{act:'idle',face:'open'});await wait(500);GM.paused=false}
function gamePause(){if(!GM.on||GM.paused)return;GM.paused=true;talk.classList.add('g-talk');tdSize(DBIG)}

/* ---- game 1: Dino's birthday balloons. Colours (red, yellow, blue, green) and numbers 1 to 4: the words of the classroom units. ---- */
const BBCOL={red:['#ef4b3f','紅色'],yellow:['#ffc928','黃色'],blue:['#3d8bff','藍色'],green:['#3fbf6b','綠色']};
const NUMW=['','one','two','three','four'],NUMZ=['','一','二','三','四'];
const CANDX=[112,170,228,286];   /* where the four candles stand on the cake picture (400 wide) */
/* The child plays; Dino stays silent. No instructions and no questions.
   Each time a balloon is coloured, a voice says the colour word, once: "Red!" This is English to soak in, never something to repeat.
   Dino speaks only when the child taps the mic for help, and once at the end, to cheer. */
function colourWord(c){if(!S.sound)return;try{const ss=window.speechSynthesis;if(!ss)return;ss.cancel();const u=new SpeechSynthesisUtterance(c[0].toUpperCase()+c.slice(1)+'!');u.lang='en-US';u.rate=.82;u.pitch=1.15;
  const vs=ss.getVoices();const v=vs.find(v=>/en(-|_)US/i.test(v.lang)&&/female|samantha|google us/i.test(v.name))||vs.find(v=>/^en/i.test(v.lang));if(v)u.voice=v;ss.speak(u)}catch(e){}}
const GAMEPLAY={balloons:async(t,run,board)=>{
  const xs=[96,320,544,768],ys=[52,84,46,88],cols=Object.keys(BBCOL);
  board.classList.add('party');cols.forEach(c=>{new Image().src=`assets/v240/live/assets/g/bb-${c}.png`;new Image().src=`assets/v240/live/assets/g/cd-${c}.png`});new Image().src='assets/v240/live/assets/g/cake.png';
  board.innerHTML=xs.map((x,k)=>`<button class="bb" data-n="${k+1}" aria-label="balloon ${k+1}" style="left:${x}px;top:${ys[k]}px;animation-delay:${-k*.6}s"><span class="str"></span><img class="blank" src="assets/v240/live/assets/g/bb-white.png" alt="" draggable="false"><img class="col" alt="" draggable="false"><b>${k+1}</b></button>`).join('')+
    `<div class="crayons" id="crs">${cols.map(c=>`<button class="cray" data-c="${c}" aria-label="${c}"><img src="assets/v240/live/assets/g/cr-${c}.png" alt="" draggable="false"></button>`).join('')}</div>
     <div class="cake" id="cake"><img src="assets/v240/live/assets/g/cake.png" alt="" draggable="false">${cols.map((c,k)=>`<div class="cslotb on" style="left:${CANDX[k]-32}px"><img src="assets/v240/live/assets/g/cd-${c}.png" alt="" draggable="false"></div>`).join('')}</div>`;
  const bb=n=>board.querySelector(`.bb[data-n="${n}"]`),cr=c=>board.querySelector(`.cray[data-c=${c}]`);let pen=null,last=Date.now();
  const hintsOff=()=>{$$('#gBoard .hint').forEach(e=>e.classList.remove('hint'))};
  const setPen=c=>{pen=c;$$('#gBoard .cray').forEach(e=>e.classList.toggle('on',e.dataset.c===c))};
  const left=()=>[1,2,3,4].filter(n=>!bb(n).dataset.c);
  /* the quiet nudge: no words. After a while with no touch, the next thing to touch glows. */
  const nudge=()=>{hintsOff();if(!pen)cr(cols[4-left().length]||cols[0]).classList.add('hint');else if(left().length)bb(left()[0]).classList.add('hint')};
  const fill=(n,c)=>{const e=bb(n);e.dataset.c=c;e.querySelector('img.col').src=`assets/v240/live/assets/g/bb-${c}.png`;e.classList.add('filled');e.classList.remove('done');void e.offsetWidth;e.classList.add('done');popSnd();colourWord(c)};
  board.onclick=e=>{if(GM.paused)return;const c=e.target.closest('.cray'),b=e.target.closest('.bb');if(!c&&!b)return;last=Date.now();hintsOff();
    if(c){boop();setPen(c.dataset.c);return}
    if(!pen){cr(cols[0]).classList.add('hint');return}          /* a balloon touched before any crayon: the crayons glow, no words */
    fill(+b.dataset.n,pen)};
  /* play until all four balloons have a colour. Any balloon, any colour, in any order; a coloured one can be coloured again. */
  await gSteps(t,run,[async()=>{nudge();last=Date.now();while(left().length){gGate(t,run);if(Date.now()-last>6000){nudge();last=Date.now()}await wait(80)}}],hintsOff);
  /* finished: the cake comes in with its candles lit, and Dino cheers. This is the only time he speaks by himself. */
  hintsOff();board.onclick=null;await wait(900);if(t!==RUN||run!==GM.run)throw 'stop';
  $('#crs').style.cssText+='opacity:0;transform:translateX(-50%) translateY(60px);pointer-events:none';
  $$('#gBoard .bb').forEach((e,k)=>{e.style.width='112px';e.style.height='153px';e.style.left=[26,138,776,888][k]+'px';e.style.top=[58,112,112,58][k]+'px';e.querySelector('b').style.cssText='width:48px;height:48px;margin:-24px 0 0 -24px;font-size:32px'});
  $('#cake').classList.add('on');chime();const r=$('#cake').getBoundingClientRect(),sr=stage.getBoundingClientRect(),k=1280/sr.width;burst(talkFx,(r.left+r.width/2-sr.left)*k,(r.top+r.height*.3-sr.top)*k,{n:26,dist:240});
  await wait(1600);if(t!==RUN||run!==GM.run)throw 'stop'}};
const ROOMS={
 music:{build:musBuild,start:t=>{loadSongs().then(()=>{if(Array.isArray(window.SONGLIST)&&window.SONGLIST.length)musShow(t,songPick(),["Let me pick a song!",'我來選一首歌！'])})}},
 reading:{build:readBuild,start:t=>{setD(talkDino,{act:'point'});loadBooks().then(()=>{if(Array.isArray(window.BOOKS)&&window.BOOKS.length)pickRun(t,pickBook({topic:S.bookLike}),S.bookLike?[`${(TOPICEN[S.bookLike]||'').replace(/^./,c=>c.toUpperCase())}! Let me pick one for you!`,`${TOPICZH[S.bookLike]||''}！我來幫你選一本！`]:["Let me pick a book for you!",'我來幫你選一本書！'])})}},
 tv:{build:tvBuild,start:t=>{loadCartoons().then(()=>{if(Array.isArray(window.CARTOONS)&&window.CARTOONS.length)tvShow(t,tvPick(),['Sit with me! Cartoon time!','坐我旁邊！動畫時間！'],true)})}},
 game:{build:gameBuild,start:t=>{gameShow(t,gamePick(),["Let me pick a game!",'我來選一個遊戲！'])},voice:t=>gameVoice(t)},
};


/* ================= SUB PAGES (classroom + world) ================= */
const SUBS={class:$('#classroom'),world:$('#dworld')};
function subBubble(root,cls){const b=document.createElement('div');b.className='sbub hide '+(cls||'');b.innerHTML=`<div class="en"></div><div class="zh"></div><button class="spk" aria-label="再聽一次">${IC.speaker}</button>`;root.appendChild(b);b.querySelector('.spk').onclick=()=>speak(b.dataset.en||'');return b}
function sayB(b,en,zh,talker){heard(b.dataset.who||'Dino',en);b.querySelector('.en').textContent=en;b.querySelector('.zh').textContent=zh||'';b.dataset.en=en;b.classList.remove('hide');speak(en);
  if(talker){talker.classList.add('talking','talkimg');clearTimeout(talker._t);talker._t=setTimeout(()=>talker.classList.remove('talking','talkimg'),Math.max(1200,en.length*70))}}
function subMic(root,style,onHeard){const m=document.createElement('button');m.className='smic';m.setAttribute('aria-label','點擊說話');m.innerHTML=MICIMG;if(style)m.style.cssText=style;root.appendChild(m);
  m.onclick=async()=>{if(m.classList.contains('on'))return;ac();hush();m.classList.add('on');await wait(2000);m.classList.remove('on');onHeard&&onHeard()};m.hidden=true;   /* 10 Dec 2026: no mic on these small home pages; the child just answers after Dino's question */
  setTimeout(()=>{if(m.isConnected)m.onclick()},5200);return m}
function kidSays(root,txt,style){heard('Child',txt,true);const k=document.createElement('div');k.className='kidsay';k.style.cssText=style||'left:auto;right:300px;bottom:40px';k.innerHTML=`<span class="av">${KID_AV}</span>${txt}`;root.appendChild(k);setTimeout(()=>k.remove(),2600)}
function subDino(root,cls,outfit,act){const d=document.createElement('div');d.className='subdino '+cls;root.appendChild(d);makeDino(d,{data:{outfit:outfit||'default',act:act||'idle',face:'open',mouth:'smile'}});return d}
async function openSub(key,btn){if(S.busy)return;if(S.page==='class'||S.page==='world'){Object.values(SUBS).forEach(e=>{e.hidden=true;e.innerHTML=''})}else S.subFrom=S.page;S.busy=true;const t=++RUN;stopRoom();hush();clearTimeout(nudgeT);
  let x=640,y=300;
  if(btn){const r=btn.getBoundingClientRect(),sr=stage.getBoundingClientRect(),k=1280/sr.width;x=(r.left+r.width/2-sr.left)*k;y=(r.top+r.height/2-sr.top)*k}
  await iris(key==='class'?'#ffb46b':'#a78bff',x,y,true);
  $('#home').hidden=true;talk.hidden=true;Object.values(SUBS).forEach(e=>e.hidden=true);SUBS[key].hidden=false;S.page=key;
  (key==='class'?buildClass:buildWorld)(t);updateCaption();syncConsole();
  await iris(key==='class'?'#ffb46b':'#a78bff',640,300,false);S.busy=false;
  (key==='class'?classIntro:worldIntro)(t)}
async function closeSub(){if(S.busy)return;S.busy=true;const t=++RUN;hush();await iris('#ffb46b',60,60,true);Object.values(SUBS).forEach(e=>{e.hidden=true;e.innerHTML=''});
  if(S.subFrom==='talk'){$('#home').hidden=true;talk.hidden=false;S.page='talk';buildLobby();}else{talk.hidden=true;$('#home').hidden=false;S.page='home';applyHome()}
  updateCaption();syncConsole();await iris('#ffb46b',640,300,false);S.busy=false;
  if(S.page==='talk'){setD(talkDino,{act:'wave',face:'joy'});say('Welcome back! What shall we do next?','歡迎回來！接下來做什麼呢？');setTimeout(()=>{if(t===RUN)setD(talkDino,{act:'idle',face:'open'})},2200);nudgeLater(t)}}
function backBtn(root,fn){const b=document.createElement('button');b.className='back';b.setAttribute('aria-label','返回');b.innerHTML=IC.back;b.onclick=fn;root.appendChild(b)}

/* --- classroom --- */
/* One teacher: Max. She teaches in three classrooms and wears different clothes in each (PRD 8.3, docs/lessons.md).
   Each entry is a classroom: its name and Max in that room's outfit. All three are built. */
const TEACH=[
 {id:'pets',place:'Pet corner',ready:true,nm:'Max',img:'assets/v240/live/assets/n/M_pets.png',c1:'#9ff0c8',c2:'#45c2a0',c3:'#1f9a7c',hi:"The pet corner! Max is inside. Let's go in!",hz:'寵物角！Max 在裡面，我們進去吧！'},
 {id:'food',place:'Fruit shop',ready:true,nm:'Max',img:'assets/v240/live/assets/n/M_food.png',c1:'#ffd9e6',c2:'#ff9ebf',c3:'#e0567f',hi:"The fruit shop! Max is inside. Let's go in!",hz:'水果店！Max 在裡面，我們進去吧！'},
 {id:'toys',place:'Toy shop',ready:true,nm:'Max',img:'assets/v240/live/assets/n/M_toys.png',c1:'#bfe3ff',c2:'#5ea8ff',c3:'#2f6fd6',hi:"The toy shop! Max is inside. Let's go in!",hz:'玩具店！Max 在裡面，我們進去吧！'}];
let CL={sel:null,step:0};
const STREET={bg:'assets/v240/live/assets/n/K2.jpg',doors:[[265,400,110,150],[705,390,130,170],[1140,400,110,140]],tx:[390,850,1270],floor:560};
function buildClass(t){const r=SUBS.class;CL={sel:null,step:0};const SCW=1.25,cf=STREET;let busy=false,sel=-1;
  r.innerHTML=`<div class="cw"><img class="cbg" src="${cf.bg}" alt=""></div><div class="title"><h2>歡樂學校街</h2><p>走進發光的門</p></div><div class="cflash"></div>`;
  backBtn(r,closeSub);
  const w=r.querySelector('.cw');const toX=x=>x*SCW,toY=y=>y*SCW-120;
  const doors=cf.doors.map((d,i)=>{const e=document.createElement('button');e.className='sdoor';e.setAttribute('aria-label',TEACH[i].place);e.style.cssText=`left:${toX(d[0])}px;top:${toY(d[1])}px;width:${d[2]*SCW}px;height:${d[3]*SCW}px`;e.innerHTML='<span class="go">進教室</span>';e.onclick=()=>enter(i);w.appendChild(e);return e});
  const dn=document.createElement('div');dn.className='sdino';w.appendChild(dn);makeDino(dn,{data:{outfit:'default',act:'idle',face:'open',mouth:'smile'}});let dx=150;dn.style.cssText=`left:${dx}px;top:${toY(cf.floor)-260}px`;
  const b=subBubble(r);let pan=0;const setPan=p=>{pan=Math.max(-(1750-1280),Math.min(0,p));w.style.transform=`translateX(${pan}px)`};setPan(0);
  r._intro=()=>{const ti=todayRoom(),pl=TEACH[ti].place.toLowerCase();sayB(b,`Class time! Let's go to the ${pl}!`,'上課囉！',dn);b.style.cssText='left:300px;top:110px;max-width:320px';const tt=RUN;setTimeout(()=>{if(tt===RUN&&sel<0&&!busy)pick(ti)},2200)};
  async function pick(i){if(busy)return;busy=true;sel=i;b.classList.add('hide');doors.forEach(d=>d.classList.remove('glow'));const tt=RUN;let doorRight;
    const tx=toX(cf.doors[i][0]);doorRight=false;setPan(640-tx);const target=tx-250;dn.classList.toggle('flip',target<dx);setD(dn,{act:'walk'});dn.style.left=target+'px';dx=target;
    await wait(1200);if(tt!==RUN)return;setD(dn,{act:'idle'});dn.classList.remove('flip');
    const sx=tx+pan;b.style.cssText=`left:${Math.min(900,Math.max(110,sx-360))}px;top:120px;max-width:330px`;sayB(b,TEACH[i].hi,TEACH[i].hz,dn);
    if(TEACH[i].ready)doors[i].classList.add('glow');busy=false}
  async function enter(i){if(busy)return;if(sel!==i){pick(i);return}if(!TEACH[i].ready){sayB(b,TEACH[i].hi,TEACH[i].hz,dn);return}busy=true;b.classList.add('hide');const d=cf.doors[i];
    w.style.transformOrigin=`${toX(d[0])}px ${toY(d[1])}px`;w.style.transform=`translateX(${pan}px) scale(2.6)`;chime();
    await wait(900);r.querySelector('.cflash').style.opacity=1;await wait(350);CL.sel=i;startLesson(RUN);
    requestAnimationFrame(()=>{const f=SUBS.class.querySelector('.cflash');if(f){f.style.opacity=1;requestAnimationFrame(()=>f.style.opacity=0)}})}
}
function classIntro(t){const r=SUBS.class;r._intro&&r._intro()}
function startLesson(t){classLesson(t)}

/* --- the lesson format, and all 15 lessons (docs/lessons.md): toy shop 1-6, pet corner 7-12, fruit shop 13-15 ---
   One format for every lesson: three scenes. In each scene the teacher circles a thing and names it ("Look! A ball."),
   asks the child to say it and listens, then asks "Where's the ball?" with the thing flashing as a hint.
   The picture changes between scenes, so the same word is met three times looking different (a red ball, a blue ball, a spotted ball).
   One action in the middle scene, done by the teacher (a pre-made gesture video in the product; a still pose here) and copied by Dino on his chair.
   The teacher teaches, in English only. Dino sits on his chair; a tap on the mic pauses the lesson and brings him forward.
   A lesson is data: its scenes (picture, where each thing is), the words, and one action. Nothing else is needed for a new lesson. */
const ICEAR=`<svg viewBox="0 0 48 48" fill="none" stroke="#2f6fd6" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 20a11 11 0 1 1 22 0c0 7-7 8-7 14a6 6 0 0 1-11 3"/><path d="M20 21a5 5 0 1 1 10 0c0 3-3 4-4 6"/></svg>`;
function speakP(txt,pitch){return new Promise(ok=>{const est=Math.max(900,txt.length*75);let done=false;const fin=()=>{if(!done){done=true;ok()}};
  if(!S.sound||!window.speechSynthesis){setTimeout(fin,est);return}
  try{const ss=speechSynthesis;ss.cancel();const u=new SpeechSynthesisUtterance(txt);u.lang='en-US';u.rate=.86;u.pitch=pitch||1;const vs=ss.getVoices();
    const v=vs.find(v=>/en(-|_)US/i.test(v.lang)&&/male|daniel|alex|fred|google us/i.test(v.name)&&!/female/i.test(v.name))||vs.find(v=>/^en/i.test(v.lang));if(v)u.voice=v;
    u.onend=fin;u.onerror=fin;ss.speak(u);setTimeout(fin,est+2500)}catch(e){setTimeout(fin,est)}})}
const ZH={ball:'球',car:'車子',doll:'娃娃',teddy:'泰迪熊',red:'紅色',blue:'藍色',yellow:'黃色',green:'綠色',cat:'貓',dog:'狗',bird:'鳥',fish:'魚',one:'一',two:'二',three:'三',four:'四',apple:'蘋果',banana:'香蕉',cake:'蛋糕',milk:'牛奶'};
const ACTS={throw:{say:'Throw the ball!',zh:'丟球！',img:'assets/v240/live/assets/n/M_throw.png'},hug:{say:'Hug the teddy!',zh:'抱抱泰迪熊！',img:'assets/v240/live/assets/n/M_hug.png'},
  push:{say:'Push the car!',zh:'推車子！',img:'assets/v240/live/assets/n/M_push.png'},point:{say:'Point!',zh:'指一指！',img:'assets/v240/live/assets/n/M_point.png'},clap:{say:'Clap, clap!',zh:'拍拍手！',img:'assets/v240/live/assets/n/M_clap.png'},
  /* the pet corner (Max in her keeper's clothes) */
  stroke:{say:'Stroke the cat!',zh:'摸摸貓咪！',img:'assets/v240/live/assets/n/M_stroke.png'},fly:{say:'Fly like a bird!',zh:'像小鳥一樣飛！',img:'assets/v240/live/assets/n/M_fly.png'},
  jump:{say:'Jump like a dog!',zh:'像小狗一樣跳！',img:'assets/v240/live/assets/n/M_jump.png'},clap2:{say:'Clap two times!',zh:'拍兩下！',img:'assets/v240/live/assets/n/M_clap2.png'},
  jump3:{say:'Jump three times!',zh:'跳三下！',img:'assets/v240/live/assets/n/M_jump.png'},three:{say:'Show me three fingers!',zh:'比出三根手指！',img:'assets/v240/live/assets/n/M_three.png'},
  /* the fruit shop (Max in her apron) */
  eat:{say:'Eat the apple!',zh:'吃蘋果！',img:'assets/v240/live/assets/n/M_eat.png'},drink:{say:'Drink the milk!',zh:'喝牛奶！',img:'assets/v240/live/assets/n/M_drink.png'},yummy:{say:'Yummy, yummy!',zh:'好好吃！',img:'assets/v240/live/assets/n/M_yummy.png'}};
const PIC={T1:{bg:'assets/v240/live/assets/n/R5.jpg',o:{"ball":[404,338,92,82],"car":[546,394,104,58],"doll":[696,342,102,110],"teddy":[824,314,106,116]}},T2:{bg:'assets/v240/live/assets/n/R6.jpg',o:{"ball":[422,372,78,74],"car":[542,380,124,68],"doll":[690,336,106,124],"teddy":[810,322,120,126]}},T3:{bg:'assets/v240/live/assets/n/R7.jpg',o:{"ball":[404,340,96,90],"car":[542,388,112,66],"doll":[694,344,104,118],"teddy":[830,322,106,122]}},T4:{bg:'assets/v240/live/assets/n/R8.jpg',o:{"ball":[376,400,106,92],"car":[496,422,160,82],"doll":[698,326,92,96],"teddy":[852,332,104,124]}},
  C1:{bg:'assets/v240/live/assets/n/R9.jpg',o:{"red":[404,340,92,82],"blue":[556,382,78,70],"yellow":[702,382,80,70],"green":[834,344,92,82]}},C2:{bg:'assets/v240/live/assets/n/R10.jpg',o:{"yellow":[374,400,136,68],"red":[518,402,128,70],"green":[654,404,134,68],"blue":[804,398,144,74]}},C3:{bg:'assets/v240/live/assets/n/R11.jpg',o:{"blue":[330,292,138,148],"green":[488,296,134,144],"red":[664,292,138,148],"yellow":[822,290,134,150]}},
  P1:{bg:'assets/v240/live/assets/n/LP1.jpg',o:{"cat":[430,330,95,125],"dog":[600,330,105,125],"bird":[790,365,60,85],"fish":[945,372,102,82]}},
  P2:{bg:'assets/v240/live/assets/n/LP2.jpg',o:{"cat":[380,310,150,70],"dog":[542,230,105,150],"bird":[702,275,70,105],"fish":[820,290,102,90]}},
  P3:{bg:'assets/v240/live/assets/n/LP3.jpg',o:{"cat":[460,338,82,128],"dog":[610,340,105,115],"bird":[780,360,62,85],"fish":[920,375,105,80]}},
  N1:{bg:'assets/v240/live/assets/n/LN1.jpg',o:{"one":[458,338,85,115],"two":[600,352,135,100],"three":[772,375,92,75],"four":[925,375,90,78]}},
  N2:{bg:'assets/v240/live/assets/n/LN2.jpg',o:{"three":[470,372,162,90],"one":[638,342,85,120],"four":[750,408,138,50],"two":[900,380,88,78]}},
  N3:{bg:'assets/v240/live/assets/n/LN3.jpg',o:{"two":[450,362,110,100],"four":[610,390,112,70],"one":[798,365,58,80],"three":[935,388,82,68]}},
  F1:{bg:'assets/v240/live/assets/n/LF1.jpg',o:{"apple":[466,315,77,82],"banana":[559,328,90,66],"cake":[657,341,117,56],"milk":[795,304,64,90]}},
  F2:{bg:'assets/v240/live/assets/n/LF2.jpg',o:{"apple":[545,317,74,77],"banana":[634,323,99,69],"cake":[747,336,109,56],"milk":[879,278,56,117]}},
  F3:{bg:'assets/v240/live/assets/n/LF3.jpg',o:{"apple":[463,286,93,101],"banana":[601,323,88,64],"cake":[731,299,93,85],"milk":[872,294,88,93]}},
  S1H:{bg:'assets/v240/live/assets/n/S1H.jpg',o:{}},
  S1A:{bg:'assets/v240/live/assets/n/S1A.jpg',o:{"ball":[554,367,73,60],"car":[698,412,97,45]}},
  S1B:{bg:'assets/v240/live/assets/n/S1B.jpg',o:{"ball":[519,468,62,61],"car":[735,496,97,38]}},
  S1C:{bg:'assets/v240/live/assets/n/S1C.jpg',o:{"ball":[531,502,55,56],"car":[734,445,82,41]}},
  S1G:{bg:'assets/v240/live/assets/n/S1G.jpg',o:{"ball":[524,417,58,59],"car":[705,426,91,52]}},
  S1M:{bg:'assets/v240/live/assets/n/S1M.jpg',o:{"ball":[517,500,63,65],"car":[705,426,91,52]}},
  S1R:{bg:'assets/v240/live/assets/n/S1R.jpg',o:{"ball":[517,500,63,65],"car":[683,495,167,78]}},
  S2A:{bg:'assets/v240/live/assets/n/S2A.jpg',o:{"doll":[515,392,85,95],"teddy":[690,385,75,93]}},
  S2B:{bg:'assets/v240/live/assets/n/S2B.jpg',o:{"doll":[515,420,110,123],"teddy":[665,432,110,110]}},
  S2C:{bg:'assets/v240/live/assets/n/S2C.jpg',o:{"doll":[592,457,68,73],"teddy":[740,415,78,76]}},
  S2G:{bg:'assets/v240/live/assets/n/S2G.jpg',o:{"doll":[580,422,80,86],"teddy":[752,417,73,90]}},
  S2M:{bg:'assets/v240/live/assets/n/S2M.jpg',o:{"doll":[497,442,113,120],"teddy":[752,417,73,90]}},
  S2R:{bg:'assets/v240/live/assets/n/S2R.jpg',o:{"doll":[497,442,113,120],"teddy":[745,435,125,125]}},
  S3G:{bg:'assets/v240/live/assets/n/S3G.jpg',o:{"teddy":[510,410,88,103],"doll":[707,405,80,113]}},
  S3M:{bg:'assets/v240/live/assets/n/S3M.jpg',o:{"teddy":[472,432,128,135],"doll":[707,405,80,113]}},
  S3R:{bg:'assets/v240/live/assets/n/S3R.jpg',o:{"teddy":[472,432,128,135],"doll":[705,430,95,128]}},
  S4A:{bg:'assets/v240/live/assets/n/S4A.jpg',o:{"red":[447,241,120,139],"blue":[875,242,90,150]}},
  S4B:{bg:'assets/v240/live/assets/n/S4B.jpg',o:{"red":[525,472,108,60],"blue":[722,474,115,64]}},
  S4C:{bg:'assets/v240/live/assets/n/S4C.jpg',o:{"red":[605,494,56,54],"blue":[809,438,43,40]}},
  S4G:{bg:'assets/v240/live/assets/n/S4G.jpg',o:{"red":[460,358,100,50],"blue":[700,359,98,50]}},
  S4M:{bg:'assets/v240/live/assets/n/S4M.jpg',o:{"red":[480,435,120,133],"blue":[700,359,98,50]}},
  S4R:{bg:'assets/v240/live/assets/n/S4R.jpg',o:{"red":[480,435,120,133],"blue":[677,436,120,137]}},
  S5A:{bg:'assets/v240/live/assets/n/S5A.jpg',o:{"yellow":[441,357,110,105],"green":[739,356,111,105]}},
  S5B:{bg:'assets/v240/live/assets/n/S5B.jpg',o:{"yellow":[497,475,119,65],"green":[710,475,118,63]}},
  S5C:{bg:'assets/v240/live/assets/n/S5C.jpg',o:{"yellow":[494,518,51,49],"green":[777,459,50,42]}},
  S5G:{bg:'assets/v240/live/assets/n/S5G.jpg',o:{"yellow":[460,447,136,100],"green":[677,435,155,115]}},
  S5M:{bg:'assets/v240/live/assets/n/S5M.jpg',o:{"yellow":[485,490,115,60],"green":[677,435,155,115]}},
  S5R:{bg:'assets/v240/live/assets/n/S5R.jpg',o:{"yellow":[485,490,115,60],"green":[680,486,120,66]}},
  S6G:{bg:'assets/v240/live/assets/n/S6G.jpg',o:{"green":[518,442,68,79],"red":[806,441,73,80]}},
  S6M:{bg:'assets/v240/live/assets/n/S6M.jpg',o:{"green":[466,500,81,80],"red":[806,441,73,80]}},
  S6R:{bg:'assets/v240/live/assets/n/S6R.jpg',o:{"green":[466,500,81,80],"red":[741,495,79,78]}},
  F4:{bg:'assets/v240/live/assets/n/LF4.jpg',o:{"apple":[545,317,74,74],"banana":[633,325,103,64],"cake":[742,333,122,53],"milk":[872,312,64,80]}}};
/* All 15 lessons, in course order. room = the classroom. kind 'thing' = "A ball."  'colour' = "Red."  'number' = "Two." (the ring goes round the group) */
const LESSONS=[
 {room:'toys',unit:'My toys',kind:'thing',words:['ball','car'],flow:'sample',today:['Today: toys!','今天：玩具！'],scenes:{hello:'S1H',meet:'S1A',say:'S1B',find:'S1C',guess:'S1G',half:'S1M',show:'S1R'}},
 {room:'toys',unit:'My toys',kind:'thing',words:['doll','teddy'],flow:'sample',today:['Today: toys!','今天：玩具！'],scenes:{hello:'S1H',meet:'S2A',say:'S2B',find:'S2C',guess:'S2G',half:'S2M',show:'S2R'}},
 {room:'toys',unit:'My toys',kind:'thing',words:['ball','car','doll','teddy'],flow:'sample',today:['Today: all our toys!','今天：所有的玩具！'],touch:['car','teddy'],find:['doll','ball'],guess:['teddy','doll'],scenes:{hello:'S1H',meet:'T4',say:'T3',find:'T1',guess:'S3G',half:'S3M',show:'S3R'}},
 {room:'toys',unit:'My colours',kind:'colour',words:['red','blue'],flow:'sample',today:['Today: colours!','今天：顏色！'],scenes:{hello:'S1H',meet:'S4A',say:'S4B',find:'S4C',guess:'S4G',half:'S4M',show:'S4R'}},
 {room:'toys',unit:'My colours',kind:'colour',words:['yellow','green'],flow:'sample',today:['Today: colours!','今天：顏色！'],scenes:{hello:'S1H',meet:'S5A',say:'S5B',find:'S5C',guess:'S5G',half:'S5M',show:'S5R'}},
 {room:'toys',unit:'My colours',kind:'colour',words:['red','blue','yellow','green'],flow:'sample',today:['Today: all our colours!','今天：所有的顏色！'],touch:['yellow','blue'],find:['green','red'],guess:['green','red'],scenes:{hello:'S1H',meet:'C1',say:'C2',find:'C3',guess:'S6G',half:'S6M',show:'S6R'}},
 {room:'pets',unit:'My pets',kind:'thing',words:['cat','dog'],scenes:['P1','P2','P3'],act:'stroke'},
 {room:'pets',unit:'My pets',kind:'thing',words:['bird','fish'],scenes:['P1','P2','P3'],act:'fly'},
 {room:'pets',unit:'My pets',kind:'thing',words:['cat','dog','bird','fish'],scenes:['P3','P1','P2'],act:'jump',per:2},
 {room:'pets',unit:'My numbers',kind:'number',words:['one','two'],scenes:['N1','N2','N3'],act:'clap2'},
 {room:'pets',unit:'My numbers',kind:'number',words:['three','four'],scenes:['N1','N2','N3'],act:'jump3'},
 {room:'pets',unit:'My numbers',kind:'number',words:['one','two','three','four'],scenes:['N3','N1','N2'],act:'three',per:2},
 {room:'food',unit:'My food',kind:'thing',words:['apple','banana'],scenes:['F1','F2','F3'],act:'eat'},
 {room:'food',unit:'My food',kind:'thing',words:['cake','milk'],scenes:['F1','F2','F3'],act:'drink'},
 {room:'food',unit:'My food',kind:'thing',words:['apple','banana','cake','milk'],scenes:['F4','F3','F2'],act:'yummy',per:2}];
/* each classroom remembers how many of its lessons the child has finished */
const LSEEN={toys:0,pets:0,food:0};try{const o=JSON.parse(localStorage.dlLessonsByRoom||'null');if(o)Object.assign(LSEEN,o);else LSEEN.toys=+(localStorage.dlLessons||0)||0}catch(e){}
function saveSeen(){try{localStorage.dlLessonsByRoom=JSON.stringify(LSEEN)}catch(e){}}
const roomLessons=id=>LESSONS.filter(l=>l.room===id);
/* today's classroom: the first one, in course order (toys, pets, food), that still has a lesson the child has not done; when all are done, the toy shop again */
function todayRoom(){for(const id of ['toys','pets','food']){if(LSEEN[id]<roomLessons(id).length)return TEACH.findIndex(x=>x.id===id)}return TEACH.findIndex(x=>x.id==='toys')}
S.kidClass='says';   /* what the pretend child does when the teacher listens: says | other | silent */
function classLesson(t,idx){const x=TEACH[CL.sel],L=roomLessons(x.id);if(idx==null)idx=LSEEN[x.id]%L.length;return runLesson(t,x,L,idx)}
async function runLesson(t,x,LIST,idx){const r=SUBS.class,LS=LIST[idx],L={paused:false,redo:false};const cap=w=>w[0].toUpperCase()+w.slice(1);
  r.innerHTML=`<img class="tl-bg" id="tlBgA" alt=""><img class="tl-bg out" id="tlBgB" alt=""><div class="cflash" style="opacity:1"></div>
   <img class="tl-tch" id="tch" src="${x.img}" alt=""><img class="tl-pose" id="tlPose" alt=""><div id="tlObjs"></div><div class="tl-do" id="tlDo"></div>
   <img class="tl-chair" src="assets/v240/live/assets/n/CHAIR.png" alt=""><img class="tl-seat" id="tlSeat" src="assets/v240/live/assets/n/DSIT.png" alt="">
   <div class="tl-ear" id="tlEar">${ICEAR}</div><div class="tl-dim" id="tlDim"></div>
`;
  $$('.seg[data-k=lesson] button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.v===LESSONS.indexOf(LS)+1));
  backBtn(r,()=>{hush();buildClass(++RUN);classIntro()});
  setTimeout(()=>{const f=r.querySelector('.cflash');if(f)f.style.opacity=0},60);
  const tch=$('#tch'),pose=$('#tlPose'),ear=$('#tlEar'),dim=$('#tlDim'),objs=$('#tlObjs'),doit=$('#tlDo');const b=subBubble(r);b.style.cssText='left:270px;top:150px;max-width:340px';
  const dino=subDino(r,'tl-dino','default','idle');const db=subBubble(r);db.style.cssText='left:auto;right:300px;top:262px;max-width:280px;z-index:15';db.classList.add('hide');
  const seat=$('#tlSeat'),yay=()=>{seat.classList.remove('yay');void seat.offsetWidth;seat.classList.add('yay');setTimeout(()=>seat.classList.remove('yay'),720)};
  let O={},front='A';
  const ring=k=>r.querySelector(`.tl-ring[data-k=${k}]`);
  const ringsOff=()=>$$('.tl-ring').forEach(e=>e.className='tl-ring');
  const good=k=>{const g=ring(k);g.classList.remove('hint');g.classList.add('on','yes');setTimeout(()=>g.classList.remove('yes'),650);burst(r,O[k][0]+O[k][2]/2,O[k][1]+O[k][3]/2,{n:14,dist:130});chime()};
  /* the picture changes softly; the rings and touch areas move to where the things are in the new picture */
  const setScene=async(key,first)=>{const P=PIC[key];await new Promise(ok=>{const im=new Image();im.onload=im.onerror=ok;im.src=P.bg;setTimeout(ok,4000)});
    const a=$('#tlBg'+front),nb=$('#tlBg'+(front==='A'?'B':'A'));if(first){a.src=P.bg}else{objs.innerHTML='';nb.src=P.bg;nb.classList.remove('out');a.classList.add('out');front=front==='A'?'B':'A';await wait(750)}
    O=P.o;objs.innerHTML=Object.entries(O).map(([k,q])=>`<div class="tl-ring" data-k="${k}" style="left:${q[0]-14}px;top:${q[1]-14}px;width:${q[2]+28}px;height:${q[3]+28}px"></div><button class="tl-obj" data-k="${k}" aria-label="${k}" style="left:${q[0]-10}px;top:${q[1]-10}px;width:${q[2]+20}px;height:${q[3]+20}px"></button>`).join('')};
  /* every wait goes through here, so a tap on the mic stops the step at once */
  const gate=()=>{if(t!==RUN)throw 'stop';if(L.redo)throw 'redo'};
  const W=async ms=>{const end=Date.now()+ms;while(Date.now()<end){gate();await wait(60)}gate()};
  const tsay=async(en,zh)=>{gate();heard(x.nm,en);b.querySelector('.en').textContent=en;b.querySelector('.zh').textContent=zh||'';b.dataset.en=en;b.classList.remove('hide');tch.classList.add('talkimg');
    let fin=false;speakP(en,.82).then(()=>fin=true);while(!fin){gate();await wait(60)}tch.classList.remove('talkimg');gate()};
  /* the teacher listens. No button: the ear opens for a few seconds. Returns 'yes', 'other' or 'none'. */
  const listen=async word=>{gate();ear.classList.add('on');let res=null;
    const SR=window.SpeechRecognition||window.webkitSpeechRecognition;let rec=null;
    if(S.realMic&&SR){try{rec=new SR();rec.lang='en-US';rec.interimResults=false;rec.maxAlternatives=5;
      rec.onresult=e=>{const said=[...e.results[0]].map(a=>a.transcript.toLowerCase()).join(' | ');res=said.includes(word.toLowerCase())?'yes':'other'};rec.onerror=()=>{};rec.start()}catch(e){rec=null}}
    try{if(rec){const end=Date.now()+4500;while(Date.now()<end&&!res){gate();await wait(80)}}
      else{await W(1300);if(S.kidClass!=='silent'){kidSays(r,S.kidClass==='says'?cap(word)+'!':'Mmm…','left:560px;right:auto;bottom:36px');res=S.kidClass==='says'?'yes':'other';await W(900)}else await W(2400)}}
    finally{ear.classList.remove('on');if(rec)try{rec.stop()}catch(e){}}
    return res||'none'};
  const zh=k=>ZH[k]||k,NOART={milk:1},
    art=k=>LS.kind!=='thing'?cap(k):NOART[k]?cap(k):(/^[aeiou]/.test(k)?'An ':'A ')+k,
    the=k=>LS.kind==='thing'?'the '+k:k,
    again=k=>LS.kind==='thing'&&!NOART[k]?`Look! Another ${k}!`:`Look! ${cap(k)} again!`,
    askWhere=k=>LS.kind==='number'?`Show me ${k}!`:`Where's ${the(k)}?`,
    hereIs=k=>LS.kind==='number'?`Here! ${cap(k)}!`:`Here it is. ${cap(the(k))}!`;
  /* "Say ball!": the word -> "Yes! Ball!"; anything else or silence -> the word once more, warmly. Never "wrong". */
  const sayIt=async k=>{await tsay(`Say ${k}!`,`說說看：${k}！`);const got=await listen(k);
    if(got==='yes'){good(k);yay();await tsay(`Yes! ${cap(k)}!`,`對！${zh(k)}！`)}else await tsay(`${cap(k)}. ${cap(k)}!`,`${zh(k)}。${zh(k)}！`)};
  /* "Where's the ball?": the ball flashes at once, as a hint. A touch on it is the answer. */
  const find=async k=>{let tapped=null;const on=e=>{const o=e.target.closest('.tl-obj');if(o)tapped=o.dataset.k};r.addEventListener('click',on);
    try{await tsay(askWhere(k),`${zh(k)}在哪裡？`);ring(k).classList.add('hint');tapped=null;
      for(let round=0;round<2;round++){const end=Date.now()+6500;while(Date.now()<end&&tapped!==k){gate();if(tapped&&tapped!==k){tapped=null;boop();ring(k).classList.remove('hint');void ring(k).offsetWidth;ring(k).classList.add('hint')}await wait(60)}
        if(tapped===k)break;if(round===0)await tsay(`${cap(k)}! Here!`,`${zh(k)}！在這裡！`)}
      ringsOff();ring(k).classList.add('on');if(tapped===k){good(k);yay();await tsay(`Yes! ${cap(the(k))}!`,`對！是${zh(k)}！`)}
      else await tsay(hereIs(k),`在這裡。${zh(k)}！`);ringsOff()}
    finally{r.removeEventListener('click',on)}};
  const meet=async(k,seenBefore)=>{ringsOff();ring(k).classList.add('on');
    if(seenBefore)await tsay(again(k),`看！又一個${zh(k)}！`);else await tsay(`Look! ${art(k)}.`,`看！${zh(k)}。`);
    await tsay(`${cap(k)}. ${cap(k)}.`,`${zh(k)}。${zh(k)}。`);await sayIt(k);ringsOff()};
  /* the action: the teacher does it, then "You do it!". Dino copies on his chair. Nothing is checked. */
  const action=async()=>{const a=ACTS[LS.act];if(!a)return;try{pose.src=a.img;await new Promise(ok=>{if(pose.complete&&pose.naturalWidth)ok();else{pose.onload=pose.onerror=ok;setTimeout(ok,2500)}});
      if(pose.naturalWidth){pose.classList.add('on');tch.classList.add('off')}doit.textContent=a.say;doit.classList.add('on');await tsay(a.say,a.zh);await W(500);
      await tsay('You do it!','你也做做看！');seat.classList.add('doit');await W(2000);seat.classList.remove('doit');yay();await tsay('Great!','太棒了！')}
    finally{pose.classList.remove('on');tch.classList.remove('off');doit.classList.remove('on');seat.classList.remove('doit')}};
  /* touch it: the ring flashes (or, in "find", only after a while). ~5 s: Max helps; ~10 s: Max shows it and goes on. Never "wrong". */
  const touch=async(k,ask,askZh,ringFirst)=>{let tapped=null;const on=e=>{const o=e.target.closest('.tl-obj');if(o)tapped=o.dataset.k};r.addEventListener('click',on);
    try{if(ringFirst)ring(k).classList.add('hint');await tsay(ask,askZh);if(tapped!==k)tapped=null;
      for(let round=0;round<2;round++){const end=Date.now()+5000;while(Date.now()<end&&tapped!==k){gate();if(tapped&&tapped!==k){tapped=null;boop()}await wait(60)}
        if(tapped===k)break;if(round===0){ring(k).classList.add('hint');await tsay(`Here! Touch ${the(k)}!`,`這裡！點${zh(k)}！`)}}
      ringsOff();ring(k).classList.add('on');if(tapped===k){good(k);await tsay(`Yes! ${cap(k)}!`,`對！${zh(k)}！`)}
      else await tsay(hereIs(k),`在這裡。${zh(k)}！`);ringsOff()}
    finally{r.removeEventListener('click',on)}};
  const steps=[];
  if(LS.flow==='sample'){const SC=LS.scenes,W2=LS.words,TOUCH=LS.touch||W2.slice(0,2),SAY=LS.say||W2,FIND=LS.find||[...W2].reverse(),[g1,g2]=LS.guess||W2,col=LS.kind==='colour';
    steps.push(async()=>{await setScene(SC.hello,true);await W(500);await tsay("Hello! I'm Max.",'你好！我是 Max。');await tsay('Say hello!','說說看：hello！');
      const got=await listen('hello');if(got==='yes'){chime();await tsay('Hello, hello!','Hello，hello！')}else await tsay('Hello!','Hello！')});
    /* meet the words: the ring goes round each one as Max names it */
    steps.push(async()=>{await setScene(SC.meet,false);await W(300);await tsay(LS.today[0],LS.today[1]);
      for(let i=0;i<W2.length;i++){const k=W2[i];ringsOff();ring(k).classList.add('on');await tsay(i===0?`Look! ${art(k)}!`:`And ${col?k:art(k).toLowerCase()}!`,i===0?`看！${zh(k)}！`:`還有${zh(k)}！`)}ringsOff()});
    /* a small win: touch it, with the ring already flashing */
    TOUCH.forEach((k,i)=>steps.push(()=>touch(k,i===0?`Can you touch ${the(k)}?`:`Now touch ${the(k)}!`,i===0?`你可以點${zh(k)}嗎？`:`現在點${zh(k)}！`,true)));
    /* say it, in another picture */
    steps.push(async()=>{await setScene(SC.say,false);await W(300);await tsay(again(SAY[0]),`看！又是${zh(SAY[0])}！`)});
    SAY.forEach(k=>steps.push(async()=>{ringsOff();ring(k).classList.add('on');await tsay(`${cap(k)}! Say ${k}!`,`${zh(k)}！說說看：${k}！`);const got=await listen(k);
      if(got==='yes'){good(k);await tsay(`Yes! ${cap(k)}!`,`對！${zh(k)}！`)}else await tsay(`${cap(k)}!`,`${zh(k)}！`);ringsOff()}));
    /* find it: no ring at first */
    steps.push(async()=>{await setScene(SC.find,false);await W(300)});
    FIND.forEach(k=>steps.push(()=>touch(k,askWhere(k),`${zh(k)}在哪裡？`,false)));
    /* guess what is hiding, from a shadow or a part that shows: a chance to say it */
    const nm=k=>col?k:art(k).toLowerCase();
    const guess=async(k,ask,askZh,shown)=>{ringsOff();ring(k).classList.add('hint');await tsay(ask,askZh);let got=await listen(k);
      if(got!=='yes'){await tsay(`Is it ${nm(k)}?`,`是${zh(k)}嗎？`);await W(700)}
      await setScene(shown,false);ring(k).classList.add('on');good(k);
      if(got==='yes')await tsay(`Yes! ${art(k)}!`,`對！是${zh(k)}！`);else await tsay(`Look! ${art(k)}!`,`看！是${zh(k)}！`);ringsOff()};
    steps.push(async()=>{await setScene(SC.guess,false);await W(300);await tsay('Something is hiding!','有東西躲起來了！')});
    steps.push(()=>guess(g1,col?`What colour is it? ${cap(g1)} or ${g2}?`:`What is it? ${art(g1)} or ${nm(g2)}?`,`這是什麼？${zh(g1)}還是${zh(g2)}？`,SC.half));
    steps.push(async()=>{await setScene(SC.half,false);await guess(g2,col?'And this one? What colour?':'And this one? What is it?',col?'那這個呢？什麼顏色？':'那這個呢？是什麼？',SC.show)});
    steps.push(async()=>{await tsay(`Great job! ${W2.map(cap).join('! ')}!`,'做得好！');await tsay('Bye-bye!','掰掰！');const got=await listen('bye');if(got==='yes')await tsay('Bye-bye! See you soon!','掰掰！下次見！');else await W(600)});
  }else{
  /* build the steps: three scenes; in each, meet the words, then find them; the action in the middle scene */
  const per=LS.per||LS.words.length,seen={};
  steps.push(async()=>{await setScene(LS.scenes[0],true);await W(500);await tsay("Hello! I'm Max.",'你好！我是 Max。')});
  if(LS.hello)steps.push(async()=>{await tsay('Say hello!','說說看：hello！');const got=await listen('hello');if(got==='yes'){chime();await tsay('Hello, hello!','Hello，hello！')}else await tsay('Hello!','Hello！')});
  LS.scenes.forEach((sc,si)=>{const ws=[];for(let k=0;k<per;k++)ws.push(LS.words[(si*per+k)%LS.words.length]);
    if(si)steps.push(async()=>{await setScene(sc,false);await W(300)});
    ws.forEach(w=>{const again=!!seen[w];seen[w]=1;steps.push(()=>meet(w,again))});
    ws.forEach(w=>steps.push(()=>find(w)));
    if(si===1)steps.push(action)});
  steps.push(async()=>{yay();await tsay(`Great! ${LS.words.map(cap).join(', ')}!`,'太棒了！');await tsay('Bye-bye!','掰掰！');const got=await listen('bye');yay();if(got==='yes')await tsay('Bye-bye! See you soon!','掰掰！下次見！');else await W(600)});
  }
  /* Dino and the mic: the same rule as every room. Tap: the lesson pauses, Dino comes forward, answers, the lesson goes on. */
  const mic=document.createElement('button');mic.className='smic tl-mic';mic.setAttribute('aria-label','Talk to Dino');mic.innerHTML=MICIMG;r.appendChild(mic);
  const ASK=[["What's that?","Max will tell us! Let's listen.",'Max 會告訴我們！我們聽聽看。'],["I don't understand.","It's OK! Look at the light. Tap it!",'沒關係！看那個亮亮的，點它！'],['I like it!','Me too!','我也喜歡！']];let askN=0;
  mic.onclick=async()=>{if(L.paused||t!==RUN)return;L.paused=true;mic.hidden=true;L.redo=true;ac();hush();ear.classList.remove('on');b.classList.add('hide');mic.classList.add('on');dim.classList.add('on');seat.classList.add('away');dino.classList.add('big');setD(dino,{act:'listen',face:'open'});
    await wait(1900);mic.classList.remove('on');if(t!==RUN)return;const a=ASK[askN++%ASK.length];kidSays(r,a[0],'left:auto;right:16px;bottom:104px;z-index:17');await wait(900);if(t!==RUN)return;
    setD(dino,{act:'point',face:'joy'});sayB(db,a[1],a[2],dino);await wait(Math.max(2200,a[1].length*75));if(t!==RUN)return;sayB(db,"Let's listen to Max!",'我們聽 Max 說！',dino);await wait(1700);if(t!==RUN)return;
    db.classList.add('hide');hush();dino.classList.remove('big');dim.classList.remove('on');setD(dino,{act:'idle',face:'open'});await wait(350);seat.classList.remove('away');await wait(300);L.paused=false;mic.hidden=false};
  /* run the steps in order; a step that was interrupted starts again from its beginning */
  for(let i=0;i<steps.length;){try{await steps[i]();i++}catch(e){if(e==='stop')return;if(e!=='redo')throw e;ringsOff();while(L.paused){if(t!==RUN)return;await wait(80)}L.redo=false;await wait(200)}}
  if(t!==RUN)return;if(idx===LSEEN[x.id]%LIST.length){LSEEN[x.id]++;saveSeen()}
  seat.classList.add('away');dino.classList.add('big');setD(dino,{act:'cheer',face:'joy'});sayB(db,'Yay! We did it!','耶！我們做到了！',dino);burst(r,640,260,{n:20,dist:220});chime();await wait(2400);if(t===RUN){buildClass(++RUN);classIntro()}}

/* --- Dino's world --- */
const WSPOTS=[{k:'pack',x:333,y:360,w:150,h:160,lb:'Dino 的背包'},{k:'trip',x:516,y:240,w:270,h:150,lb:'旅行明信片'},{k:'news',x:1044,y:418,w:170,h:100,lb:'Dino 的日記'}];
function buildWorld(t){const r=SUBS.world;
  r.innerHTML=`<img class="bgimg" src="assets/v240/live/assets/n/W2.jpg" alt=""><div class="title"><h2>Dino's Room</h2><p>Dino 的小房間</p></div>
  ${WSPOTS.map(s=>`<button class="gspot" data-k="${s.k}" style="left:${s.x}px;top:${s.y}px;width:${s.w}px;height:${s.h}px" aria-label="${s.lb}"><span class="glow"></span><i class="sp s1"></i><i class="sp s2"></i><i class="sp s3"></i><span class="lb">${s.lb}</span></button>`).join('')}`;
  backBtn(r,closeSub);
  const d=subDino(r,'wdino','default','wave');r._d=d;const b=subBubble(r);b.style.cssText='left:720px;top:150px;max-width:320px';r._b=b;
  r.querySelectorAll('.gspot').forEach(s=>s.onclick=()=>openWorldSpot(s.dataset.k))}
async function worldIntro(t){const r=SUBS.world;sayB(r._b,"Welcome to my room! I have so many stories for you!",'歡迎來我的房間！我有好多故事要跟你說！',r._d);await wait(3200);if(t!==RUN)return;setD(r._d,{act:'point'});sayB(r._b,'Tap a picture! What do you want to hear?','點一張圖！你想聽什麼？',r._d);setTimeout(()=>{if(t===RUN)setD(r._d,{act:'idle'})},2500)}
function worldLayer(){const r=SUBS.world;const L=document.createElement('div');L.className='stage2';L.innerHTML=`<button class="close" aria-label="關閉">${IC.close}</button>`;r.appendChild(L);
  const d=document.createElement('div');d.className='s2dino';L.appendChild(d);makeDino(d,{data:{outfit:'default',act:'idle',face:'open',mouth:'smile'}});
  const b=subBubble(L);b.style.cssText='left:120px;top:40px;max-width:330px';L.querySelector('.close').onclick=()=>{++RUN;hush();L.remove()};return {L,d,b}}
const PACK=[['bi1','A seashell from the beach! Listen... whoosh!','海邊撿到的貝殼！聽聽看，有海浪聲！','Do you like the beach?'],
 ['bi2','My treasure map! X marks the treasure!','我的藏寶圖！X 就是寶藏的位置！','Shall we find treasure?'],
 ['bi3','My little camera. Click! I take photos when I travel.','我的小相機！咔嚓！旅行時拍照用。','Smile, Rina! Click!'],
 ['bi4','A cookie for my snack. Yummy!','我的點心餅乾，好好吃！','Do you like cookies?'],
 ['bi5','This is Bun-Bun, my best friend!','這是邦邦，我最好的朋友！','Say hi to Bun-Bun!']];
async function openWorldSpot(k){const t=++RUN;hush();const {L,d,b}=worldLayer();
  if(k==='pack'){let i=0;L.insertAdjacentHTML('beforeend',`<img class="pack" id="pack" src="assets/v240/live/assets/n/BP.png" alt="Dino 的背包"><div class="packhint">點背包，看看裡面有什麼</div><div class="found">${PACK.map(()=>'<span class="empty"></span>').join('')}</div>`);
    sayB(b,"This is my backpack! Guess what's inside?",'這是我的背包！猜猜裡面有什麼？',d);
    $('#pack').onclick=async()=>{if(i>=PACK.length||L._busy)return;L._busy=true;const it=PACK[i];const pk=$('#pack');pk.classList.remove('wig');void pk.offsetWidth;pk.classList.add('wig');popSnd();
      const im=document.createElement('img');im.className='flyitem';im.src=`assets/v240/live/assets/n/${it[0]}.png`;im.style.cssText='left:690px;top:170px';L.appendChild(im);
      im.animate([{transform:'translateY(60px) scale(.2)',opacity:0},{transform:'translateY(-80px) scale(1.15)',opacity:1,offset:.55},{transform:'translateY(-40px) scale(1)'}],{duration:800,easing:'cubic-bezier(.3,1.3,.5,1)',fill:'forwards'});
      setD(d,{act:'jump'});sayB(b,it[1],it[2],d);await wait(3300);if(t!==RUN)return;
      const slot=L.querySelectorAll('.found span')[i];const sr=slot.getBoundingClientRect(),st=stage.getBoundingClientRect(),kk=1280/st.width,ir=im.getBoundingClientRect();
      const dx=(sr.left-ir.left)*kk+(sr.width-ir.width)*kk/2,dy=(sr.top-ir.top)*kk+(sr.height-ir.height)*kk/2;
      await im.animate([{transform:'translateY(-40px) scale(1)'},{transform:`translate(${dx}px,${dy-40}px) scale(.35)`}],{duration:600,easing:'ease-in',fill:'forwards'}).finished.catch(()=>{});
      im.remove();slot.className='';slot.innerHTML=`<img src="assets/v240/live/assets/n/${it[0]}.png" alt="">`;boop();setD(d,{act:'idle'});sayB(b,it[3],'',d);i++;L._busy=false;
      if(i>=PACK.length){$('.packhint').textContent='全部找到了！';setTimeout(()=>{if(t===RUN){setD(d,{act:'cheer'});sayB(b,"That's everything in my backpack! What's in YOUR bag, Rina?",'背包裡的東西都看完了！Rina 的包包裡有什麼呢？',d)}},1500)}};
    subMic(L,'left:40px;bottom:24px;width:80px;height:80px',()=>{kidSays(L,'A teddy bear!','left:140px;bottom:40px;right:auto');setTimeout(()=>{if(t===RUN){setD(d,{act:'cheer'});sayB(b,'A teddy bear? I love teddy bears!','小熊？我好喜歡小熊！',d)}},900)})}
  if(k==='trip'){const C=[['P1','I went to the beach! I built a big sandcastle.','我去了海邊！還堆了一個大沙堡。','Sunny Beach','海邊'],['P2','I went to a snowy mountain! I made a snowman. Brrr!','我去了雪山！我堆了雪人，好冷喔！','Snowy Mountain','雪山'],['P3','I visited the Candy Forest! The trees are lollipops!','我去了糖果森林！樹都是棒棒糖！','Candy Forest','糖果森林']];let i=0;
    const show=()=>{L.querySelectorAll('.postcard').forEach(e=>e.remove());const c=C[i];L.insertAdjacentHTML('beforeend',`<div class="postcard"><img class="ph" src="assets/v240/live/assets/n/${c[0]}.jpg" alt=""><div class="cap">${c[3]} · ${c[4]}</div><div class="stamp"><b>${i+1}</b>Dino<br>Travel</div></div>`);
      L.querySelectorAll('.pcdots i').forEach((e,j)=>e.classList.toggle('on',j===i));sayB(b,c[1],c[2],d);setD(d,{act:'wave'});setTimeout(()=>{if(t===RUN)setD(d,{act:'idle'})},1800)};
    L.insertAdjacentHTML('beforeend',`<button class="pcnav" id="pcPrev" style="left:420px" aria-label="上一張">${IC.left}</button><button class="pcnav" id="pcNext" style="left:1060px" aria-label="下一張">${IC.right}</button><div class="pcdots">${C.map(()=>'<i></i>').join('')}</div>`);
    $('#pcPrev').onclick=()=>{i=(i+C.length-1)%C.length;boop();show()};$('#pcNext').onclick=()=>{i=(i+1)%C.length;boop();show()};show();
    subMic(L,'left:40px;bottom:24px;width:80px;height:80px',()=>{kidSays(L,'I went to the zoo!','left:140px;bottom:40px;right:auto');setTimeout(()=>{if(t===RUN){setD(d,{act:'cheer'});sayB(b,'The zoo? Wow! Did you see a lion?','動物園？哇！你有看到獅子嗎？',d)}},900)})}
  if(k==='news'){const N=[['N1','Yesterday I planted a sunflower! It will grow so tall!','昨天我種了一棵向日葵！它會長得好高喔！','Yesterday · 昨天',-5,0,10],['N2','Today I learned to ride a bike! Wheee!','今天我學會騎腳踏車了！呼～','Today · 今天',4,380,40]];
    L.insertAdjacentHTML('beforeend',`<div class="diary">${N.map((n,j)=>`<div class="polaroid" data-j="${j}" style="left:${n[5]}px;top:${n[6]}px;transform:rotate(${n[4]}deg)"><span class="pin"></span><img src="assets/v240/live/assets/n/${n[0]}.jpg" alt=""><div class="cap">${n[3]}</div></div>`).join('')}</div>
      <div class="qbox"><span id="qmic"></span>What did you do today?</div>`);
    const pick=j=>{L.querySelectorAll('.polaroid').forEach(p=>p.classList.toggle('on',+p.dataset.j===j));sayB(b,N[j][1],N[j][2],d);setD(d,{act:j?'cheer':'point'});setTimeout(()=>{if(t===RUN)setD(d,{act:'idle'})},2000)};
    L.querySelectorAll('.polaroid').forEach(p=>p.onclick=()=>pick(+p.dataset.j));
    sayB(b,'Let me tell you what happened this week!','我跟你說說這星期發生的事！',d);setTimeout(()=>{if(t===RUN)pick(0)},2600);
    const m=subMic(L.querySelector('.qbox'),'',()=>{kidSays(L,'I played with my dog!','left:140px;bottom:40px;right:auto');setTimeout(()=>{if(t===RUN){setD(d,{act:'cheer'});sayB(b,'You played with your dog? So fun! What is its name?','你跟小狗玩了？好好玩！牠叫什麼名字呀？',d)}},900)});m.style.position='relative';L.querySelector('#qmic').replaceWith(m)}
}





/* ================= LANGUAGE (中文 / English / 中英雙語) ================= */

/* ================= MEMORY WORLD ================= */
const WW=4190;
const WPORT={beach:['assets/v240/live/assets/w/portal_full.mp4','assets/v240/live/assets/w/portal_full.webm','assets/v240/live/assets/w/pp_full.jpg'],hatch:['assets/v240/live/assets/w/portal_hatch.mp4','assets/v240/live/assets/w/portal_hatch.webm','assets/v240/live/assets/w/pp_hatch.jpg'],zoo:['assets/v240/live/assets/w/portal_zoo.mp4','assets/v240/live/assets/w/portal_zoo.webm','assets/v240/live/assets/w/pp_zoo.jpg'],cake:['assets/v240/live/assets/w/portal_cake.mp4','assets/v240/live/assets/w/portal_cake.webm','assets/v240/live/assets/w/pp_cake.jpg'],snow:['assets/v240/live/assets/w/portal_snow.mp4','assets/v240/live/assets/w/portal_snow.webm','assets/v240/live/assets/w/pp_snow.jpg'],build:['assets/v240/live/assets/w/portal_build.mp4','assets/v240/live/assets/w/portal_build.webm','assets/v240/live/assets/w/pp_build.jpg']};
const TEN={'蛋殼':'eggshell','向日葵':'sunflowers','長頸鹿':'giraffe','吉普車':'jeep','沙堡':'sandcastle','燈塔':'lighthouse','大貝殼':'big shell','生日蛋糕':'birthday cake','禮物':'present','雪人':'snowman','雪橇':'sled','腳踏車':'bike','星星':'star'};
const WMIC='<svg viewBox="0 0 25 34" aria-hidden="true"><rect x="6.5" y="0.5" width="12" height="20" rx="6" fill="#5C3C24"/><path d="M2.2 14.5a10.3 10.3 0 0 0 20.6 0" stroke="#5C3C24" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M12.5 25v6.5" stroke="#5C3C24" stroke-width="3" stroke-linecap="round"/><path d="M7.5 32.3h10" stroke="#5C3C24" stroke-width="3.2" stroke-linecap="round"/></svg>';
const WBACK='<svg viewBox="0 0 48 48"><path d="M29 10 15 24l14 14" stroke="#1cb0a8" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
/* The islands are READY-MADE PLACES (PRD 8.5): each is one topic, shown as background pictures, where Dino and the child
   look around and talk about what is there. They are not the child's memories.
   These six are stand-ins that reuse the demo's earlier art: the topics will be changed. An island is data:
   k = art key, nm = the place's name, topics = its pictures, each with o (what Dino says first) and r (his reply). */
const WISL=[
 {k:'hatch',nm:'花園',x:1470,y:330,sz:300,topics:[
   {bg:'h_sun',th:[{"en":"sunflowers","zh":"向日葵","b":[540,20,440,320]},{"en":"a watering can","zh":"澆水壺","b":[780,270,330,280]}],nm:'向日葵',o:["Look! Sunflowers! They are so tall!",'看！向日葵！長得好高喔！'],r:["Tall, tall, tall! Can you stretch up like a sunflower?",'好高好高！你可以像向日葵一樣伸高高嗎？']},
   {bg:'h_egg',th:[{"en":"an eggshell","zh":"蛋殼","b":[384,168,528,360]},{"en":"a fence","zh":"籬笆","b":[930,0,180,410]}],nm:'蛋殼',o:["Look! An eggshell in the grass. Who came out?",'看！草地上有蛋殼。是誰跑出來了？'],r:["Maybe a little bird! Tweet, tweet!",'可能是小鳥！啾啾！']}]},
 {k:'zoo',nm:'動物園',x:1860,y:250,sz:290,topics:[
   {bg:'z_giraffe',th:[{"en":"a giraffe","zh":"長頸鹿","b":[496,96,232,504]},{"en":"a tree","zh":"樹","b":[740,30,370,470]}],nm:'長頸鹿',o:["Look how tall the giraffe is! What is it eating?",'你看長頸鹿好高！牠在吃什麼？'],r:["Leaves! Yum, yum. Giraffes love leaves.",'樹葉！好好吃。長頸鹿最喜歡樹葉了。']},
   {bg:'z_jeep',th:[{"en":"a jeep","zh":"吉普車","b":[544,224,440,256]},{"en":"an elephant","zh":"大象","b":[300,8,210,200]}],nm:'吉普車',o:["A jeep! Let's go and find the lion. What does a lion say?",'吉普車！我們去找獅子。獅子怎麼叫？'],r:["Roar! What a big roar!",'吼！好大聲的吼！']}]},
 {k:'beach',nm:'海邊',x:2250,y:350,sz:310,full:1,topics:[
   {bg:'s_castle',th:[{"en":"a sandcastle","zh":"沙堡","b":[688,80,336,376]},{"en":"a bucket","zh":"小桶子","b":[1025,355,100,100]}],nm:'沙堡',o:["Wow, a big sandcastle! How many towers does it have?",'哇，好大的沙堡！它有幾座塔呀？'],r:["Three towers? Wow! What a castle!",'三座塔？哇！好棒的城堡！']},
   {bg:'s_lighthouse',th:[{"en":"a lighthouse","zh":"燈塔","b":[710,100,120,230]},{"en":"clouds","zh":"雲","b":[840,10,270,160]}],nm:'燈塔',o:["Look! The lighthouse is turning on. Can you say light?",'看！燈塔亮起來了。你會說 light 嗎？'],r:["Yes! Light! It helps the boats at night.",'對！Light！它晚上幫小船找路。']},
   {bg:'s_shell',th:[{"en":"a shell","zh":"貝殼","b":[760,370,280,120]},{"en":"an umbrella","zh":"陽傘","b":[632,40,480,200]}],nm:'大貝殼',o:["A big shell! Put it by your ear. What do you hear?",'好大的貝殼！放在耳朵旁邊，你聽到什麼？'],r:["Whoosh! It sounds like the sea!",'咻～聽起來像大海！']}]},
 {k:'picnic',nm:'雙人野餐',x:2640,y:245,sz:285},
 {k:'cake',nm:'生日派對',x:3030,y:245,sz:290,topics:[
   {bg:'c_party',th:[{"en":"a cake","zh":"蛋糕","b":[616,176,368,336]},{"en":"balloons","zh":"氣球","b":[776,0,330,160]}],nm:'生日蛋糕',o:["A birthday cake! How many candles are there?",'生日蛋糕！有幾根蠟燭？'],r:["One, two, three, four! Make a wish!",'一、二、三、四！許個願吧！']},
   {bg:'c_gift',th:[{"en":"a present","zh":"禮物","b":[520,8,580,512]},{"en":"a party hat","zh":"派對帽","b":[300,128,196,432]}],nm:'禮物',o:["Look, a present! What do you think is inside?",'看，禮物！你覺得裡面是什麼？'],r:["A teddy bear? I love teddy bears!",'泰迪熊？我好喜歡泰迪熊！']}]},
 {k:'snow',nm:'雪地',x:3420,y:345,sz:320,topics:[
   {bg:'s_man',th:[{"en":"a snowman","zh":"雪人","b":[740,200,180,190]},{"en":"trees","zh":"樹","b":[930,0,180,360]}],nm:'雪人',o:["A snowman! Is snow hot or cold?",'雪人！雪是熱的還是冷的？'],r:["Cold! Brrr! Let's put on a scarf.",'冷！好冷！我們圍上圍巾吧。']},
   {bg:'s_sled',th:[{"en":"a sled","zh":"雪橇","b":[568,152,472,288]},{"en":"snow","zh":"雪","b":[330,450,260,130]}],nm:'雪橇',o:["Whee! Let's ride the sled down the hill!",'咻～我們坐雪橇滑下山吧！'],r:["Fast, fast, fast! That was so fun!",'好快好快！好好玩！']}]},
 {k:'build',nm:'公園',x:3810,y:255,sz:300,topics:[
   {bg:'w_bike',th:[{"en":"a bike","zh":"腳踏車","b":[728,200,336,344]},{"en":"trees","zh":"樹","b":[360,0,340,330]}],nm:'腳踏車',o:["Look, a little red bike! Ring the bell!",'看，紅色的小腳踏車！按按鈴吧！'],r:["Ring, ring! Let's go for a ride!",'叮鈴叮鈴！我們去騎車吧！']},
   {bg:'w_add',th:[{"en":"a star","zh":"星星","b":[568,216,160,168]},{"en":"a truck","zh":"卡車","b":[740,56,370,370]}],nm:'星星',o:["Look! A truck is lifting a star! Can you say star?",'看！吊車在吊一顆星星！你會說 star 嗎？'],r:["Star! Twinkle, twinkle, little star!",'Star！一閃一閃亮晶晶！']}]}];
let closePicnic;
const strip=$('#strip');let W={pan:0,moved:false,busy:false,isl:null,ti:0,step:0,timers:[]};
function wSetPan(x,instant){W.pan=Math.max(1280-WW,Math.min(0,x));strip.classList.toggle('nt',!!instant);strip.style.transform=`translateX(${W.pan}px)`;if(W.pan<-40)$('#whint').style.opacity=0;const away=W.pan<-300;$('.stuff').classList.toggle('away',away);if(away)closeSheet()}
function wBuild(){
  $('#wisls').innerHTML=WISL.map((i,n)=>`<button class="wisl${i.k==='picnic'?' picnic-tile':''}" data-i="${n}" style="left:${i.x}px;top:${i.y}px;width:${i.sz}px" aria-label="${i.k==='picnic'&&S.lang==='en'?'A Picnic for Two':i.nm}"><img src="assets/v240/live/assets/w/i_${i.k}.png" alt="" draggable="false"><span class="tag">${i.nm}</span></button>`).join('');
  const pts=[[1150,420],...WISL.map(i=>[i.x,i.y+i.sz*.28])];let d=`M${pts[0][0]} ${pts[0][1]}`;
  for(let k=1;k<pts.length;k++){const [x0,y0]=pts[k-1],[x1,y1]=pts[k];const mx=(x0+x1)/2;d+=` Q${mx} ${Math.max(y0,y1)+70} ${x1} ${y1}`}
  $('#wpath').innerHTML=`<path d="${d}"/>`;
  $$('#wisls .wisl').forEach(b=>b.addEventListener('click',e=>{if(W.moved){e.stopPropagation();return}e.stopPropagation();wGo(WISL[+b.dataset.i],b)}));
}
// drag the home strip
(function(){let down=false,sx=0,sp=0,id=null;const home=$('#home');
  strip.addEventListener('pointerdown',e=>{wPreload();return;/* 9 Dec 2026: no dragging to the islands; Dino takes the child there */if(W.busy||S.page!=='home')return;down=true;W.moved=false;sx=e.clientX;sp=W.pan;id=e.pointerId});
  window.addEventListener('pointermove',e=>{if(!down||e.pointerId!==id)return;const k=(stage.getBoundingClientRect().width/1280)||1;const dx=(e.clientX-sx)/k;
    if(!W.moved&&Math.abs(dx)>10){W.moved=true;strip.classList.add('drag')}if(W.moved)wSetPan(sp+dx,true)});
  const up=e=>{if(!down)return;down=false;strip.classList.remove('drag');if(W.moved){strip.classList.remove('nt');setTimeout(()=>W.moved=false,60)}};
  window.addEventListener('pointerup',up);window.addEventListener('pointercancel',up);
  strip.addEventListener('click',e=>{if(W.moved){e.stopPropagation();e.preventDefault()}},true);
})();
let wPre=false;function wPreload(){if(wPre)return;wPre=true;const box=document.createElement('div');box.id='wpre';$('#home').appendChild(box);
  const mp4=document.createElement('video').canPlayType('video/mp4; codecs="avc1.42E01E"');
  Object.values(WPORT).forEach(a=>{const im=new Image();im.src=a[2];const v=document.createElement('video');v.muted=true;v.preload='auto';v.playsInline=true;v.src=mp4?a[0]:a[1];box.appendChild(v);try{v.load()}catch(e){}})}
function wClear(){W.timers.forEach(clearTimeout);W.timers=[]}
function wLater(f,ms){W.timers.push(setTimeout(f,ms))}
async function wGo(i,btn){wPreload();if(W.busy)return;W.busy=true;W.isl=i;$('#sheet').hidden=true;
  wSetPan(640-i.x);btn.classList.add('go');await new Promise(r=>setTimeout(r,420));
  if(i.k==='picnic'){
    btn.classList.remove('go');
    if(W.busy&&W.isl===i)wScene(i);
    return;
  }
  const P=$('#portal'),v=$('#pvid');const pv0=WPORT[i.k]||WPORT.beach;$('#pposter').src=pv0[2];v.classList.remove('on');v.onplaying=()=>v.classList.add('on');P.hidden=false;P.querySelector('.flash').classList.remove('on');const mp4=v.canPlayType('video/mp4; codecs="avc1.42E01E"');const pv=WPORT[i.k]||WPORT.beach;v.src=mp4?pv[0]:pv[1];
  requestAnimationFrame(()=>P.classList.add('show'));let done=false;
  const finish=async()=>{if(done)return;done=true;P.querySelector('.flash').classList.add('on');await new Promise(r=>setTimeout(r,300));btn.classList.remove('go');wScene(i);P.classList.remove('show');setTimeout(()=>{P.hidden=true;v.pause();v.removeAttribute('src');v.load()},400)};
  v.onended=finish;v.onerror=finish;v.ontimeupdate=()=>{if(v.duration&&v.currentTime>v.duration-0.35)P.querySelector('.flash').classList.add('on')};$('#pskip').onclick=e=>{e.stopPropagation();finish()};
  setTimeout(finish,(i.k==='beach'?4.2:5.7)*1000);try{v.currentTime=0;v.playbackRate=1;const pr=v.play();if(pr)pr.catch(()=>{})}catch(e){}
}
function wDinoSrc(){if(S.stage==='egg')return'assets/v240/live/assets/n/EG.png';return DIMG[S.outfit]||DIMG.default}
function wScene(i){const M=$('#mscene');M.hidden=false;W.ti=0;
  if(i.k==='picnic'){
    const assets=window.DinoPicnicAssets;
    resetPicnicShortcut();
    closePicnic=window.DinoPicnic(M,assets,wDinoSrc(),speak,wBack,$('#picnic-tester'));
    requestAnimationFrame(()=>{
      M.classList.add('show');
      if(!document.documentElement.classList.contains('app')) $('.device').scrollIntoView({block:'start'});
    });
    W.busy=false;
    return;
  }
  M.innerHTML=`<img class="sbg" id="sbgA" src="assets/v240/live/assets/w/${i.topics[0].bg}.jpg" alt=""><img class="sbg" id="sbgB" style="opacity:0" alt=""><div id="srings"></div>
   <img class="sdn${S.stage!=='kid'?' baby':''}" id="sdn" src="${wDinoSrc()}" alt="">
   <div class="sbub hide" id="sbub"><div class="en"></div><div class="mzh"></div></div>
   <div class="stop"><button class="sback" id="sback" aria-label="回到星球">${WBACK}</button><span class="schip">${i.nm}</span></div>
   <div class="stopics">${i.topics.map((t,n)=>`<button data-t="${n}"><img src="assets/v240/live/assets/w/${t.bg}.jpg" alt=""><span>${t.nm}</span></button>`).join('')}</div>
   <button class="smic" id="smic" aria-label="點擊說話">${WMIC}</button>`;
  requestAnimationFrame(()=>M.classList.add('show'));
  $('#sback').onclick=wBack;$$('#mscene .stopics button').forEach(b=>b.onclick=()=>wTopic(+b.dataset.t));
  $('#smic').onclick=wMic;M.addEventListener('click',e=>{const o=e.target.closest('.tl-obj');if(o)wTouch(+o.dataset.n)});wTopic(0,true);W.busy=false}
/* The circles (PRD 8.5): the things in each picture Dino and the child can talk about. Dino circles what he talks about;
   the child touches (or, live, names) what they want to talk about; Dino circles it and brings up its English word. */
const wWord=en=>en.replace(/^(a|an) /,''),wCap=x=>x[0].toUpperCase()+x.slice(1);
function wRings(t){$('#srings').innerHTML=(t.th||[]).map((h,n)=>{const q=h.b;return `<div class="tl-ring" data-n="${n}" style="left:${q[0]-14}px;top:${q[1]-14}px;width:${q[2]+28}px;height:${q[3]+28}px"></div><button class="tl-obj" data-n="${n}" aria-label="${wWord(h.en)}" style="left:${q[0]}px;top:${q[1]}px;width:${q[2]}px;height:${q[3]}px"></button>`}).join('')}
function wRing(n,cls){$$('#srings .tl-ring').forEach((e,k)=>e.className='tl-ring'+(k===n?' '+cls:''))}
/* bring up a thing's word: circle it, name it, ask the child to say it */
function wAsk(n,lead){const t=W.isl.topics[W.ti],h=t.th[n],w=wWord(h.en);W.ask=n;wRing(n,'hint');setTimeout(()=>{if(W.ask===n)wRing(n,'on')},2400);
  wSay([`${lead?'And look! ':''}${wCap(h.en)}! Can you say ${w}?`,`${lead?'你看！':''}${h.zh}！你會說 ${w} 嗎？`]);wLater(wMic,3400)}
function wTouch(n){const t=W.isl.topics[W.ti];if(!t.th||$('#smic').classList.contains('listen'))return;wClear();boop();wAsk(n,false)}
function wSay(l){heard('Dino',l[0]);const b=$('#sbub');b.classList.add('hide');setTimeout(()=>{b.querySelector('.en').textContent=l[0];b.querySelector('.mzh').textContent=l[1];b.classList.remove('hide');speak(l[0])},220)}
function wTopic(n,first){wClear();const i=W.isl,t=i.topics[n];W.ti=n;W.step=0;
  $$('#mscene .stopics button').forEach((b,k)=>{b.classList.toggle('on',k===n);b.classList.remove('next')});
  if(!first){const A=$('#sbgA'),B=$('#sbgB');B.src=`assets/v240/live/assets/w/${t.bg}.jpg`;B.style.opacity=1;setTimeout(()=>{A.src=B.src;A.style.opacity=1;B.style.opacity=0},750)}
  const d=$('#sdn');d.classList.remove('hop');void d.offsetWidth;d.classList.add('hop');W.ask=-1;W.asked=0;
  const go=()=>{wRings(t);if(t.th)wRing(0,'on');wSay(t.o);wLater(wMic,3600)};first?wLater(go,500):wLater(go,800)}
const WKID=['Three!','Light!','I like it!','A lion!','Cold!','Star!'];let wKidN=0;
function wMic(){const m=$('#smic');if(m.classList.contains('listen'))return;const i=W.isl,t=i.topics[W.ti];wClear();m.classList.add('listen');$('#sbub').classList.add('hide');
  if(W.ask>=0){const n=W.ask,h=t.th[n],w=wWord(h.en);W.ask=-1;wLater(()=>heard('Child',wCap(w)+'!',true),900);
    wLater(()=>{m.classList.remove('listen');wRing(n,'on yes');chime();wSay([`Yes! ${wCap(w)}!`,`對！${h.zh}！`]);wLater(()=>wRing(-1),2600);if(W.step)wLater(()=>wOn(i),3000)},1700);return}
  wLater(()=>heard('Child',WKID[wKidN++%WKID.length],true),900);
  wLater(()=>{m.classList.remove('listen');W.step=1;wSay(t.r);wLater(()=>wRing(-1),2600);
    if(t.th&&t.th[1]&&!W.asked){W.asked=1;wLater(()=>wAsk(1,true),3200);return}
    wOn(i)},1700)}
/* after the talk about one picture: on to the next, or the end */
function wOn(i){{const nx=W.ti+1<i.topics.length?W.ti+1:-1;
    if(nx>=0){wLater(()=>{$$('#mscene .stopics button')[nx].classList.add('next');wSay([`Let's go see the ${TEN[i.topics[nx].nm]||'next one'}!`,`我們去看「${i.topics[nx].nm}」吧！`])},3200);wLater(()=>wTopic(nx),5000)}
    else wLater(()=>wSay(W.fromTalk?["That was fun! Let's go back!",'好好玩！我們回去吧！']:["That was fun! Let's visit another place!",'好好玩！我們去別的地方看看吧！']),3200)}}
function wBack(){closePicnic?.();closePicnic=null;wClear();const M=$('#mscene');M.classList.remove('show');setTimeout(()=>{M.hidden=true;M.innerHTML=''},500);try{speechSynthesis.cancel()}catch(e){}
  if(W.fromTalk){W.fromTalk=false;wSetPan(0,true);$('#home').hidden=true;talk.hidden=false;S.page='talk';S.busy=false;const t=++RUN;buildLobby();updateCaption();syncConsole();
    setD(talkDino,{act:'wave',face:'joy'});say('That was fun! What shall we do next?','好好玩！接下來做什麼呢？');setTimeout(()=>{if(t===RUN)setD(talkDino,{act:'idle',face:'open'})},2200);nudgeLater(t)}}
/* From the talk: Dino says where they are going, then they fly in. The home page is brought up only as the stage for the fly-in. */
let wNext=2;   /* the next place Dino suggests; starts with the beach */
async function wFromTalk(n,btn){if(S.busy||S.page!=='talk')return;S.busy=true;const t=++RUN;stopRoom();hush();clearTimeout(nudgeT);const isl=WISL[n==null?wNext:n];
  if(n==null)wNext=(wNext+1)%WISL.length;$('#plan').classList.add('hide');setD(talkDino,{act:'point',face:'joy',mouth:'open'});
  say(`Let's go to a new place! Come on!`,'我們去一個新地方！走吧！');await wait(1900);if(t!==RUN)return;hideBubble();
  await iris('#8fd7ff',640,300,true);if(t!==RUN)return;
  talk.hidden=true;$('#home').hidden=false;S.page='home';W.fromTalk=true;W.busy=false;wSetPan(640-isl.x,true);
  await iris('#8fd7ff',640,300,false);S.busy=false;if(t!==RUN)return;
  const b=$$('#wisls .wisl')[WISL.indexOf(isl)];wGo(isl,b)}
function wReset(){closePicnic?.();closePicnic=null;wClear();$('#mscene').hidden=true;$('#mscene').innerHTML='';$('#portal').hidden=true;wSetPan(0,true);W.busy=false;W.fromTalk=false}
wBuild();wSetPan(0,true);
$('#talkBtn').addEventListener('click',()=>{if(W.pan!==0)wSetPan(0,true)},true);
$$('.seg[data-k=page] button').forEach(b=>b.addEventListener('click',()=>wReset()));

const I18N={"雙人野餐":"A Picnic for Two","家長專區":"For parents","3 歲":"Age 3","App 語言：":"App language:","繁體中文":"Chinese","App 的個人資料":"Profile in the app","已開通：想玩多久就玩多久。":"On: play with Dino as long as you like.","管理訂閱":"Manage subscription","現在：免費版，每天 10 分鐘。":"Now: free, 10 minutes a day.","開通 Dino Live，想玩多久就玩多久。":"Get Dino Live to play as long as you like.","付款會打開 App 原有的購買頁面。":"Paying opens the app's own purchase page.","學過的單字":"Words met","本週讀完 · 聽完":"Finished this week","繪本":"Books","5 本":"5","兒歌":"Songs","9 首":"9","動畫":"Cartoons","2 集":"2","歡樂學校的課":"Classroom lessons","3 堂":"3","Dino 記得的事":"What Dino remembers","全部清除":"Erase everything","沒有記得的事":"Nothing remembered","和 Dino 說話": "Talk to Dino", "摸摸蛋": "Pet the egg", "衣服": "Clothes", "小屋": "Home", "寶貝": "Treasures", "往這邊拖，去小島探險": "Drag this way to explore the islands", "跳過 ›": "Skip ›", "花園": "The garden", "動物園": "The zoo", "海邊": "The beach", "生日派對": "The birthday party", "雪地": "The snow", "公園": "The park", "去小島": "Islands", "星星": "Star", "孵化週": "Hatching week", "動物園週": "Zoo week", "海邊週": "Beach week", "生日週": "Birthday week", "雪地週": "Snow week", "這一週": "This week", "蛋殼": "Eggshell", "向日葵": "Sunflowers", "長頸鹿": "Giraffe", "吉普車": "Jeep", "沙堡": "Sandcastle", "燈塔": "Lighthouse", "大貝殼": "Big shell", "生日蛋糕": "Birthday cake", "禮物": "Present", "雪人": "Snowman", "雪橇": "Sled", "腳踏車": "Bike", "新的記憶": "New memory", "家長": "Parents", "今天和 Dino 一起": "Today with Dino",  "讀繪本": "Read", "看動畫": "Cartoons", "聽音樂": "Music", "一起玩": "Play", "歡樂教室": "Happy Class", "Dino 的房間": "Dino's Room", "Dino 推薦": "Dino's pick", "再一次": "Again", "點擊說話": "Tap to talk", "Rina 的位子": "Rina's seat", "點唱片看歌詞": "Tap the record for lyrics", "繪本屋": "Book Room", "動畫屋": "TV Room", "音樂屋": "Music Room", "遊戲屋": "Game Room", "歡樂學校街": "Happy School Street", "走進發光的門": "Walk into the glowing door", "進教室": "Go in", "Dino 的小房間": "Dino's little room", "Dino 的背包": "Dino's backpack", "旅行明信片": "Postcards", "Dino 的日記": "Dino's diary", "點背包，看看裡面有什麼": "Tap the backpack to see what's inside", "全部找到了！": "Found them all!", "Dino 的寶貝": "Dino's Treasures", "小道具": "Gadgets", "橘色小 T": "Orange tee", "音樂耳機": "Headphones", "小畫家帽": "Beret", "小熊睡衣": "Bear PJs", "運動帽": "Sport cap", "節日皇冠": "Crown", "聖誕毛衣": "Xmas sweater", "南瓜裝": "Pumpkin suit", "熊貓裝": "Panda suit", "蘇格蘭裙": "Kilt", "小西裝": "Little suit", "牛仔裝": "Cowboy", "彩色燈串": "Fairy lights", "小花圃": "Flower bed", "樹下鞦韆": "Swing", "露營帳篷": "Camping tent", "彩色風車": "Pinwheel", "星星望遠鏡": "Telescope", "泡泡機": "Bubble machine", "小喇叭": "Trumpet", "Dino 手錶": "Dino watch", "紙飛機": "Paper plane", "放大鏡": "Magnifier", "小火箭": "Rocket", "穿著中": "Wearing", "點一下換上": "Tap to wear", "已擺放": "Placed", "點一下擺上": "Tap to place", "點一下使用": "Tap to use", "一直戴著": "Always on", "原本的": "Original", "長大後解鎖": "Unlocks later", "節日當天解鎖": "Festival only", "讀完 10 本書": "Read 10 books", "家長專區": "Grown-ups only", "下雪": "Snow", "煙火": "Fireworks", "下雪中": "Snowing", "點一下下雪": "Tap for snow", "小燈串": "Fairy lights", "吊床": "Hammock", "小木椅": "Bench", "小花盆": "Flower pots", "小鳥屋": "Birdhouse", "路牌": "Signpost", "花車": "Flower wagon", "營火": "Campfire", "請輸入您的出生年份": "Enter the year you were born", "刪除": "Delete", "請家長按住下面的按鈕 2 秒": "Grown-ups: hold the button for 2 seconds", "按住": "Hold", "返回": "Back", "Rina 的成長日記": "Rina's growth diary", "示例資料": "Sample", "陪伴 Dino": "With Dino", "本週學習": "This week", "開口說英語": "English spoken", "DINO 現在的狀態": "DINO RIGHT NOW", "本週每天學習（分鐘）": "MINUTES PER DAY", "成長里程碑": "MILESTONES", "聽聽 Rina 說的英語": "LISTEN TO RINA", "學會的單字 · 38 個": "WORDS LEARNED · 38", "今天": "Today", "繪本": "Books", "小達人": "Star", "動畫": "Cartoon", "小影迷": "Fan", "小小": "Little", "音樂家": "Musician", "氣球": "Balloon", "神射手": "Ace", "尋寶": "Treasure", "小隊長": "Captain", "的學生": "'s student", "Rina 和 Dino 一起讀完了一本繪本！": "Rina and Dino read a whole book!", "Rina 和 Dino 窩在沙發上看完了〈Taylor the Tree Bird〉": "Rina and Dino watched Taylor the Tree Bird on the sofa", "Rina 和 Dino 跟著〈Twinkle Twinkle〉一起跳舞！": "Rina and Dino danced to Twinkle Twinkle!", "Rina 戳破了 3 個氣球，認識了 3 種顏色！": "Rina popped 3 balloons and learned 3 colors!", "Rina 看完了 Dino 背包裡的 5 個寶貝！": "Rina found all 5 treasures in Dino's backpack!", "和 Dino 在一起第 12 天": "Day 12 with Dino", "一閃一閃亮晶晶": "Twinkle Twinkle", "划划划小船": "Row your boat", "王老先生有塊地": "Old MacDonald", "Kim 的小課": "Kim's class", "Max 的小課": "Max's class", "Leo 的小課": "Leo's class"};
Object.assign(I18N,{"Dino 睡著了！明天再來，或開通 Dino Live 隨時陪 Dino 玩":"Dino is asleep! Come back tomorrow, or get Dino Live to play with Dino any time","免費每天 10 分鐘。開通 Dino Live，想玩多久就玩多久。":"Free: 10 minutes a day. With Dino Live, play as long as you like.","明天再來":"Come back tomorrow","開通 Dino Live ✦":"Get Dino Live ✦"});
const I18N_RX=[[/^第 (\d+) 週$/,m=>'Week '+m[1]],[/^第 (\d+) 週 · 進行中$/,m=>'Week '+m[1]+' · now'],[/^(.+週) · 第 (\d+) 週$/,m=>(I18N[m[1]]||m[1])+' · Week '+m[2]],[/^這一週 · 第 (\d+) 週 · 進行中$/,m=>'This week · Week '+m[1]],[/^(Rina 加的|媽媽加的|爸爸加的|Dino 自動記錄) · (.+)$/,m=>({'Rina 加的':'Added by Rina','媽媽加的':'Added by Mom','爸爸加的':'Added by Dad','Dino 自動記錄':'Saved by Dino'}[m[1]])+' · '+m[2]],[/^「(.+)」已經放進 Dino 的寶貝$/,m=>(I18N[m[1]]||m[1])+" is now in Dino's Treasures"],[/^已分享到「(.+)」（示範）$/,m=>'Shared to '+(I18N[m[1]]||m[1])+' (demo)'],[/^再學 (\d+) 天$/,m=>m[1]+' more days'],[/^Rina 跟 (\w+) 老師上完了「(.+)」！$/,m=>'Rina finished '+m[1]+"'s class!"]];
S.lang='en';const ORIG=new WeakMap();
function enOf(zh,node){const pe=node.parentElement;
  if(pe&&pe.classList.contains('days')&&zh==='天')return 'days';
  if(pe&&pe.tagName==='SMALL'&&pe.closest('.p-stat'))return {'天':'days','分鐘':'min','次':'times'}[zh]||null;
  if(I18N[zh])return I18N[zh];for(const [r,f] of I18N_RX){const m=zh.match(r);if(m)return f(m)}return null}
function trNode(n){if(!ORIG.has(n))ORIG.set(n,n.nodeValue);const o=ORIG.get(n);const t=o.trim();if(!t||!/[㐀-鿿]/.test(t))return;const en=enOf(t,n);if(!en)return;
  const pre=o.match(/^\s*/)[0],post=o.match(/\s*$/)[0];const v=S.lang==='zh'?t:S.lang==='en'?en:t+' '+en;const nv=pre+v+post;if(n.nodeValue!==nv)n.nodeValue=nv}
function trTree(root){const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())trNode(n)}
function setLang(l){S.lang=l;stage.classList.toggle('lang-en',l==='en');stage.classList.toggle('lang-bi',l==='bi');trTree(stage);syncConsole()}
try{new MutationObserver(ms=>{if(S.lang==='zh')return;for(const m of ms)m.addedNodes.forEach(n=>{if(n.nodeType===3)trNode(n);else if(n.nodeType===1)trTree(n)})}).observe(stage,{childList:true,subtree:true})}catch(e){}

/* ================= CONSOLE ================= */
function syncConsole(){
  $$('.seg[data-k]').forEach(seg=>{const k=seg.dataset.k;seg.querySelectorAll('button').forEach(b=>{let on=false;const v=b.dataset.v;
    if(k==='page')on=S.page===v;if(k==='stage')on=S.stage===v;if(k==='spot')on=v==='auto'?S.wander:(!S.wander&&S.spot===v);if(k==='room'||k==='kidclass'||k==='lesson')return;b.setAttribute('aria-pressed',on)})});
  $$('.seg[data-k=lang] button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===S.lang));
  $('#stageRule').innerHTML=STAGES[S.stage];
}
function updateCaption(){
  const c={home:'Home: planet Ora with Dino wandering on his own, always awake (no mood states in version 1). Tap Dino and he reacts; tap the mic and the camera zooms in to talk. Dino walks between three places: the treehouse, the pond and the lighthouse. The islands: Dino takes the child there from the talk (testers: "Island trip" in the panel); each is a ready-made place with one topic. They fly in, then Dino and you look around and talk about what is there. Dino circles the thing he talks about; touch anything in the picture (a live child can also just name it) and Dino circles it, says its English word and asks you to say it; the pictures on the right are the places on that island. The six islands are stand-ins and their topics will change.',
   lobby:'Face-to-face lobby: Dino talks with you. When he wants to suggest something, his magic shows everything he can do on a wheel and stops on his pick; he asks, and you answer with the mic (yes, or name another). Touching a picture brings it to the front; going needs a yes. When something ends, Dino cheers and asks by voice: another one, or the next thing.',
   reading:'Book Room: all 288 real books. Dino picks the book: covers fly past and stop on his choice (the next unread book, in order). Touch the green button or wait and it opens; touch the round arrow for another book; tap the mic to say what you like and Dino picks by topic; the book button shows every book by level (1–5). In the book, the page fills the screen, a recorded voice reads it, and Dino sits small in his corner. Touch the right side or swipe for the next page, the middle to hear it again.',
   tv:'Cartoon Room: the 5 real episodes, a series watched in order. The numbered pictures on the right are the episodes: ticked ones are watched, the lit one is next and is on the TV. Touch the TV or wait and it starts; touch another number to watch that one. The lights go down, the TV screen grows into one big screen, and Dino sits small at the left edge. The microphone is closed while it plays. Dino sits on a small sofa beside it. Touch the cartoon or Dino to pause: Dino comes forward at full size; touch again to go on.',
   music:'Music Room: the whole audio bank (592 items), nursery songs first. The songs are records on the wall shelf, each with its cover as the label. Dino picks: the row flashes past and stops, and the chosen record comes down onto the player. Touch the green button or wait and it plays: the record spins and Dino dances at full size. Touch the record to pause. The round arrow gives another song; tap the mic to say what you like and Dino picks by topic. The microphone is closed while the song plays.',
   game:'Game Room: a blanket tent. The games are 3D toys on the hung sheet; Dino picks the next one in order (the faded ones are not built yet). Touch the green button or wait: the sheet comes forward and becomes the game board, and Dino sits small at the edge. Game 1 is Dino\'s birthday balloons, a colouring game. You play, and Dino stays silent: touch a crayon, then any balloon, in any order and any colour. Each time a balloon is coloured a voice says the colour ("Red!"), only to be heard, not repeated. If nothing is touched for a while the next thing glows, without words. When all four are coloured the cake comes in and Dino cheers. Tap the mic and Dino comes forward to help.'};
  c.class='Happy School: one teacher, Max, in three classrooms, in different clothes in each. Dino walks to today\'s classroom (the first, in course order, with lessons left: toy shop, then pet corner, then fruit shop); its door has the flashing Go in. Any other door can be touched too. To try any lesson, use "Jump to a lesson" under the demo. Lessons 1–6 (toy shop) run the new flow: hello, meet the two words, touch them, say them in another picture, find them, guess what is hiding (shadows, a box with a hole, a bag, a basket), bye. Dino stays on his chair; he helps only when you tap the mic, and cheers at the end. Lessons 7–15 still run the old flow: three pictures; in each, Max circles a thing and names it, says "Say …!" and listens, then asks where it is while it flashes and you touch it. One action in the middle (Max does it, Dino copies on his chair). Tap the mic and the lesson pauses while Dino helps. All 15 lessons: docs/lessons.md.';
  c.world='Dino’s Room: tap "My backpack" to take things out one by one and hear their stories; "Travel postcards" to see where Dino has been; "Recent news" to hear what happened this week, then answer Dino’s question.';
  $('#caption').textContent=S.page==='home'?c.home:S.page==='class'?c.class:S.page==='world'?c.world:c[S.room||'lobby'];
}
$('#bookLang').addEventListener('change',e=>{S.bookLang=e.target.value;if(bookLang())loadBookAudio(bookLang());if(S.room==='reading'&&BK.i>=0)readPlay()});
document.querySelector('.console').addEventListener('click',async e=>{
  const b=e.target.closest('button');if(!b)return;const seg=b.closest('.seg[data-k]');
  if(b.id==='tagToggle'){const on=stage.classList.toggle('show-tags');b.setAttribute('aria-pressed',on);return}
  if(b.id==='soundToggle'){S.sound=!S.sound;b.setAttribute('aria-pressed',S.sound);b.textContent='Sound: '+(S.sound?'on':'off');if(!S.sound){hush()}if(MUS.a)MUS.a.muted=!S.sound;const tvv=$('#tvV');if(tvv)tvv.muted=!S.sound;return}
  if(!seg)return;const k=seg.dataset.k,v=b.dataset.v;
  if(k==='kidclass'){S.realMic=v==='real';if(!S.realMic)S.kidClass=v;seg.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));return}
  if(k==='page'&&(v==='class'||v==='world')){openSub(v);return}
  if(k==='lesson'){const LS=LESSONS[+v-1],ti=TEACH.findIndex(x=>x.id===LS.room),L=roomLessons(LS.room);if(S.page!=='class')await openSub('class');if(S.page!=='class')return;hush();CL.sel=ti;runLesson(++RUN,TEACH[ti],L,L.indexOf(LS));return}
  if(k==='page'&&S.page!=='home'&&S.page!=='talk'&&v==='home'){closeSub();return}
  if(k==='page'){if(v==='talk'&&S.page!=='talk'){if(S.stage==='egg'){S.stage='kid';applyHome()}enterTalk()}else if(v==='home'&&S.page!=='home'){S.busy=false;exitTalk()}}
  if(k==='stage'){S.stage=v;applyHome();if(v!=='egg')placeForMood(true);if(S.page==='talk'&&!S.room)setD(talkDino,{stage:v,outfit:lobbyOutfit()});}
  if(k==='lang'){setLang(v);return}
  if(k==='spot'){if(v==='auto'){S.wander=!S.wander;if(S.wander)wanderLoop()}else{S.wander=false;if(S.mood==='sleep'||S.mood==='miss'){S.mood='happy';applyHome()}if(S.stage==='egg'){S.stage='kid';applyHome()}if(S.page!=='home'){S.busy=false;await exitTalk()}walkTo(v)}syncConsole()}
  if(k==='room'){if(v==='reset'){S.done={reading:false,tv:false,music:false,game:false};renderStars();renderPlan();return}if(S.stage==='egg'){S.stage='kid';applyHome()}S.busy=false;
    if(v==='isle'||v==='picnic'){if(S.page==='home'){await enterTalk();await wait(300)}else if(S.page!=='talk'){closeSub();await wait(400)}S.busy=false;wFromTalk(v==='picnic'?WISL.findIndex(i=>i.k==='picnic'):null);return}
    goRoom(v,null)}
});

function setMood(v){if(S.stage==='egg'&&v!=='happy'){S.stage='kid'}S.mood=v;applyHome();placeForMood(false);wanderLoop();if(S.page==='talk'&&!S.room){S.busy=false;const t=++RUN;$('#plan').classList.add('hide');buildLobby();greet(t)}}
const picnicShortcut=$('#test-picnic');
let picnicLaunchTimer;
function resetPicnicShortcut(){
  clearTimeout(picnicLaunchTimer);
  picnicShortcut.disabled=false;
  picnicShortcut.querySelector('span').textContent='Test Picnic Island';
}
picnicShortcut.onclick=()=>{
  if(picnicShortcut.disabled)return;
  picnicShortcut.disabled=true;
  picnicShortcut.querySelector('span').textContent='Opening picnic…';
  $('.device').scrollIntoView({block:'start'});
  $('.console [data-v="picnic"]').click();
  picnicLaunchTimer=setTimeout(resetPicnicShortcut,10000);
};
/* ================= BOOT ================= */
try{[...Object.values(ROOMINFO).map(r=>r.img),'assets/v240/live/assets/n/I5.png','assets/v240/live/assets/n/I6.png',...Object.values(DIMG),...Object.values(BGIMG)].forEach(u=>{const i=new Image();i.src=u})}catch(e){}
homeWrap.style.left=SPOTS.home.x+'px';homeWrap.style.top=SPOTS.home.y+'px';
applyHome();walkTo('home',true);wanderLoop();updateCaption();renderStars();syncConsole();if(S.lang!=='zh')setLang(S.lang);
setTimeout(()=>{if(S.page==='home'&&S.wander)walkTo('gym')},1500);
if(new URLSearchParams(location.search).get('picnic')==='1'&&!document.documentElement.classList.contains('app'))picnicShortcut.click();
try {
  const ro = new ResizeObserver(() => fit());
  ro.observe(screenEl);
} catch(e) {}
window.DINO_LIVE_PROTO = {
  refit: () => { fit(); requestAnimationFrame(fit); setTimeout(fit, 80); },
  getState: () => ({
    page: S.page || 'home',
    stage: S.stage || 'kid',
    spot: S.wander ? 'auto' : (S.spot || 'home'),
    room: S.room || '',
    lang: S.lang || 'zh',
    sound: !!S.sound,
    tags: document.documentElement.classList.contains('tags')
  }),
  setPage: (v) => { const b = document.querySelector('.console [data-k="page"] [data-v="'+v+'"]'); if(b) b.click(); },
  setStage: (v) => { const b = document.querySelector('.console [data-k="stage"] [data-v="'+v+'"]'); if(b) b.click(); },
  setSpot: (v) => { const b = document.querySelector('.console [data-k="spot"] [data-v="'+v+'"]'); if(b) b.click(); },
  jumpRoom: (v) => { const b = document.querySelector('.console [data-k="room"] [data-v="'+v+'"]'); if(b) b.click(); },
  setLang: (v) => { const b = document.querySelector('.console [data-k="lang"] [data-v="'+v+'"]'); if(b) b.click(); },
  triggerTimeUp: () => { const b = document.getElementById('timeUp'); if(b) b.click(); },
  triggerWakeUp: () => { const b = document.getElementById('wakeUp'); if(b) b.click(); },
  toggleSound: () => { const b = document.getElementById('soundToggle'); if(b) b.click(); },
  toggleTags: () => { const b = document.getElementById('tagToggle'); if(b) b.click(); },
  openParent: () => { openParent(); },
  syncLiveEntitlement: (isPlus) => {
    S.live = !!isPlus;
    const par = document.getElementById('parent');
    if (par && !par.hidden) openParent();
  },
};
})();

    })(shadowDoc);

    mountedShadow = shadow;
    setTimeout(() => global.DINO_LIVE_PROTO && global.DINO_LIVE_PROTO.refit(), 60);
    setTimeout(() => global.DINO_LIVE_PROTO && global.DINO_LIVE_PROTO.refit(), 260);
    return shadow;
  };
})(window);
