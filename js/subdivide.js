/* ============================================================
   Design Encyclopedia Pro — 细分内容扩充包 (subdivide.js)
   目标：为全部 18 个示例分类补充「更细的主题分支」，重点补齐
        3d / scroll / icon / nav / bg / form / loading 等薄弱分类。
   约定：
   - 示例内部点缀色统一用 var(--c1)/var(--c2)/var(--accent)，
     使示例效果与全站主题色联动；中性色保持灰阶。
   - 结构 {id,cat,name,en,label,tags,desc,principle,html,css,js?}
   - 加载顺序：... plus.js -> subdivide.js -> enhance.js -> app.js
   ============================================================ */
window.DEMOS = window.DEMOS || [];
(function(){
'use strict';
var A='var(--c1)', B='var(--c2)', TXT='var(--txt,#f0f0ee)', DIM='var(--txt-dim,#9a9a96)';
var EASE='cubic-bezier(.22,1,.3,1)';
var D=[];
function add(o){ D.push(o); }

/* ============ 3D 与空间 ============ */
add({id:'t3-flipcard',cat:'3d',name:'3D 翻转卡片',en:'Flip Card',label:'CSS',
  desc:'鼠标悬停时卡片沿 Y 轴翻转，露出背面信息。',
  principle:'backface-visibility 隐藏背面，rotateY(180deg) 切换正反面。',
  tags:['3D','翻转','卡片'],
  html:'<div class="d-flipcard"><div class="fc"><div class="fc-f">Front</div><div class="fc-b">Back</div></div></div>',
  css:'.d-flipcard{perspective:600px}.d-flipcard .fc{width:120px;height:80px;position:relative;transform-style:preserve-3d;transition:transform .7s '+EASE+';cursor:pointer}'+
      '.d-flipcard:hover .fc{transform:rotateY(180deg)}'+
      '.d-flipcard .fc-f,.d-flipcard .fc-b{position:absolute;inset:0;display:grid;place-items:center;border-radius:12px;font-size:13px;font-weight:700;backface-visibility:hidden;border:1px solid '+A+'44}'+
      '.d-flipcard .fc-f{background:'+A+'22;color:'+A+'}.d-flipcard .fc-b{background:'+A+';color:#0b0b0c;transform:rotateY(180deg)}'});

add({id:'t3-tunnel',cat:'3d',name:'透视隧道',en:'Perspective Tunnel',label:'CSS',
  desc:'多层边框向内递进，营造无限纵深的空间感。',
  principle:'多个绝对定位层用 translateZ + scale 递进，配合 perspective。',
  tags:['3D','透视','纵深'],
  html:'<div class="d-tunnel"><i></i><i></i><i></i><i></i><i></i><i></i></div>',
  css:'.d-tunnel{width:150px;height:110px;position:relative;perspective:400px;display:grid;place-items:center}'+
      '.d-tunnel i{position:absolute;width:110px;height:80px;border:1px solid '+A+';border-radius:8px;animation:tun 4s '+EASE+' infinite}'+
      '.d-tunnel i:nth-child(1){animation-delay:0s}.d-tunnel i:nth-child(2){animation-delay:-.66s}.d-tunnel i:nth-child(3){animation-delay:-1.3s}'+
      '.d-tunnel i:nth-child(4){animation-delay:-2s}.d-tunnel i:nth-child(5){animation-delay:-2.66s}.d-tunnel i:nth-child(6){animation-delay:-3.3s}'+
      '@keyframes tun{0%{transform:translateZ(-200px) scale(.4);opacity:0}30%{opacity:.7}100%{transform:translateZ(120px) scale(1.6);opacity:0}}'});

add({id:'t3-tilt',cat:'3d',name:'跟随光标倾斜',en:'Pointer Tilt',label:'JS',
  desc:'卡片随鼠标位置产生 3D 倾斜与高光移动。',
  principle:'根据指针在卡片内的相对坐标计算 rotateX/rotateY 与高光渐变位置。',
  tags:['3D','倾斜','光标'],
  html:'<div class="d-tilt"><div class="tilt-card"><span>TILT ME</span></div></div>',
  css:'.d-tilt{perspective:600px}.d-tilt .tilt-card{width:140px;height:90px;border-radius:14px;display:grid;place-items:center;'+
      'background:linear-gradient(135deg,'+A+'33,'+A+'11);border:1px solid '+A+'55;transform-style:preserve-3d;transition:transform .15s ease,box-shadow .15s ease}'+
      '.d-tilt .tilt-card span{font-size:12px;font-weight:800;letter-spacing:2px;color:'+A+'}',
  js:'const c=el.querySelector(".tilt-card");el.querySelector(".d-tilt").onpointermove=e=>{const r=c.getBoundingClientRect();'+
     'const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;'+
     'c.style.transform=`rotateY(${x*20}deg) rotateX(${-y*20}deg)`;c.style.boxShadow=`${-x*30}px ${y*30}px 40px rgba(0,0,0,.4)`};'+
     'el.querySelector(".d-tilt").onpointerleave=()=>{c.style.transform="";c.style.boxShadow=""};'});

add({id:'t3-text',cat:'3d',name:'3D 立体文字',en:'3D Text',label:'CSS',
  desc:'多层 text-shadow 堆叠出立体浮雕文字。',
  principle:'用递增偏移的 text-shadow 模拟 Z 轴厚度，末端加投影。',
  tags:['3D','文字','浮雕'],
  html:'<div class="d-t3text"><span>DEPTH</span></div>',
  css:'.d-t3text{display:grid;place-items:center}.d-t3text span{font-size:40px;font-weight:900;letter-spacing:4px;color:'+A+';'+
      'text-shadow:1px 1px 0 '+B+',2px 2px 0 '+B+',3px 3px 0 '+B+',4px 4px 0 '+B+',5px 5px 0 '+B+',8px 10px 14px rgba(0,0,0,.5);'+
      'animation:t3t 3s '+EASE+' infinite alternate}@keyframes t3t{to{text-shadow:-1px 1px 0 '+B+',-2px 2px 0 '+B+',-3px 3px 0 '+B+',-4px 4px 0 '+B+',-5px 5px 0 '+B+',-8px 10px 14px rgba(0,0,0,.5)}}'});

/* ============ 滚动动效 ============ */
add({id:'s-cards',cat:'scroll',name:'滚动堆叠卡片',en:'Scroll Stack',label:'JS',
  desc:'滚动容器内的卡片逐张叠加上浮，形成层叠叙事。',
  principle:'监听 scroll，按每张卡片进入视口的进度计算 translateY 与缩放。',
  tags:['滚动','堆叠','叙事'],
  html:'<div class="d-sstack"><div class="ss-view"><div class="ss-card" style="--i:0">01 · Frame</div><div class="ss-card" style="--i:1">02 · Depth</div><div class="ss-card" style="--i:2">03 · Focus</div></div></div>',
  css:'.d-sstack{width:100%;height:150px}.d-sstack .ss-view{height:150px;overflow-y:auto;scroll-snap-type:y mandatory;border-radius:12px;'+
      'border:1px solid #ffffff14;background:#0e0e16;padding:10px;box-sizing:border-box}'+
      '.d-sstack .ss-card{height:60px;margin-bottom:10px;border-radius:10px;display:grid;place-items:center;font-size:12px;font-weight:700;'+
      'color:'+A+';background:'+A+'1c;border:1px solid '+A+'44;scroll-snap-align:center;position:sticky;top:10px}'+
      '.d-sstack .ss-card:nth-child(2){background:'+A+'2c}.d-sstack .ss-card:nth-child(3){background:'+A+'3c}',
  js:'/* 容器自身可滚动，配合 scroll-snap 与 sticky 形成堆叠；无额外 JS */'});

add({id:'s-counter',cat:'scroll',name:'滚动触发计数',en:'Scroll Counter',label:'JS',
  desc:'数字进入视口后从 0 递增到目标值。',
  principle:'IntersectionObserver 触发 + requestAnimationFrame 缓动插值。',
  tags:['滚动','计数','数字'],
  html:'<div class="d-scounter"><div class="sc-num" data-to="1280">0</div><div class="sc-label">Projects delivered</div></div>',
  css:'.d-scounter{text-align:center}.d-scounter .sc-num{font-size:44px;font-weight:800;color:'+A+';font-variant-numeric:tabular-nums}'+
      '.d-scounter .sc-label{font-size:11px;color:'+DIM+';letter-spacing:1px;margin-top:4px}',
  js:'const n=el.querySelector(".sc-num"),to=+n.dataset.to;let start=null;'+
     'function step(t){if(!start)start=t;const p=Math.min(1,(t-start)/1400);n.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(step)}'+
     'const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting&&n.textContent==="0"){requestAnimationFrame(step);io.disconnect()}})},{threshold:.5});io.observe(n);'});

add({id:'s-color',cat:'scroll',name:'滚动改变色彩',en:'Scroll Color Shift',label:'JS',
  desc:'页面滚动进度映射为背景与文字色彩渐变。',
  principle:'把 scrollTop / 可滚动高度 归一化，插值 HSL 色相。',
  tags:['滚动','色彩','进度'],
  html:'<div class="d-scolor"><div class="sc-track"><div class="sc-thumb"></div></div><div class="sc-hint">向下滚动页面试试</div></div>',
  css:'.d-scolor{width:90%;text-align:center}.d-scolor .sc-track{height:8px;border-radius:6px;background:#ffffff14;overflow:hidden}'+
      '.d-scolor .sc-thumb{height:100%;width:10%;border-radius:6px;background:'+A+';transition:width .1s}'+
      '.d-scolor .sc-hint{font-size:11px;color:'+DIM+';margin-top:10px}',
  js:'const th=el.querySelector(".sc-thumb");function upd(){const max=document.documentElement.scrollHeight-innerHeight;'+
     'const p=max>0?Math.min(1,scrollY/max):0;th.style.width=(10+p*90)+"%";document.documentElement.style.setProperty("--scroll-p",p.toFixed(3))}'+
     'addEventListener("scroll",upd,{passive:true});upd();'});

add({id:'s-sticky',cat:'scroll',name:'粘性章节标题',en:'Sticky Section',label:'CSS',
  desc:'长列表滚动时章节标题吸附在顶部，直至下一节顶替。',
  principle:'position:sticky 配合 top 与父容器边界实现自然吸附。',
  tags:['滚动','粘性','标题'],
  html:'<div class="d-ssticky"><div class="sst-view"><section><h4>Chapter A</h4><p>item · item · item</p><p>item · item · item</p></section><section><h4>Chapter B</h4><p>item · item · item</p><p>item · item · item</p></section></div></div>',
  css:'.d-ssticky{width:100%;height:140px}.d-ssticky .sst-view{height:140px;overflow-y:auto;border:1px solid #ffffff14;border-radius:10px;background:#0e0e16;padding:8px;box-sizing:border-box}'+
      '.d-ssticky h4{position:sticky;top:0;margin:0;padding:6px 8px;font-size:11px;color:'+A+';background:'+A+'22;border-radius:6px}'+
      '.d-ssticky p{font-size:10px;color:'+DIM+';padding:10px 8px;margin:0}'});

/* ============ 图标装饰 ============ */
add({id:'i-filltoggle',cat:'icon',name:'线性/填充切换',en:'Stroke ↔ Fill',label:'JS',
  desc:'悬停时图标由线性描边平滑切换为填充。',
  principle:'两套 SVG 图标叠放，通过 opacity 与 scale 交叉过渡。',
  tags:['图标','SVG','切换'],
  html:'<div class="d-ifill"><button class="ib" aria-label="收藏"><svg class="io" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3l2.7 5.5 6 .9-4.3 4.2 1 6-5.4-2.8L6.6 19.6l1-6L3.3 9.4l6-.9L12 3z"/></svg><svg class="if" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l2.7 5.5 6 .9-4.3 4.2 1 6-5.4-2.8L6.6 19.6l1-6L3.3 9.4l6-.9L12 3z"/></svg></button></div>',
  css:'.d-ifill{display:grid;place-items:center}.d-ifill .ib{width:64px;height:64px;border-radius:16px;border:1px solid '+A+'44;background:'+A+'12;color:'+A+';position:relative;display:grid;place-items:center;cursor:pointer}'+
      '.d-ifill svg{position:absolute;width:28px;height:28px;transition:all .35s '+EASE+'}'+
      '.d-ifill .if{opacity:0;transform:scale(.6)}.d-ifill .ib:hover .io{opacity:0;transform:scale(1.4)}.d-ifill .ib:hover .if{opacity:1;transform:scale(1)}'});

add({id:'i-micro',cat:'icon',name:'图标微动效',en:'Icon Micro-motion',label:'CSS',
  desc:'一组图标在悬停时各自做出符合语义的细微动作。',
  principle:'为不同图标定制 transform：放大、旋转、位移、抖动。',
  tags:['图标','微动效','语义'],
  html:'<div class="d-imicro"><span class="mi m-heart">♥</span><span class="mi m-bell">♢</span><span class="mi m-arrow">→</span><span class="mi m-refresh">↻</span></div>',
  css:'.d-imicro{display:flex;gap:18px}.d-imicro .mi{font-size:24px;color:'+A+';cursor:pointer;transition:transform .4s '+EASE+';display:inline-block}'+
      '.d-imicro .m-heart:hover{transform:scale(1.35)}.d-imicro .m-bell:hover{transform:rotate(-18deg) scale(1.1)}'+
      '.d-imicro .m-arrow:hover{transform:translateX(6px)}.d-imicro .m-refresh:hover{transform:rotate(180deg)}'});

add({id:'i-badge',cat:'icon',name:'图标角标',en:'Icon Badge',label:'CSS',
  desc:'图标右上角显示动态通知角标，带呼吸提示。',
  principle:'绝对定位角标 + 伪元素脉冲环动画。',
  tags:['图标','角标','通知'],
  html:'<div class="d-ibadge"><div class="ib-wrap"><span class="ib-ic">✉</span><span class="ib-dot">3</span></div></div>',
  css:'.d-ibadge{display:grid;place-items:center}.d-ibadge .ib-wrap{position:relative;width:54px;height:54px;border-radius:14px;display:grid;place-items:center;'+
      'background:'+A+'18;border:1px solid '+A+'44}.d-ibadge .ib-ic{font-size:24px;color:'+A+'}'+
      '.d-ibadge .ib-dot{position:absolute;top:-6px;right:-6px;min-width:18px;height:18px;padding:0 4px;border-radius:9px;background:'+A+';color:#0b0b0c;font-size:10px;font-weight:800;display:grid;place-items:center}'+
      '.d-ibadge .ib-dot::before{content:"";position:absolute;inset:-3px;border-radius:12px;border:1px solid '+A+';animation:ibp 1.8s ease-out infinite}@keyframes ibp{to{transform:scale(1.5);opacity:0}}'});

add({id:'i-gesture',cat:'icon',name:'手势指示图标',en:'Gesture Icons',label:'CSS',
  desc:'用简笔图标表达滑动、拖拽、捏合等手势操作。',
  principle:'SVG 线条 + 位移箭头组合，传递操作方向暗示。',
  tags:['图标','手势','指引'],
  html:'<div class="d-igest"><div class="gi"><svg viewBox="0 0 48 32" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M8 16h28m-6-5 6 5-6 5"/><circle cx="10" cy="16" r="3"/></svg><span>滑动</span></div><div class="gi"><svg viewBox="0 0 48 32" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M24 6v20m-5-5 5 5 5-5"/><circle cx="24" cy="8" r="3"/></svg><span>拖拽</span></div></div>',
  css:'.d-igest{display:flex;gap:26px}.d-igest .gi{display:flex;flex-direction:column;align-items:center;gap:6px;color:'+A+';font-size:10px}'+
      '.d-igest svg{width:56px;height:38px}.d-igest svg path{animation:gia 2s '+EASE+' infinite}@keyframes gia{0%,100%{opacity:.5}50%{opacity:1}}'});

/* ============ 导航组件 ============ */
add({id:'n-bottom',cat:'nav',name:'底部导航栏',en:'Bottom Nav',label:'JS',
  desc:'移动端底部标签栏，点击切换激活项与图标状态。',
  principle:'激活项高亮 + 上方指示条，flex 均分底部空间。',
  tags:['导航','移动端','标签栏'],
  html:'<div class="d-bottomnav"><div class="bn"><button class="on"><span>⌂</span>Home</button><button><span>⌕</span>Search</button><button><span>♡</span>Saved</button><button><span>◎</span>Me</button></div></div>',
  css:'.d-bottomnav{width:90%}.d-bottomnav .bn{display:flex;border:1px solid #ffffff14;border-radius:14px;background:#101018;overflow:hidden}'+
      '.d-bottomnav .bn button{flex:1;padding:10px 4px;border:0;background:transparent;color:'+DIM+';font-size:9px;display:flex;flex-direction:column;align-items:center;gap:3px;cursor:pointer;transition:color .3s;position:relative}'+
      '.d-bottomnav .bn button span{font-size:18px;line-height:1}.d-bottomnav .bn button.on{color:'+A+'}.d-bottomnav .bn button.on::before{content:"";position:absolute;top:0;width:20px;height:2px;border-radius:2px;background:'+A+'}',
  js:'const bs=[...el.querySelectorAll(".bn button")];bs.forEach(b=>b.onclick=()=>bs.forEach(x=>x.classList.toggle("on",x===b)));'});

add({id:'n-crumb',cat:'nav',name:'面包屑折叠',en:'Breadcrumb Collapse',label:'JS',
  desc:'层级过深时中间路径折叠为省略号，点击展开。',
  principle:'超出阈值时隐藏中间项，用 … 按钮代表被折叠层级。',
  tags:['导航','面包屑','折叠'],
  html:'<div class="d-crumb"><nav class="cr"><a>Home</a><i>/</i><button class="cr-more">…</button><i class="cr-sep">/</i><a>Products</a><i>/</i><a class="cur">Detail</a></nav></div>',
  css:'.d-crumb{width:94%}.d-crumb .cr{display:flex;align-items:center;gap:8px;font-size:11px;color:'+DIM+';flex-wrap:wrap}'+
      '.d-crumb a{color:'+DIM+'}.d-crumb .cur{color:'+A+';font-weight:700}.d-crumb i{font-style:normal;opacity:.5}'+
      '.d-crumb .cr-more{border:1px solid '+A+'44;background:'+A+'14;color:'+A+';border-radius:6px;padding:2px 8px;cursor:pointer;font-size:11px}',
  js:'const m=el.querySelector(".cr-more"),sep=el.querySelector(".cr-sep");m.onclick=()=>{m.style.display="none";sep.style.display="none";'+
     'const a=document.createElement("a");a.textContent="Category";a.style.color="'+A+'";m.parentNode.insertBefore(a,m)};'});

add({id:'n-command',cat:'nav',name:'命令面板',en:'Command Palette',label:'CSS',
  desc:'⌘K 唤起的搜索式导航面板，展示命令列表与快捷键。',
  principle:'输入框 + 分组列表 + kbd 快捷键提示，聚焦态高亮。',
  tags:['导航','命令面板','搜索'],
  html:'<div class="d-cmd"><div class="cmd-in">⌕  Type a command…</div><div class="cmd-list"><div class="cmd-item on"><span>→</span>Go to Dashboard<kbd>⌘ 1</kbd></div><div class="cmd-item"><span>＋</span>New Project<kbd>⌘ N</kbd></div><div class="cmd-item"><span>⚙</span>Preferences<kbd>⌘ ,</kbd></div></div></div>',
  css:'.d-cmd{width:92%;border:1px solid #ffffff18;border-radius:12px;background:#101018;overflow:hidden;box-shadow:0 20px 50px rgba(0,0,0,.4)}'+
      '.d-cmd .cmd-in{padding:10px 12px;font-size:11px;color:'+DIM+';border-bottom:1px solid #ffffff12}'+
      '.d-cmd .cmd-item{display:flex;align-items:center;gap:10px;padding:8px 12px;font-size:11px;color:'+DIM+';cursor:pointer}'+
      '.d-cmd .cmd-item.on{background:'+A+'18;color:'+A+'}.d-cmd .cmd-item kbd{margin-left:auto;font-size:9px;color:'+DIM+';border:1px solid #ffffff1c;border-radius:4px;padding:1px 5px;font-family:monospace}'});

add({id:'n-drawer',cat:'nav',name:'抽屉菜单',en:'Drawer Nav',label:'CSS',
  desc:'从侧边滑出的导航抽屉，含遮罩与列表项。',
  principle:'固定定位面板 translateX(-100%) → 0，配合半透明遮罩。',
  tags:['导航','抽屉','侧滑'],
  html:'<div class="d-drawer"><div class="dw-panel"><div class="dw-hd">MENU</div><a class="on">Overview</a><a>Analytics</a><a>Settings</a></div><div class="dw-mask"></div></div>',
  css:'.d-drawer{width:150px;height:130px;position:relative;overflow:hidden;border:1px solid #ffffff14;border-radius:10px;background:#0e0e16}'+
      '.d-drawer .dw-panel{position:absolute;top:0;left:0;bottom:0;width:110px;background:#17171f;border-right:1px solid #ffffff14;padding:12px;box-sizing:border-box;animation:dwin 3s '+EASE+' infinite}'+
      '.d-drawer .dw-hd{font-size:9px;color:'+DIM+';letter-spacing:2px;margin-bottom:10px}.d-drawer .dw-panel a{display:block;font-size:10px;color:'+DIM+';padding:5px 0}.d-drawer .dw-panel a.on{color:'+A+'}'+
      '.d-drawer .dw-mask{position:absolute;inset:0 0 0 110px;background:rgba(0,0,0,.45)}@keyframes dwin{0%,15%{transform:translateX(-110px)}30%,85%{transform:translateX(0)}100%{transform:translateX(-110px)}}'});

/* ============ 背景纹理 ============ */
add({id:'b-radial',cat:'bg',name:'径向光斑',en:'Radial Glow',label:'CSS',
  desc:'多个柔和径向渐变叠加成流动光斑背景。',
  principle:'多层 radial-gradient 定位不同中心，配合 background-position 动画。',
  tags:['背景','光斑','渐变'],
  html:'<div class="d-radial"></div>',
  css:'.d-radial{width:100%;height:130px;border-radius:12px;background:'+
      'radial-gradient(circle at 20% 30%,'+A+'55,transparent 50%),'+
      'radial-gradient(circle at 80% 70%,'+B+'55,transparent 50%),'+
      'radial-gradient(circle at 50% 50%,'+A+'22,transparent 60%),#0e0e16;'+
      'background-size:200% 200%;animation:radmov 8s ease-in-out infinite}@keyframes radmov{0%,100%{background-position:0 0}50%{background-position:100% 100%}}'});

add({id:'b-scan',cat:'bg',name:'扫描线纹理',en:'Scan Lines',label:'CSS',
  desc:'细密水平扫描线缓慢下移，带轻微发光。',
  principle:'repeating-linear-gradient 生成线纹，background-position-y 滚动。',
  tags:['背景','扫描线','CRT'],
  html:'<div class="d-scan"><span>SIGNAL</span></div>',
  css:'.d-scan{width:100%;height:120px;border-radius:12px;display:grid;place-items:center;overflow:hidden;'+
      'background:repeating-linear-gradient(0deg,transparent 0 3px,'+A+'0e 3px 4px),#0e0e16;background-size:100% 8px;animation:scan 1.2s linear infinite}'+
      '.d-scan span{font-family:monospace;font-size:16px;letter-spacing:6px;color:'+A+';text-shadow:0 0 12px '+A+'}@keyframes scan{to{background-position:0 8px}}'});

add({id:'b-marble',cat:'bg',name:'流体大理石',en:'Marble Flow',label:'CSS',
  desc:'多层模糊色斑交织出柔和的大理石纹理。',
  principle:'radial-gradient 色块 + blur 滤镜混合出有机纹理。',
  tags:['背景','大理石','有机'],
  html:'<div class="d-marble"></div>',
  css:'.d-marble{width:100%;height:130px;border-radius:12px;position:relative;overflow:hidden;background:#0e0e16}'+
      '.d-marble::before,.d-marble::after{content:"";position:absolute;inset:-40%;filter:blur(28px);opacity:.5}'+
      '.d-marble::before{background:radial-gradient(circle at 30% 40%,'+A+',transparent 45%),radial-gradient(circle at 70% 60%,'+B+',transparent 45%);animation:mb 9s ease-in-out infinite alternate}'+
      '.d-marble::after{background:radial-gradient(circle at 60% 30%,'+A+',transparent 40%);animation:mb 11s ease-in-out infinite alternate-reverse}@keyframes mb{to{transform:translate(12%,8%) rotate(20deg)}}'});

add({id:'b-cross',cat:'bg',name:'交叉网格',en:'Cross Hatch',label:'CSS',
  desc:'双向斜线交叉形成细密织物般的纹理底。',
  principle:'两组相反角度的 repeating-linear-gradient 叠加。',
  tags:['背景','网格','纹理'],
  html:'<div class="d-cross"><span>HATCH</span></div>',
  css:'.d-cross{width:100%;height:120px;border-radius:12px;display:grid;place-items:center;'+
      'background:repeating-linear-gradient(45deg,'+A+'12 0 1px,transparent 1px 12px),repeating-linear-gradient(-45deg,'+A+'12 0 1px,transparent 1px 12px),#0e0e16}'+
      '.d-cross span{font-size:13px;font-weight:800;letter-spacing:5px;color:'+A+'}'});

/* ============ 表单控件 ============ */
add({id:'f-strength',cat:'form',name:'密码强度指示',en:'Password Strength',label:'JS',
  desc:'输入密码时按长度与字符种类实时显示强度。',
  principle:'按规则计分映射到弱/中/强三档，驱动进度条颜色与宽度。',
  tags:['表单','密码','校验'],
  html:'<div class="d-strength"><input type="password" placeholder="Enter password"><div class="st-bar"><i></i></div><div class="st-label">Strength</div></div>',
  css:'.d-strength{width:88%}.d-strength input{width:100%;height:40px;border-radius:9px;border:1px solid #ffffff24;background:#12121d;'+
      'color:#fff;padding:0 12px;font-size:12px;outline:none}.d-strength input:focus{border-color:'+A+'}'+
      '.d-strength .st-bar{height:5px;border-radius:4px;background:#ffffff12;margin-top:10px;overflow:hidden}'+
      '.d-strength .st-bar i{display:block;height:100%;width:0;border-radius:4px;transition:all .3s '+EASE+'}'+
      '.d-strength .st-label{font-size:10px;color:'+DIM+';margin-top:6px}',
  js:'const inp=el.querySelector("input"),bar=el.querySelector(".st-bar i"),lb=el.querySelector(".st-label");'+
     'inp.oninput=()=>{const v=inp.value;let sc=0;if(v.length>6)sc++;if(/[A-Z]/.test(v))sc++;if(/[0-9]/.test(v))sc++;if(/[^A-Za-z0-9]/.test(v))sc++;'+
     'const levels=[["Too short",0,"#555"],["Weak",33,"#c2706f"],["Fair",66,"'+A+'"],["Strong",100,"'+A+'"]];'+
     'const L=levels[Math.min(3,sc)];bar.style.width=L[1]+"%";bar.style.background=L[2];lb.textContent="Strength · "+L[0]};'});

add({id:'f-toggle',cat:'form',name:'开关控件',en:'Toggle Switch',label:'JS',
  desc:'点击开关在开/关间切换，滑块弹簧过渡。',
  principle:'checkbox 状态驱动伪元素 translate，圆角背景换色。',
  tags:['表单','开关','状态'],
  html:'<div class="d-toggle"><button class="tg" aria-pressed="false"><span></span></button><span class="tg-txt">Notifications off</span></div>',
  css:'.d-toggle{display:flex;align-items:center;gap:12px}.d-toggle .tg{width:52px;height:30px;border-radius:16px;border:1px solid #ffffff24;'+
      'background:#2a2a33;padding:3px;cursor:pointer;transition:background .35s '+EASE+'}'+
      '.d-toggle .tg span{display:block;width:22px;height:22px;border-radius:50%;background:#888;transition:transform .4s '+EASE+',background .3s}'+
      '.d-toggle .tg.on{background:'+A+'55;border-color:'+A+'}.d-toggle .tg.on span{transform:translateX(22px);background:'+A+'}'+
      '.d-toggle .tg-txt{font-size:11px;color:'+DIM+'}',
  js:'const tg=el.querySelector(".tg"),tx=el.querySelector(".tg-txt");tg.onclick=()=>{const on=tg.classList.toggle("on");'+
     'tg.setAttribute("aria-pressed",on);tx.textContent=on?"Notifications on":"Notifications off"};'});

add({id:'f-chars',cat:'form',name:'字数统计输入',en:'Character Counter',label:'JS',
  desc:'多行输入实时显示字数，接近上限时变色提示。',
  principle:'监听 input 计算长度，按比例驱动计数与环形进度。',
  tags:['表单','输入','计数'],
  html:'<div class="d-chars"><textarea maxlength="120" placeholder="Write something…"></textarea><div class="ch-bar"><span class="ch-count">0 / 120</span><span class="ch-ring"></span></div></div>',
  css:'.d-chars{width:90%}.d-chars textarea{width:100%;height:70px;resize:none;border-radius:9px;border:1px solid #ffffff24;background:#12121d;'+
      'color:#fff;padding:10px;font-size:11px;outline:none;box-sizing:border-box}.d-chars textarea:focus{border-color:'+A+'}'+
      '.d-chars .ch-bar{display:flex;justify-content:space-between;align-items:center;margin-top:8px}.d-chars .ch-count{font-size:10px;color:'+DIM+'}'+
      '.d-chars .ch-ring{width:16px;height:16px;border-radius:50%;background:conic-gradient('+A+' var(--p,0%),#ffffff14 0);mask:radial-gradient(circle,transparent 55%,#000 56%);-webkit-mask:radial-gradient(circle,transparent 55%,#000 56%)}',
  js:'const ta=el.querySelector("textarea"),ct=el.querySelector(".ch-count"),rg=el.querySelector(".ch-ring");'+
     'ta.oninput=()=>{const n=ta.value.length;ct.textContent=n+" / 120";rg.style.setProperty("--p",(n/120*100)+"%");ct.style.color=n>100?"'+A+'":"'+DIM+'"};'});

add({id:'f-seginput',cat:'form',name:'分段输入',en:'Segmented Input',label:'CSS',
  desc:'多个输入框用竖线分隔，形成一体化填写体验。',
  principle:'相邻 input 共享容器边框，focus 时单独高亮当前段。',
  tags:['表单','输入','分段'],
  html:'<div class="d-seginput"><div class="seg"><input maxlength="4" placeholder="AAAA"><i></i><input maxlength="4" placeholder="BBBB"><i></i><input maxlength="4" placeholder="CCCC"></div></div>',
  css:'.d-seginput{width:92%}.d-seginput .seg{display:flex;align-items:center;border:1px solid #ffffff24;border-radius:10px;background:#12121d;padding:4px 8px}'+
      '.d-seginput input{flex:1;min-width:0;border:0;background:transparent;color:'+A+';font-size:12px;text-align:center;outline:none;padding:8px 2px}'+
      '.d-seginput input::placeholder{color:#5a5a68}.d-seginput i{width:1px;height:18px;background:#ffffff1c}.d-seginput input:focus{background:'+A+'12;border-radius:6px}'});

/* ============ 加载状态 ============ */
add({id:'l-shimmer',cat:'loading',name:'骨架闪烁',en:'Shimmer Skeleton',label:'CSS',
  desc:'骨架屏上扫过一道高光，提示内容正在载入。',
  principle:'linear-gradient 高光条配合 background-position 循环移动。',
  tags:['加载','骨架屏','闪烁'],
  html:'<div class="d-shimmer"><div class="sk-line w1"></div><div class="sk-line w2"></div><div class="sk-block"></div></div>',
  css:'.d-shimmer{width:88%}.d-shimmer .sk-line,.d-shimmer .sk-block{border-radius:6px;background:linear-gradient(90deg,#ffffff0e 25%,'+A+'22 50%,#ffffff0e 75%);'+
      'background-size:200% 100%;animation:shim 1.5s linear infinite}.d-shimmer .sk-line{height:12px;margin-bottom:10px}.d-shimmer .w1{width:70%}.d-shimmer .w2{width:45%}'+
      '.d-shimmer .sk-block{height:46px;margin-top:14px}@keyframes shim{to{background-position:-200% 0}}'});

add({id:'l-orbitdots',cat:'loading',name:'轨道圆点',en:'Orbit Dots',label:'CSS',
  desc:'圆点沿椭圆轨道环绕中心旋转。',
  principle:'容器旋转 + 圆点反向旋转，保持圆点自身朝向稳定。',
  tags:['加载','轨道','圆点'],
  html:'<div class="d-odots"><div class="od"><i></i><i></i><i></i><i></i><b></b></div></div>',
  css:'.d-odots{display:grid;place-items:center}.d-odots .od{width:90px;height:90px;position:relative;animation:odr 2s linear infinite}'+
      '.d-odots .od i{position:absolute;width:10px;height:10px;border-radius:50%;background:'+A+';top:0;left:40px;transform-origin:5px 45px}'+
      '.d-odots .od i:nth-child(2){opacity:.75}.d-odots .od i:nth-child(3){opacity:.5}.d-odots .od i:nth-child(4){opacity:.25}'+
      '.d-odots .od b{position:absolute;top:38px;left:38px;width:14px;height:14px;border-radius:50%;background:'+A+'33}'+
      '@keyframes odr{to{transform:rotate(360deg)}}'});

add({id:'l-progress',cat:'loading',name:'分段进度',en:'Segmented Progress',label:'JS',
  desc:'进度由多个小段依次点亮，适合步骤式任务。',
  principle:'定时器按顺序给每段添加激活类，到达末尾后循环。',
  tags:['加载','进度','分段'],
  html:'<div class="d-sprog"><div class="sp-segs"></div><div class="sp-txt">Loading… 0%</div></div>',
  css:'.d-sprog{width:88%}.d-sprog .sp-segs{display:flex;gap:5px}.d-sprog .sp-segs i{flex:1;height:8px;border-radius:4px;background:#ffffff12;transition:background .25s}'+
      '.d-sprog .sp-segs i.on{background:'+A+'}.d-sprog .sp-txt{font-size:10px;color:'+DIM+';margin-top:10px}',
  js:'const segs=el.querySelector(".sp-segs"),txt=el.querySelector(".sp-txt");const N=12;'+
     'segs.innerHTML=Array.from({length:N},()=>"<i></i>").join("");let k=0;'+
     'const t=setInterval(()=>{const items=segs.querySelectorAll("i");items[k]&&items[k].classList.add("on");k++;'+
     'txt.textContent="Loading… "+Math.round(k/N*100)+"%";if(k>=N){clearInterval(t);setTimeout(()=>{items.forEach(x=>x.classList.remove("on"));k=0},600)}},120);'});

add({id:'l-wavebar',cat:'loading',name:'波形均衡器',en:'Waveform Loader',label:'CSS',
  desc:'一组竖条如音频均衡器般起伏跳动。',
  principle:'多个条用不同 animation-delay 与 scaleY 关键帧错峰跳动。',
  tags:['加载','波形','音频'],
  html:'<div class="d-wavebar"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>',
  css:'.d-wavebar{display:flex;align-items:flex-end;gap:5px;height:60px}.d-wavebar i{width:6px;height:100%;border-radius:3px;background:'+A+';'+
      'transform-origin:bottom;animation:wv 1s ease-in-out infinite alternate}'+
      '.d-wavebar i:nth-child(1){animation-delay:-.2s}.d-wavebar i:nth-child(2){animation-delay:-.5s}.d-wavebar i:nth-child(3){animation-delay:-.8s}'+
      '.d-wavebar i:nth-child(4){animation-delay:-.1s}.d-wavebar i:nth-child(5){animation-delay:-.6s}.d-wavebar i:nth-child(6){animation-delay:-.35s}.d-wavebar i:nth-child(7){animation-delay:-.9s}'+
      '@keyframes wv{from{transform:scaleY(.15)}to{transform:scaleY(1)}}'});

/* ============ 字体排印 ============ */
add({id:'f-numtab',cat:'font',name:'等宽数字对齐',en:'Tabular Numbers',label:'CSS',
  desc:'数据列表中数字按等宽对齐，纵向阅读不跳动。',
  principle:'font-variant-numeric: tabular-nums 让每个数字占等宽。',
  tags:['字体','数字','对齐'],
  html:'<div class="d-numtab"><div><span>Item</span><b>Price</b></div><div><span>Alpha</span><b>1,280</b></div><div><span>Beta</span><b>64</b></div><div><span>Gamma</span><b>9,999</b></div></div>',
  css:'.d-numtab{width:88%}.d-numtab>div{display:flex;justify-content:space-between;padding:7px 10px;font-size:11px;color:'+DIM+';border-bottom:1px solid #ffffff10}'+
      '.d-numtab b{font-variant-numeric:tabular-nums;color:'+A+';font-weight:700}.d-numtab div:first-child{color:'+TXT+';font-weight:700}'});

add({id:'s2-f-dropcap',cat:'font',name:'首字下沉',en:'Drop Cap',label:'CSS',
  desc:'段落首字放大下沉，赋予文本杂志般的编辑气质。',
  principle:'::first-letter 设置大字号与浮动。',
  tags:['字体','排版','首字'],
  html:'<div class="d-dropcap"><p>Design is intelligence made visible. Great typography quietly guides the eye, creating rhythm and hierarchy across the page.</p></div>',
  css:'.d-dropcap{width:90%}.d-dropcap p{font-size:11px;line-height:1.7;color:'+DIM+'}.d-dropcap p::first-letter{'+
      'float:left;font-family:Georgia,serif;font-size:46px;line-height:.8;padding:4px 8px 0 0;color:'+A+'}'});

add({id:'f-truncate',cat:'font',name:'多行省略',en:'Line Clamp',label:'CSS',
  desc:'长文本超出指定行数后以省略号收尾。',
  principle:'-webkit-line-clamp 配合 box-orient 与 overflow 实现。',
  tags:['字体','省略','截断'],
  html:'<div class="d-clamp"><p>这是一段很长的说明文字，用来演示当内容超过三行时如何优雅地以省略号结尾，保持卡片高度一致与版面整洁。</p></div>',
  css:'.d-clamp{width:86%}.d-clamp p{font-size:11px;line-height:1.7;color:'+DIM+';display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}'});

/* ============ 文字特效 ============ */
add({id:'e-outline',cat:'textefx',name:'描边镂空字',en:'Outline Text',label:'CSS',
  desc:'文字只保留描边形成镂空效果，悬停时填充。',
  principle:'-webkit-text-stroke 控制描边宽度与颜色，hover 切换填充。',
  tags:['文字特效','描边','镂空'],
  html:'<div class="d-outline"><span>OUTLINE</span></div>',
  css:'.d-outline{display:grid;place-items:center}.d-outline span{font-size:36px;font-weight:900;letter-spacing:3px;color:transparent;'+
      '-webkit-text-stroke:1.5px '+A+';cursor:pointer;transition:all .4s '+EASE+'}.d-outline span:hover{color:'+A+';text-shadow:0 0 24px '+A+'66}'});

add({id:'e-shine',cat:'textefx',name:'扫光文字',en:'Shine Text',label:'CSS',
  desc:'一道高光沿文字横向扫过，营造金属质感。',
  principle:'background-clip:text + 移动渐变背景的位置。',
  tags:['文字特效','扫光','渐变'],
  html:'<div class="d-shine"><span>SHINE</span></div>',
  css:'.d-shine span{font-size:38px;font-weight:900;letter-spacing:4px;background:linear-gradient(110deg,'+DIM+' 20%,'+A+' 45%,#ffffff 50%,'+A+' 55%,'+DIM+' 80%);'+
      'background-size:250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:shn 3s linear infinite}'+
      '@keyframes shn{to{background-position:-250% 0}}'});

add({id:'e-glitch',cat:'textefx',name:'故障文字',en:'Glitch Text',label:'CSS',
  desc:'文字分裂成红蓝色差通道并随机抖动。',
  principle:'伪元素复制文本，用 clip-path 与错位动画模拟信号故障。',
  tags:['文字特效','故障','赛博'],
  html:'<div class="d-glitch"><span data-t="GLITCH">GLITCH</span></div>',
  css:'.d-glitch{display:grid;place-items:center}.d-glitch span{position:relative;font-size:36px;font-weight:900;letter-spacing:4px;color:'+TXT+'}'+
      '.d-glitch span::before,.d-glitch span::after{content:attr(data-t);position:absolute;inset:0;background:#0e0e16;clip-path:inset(0 0 60% 0)}'+
      '.d-glitch span::before{color:'+A+';animation:gl1 2s steps(2) infinite}.d-glitch span::after{color:'+B+';clip-path:inset(60% 0 0 0);animation:gl2 2.3s steps(2) infinite}'+
      '@keyframes gl1{0%,90%{transform:none}92%{transform:translate(-3px,-2px)}96%{transform:translate(3px,1px)}}'+
      '@keyframes gl2{0%,88%{transform:none}90%{transform:translate(3px,2px)}94%{transform:translate(-3px,-1px)}}'});

/* ============ 色彩系统 ============ */
add({id:'c-swatches',cat:'color',name:'色阶色板',en:'Color Scale',label:'CSS',
  desc:'由浅到深的同色系色阶，展示系统化配色。',
  principle:'固定色相，按明度梯度派生 8 级色阶。',
  tags:['色彩','色阶','色板'],
  html:'<div class="d-swatches"><i style="--l:92%"></i><i style="--l:84%"></i><i style="--l:76%"></i><i style="--l:68%"></i><i style="--l:60%"></i><i style="--l:52%"></i><i style="--l:44%"></i><i style="--l:36%"></i></div>',
  css:'.d-swatches{display:flex;gap:4px;width:100%}.d-swatches i{flex:1;height:70px;border-radius:6px;background:color-mix(in srgb,'+A+' var(--l),#101018);'+
      'transition:transform .3s '+EASE+';cursor:pointer}.d-swatches i:hover{transform:translateY(-6px)}'});

add({id:'s2-c-contrast',cat:'color',name:'对比度检查',en:'Contrast Check',label:'CSS',
  desc:'前景与背景并排展示，直观判断文字对比度。',
  principle:'以 WCAG 对比度阈值为参考，演示高/低对比差异。',
  tags:['色彩','对比度','无障碍'],
  html:'<div class="d-contrast"><div class="cc-good">AA 合规 <span>4.5:1</span></div><div class="cc-bad">低对比 <span>2.1:1</span></div></div>',
  css:'.d-contrast{display:flex;gap:10px;width:100%}.d-contrast>div{flex:1;padding:18px 10px;border-radius:10px;font-size:12px;font-weight:700;text-align:center}'+
      '.d-contrast .cc-good{background:'+A+';color:#0b0b0c}.d-contrast .cc-bad{background:'+A+'44;color:'+A+'88}'+
      '.d-contrast span{display:block;font-size:9px;font-weight:500;margin-top:6px;opacity:.8}'});

/* ============ 缓动曲线 ============ */
add({id:'e-easing',cat:'easing',name:'缓动曲线对比',en:'Easing Compare',label:'CSS',
  desc:'同一位移下不同缓动曲线的运动差异。',
  principle:'linear / ease / 自定义贝塞尔 三条轨道并排运行。',
  tags:['缓动','曲线','对比'],
  html:'<div class="d-easing"><div class="er"><span>linear</span><i class="l1"></i></div><div class="er"><span>ease-out</span><i class="l2"></i></div><div class="er"><span>spring</span><i class="l3"></i></div></div>',
  css:'.d-easing{width:92%}.d-easing .er{display:flex;align-items:center;gap:10px;margin-bottom:12px}.d-easing .er span{font-size:10px;color:'+DIM+';width:60px}'+
      '.d-easing .er i{width:14px;height:14px;border-radius:4px;background:'+A+';animation:erm 2.4s ease-in-out infinite}'+
      '.d-easing .l2{animation-timing-function:cubic-bezier(.22,1,.3,1)}.d-easing .l3{animation-timing-function:cubic-bezier(.34,1.56,.64,1)}'+
      '@keyframes erm{0%,10%{transform:translateX(0)}50%,60%{transform:translateX(150px)}100%{transform:translateX(0)}}'});

add({id:'s2-e-stagger',cat:'easing',name:'错峰入场',en:'Stagger In',label:'CSS',
  desc:'列表项依次错峰上浮入场，形成节奏感。',
  principle:'为每个子项设置递增的 animation-delay。',
  tags:['缓动','错峰','编排'],
  html:'<div class="d-stagger"><i></i><i></i><i></i><i></i><i></i><i></i></div>',
  css:'.d-stagger{display:flex;gap:8px}.d-stagger i{width:12px;height:34px;border-radius:6px;background:'+A+';animation:stg 2.4s '+EASE+' infinite}'+
      '.d-stagger i:nth-child(1){animation-delay:0s}.d-stagger i:nth-child(2){animation-delay:.1s}.d-stagger i:nth-child(3){animation-delay:.2s}'+
      '.d-stagger i:nth-child(4){animation-delay:.3s}.d-stagger i:nth-child(5){animation-delay:.4s}.d-stagger i:nth-child(6){animation-delay:.5s}'+
      '@keyframes stg{0%,70%,100%{transform:translateY(0);opacity:.3}15%,55%{transform:translateY(-16px);opacity:1}}'});

/* ============ 微交互 ============ */
add({id:'m-like',cat:'micro',name:'点赞爆发',en:'Like Burst',label:'CSS',
  desc:'点赞时心形放大并向外迸发粒子。',
  principle:'伪元素粒子沿不同角度位移淡出，主图标弹性缩放。',
  tags:['微交互','点赞','粒子'],
  html:'<div class="d-like"><button class="lk">♥<i></i><i></i><i></i><i></i><i></i><i></i></button></div>',
  css:'.d-like{display:grid;place-items:center}.d-like .lk{border:0;background:transparent;font-size:36px;color:'+A+';cursor:pointer;position:relative;padding:10px}'+
      '.d-like .lk:hover{animation:lkb .5s '+EASE+'}@keyframes lkb{40%{transform:scale(1.4)}70%{transform:scale(.9)}}'+
      '.d-like .lk i{position:absolute;top:50%;left:50%;width:5px;height:5px;border-radius:50%;background:'+A+';opacity:0}'+
      '.d-like .lk:hover i{animation:lkp .6s ease-out}.d-like .lk i:nth-child(2){--a:0deg}.d-like .lk i:nth-child(3){--a:60deg}.d-like .lk i:nth-child(4){--a:120deg}'+
      '.d-like .lk i:nth-child(5){--a:180deg}.d-like .lk i:nth-child(6){--a:240deg}.d-like .lk i:nth-child(7){--a:300deg}'+
      '@keyframes lkp{0%{opacity:1;transform:rotate(var(--a)) translateX(10px)}100%{opacity:0;transform:rotate(var(--a)) translateX(30px)}}'});

add({id:'s2-m-ripple',cat:'micro',name:'点击涟漪',en:'Ripple',label:'JS',
  desc:'点击按钮时从触点扩散一圈涟漪。',
  principle:'记录点击坐标，动态插入 span 并播放放大淡出动画。',
  tags:['微交互','涟漪','反馈'],
  html:'<div class="d-ripple"><button class="rp">Click me</button></div>',
  css:'.d-ripple .rp{position:relative;overflow:hidden;padding:12px 24px;border:1px solid '+A+'55;border-radius:10px;background:'+A+'14;color:'+A+';font-size:12px;font-weight:700;cursor:pointer}'+
      '.d-ripple .rp span{position:absolute;border-radius:50%;background:'+A+'66;transform:translate(-50%,-50%) scale(0);animation:rp .6s ease-out;pointer-events:none}'+
      '@keyframes rp{to{transform:translate(-50%,-50%) scale(1);opacity:0}}',
  js:'const b=el.querySelector(".rp");b.onclick=e=>{const r=b.getBoundingClientRect(),s=document.createElement("span");'+
     'const d=Math.max(r.width,r.height)*2;s.style.width=s.style.height=d+"px";s.style.left=(e.clientX-r.left)+"px";s.style.top=(e.clientY-r.top)+"px";'+
     'b.appendChild(s);setTimeout(()=>s.remove(),600)};'});

/* ============ 反馈组件 ============ */
add({id:'fb-banner',cat:'feedback',name:'顶部通知横幅',en:'Alert Banner',label:'CSS',
  desc:'页面顶部滑入的通知横幅，含图标与关闭按钮。',
  principle:'translateY(-100%) → 0 入场，flex 布局图标/文案/操作。',
  tags:['反馈','通知','横幅'],
  html:'<div class="d-banner"><div class="ab"><span class="abi">i</span><span class="abt">Your trial ends in 3 days.</span><button class="abx">✕</button></div></div>',
  css:'.d-banner{width:94%}.d-banner .ab{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:10px;background:'+A+'18;border:1px solid '+A+'44;animation:abin .6s '+EASE+'}'+
      '.d-banner .abi{width:18px;height:18px;border-radius:50%;display:grid;place-items:center;background:'+A+';color:#0b0b0c;font-size:11px;font-weight:800;flex:none}'+
      '.d-banner .abt{font-size:11px;color:'+A+';flex:1}.d-banner .abx{border:0;background:transparent;color:'+A+';cursor:pointer;font-size:12px}'+
      '@keyframes abin{from{transform:translateY(-16px);opacity:0}}'});

add({id:'fb-confirm',cat:'feedback',name:'确认对话框',en:'Confirm Dialog',label:'CSS',
  desc:'居中确认弹窗，主次按钮层级清晰。',
  principle:'遮罩 + 缩放淡入弹窗，主动作使用主题色强调。',
  tags:['反馈','弹窗','确认'],
  html:'<div class="d-confirm"><div class="cf"><b>Discard changes?</b><p>This action cannot be undone.</p><div class="cf-btns"><button class="ghost">Cancel</button><button class="primary">Discard</button></div></div></div>',
  css:'.d-confirm{width:100%;height:150px;background:linear-gradient(rgba(0,0,0,.4),rgba(0,0,0,.4));border-radius:12px;display:grid;place-items:center}'+
      '.d-confirm .cf{width:180px;padding:16px;border-radius:12px;background:#1a1a22;border:1px solid #ffffff18;animation:cfin .4s '+EASE+'}'+
      '.d-confirm .cf b{font-size:12px;color:'+TXT+'}.d-confirm .cf p{font-size:10px;color:'+DIM+';margin:6px 0 12px}'+
      '.d-confirm .cf-btns{display:flex;gap:8px;justify-content:flex-end}.d-confirm .cf-btns button{padding:6px 12px;border-radius:7px;font-size:10px;cursor:pointer}'+
      '.d-confirm .ghost{border:1px solid #ffffff24;background:transparent;color:'+DIM+'}.d-confirm .primary{border:0;background:'+A+';color:#0b0b0c;font-weight:700}'+
      '@keyframes cfin{from{transform:scale(.9);opacity:0}}'});

/* ============ 卡片容器 ============ */
add({id:'s2-cd-stat',cat:'card',name:'数据指标卡',en:'Stat Card',label:'CSS',
  desc:'展示关键指标的卡片，含趋势标识。',
  principle:'大号数字 + 小标签 + 趋势色，信息层级分明。',
  tags:['卡片','数据','指标'],
  html:'<div class="d-stat"><div class="st"><span class="st-l">REVENUE</span><b class="st-n">$48,290</b><span class="st-t">↗ 12.4%</span></div></div>',
  css:'.d-stat{width:90%}.d-stat .st{padding:16px;border-radius:14px;background:'+A+'10;border:1px solid '+A+'33;display:flex;flex-direction:column;gap:6px}'+
      '.d-stat .st-l{font-size:9px;letter-spacing:2px;color:'+DIM+'}.d-stat .st-n{font-size:26px;font-weight:800;color:'+TXT+';font-variant-numeric:tabular-nums}'+
      '.d-stat .st-t{font-size:11px;color:'+A+';font-weight:700}'});

add({id:'s2-cd-bento',cat:'card',name:'Bento 布局卡',en:'Bento Card',label:'CSS',
  desc:'不同尺寸卡片拼成紧凑的便当盒布局。',
  principle:'CSS Grid 配合 grid-area 让卡片占据不同格子。',
  tags:['卡片','Bento','栅格'],
  html:'<div class="d-bento"><div class="bc a">Hero</div><div class="bc b">02</div><div class="bc c">03</div><div class="bc d">04</div></div>',
  css:'.d-bento{width:92%;display:grid;grid-template-columns:2fr 1fr;grid-template-rows:1fr 1fr;gap:8px;height:130px}'+
      '.d-bento .bc{border-radius:10px;display:grid;place-items:center;font-size:11px;font-weight:700;color:'+A+';background:'+A+'14;border:1px solid '+A+'33}'+
      '.d-bento .a{grid-row:span 2;background:'+A+'22;font-size:14px}'});

/* ============ 数据可视化 ============ */
add({id:'v-bars',cat:'dataviz',name:'动态柱状图',en:'Animated Bars',label:'CSS',
  desc:'柱状图从底部生长，高度对应数据值。',
  principle:'scaleY 从 0 到 1，transform-origin 设在底部。',
  tags:['数据可视化','柱状图','动画'],
  html:'<div class="d-vbars"><i style="--h:40%"></i><i style="--h:70%"></i><i style="--h:55%"></i><i style="--h:90%"></i><i style="--h:65%"></i><i style="--h:80%"></i></div>',
  css:'.d-vbars{display:flex;align-items:flex-end;gap:8px;height:110px;width:90%}.d-vbars i{flex:1;height:var(--h);border-radius:5px 5px 0 0;'+
      'background:linear-gradient('+A+','+A+'55);transform-origin:bottom;animation:vb 1.2s '+EASE+' backwards}'+
      '.d-vbars i:nth-child(2){animation-delay:.1s}.d-vbars i:nth-child(3){animation-delay:.2s}.d-vbars i:nth-child(4){animation-delay:.3s}'+
      '.d-vbars i:nth-child(5){animation-delay:.4s}.d-vbars i:nth-child(6){animation-delay:.5s}@keyframes vb{from{transform:scaleY(0)}}'});

add({id:'v-line',cat:'dataviz',name:'折线绘制',en:'Line Draw',label:'CSS',
  desc:'折线图沿路径逐段绘制出来。',
  principle:'stroke-dasharray/dashoffset 配合动画揭示路径。',
  tags:['数据可视化','折线','SVG'],
  html:'<div class="d-vline"><svg viewBox="0 0 200 90" fill="none"><path class="grid" d="M0 30H200M0 60H200" stroke="#ffffff10"/><path class="line" d="M5 75 L45 50 L85 62 L125 25 L165 40 L195 15" stroke="'+A+'" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div>',
  css:'.d-vline{width:92%}.d-vline svg{width:100%;height:90px}.d-vline .line{stroke-dasharray:300;stroke-dashoffset:300;animation:vl 2.5s '+EASE+' forwards}'+
      '@keyframes vl{to{stroke-dashoffset:0}}'});

/* ============ 布局系统 ============ */
add({id:'y-masonry',cat:'layout',name:'瀑布流布局',en:'Masonry',label:'CSS',
  desc:'不等高卡片以瀑布流方式紧密排列。',
  principle:'CSS columns 让内容按列自动填充。',
  tags:['布局','瀑布流','columns'],
  html:'<div class="d-masonry"><i style="--h:50px">A</i><i style="--h:80px">B</i><i style="--h:60px">C</i><i style="--h:90px">D</i><i style="--h:45px">E</i><i style="--h:70px">F</i></div>',
  css:'.d-masonry{width:92%;columns:3;column-gap:8px}.d-masonry i{display:grid;place-items:center;height:var(--h);margin-bottom:8px;border-radius:8px;'+
      'break-inside:avoid;font-size:11px;font-weight:700;color:'+A+';background:'+A+'14;border:1px solid '+A+'33}'});

add({id:'y-split',cat:'layout',name:'分屏对照',en:'Split View',label:'CSS',
  desc:'左右分屏展示对比内容，中间可拖动分隔线。',
  principle:'两栏 flex 均分，分隔线作为视觉与交互边界。',
  tags:['布局','分屏','对比'],
  html:'<div class="d-split"><div class="sp-l">Before</div><span class="sp-line"></span><div class="sp-r">After</div></div>',
  css:'.d-split{width:94%;height:100px;display:flex;border-radius:10px;overflow:hidden;border:1px solid #ffffff14;position:relative}'+
      '.d-split .sp-l,.d-split .sp-r{flex:1;display:grid;place-items:center;font-size:11px;font-weight:700}'+
      '.d-split .sp-l{background:#ffffff08;color:'+DIM+'}.d-split .sp-r{background:'+A+'1c;color:'+A+'}'+
      '.d-split .sp-line{width:2px;background:'+A+';z-index:2}'});

/* ============ 创意特效 ============ */
add({id:'x-noise',cat:'fx',name:'噪点颗粒',en:'Noise Grain',label:'CSS',
  desc:'画面叠加细密动态噪点，营造胶片质感。',
  principle:'SVG feTurbulence 生成噪声，作为半透明覆盖层。',
  tags:['创意特效','噪点','胶片'],
  html:'<div class="d-noise"><span>ANALOG</span><svg width="0" height="0"><filter id="nse"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3"/></filter></svg><i class="grain"></i></div>',
  css:'.d-noise{width:100%;height:110px;border-radius:12px;display:grid;place-items:center;position:relative;overflow:hidden;background:'+A+'12}'+
      '.d-noise span{font-size:20px;font-weight:900;letter-spacing:6px;color:'+A+'}'+
      '.d-noise .grain{position:absolute;inset:-50%;background:#fff;filter:url(#nse);opacity:.07;animation:gr 0.4s steps(4) infinite;pointer-events:none}'+
      '@keyframes gr{0%{transform:translate(0,0)}25%{transform:translate(-3%,2%)}50%{transform:translate(2%,-3%)}75%{transform:translate(-2%,-2%)}}'});

add({id:'x-marquee',cat:'fx',name:'无缝跑马灯',en:'Marquee',label:'CSS',
  desc:'文字横向无缝滚动，循环往复。',
  principle:'两组相同内容并排，整体平移 -50% 实现无缝衔接。',
  tags:['创意特效','跑马灯','滚动'],
  html:'<div class="d-marquee"><div class="mq"><span>DESIGN ✦ SYSTEM ✦ MOTION ✦&nbsp;</span><span>DESIGN ✦ SYSTEM ✦ MOTION ✦&nbsp;</span></div></div>',
  css:'.d-marquee{width:100%;overflow:hidden;border-top:1px solid #ffffff14;border-bottom:1px solid #ffffff14;padding:10px 0}'+
      '.d-marquee .mq{display:flex;width:max-content;animation:mq 12s linear infinite}.d-marquee span{font-size:14px;font-weight:800;letter-spacing:3px;color:'+A+'}'+
      '@keyframes mq{to{transform:translateX(-50%)}}'});

/* ============ 设计规则 ============ */
add({id:'s2-r-spacing',cat:'rules',name:'间距节奏',en:'Spacing Scale',label:'CSS',
  desc:'展示基于 8pt 网格的标准间距阶梯。',
  principle:'间距按 4/8/16/24/32/48 递进，建立可预测的节奏。',
  tags:['设计规则','间距','网格'],
  html:'<div class="d-spacing"><div><i style="--w:4px"></i><span>4</span></div><div><i style="--w:8px"></i><span>8</span></div><div><i style="--w:16px"></i><span>16</span></div><div><i style="--w:24px"></i><span>24</span></div><div><i style="--w:32px"></i><span>32</span></div><div><i style="--w:48px"></i><span>48</span></div></div>',
  css:'.d-spacing{width:94%;display:flex;flex-direction:column;gap:8px}.d-spacing>div{display:flex;align-items:center;gap:10px}'+
      '.d-spacing i{width:var(--w);height:10px;border-radius:3px;background:'+A+'}.d-spacing span{font-size:10px;color:'+DIM+'}'});

add({id:'s2-r-radius',cat:'rules',name:'圆角层级',en:'Radius Scale',label:'CSS',
  desc:'从锐利到全圆的圆角层级，对应不同组件。',
  principle:'圆角大小与元素尺度、语义层级关联。',
  tags:['设计规则','圆角','层级'],
  html:'<div class="d-radius"><i style="--r:2px">2</i><i style="--r:6px">6</i><i style="--r:12px">12</i><i style="--r:20px">20</i><i style="--r:50%">∞</i></div>',
  css:'.d-radius{display:flex;gap:10px}.d-radius i{width:46px;height:46px;border-radius:var(--r);display:grid;place-items:center;font-style:normal;'+
      'font-size:11px;font-weight:700;color:'+A+';background:'+A+'14;border:1px solid '+A+'33}'});

/* ============ 背景分类 · 高级交互背景（参考 AI Canvas / canvasui / landdding 手法） ============ */
add({id:'b-noisebg',cat:'bg',name:'交互颗粒场',en:'Interactive Grain',label:'JS',
  desc:'随机散点背景，鼠标靠近时噪点被柔和照亮并浮现邻近连线。源自 AI Canvas 的 NoiseBg 组件。',
  principle:'Canvas 绘制散点；鼠标距离经高斯衰减映射到亮度，邻近点（<35px）按亮度画细线。',
  tags:['背景','噪点','交互','Canvas'],
  html:'<div class="d-noisebg"><canvas></canvas><span class="nb-hint">HOVER TO ILLUMINATE</span></div>',
  css:'.d-noisebg{position:relative;width:100%;height:150px;border-radius:14px;overflow:hidden;background:#101014;'+
      'background:radial-gradient(ellipse at 50% 40%,'+A+'0e,#101014 70%)}'+
      '.d-noisebg canvas{position:absolute;inset:0;width:100%;height:100%;display:block}'+
      '.d-noisebg .nb-hint{position:absolute;inset:0;display:grid;place-items:center;font-family:monospace;font-size:9px;'+
      'letter-spacing:3px;color:'+A+'66;pointer-events:none}',
  js:'const wrap=el.querySelector(".d-noisebg"),cv=wrap.querySelector("canvas"),cx=cv.getContext("2d");'+
     'let dots=[],pairs=[],mx=-9999,my=-9999,cw=0,ch=0,raf=0;'+
     'const RD=200,ND=35,MAX=700;'+
     'function build(){const dpr=devicePixelRatio||1,r=wrap.getBoundingClientRect();cw=r.width;ch=r.height;'+
     'cv.width=Math.round(cw*dpr);cv.height=Math.round(ch*dpr);cx.setTransform(dpr,0,0,dpr,0,0);'+
     'const n=Math.min(Math.round(cw*ch/240),MAX);dots=Array.from({length:n},()=>({x:Math.random()*cw,y:Math.random()*ch,b:0}));'+
     'const nd2=ND*ND;pairs=[];for(let i=0;i<dots.length;i++)for(let j=i+1;j<dots.length;j++){'+
     'const dx=dots[i].x-dots[j].x,dy=dots[i].y-dots[j].y;if(dx*dx+dy*dy<nd2)pairs.push([dots[i],dots[j]])}}'+
     'function frame(){cx.clearRect(0,0,cw,ch);const r2=RD*RD;const rgb=getComputedStyle(wrap).getPropertyValue("--c1").trim()||"#e8985a";'+
     'const col=hexRGB(rgb);for(const d of dots){const dx=d.x-mx,dy=d.y-my,d2=dx*dx+dy*dy;'+
     'const tgt=d2<r2?Math.exp(-d2/(r2*.25)):0;d.b+=(tgt>d.b?.16:.07)*(tgt-d.b);if(d.b<.004)d.b=0;'+
     'const a=(.16+.5*d.b).toFixed(2),sz=.8+d.b*.7;cx.fillStyle=`rgba(${col},${a})`;cx.fillRect(d.x-sz/2,d.y-sz/2,sz,sz)}'+
     'for(const [p,q] of pairs){if(p.b<.05||q.b<.05)continue;cx.strokeStyle=`rgba(${col},${(Math.min(p.b,q.b)*.18).toFixed(2)})`;'+
     'cx.lineWidth=.5;cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(q.x,q.y);cx.stroke()}raf=requestAnimationFrame(frame)}'+
     'function hexRGB(h){h=h.replace("#","");if(h.length===3)h=h.split("").map(c=>c+c).join("");'+
     'const v=[parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)];return isNaN(v[0])?"143,217,196":v.join(",")}'+
     'wrap.onpointermove=e=>{const r=wrap.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top};'+
     'wrap.onpointerleave=()=>{mx=-9999;my=-9999};build();frame();'+
     'const ro=new ResizeObserver(build);ro.observe(wrap);'});

add({id:'b-spotlight',cat:'bg',name:'聚光追踪',en:'Spotlight Follow',label:'JS',
  desc:'深色背景上跟随鼠标的柔和光晕，营造聚焦感（落地页常见手法）。',
  principle:'radial-gradient 中心坐标绑定指针位置，形成跟随的柔光。',
  tags:['背景','光晕','鼠标'],
  html:'<div class="d-spot"><span>MOVE CURSOR</span></div>',
  css:'.d-spot{position:relative;width:100%;height:140px;border-radius:14px;overflow:hidden;background:#0d0d14;'+
      'background-image:radial-gradient(320px circle at var(--mx,50%) var(--my,50%),'+A+'2e,transparent 65%);display:grid;place-items:center}'+
      '.d-spot span{font-family:monospace;font-size:10px;letter-spacing:3px;color:'+A+'88;pointer-events:none}',
  js:'const b=el.querySelector(".d-spot");b.onpointermove=e=>{const r=b.getBoundingClientRect();'+
     'b.style.setProperty("--mx",(e.clientX-r.left)+"px");b.style.setProperty("--my",(e.clientY-r.top)+"px")};'+
     'b.onpointerleave=()=>{b.style.setProperty("--mx","50%");b.style.setProperty("--my","50%")};'});

add({id:'b-beams',cat:'bg',name:'极光光束',en:'Aurora Beams',label:'CSS',
  desc:'数道柔光斜向扫过并缓慢漂移，形成高级落地页氛围背景。',
  principle:'多条旋转的线性渐变光带 + blur + 错峰动画。',
  tags:['背景','光束','极光'],
  html:'<div class="d-beams"><i></i><i></i><i></i><i></i></div>',
  css:'.d-beams{position:relative;width:100%;height:140px;border-radius:14px;overflow:hidden;background:#09090f}'+
      '.d-beams i{position:absolute;top:-60%;left:-30%;width:160%;height:220%;transform-origin:50% 50%;filter:blur(26px);opacity:.5;'+
      'background:linear-gradient(180deg,transparent,'+A+'66,transparent);animation:bm 7s '+EASE+' infinite alternate}'+
      '.d-beams i:nth-child(1){transform:rotate(18deg);animation-delay:0s}.d-beams i:nth-child(2){transform:rotate(34deg);animation-delay:-1.7s;opacity:.35}'+
      '.d-beams i:nth-child(3){transform:rotate(-22deg);animation-delay:-3.4s;opacity:.4}.d-beams i:nth-child(4){transform:rotate(-40deg);animation-delay:-5s;opacity:.28}'+
      '@keyframes bm{from{translate:0 -8%}to{translate:0 8%}}'});

add({id:'b-dotsfield',cat:'bg',name:'光点矩阵',en:'Dot Matrix',label:'CSS',
  desc:'规则点阵中部分光点依次呼吸点亮，像数据流过。',
  principle:'重复渐变生成点阵，叠加若干错峰闪烁的亮点层。',
  tags:['背景','点阵','呼吸'],
  html:'<div class="d-dotsfield"><i class="a"></i><i class="b"></i></div>',
  css:'.d-dotsfield{position:relative;width:100%;height:140px;border-radius:14px;overflow:hidden;background:#0d0d14;'+
      'background-image:radial-gradient(circle,'+A+'33 1.2px,transparent 1.6px);background-size:16px 16px}'+
      '.d-dotsfield i{position:absolute;inset:0;background-image:radial-gradient(circle,'+A+' 2px,transparent 2.5px);'+
      'background-size:16px 16px;opacity:.8;animation:df 4s ease-in-out infinite}'+
      '.d-dotsfield .a{animation-delay:0s}.d-dotsfield .b{background-size:32px 32px;animation-delay:-2s;opacity:.5}'+
      '@keyframes df{0%,100%{opacity:0}50%{opacity:.9}}'});

window.DEMOS = window.DEMOS.concat(D);

/* ============ 细分知识词条：为各知识分类补充更细的概念 ============ */
window.KB = window.KB || [];
var K = [
  /* UX 定律 */
  {id:'s2-goalgradient',cat:'uxlaw',term:'目标梯度效应',en:'Goal Gradient Effect',
   def:'越接近目标，用户行动越积极——进度条能显著提升完成率。',
   detail:'源自行为心理学的目标梯度现象：离终点越近，动机越强。进度指示让"剩余距离"可见，从而激活加速心理；但虚假进度会破坏信任。',
   use:'表单/向导顶部显示完成百分比；接近末尾时给予"仅剩 2 步"提示；进度须真实反映状态。',
   tags:['动机','进度','行为']},
  {id:'s2-endowment',cat:'uxlaw',term:'宜家效应',en:'IKEA Effect',
   def:'用户对亲手参与创作的产品赋予更高价值。',
   detail:'当用户投入劳动（自定义、配置、组装），会产生更强的拥有感与偏好。设计中适度让用户参与，可提升粘性与满意度，但投入须有意义而非增加负担。',
   use:'允许自定义主题/布局；配置向导让用户做有意义的选择；共创工具强调用户贡献。',
   tags:['参与感','拥有感','自定义']},
  {id:'s2-peakrule',cat:'uxlaw',term:'损失厌恶',en:'Loss Aversion',
   def:'人们对损失的敏感约为同等收益的两倍。',
   detail:'卡尼曼前景理论的核心：失去 100 元的痛苦大于得到 100 元的快乐。设计中应强调"避免失去"而非仅描述"获得"，但须真实、不制造焦虑。',
   use:'用"避免错过"代替"立即获得"；试用期结束前提醒将失去的功能；谨慎使用以免操纵用户。',
   tags:['行为经济','风险','措辞']},
  /* 格式塔 */
  {id:'s2-commonregion',cat:'gestalt',term:'共同区域原则',en:'Common Region',
   def:'处于同一封闭区域内的元素被视为一组。',
   detail:'即便元素间距离较远，只要被同一边框或背景区域包围，就会被感知为整体。这是卡片式设计能建立分组的底层原理。',
   use:'用卡片边框包裹相关字段；用背景色块区分模块；避免跨区域的元素产生歧义。',
   tags:['分组','边界','卡片']},
  {id:'s2-continuation',cat:'gestalt',term:'连续性原则',en:'Good Continuation',
   def:'视觉倾向于沿平滑路径而非突变方向解读元素排列。',
   detail:'人眼会沿着线条、曲线或隐含方向自然延伸，打断这种连续会造成视觉阻断。对齐与流动线能引导阅读顺序。',
   use:'时间轴/流程线保持连贯；对齐建立隐性引导线；避免无意义的方向突变。',
   tags:['连续','对齐','引导']},
  /* 字体术语 */
  {id:'s2-xheight',cat:'typo',term:'x 高度',en:'X-Height',
   def:'小写字母 x 的高度，是衡量字体视觉大小的关键指标。',
   detail:'x 高度越大，字体在小字号下越易读。不同字体即使字号相同，因 x 高度差异，视觉大小也截然不同，配对字体时需统一 x 高度。',
   use:'正文选 x 高度较大的字体；换字体时按 x 高度而非字号校准；小字号优先高 x 高度。',
   tags:['字体','可读性','字阶']},
  {id:'s2-tracking',cat:'typo',term:'字距微调',en:'Tracking / Kerning',
   def:'Tracking 调整整体字间距，Kerning 调整特定字符对间距。',
   detail:'大标题常需收紧字距（-1% ~ -3%）以显紧凑，全大写文本则需放宽字距提升辨识。字距微调是精细排版的核心手感。',
   use:'大字号标题收紧字距；全大写标签加 letter-spacing；检查 AV、To 等字符对。',
   tags:['字距','排版','细节']},
  /* 色彩术语 */
  {id:'s2-chroma',cat:'color',term:'彩度',en:'Chroma / Saturation',
   def:'色彩的鲜艳程度，彩度越高越纯、越低越接近灰。',
   detail:'克制的设计通常降低大面积色彩的彩度，仅在关键处保留高彩度作为焦点。降低彩度能减少视觉疲劳，提升高级感。',
   use:'背景用低彩度中性色；CTA 保持较高彩度形成焦点；避免大面积高饱和撞色。',
   tags:['色彩','彩度','克制']},
  {id:'s2-tintshade',cat:'color',term:'色调与色荫',en:'Tint & Shade',
   def:'Tint 是颜色加白变浅，Shade 是加黑变深，Tone 是加灰降彩。',
   detail:'由基色派生色阶的系统方法：加白得到浅色阶（适合背景/hover），加黑得到深色阶（适合文字/按压），加灰得到柔和中间调。',
   use:'用基色派生 8 级色阶；浅色阶做背景、深色阶做正文；保持色相统一。',
   tags:['色阶','派生','系统']},
  /* 布局构成 */
  {id:'s2-whitespace',cat:'layout',term:'负空间',en:'Negative Space',
   def:'元素之间的空白区域，是主动设计的呼吸感而非"没内容"。',
   detail:'负空间决定信息密度与层次。充足留白能突出主体、降低认知负荷；留白不足会让界面显得拥挤廉价。留白也是一种设计元素。',
   use:'标题周围预留呼吸区；卡片内边距统一；用留白而非分割线区分层级。',
   tags:['留白','呼吸感','层次']},
  {id:'s2-proximity',cat:'layout',term:'亲密性',en:'Proximity',
   def:'相关信息应该彼此靠近，无关信息应该拉开距离。',
   detail:'距离是最强的分组线索。通过间距差异建立视觉分组，比边框和背景更轻量。间距层级应成体系（如 4/8/16/32）。',
   use:'标签紧邻其输入框；相关字段成组；组间距大于组内间距。',
   tags:['间距','分组','亲密性']},
  /* 动效原理 */
  {id:'s2-duration',cat:'motion',term:'时长与距离',en:'Duration & Distance',
   def:'动效时长应与移动距离成正比，短距快、长距稍慢。',
   detail:'小元素微动 150-250ms，页面转场 300-500ms。过慢拖沓、过快突兀。Material 的动效时长基于距离分档，是可参考的标准。',
   use:'hover 反馈 150ms；抽屉 300ms；页面转场 400ms；遵循同一缓动曲线。',
   tags:['时长','节奏','缓动']},
  {id:'s2-leading',cat:'motion',term:'动作引导',en:'Leading Action',
   def:'主动画前的预备动作（如回拉再弹出），让运动更符合物理直觉。',
   detail:'取自动画十二原则。预备动作给观众预期，使后续主动画更有力量感与说服力，常用于按钮按压、弹窗入场。',
   use:'按钮点击先微缩再回弹；弹窗入场先轻微反向位移；避免生硬直切。',
   tags:['动画原则','预备','物理感']},
  /* 无障碍 */
  {id:'s2-focusorder',cat:'a11y',term:'焦点顺序',en:'Focus Order',
   def:'键盘 Tab 顺序应符合视觉与逻辑阅读顺序。',
   detail:'DOM 顺序决定焦点顺序。用 CSS 改变视觉位置而不改 DOM，会导致焦点跳跃。自定义控件需正确设置 tabindex 与 role。',
   use:'保证 DOM 顺序=视觉顺序；模态框内焦点锁定；提供跳过导航链接。',
   tags:['键盘','焦点','DOM']},
  {id:'s2-contrast',cat:'a11y',term:'对比度标准',en:'Contrast Ratio',
   def:'WCAG 要求正文文字对比度至少 4.5:1，大字至少 3:1。',
   detail:'对比度以相对亮度计算。AA 级正文 4.5:1、大字 3:1；AAA 级正文 7:1。低对比不仅影响色弱用户，也影响强光下的所有人。',
   use:'正文至少 4.5:1；用工具校验；不仅靠颜色传达信息（配合图标/文字）。',
   tags:['WCAG','对比度','可读性']},
  /* 设计系统 */
  {id:'s2-token',cat:'ds',term:'设计令牌',en:'Design Tokens',
   def:'以命名变量存储颜色、间距、字号等设计决策，实现一处修改全局同步。',
   detail:'令牌是设计系统的最小单位，分基础令牌（色值）与语义令牌（primary、text）。通过令牌实现主题切换与跨平台一致性。',
   use:'定义 --color-primary 等语义令牌；组件只引用令牌；主题切换即换令牌集。',
   tags:['令牌','一致性','主题']},
  {id:'s2-variant',cat:'ds',term:'组件变体',en:'Component Variants',
   def:'同一组件按属性（尺寸、状态、样式）派生出多个可控版本。',
   detail:'变体避免组件爆炸：用尺寸/状态/强调等属性组合，而非为每个样式建独立组件。Figma Variants 与代码 props 理念一致。',
   use:'按钮定义 size×variant×state 三组属性；用 props 组合而非复制组件。',
   tags:['组件','变体','属性']},
  /* UI 名词 */
  {id:'s2-skeleton',cat:'ui',term:'骨架屏',en:'Skeleton Screen',
   def:'内容加载前先显示灰色占位块，模拟最终布局结构。',
   detail:'相比旋转 spinner，骨架屏提前告知内容结构，降低等待感知。配合微光扫过动画提示"正在加载"，但需与真实内容结构一致。',
   use:'列表/卡片加载用骨架屏；占位形状匹配真实内容；加载完成平滑替换。',
   tags:['加载','占位','感知']},
  {id:'s2-toast',cat:'ui',term:'轻提示',en:'Toast',
   def:'屏幕边缘短暂出现的操作反馈，数秒后自动消失。',
   detail:'Toast 用于非阻塞的轻量反馈（保存成功、复制完成），不应承载重要决策或需用户操作的信息。出现在底部或顶部，避免遮挡关键内容。',
   use:'复制/保存成功用 Toast；重要错误用对话框；提供撤销入口时延长停留。',
   tags:['反馈','提示','非阻塞']},
  /* 设计流程 */
  {id:'s2-usertest',cat:'process',term:'可用性测试',en:'Usability Testing',
   def:'让真实用户执行典型任务，观察其操作以发现设计问题。',
   detail:'5 名用户即可发现约 80% 的可用性问题。测试应关注用户实际行为而非意见，用出声思考法了解其决策过程，避免引导性提问。',
   use:'5 人小样本快速迭代；给真实任务而非演示；观察卡点而非解释设计。',
   tags:['测试','用户','验证']},
  {id:'s2-designcrit',cat:'process',term:'设计评审',en:'Design Critique',
   def:'团队针对设计决策进行结构化讨论与反馈的环节。',
   detail:'好的评审聚焦目标与决策依据，而非个人偏好。用"我注意到…我想知道…"等句式，围绕用户与业务目标展开，避免陷入主观审美争论。',
   use:'评审前说明目标与约束；反馈基于原则而非喜好；区分必须改与可选优化。',
   tags:['评审','协作','反馈']}
];
window.KB = window.KB.concat(K);
})();
