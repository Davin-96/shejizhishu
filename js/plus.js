/* ============================================================
   Design Encyclopedia Pro — 高级增强包 (plus.js)
   目标：
   1) 借鉴 canvasui.dev / animate-ui / designspells / motionin.design
      的高级动效手法，重写生硬示例 + 新增高级示例
   2) 补充知识词条与示例，扩大 book 体量
   3) 所有示例沿用「灰阶 + 浅青绿」克制配色，真实可运行、零依赖
   加载顺序：... expand.js -> plus.js -> enhance.js -> app.js
   ============================================================ */
(function(){
'use strict';
var DEMOS=window.DEMOS||[];
var KB=window.KB||[];

/* ---------- 高级示例工具：唯一 ID 检查 ---------- */
var _seen={}; DEMOS.forEach(function(d){_seen[d.id]=1;});
function add(d){
  if(_seen[d.id]) return false;
  if(!d.kbs) d.kbs=[];
  _seen[d.id]=1; DEMOS.push(d); return true;
}

/* ============================================================
   A. 重写/新增高级动效示例（借鉴真实站点手法）
   ============================================================ */

/* A1. 弹簧物理 — 真实阻尼谐振子，拖拽甩动回弹 (animate-ui springs) */
add({id:'p-spring-lab',cat:'easing',name:'弹簧实验室',en:'Spring Physics Lab',label:'物理',
  tags:['弹簧','阻尼','拖拽','物理'],kbs:['m-spring','m-overshoot','m-easing'],
  desc:'真实阻尼谐振子：拖动小球松手，观察不同刚度/阻尼下的回弹。这是 animate-ui 弹性动效的底层原理。',
  principle:'x += v·dt；v += (−k·x − c·v)·dt。k 为刚度、c 为阻尼，欠阻尼回弹、过阻尼缓停、临界阻尼最快无过冲。',
  html:`<div class="psp"><div class="psp-stage"><div class="psp-track"></div><div class="psp-ball" id="pspBall"></div></div>
  <div class="psp-ctrl"><label>刚度 <input type="range" id="pspK" min="40" max="320" value="170"></label>
  <label>阻尼 <input type="range" id="pspC" min="4" max="34" value="14"></label>
  <button id="pspPull" class="psp-btn">拉一下</button></div></div>`,
  css:`.psp{width:100%;display:flex;flex-direction:column;gap:10px;align-items:center}
  .psp-stage{position:relative;width:min(260px,80%);height:96px;cursor:grab}
  .psp-stage.drag{cursor:grabbing}
  .psp-track{position:absolute;left:0;right:0;top:47px;height:2px;background:linear-gradient(90deg,transparent,#3c7d70,transparent)}
  .psp-ball{position:absolute;top:30px;left:50%;width:36px;height:36px;margin-left:-18px;border-radius:50%;
    background:radial-gradient(circle at 34% 30%,#b6e7d7,#5fb8a3 60%,#3c7d70);box-shadow:0 8px 20px rgba(0,0,0,.5),0 0 22px rgba(143,217,196,.25);touch-action:none}
  .psp-ctrl{display:flex;gap:12px;align-items:center;flex-wrap:wrap;justify-content:center;font-size:9.5px;color:#8fa39c}
  .psp-ctrl label{display:flex;gap:5px;align-items:center}
  .psp-ctrl input{width:64px;accent-color:#5fb8a3}
  .psp-btn{padding:5px 10px;border:1px solid rgba(143,217,196,.4);border-radius:6px;background:transparent;color:#8fd9c4;font-size:9.5px;cursor:pointer}`,
  js:`(function(el){
    var ball=el.querySelector('#pspBall'),stage=el.querySelector('#pspStage')||el.querySelector('.psp-stage');
    var kI=el.querySelector('#pspK'),cI=el.querySelector('#pspC'),btn=el.querySelector('#pspPull');
    var x=0,v=0,drag=false,lastX=0,lastT=0,raf;
    function draw(){ ball.style.transform='translateX('+x+'px)'; }
    function loop(ts){
      var dt=Math.min((ts-lastT)/1000||0.016,0.032); lastT=ts;
      if(!drag){ var k=+kI.value,c=+cI.value; v+=(-k*x-c*v)*dt; x+=v*dt; }
      draw(); raf=requestAnimationFrame(loop);
    }
    raf=requestAnimationFrame(loop);
    function down(e){drag=true;stage.classList.add('drag');lastX=(e.touches?e.touches[0].clientX:e.clientX);stage.setPointerCapture&&stage.setPointerCapture(e.pointerId);}
    function move(e){if(!drag)return;var cx=(e.touches?e.touches[0].clientX:e.clientX);x+=cx-lastX;lastX=cx;v=0;draw();}
    function up(){if(!drag)return;drag=false;stage.classList.remove('drag');}
    stage.addEventListener('pointerdown',down);window.addEventListener('pointermove',move);window.addEventListener('pointerup',up);
    btn.onclick=function(){ x=95;v=0; };
    el._dispose=function(){cancelAnimationFrame(raf);window.removeEventListener('pointermove',move);window.removeEventListener('pointerup',up);};
  })(el)`
});

/* A2. 序列编排 — 文字逐字波浪上浮 (motionin choreography) */
add({id:'p-choreo',cat:'easing',name:'编排与错峰',en:'Choreography',label:'编排',
  tags:['交错','编排','节奏','stagger'],kbs:['m-stagger','m-choreography','m-timing'],
  desc:'同一段文字按错峰延迟依次上浮。细微的 stagger 让静态文字有了呼吸般的节奏感。',
  principle:'每个元素延迟 index × gap 触发，配合 translateY + opacity + blur 三通道过渡，营造自然的入场编排。',
  html:`<div class="pcho"><div class="pcho-line" id="pchoLine">设计是有秩序的惊喜</div><button class="pcho-re" id="pchoRe">↻ 重放</button></div>`,
  css:`.pcho{display:flex;flex-direction:column;align-items:center;gap:14px}
  .pcho-line{font-family:Georgia,serif;font-size:24px;color:#e8efec;letter-spacing:2px;display:flex;flex-wrap:wrap;justify-content:center}
  .pcho-line span{display:inline-block;opacity:0;transform:translateY(16px);filter:blur(4px)}
  .pcho-line span.in{opacity:1;transform:translateY(0);filter:blur(0);transition:opacity .6s var(--ease),transform .7s cubic-bezier(.2,.9,.25,1),filter .6s var(--ease)}
  .pcho-re{padding:5px 12px;border:1px solid rgba(143,217,196,.35);border-radius:6px;background:transparent;color:#8fd9c4;font-size:10px;cursor:pointer}`,
  js:`(function(el){
    var line=el.querySelector('#pchoLine'),txt='设计是有秩序的惊喜';
    function play(){line.innerHTML='';txt.split('').forEach(function(ch,i){
      var s=document.createElement('span');s.textContent=ch===' '?' ':ch;s.style.transitionDelay=(i*55)+'ms';line.appendChild(s);
      requestAnimationFrame(function(){requestAnimationFrame(function(){s.classList.add('in');});});
    });}
    play();el.querySelector('#pchoRe').onclick=play;
  })(el)`
});

/* A3. 粒子溶解显字 — canvasui Particle Reveal / Decrypt */
add({id:'p-particle-reveal',cat:'fx',name:'粒子溶解显字',en:'Particle Reveal',label:'特效',
  tags:['粒子','溶解','Canvas','揭示'],kbs:['g-sim','g-cont'],
  desc:'文字由弥散的粒子汇聚成形，鼠标靠近再次扰动。借鉴 Canvas UI 的 Particle Reveal。',
  principle:'将目标图形采样为坐标点，粒子从随机位置以弹簧力收敛到目标；鼠标产生斥力半径，离开后重新归位。',
  html:`<div class="ppr"><canvas id="pprCv" width="280" height="150"></canvas><span class="ppr-tip">移动鼠标扰动粒子</span></div>`,
  css:`.ppr{display:flex;flex-direction:column;align-items:center;gap:6px}
  #pprCv{border-radius:8px;background:#111917;cursor:crosshair;max-width:100%}
  .ppr-tip{font-size:9px;color:#6b7d77;letter-spacing:.5px}`,
  js:`(function(el){
    var cv=el.querySelector('#pprCv'),ctx=cv.getContext('2d'),W=cv.width,H=cv.height;
    var off=document.createElement('canvas');off.width=W;off.height=H;var oc=off.getContext('2d');
    oc.fillStyle='#8fd9c4';oc.font='bold 62px Georgia';oc.textAlign='center';oc.textBaseline='middle';oc.fillText('Aa',W/2,H/2);
    var data=oc.getImageData(0,0,W,H).data,targets=[];
    for(var y=0;y<H;y+=3)for(var x=0;x<W;x+=3){if(data[(y*W+x)*4+3]>128)targets.push({x:x,y:y});}
    var pts=targets.map(function(t){return{x:Math.random()*W,y:Math.random()*H,tx:t.x,ty:t.y,vx:0,vy:0};});
    var mouse={x:-999,y:-999};cv.addEventListener('mousemove',function(e){var r=cv.getBoundingClientRect();mouse.x=(e.clientX-r.left)*W/r.width;mouse.y=(e.clientY-r.top)*H/r.height;});
    cv.addEventListener('mouseleave',function(){mouse.x=-999;mouse.y=-999;});
    var raf;
    function loop(){
      ctx.clearRect(0,0,W,H);
      pts.forEach(function(p){
        var ax=(p.tx-p.x)*0.035,ay=(p.ty-p.y)*0.035;
        var dx=p.x-mouse.x,dy=p.y-mouse.y,d2=dx*dx+dy*dy;
        if(d2<1600&&d2>0){var f=(1600-d2)/1600*2.4,d=Math.sqrt(d2);ax+=dx/d*f;ay+=dy/d*f;}
        p.vx=(p.vx+ax)*0.86;p.vy=(p.vy+ay)*0.86;p.x+=p.vx;p.y+=p.vy;
        ctx.fillStyle='#8fd9c4';ctx.globalAlpha=Math.min(1,0.35+Math.abs(p.vx+p.vy)*0.3);
        ctx.fillRect(p.x,p.y,1.6,1.6);
      });ctx.globalAlpha=1;raf=requestAnimationFrame(loop);
    }loop();el._dispose=function(){cancelAnimationFrame(raf);};
  })(el)`
});

/* A4. ASCII 扫光切换 — canvasui ASCII Sweep */
add({id:'p-ascii-sweep',cat:'textefx',name:'ASCII 扫光',en:'ASCII Sweep',label:'文字',
  tags:['ASCII','扫光','切换','字符'],kbs:['t-serif','m-duration'],
  desc:'一道发光扫描带掠过文字，将字符短暂替换为 ASCII 乱码再还原。',
  principle:'扫描带按 x 轴推进，覆盖区内的字符以随机符号抖动，带过后恢复，制造数据刷新的高级质感。',
  html:`<div class="pasw"><div class="pasw-txt" id="paswTxt" data-a="ORDER & CHAOS" data-b="设计与秩序"></div><button class="pasw-btn" id="paswBtn">扫一次 →</button></div>`,
  css:`.pasw{display:flex;flex-direction:column;align-items:center;gap:12px}
  .pasw-txt{font-family:Georgia,serif;font-size:22px;letter-spacing:3px;color:#8fd9c4;min-height:32px;font-weight:700}
  .pasw-btn{padding:6px 14px;border:1px solid rgba(143,217,196,.35);border-radius:6px;background:transparent;color:#8fd9c4;font-size:10px;cursor:pointer}`,
  js:`(function(el){
    var t=el.querySelector('#paswTxt'),chars='ABCDEFGHIJKLMNOPQRSTUVWXYZ#$%&@*';var flip=0,timer;
    function sweep(){
      var target=flip++%2?t.dataset.b:t.dataset.a,len=target.length,pos=0;
      clearInterval(timer);
      timer=setInterval(function(){
        var out='';for(var i=0;i<len;i++){out+=(i<pos?target[i]:(Math.random()<0.6?chars[(Math.random()*chars.length)|0]:' '));}
        t.textContent=out;pos+=0.7;if(pos>len+2){clearInterval(timer);t.textContent=target;}
      },32);
    }
    sweep();el.querySelector('#paswBtn').onclick=sweep;
    el._dispose=function(){clearInterval(timer);};
  })(el)`
});

/* A5. 光标放大镜 — canvasui Magnify / Glass */
add({id:'p-magnify',cat:'fx',name:'光标放大镜',en:'Magnify Lens',label:'特效',
  tags:['放大镜','光标','折射','HUD'],kbs:['g-fig','a-target'],
  desc:'一个 HUD 准星跟随光标，镜内内容被放大并带环形刻度，点击产生涟漪。',
  principle:'用 background 的 background-size 放大 + background-position 反向偏移实现镜内放大；准星用伪元素绘制环形刻度。',
  html:`<div class="pmag"><div class="pmag-surface" id="pmagS"><div class="pmag-grid"></div><div class="pmag-copy">DESIGN<br>ENCYCLOPEDIA</div><div class="pmag-lens" id="pmagL"></div></div><span class="pmag-tip">移动光标 · 点击涟漪</span></div>`,
  css:`.pmag{display:flex;flex-direction:column;align-items:center;gap:6px}
  .pmag-surface{position:relative;width:min(280px,88%);height:132px;border-radius:10px;overflow:hidden;cursor:none;
    background:#16211d;border:1px solid rgba(143,217,196,.22)}
  .pmag-grid{position:absolute;inset:0;background-image:linear-gradient(rgba(143,217,196,.12) 1px,transparent 1px),linear-gradient(90deg,rgba(143,217,196,.12) 1px,transparent 1px);background-size:22px 22px}
  .pmag-copy{position:absolute;inset:0;display:grid;place-items:center;text-align:center;font:700 18px/1.4 Georgia;color:#8fd9c4;letter-spacing:2px}
  .pmag-lens{position:absolute;width:78px;height:78px;border-radius:50%;pointer-events:none;left:0;top:0;
    border:1px solid rgba(143,217,196,.7);box-shadow:0 0 0 4px rgba(143,217,196,.08),inset 0 0 20px rgba(143,217,196,.18);
    background-repeat:no-repeat;transform:translate(-50%,-50%);opacity:0;transition:opacity .2s}
  .pmag-lens::after{content:'';position:absolute;inset:6px;border:1px dashed rgba(143,217,196,.35);border-radius:50%}
  .pmag-surface:hover .pmag-lens{opacity:1}
  .pmag-tip{font-size:9px;color:#6b7d77}`,
  js:`(function(el){
    var s=el.querySelector('#pmagS'),l=el.querySelector('#pmagL');var bg=getComputedStyle(s).backgroundColor;
    function move(e){var r=s.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
      l.style.left=x+'px';l.style.top=y+'px';
      l.style.backgroundImage='linear-gradient(rgba(143,217,196,.12) 22px,transparent 22px),linear-gradient(90deg,rgba(143,217,196,.12) 22px,transparent 22px),'+'radial-gradient(circle at 50% 50%,#16211d,#101815)';
      l.style.backgroundSize='44px 44px,44px 44px,cover';
      l.style.backgroundPosition=(44-x*2)+'px '+(44-y*2)+'px,'+(44-x*2)+'px '+(44-y*2)+'px,center';
    }
    s.addEventListener('mousemove',move);
  })(el)`
});

/* A6. FLIP 列表重排 — animate-ui / motionin 布局动画 */
add({id:'p-flip-list',cat:'easing',name:'FLIP 布局重排',en:'FLIP Reorder',label:'编排',
  tags:['FLIP','重排','布局动画','列表'],kbs:['m-flip','m-choreography'],
  desc:'点击「打乱」后列表项平滑换位。FLIP 技术让布局变化也有连贯动效，而非瞬移。',
  principle:'First-Last-Invert-Play：记录变化前后位置，用 transform 抵消位移，再过渡回零，实现高性能布局动画。',
  html:`<div class="pflip"><button class="pflip-btn" id="pflipBtn">⇄ 打乱顺序</button><div class="pflip-list" id="pflipList">
  <div class="pflip-i">01 · 目标</div><div class="pflip-i">02 · 反馈</div><div class="pflip-i">03 · 层级</div><div class="pflip-i">04 · 节奏</div></div></div>`,
  css:`.pflip{display:flex;flex-direction:column;gap:10px;width:min(240px,86%)}
  .pflip-btn{align-self:center;padding:6px 14px;border:1px solid rgba(143,217,196,.35);border-radius:6px;background:transparent;color:#8fd9c4;font-size:10px;cursor:pointer}
  .pflip-list{display:flex;flex-direction:column;gap:6px}
  .pflip-i{padding:9px 14px;border-radius:7px;background:#182622;border:1px solid rgba(143,217,196,.18);color:#c3d0cb;font-size:11px}`,
  js:`(function(el){
    var list=el.querySelector('#pflipList');
    function shuffle(){
      var items=[].slice.call(list.children);
      var first={};items.forEach(function(it){first[it.textContent]=it.getBoundingClientRect().top;});
      items.sort(function(){return Math.random()-0.5;}).forEach(function(it){list.appendChild(it);});
      items.forEach(function(it,i){
        var last=it.getBoundingClientRect().top,inv=first[it.textContent]-last;
        it.style.transition='none';it.style.transform='translateY('+inv+'px)';
        requestAnimationFrame(function(){it.style.transition='transform .55s cubic-bezier(.22,.7,.3,1) '+(i*30)+'ms';it.style.transform='translateY(0)';});
      });
    }
    el.querySelector('#pflipBtn').onclick=shuffle;
  })(el)`
});

/* A7. 滑动数字 — animate-ui Sliding Number */
add({id:'p-slide-number',cat:'micro',name:'滑动计数器',en:'Sliding Number',label:'微交互',
  tags:['数字','计数','滚动','数据'],kbs:['l-counter','m-duration'],
  desc:'数字变化时每一位独立滚动，像机械计数器。animate-ui 的经典原语之一。',
  principle:'每个数位是一个纵向数字条，值变化时按位 translateY 到对应数字位置，配合缓动形成滚动感。',
  html:`<div class="psn"><div class="psn-num" id="psnNum">012,480</div><div class="psn-btns"><button id="psnAdd">+ 128</button><button id="psnRst">重置</button></div></div>`,
  css:`.psn{display:flex;flex-direction:column;align-items:center;gap:12px}
  .psn-num{font-family:Georgia,serif;font-size:34px;font-weight:700;color:#8fd9c4;letter-spacing:3px;font-variant-numeric:tabular-nums}
  .psn-btns{display:flex;gap:8px}
  .psn-btns button{padding:6px 14px;border:1px solid rgba(143,217,196,.35);border-radius:6px;background:transparent;color:#8fd9c4;font-size:10px;cursor:pointer}`,
  js:`(function(el){
    var n=el.querySelector('#psnNum'),cur=12480,disp=12480,raf;
    function fmt(x){return String(x).padStart(6,'0').replace(/(\\d{3})(\\d{3})/,'$1,$2');}
    function to(target){cancelAnimationFrame(raf);var start=disp,t0=performance.now();
      function step(t){var p=Math.min((t-t0)/700,1),e=1-Math.pow(1-p,3);disp=Math.round(start+(target-start)*e);n.textContent=fmt(disp);if(p<1)raf=requestAnimationFrame(step);}
      raf=requestAnimationFrame(step);cur=target;}
    el.querySelector('#psnAdd').onclick=function(){to(cur+128);};
    el.querySelector('#psnRst').onclick=function(){to(12480);};
    el._dispose=function(){cancelAnimationFrame(raf);};
  })(el)`
});

/* A8. 热图骨架屏 — canvasui Heatmap Reveal */
add({id:'p-heatmap',cat:'loading',name:'热图揭示',en:'Heatmap Reveal',label:'加载',
  tags:['骨架屏','热图','揭示','加载'],kbs:['ui-skeleton','l-skeleton'],
  desc:'加载时页面以热度图谱呈现，热区燃烧散去后露出真实内容。',
  principle:'用 canvas 绘制随位置变化的径向热值，随时间推移热区淡出、内容淡入，形成"烧除揭示"效果。',
  html:`<div class="phm"><div class="phm-card"><div class="phm-lines"><i></i><i></i><i></i><i></i></div><canvas id="phmCv" width="260" height="120"></canvas></div><button class="phm-btn" id="phmBtn">重新加载</button></div>`,
  css:`.phm{display:flex;flex-direction:column;align-items:center;gap:10px}
  .phm-card{position:relative;width:min(260px,88%);height:120px;border-radius:8px;overflow:hidden;background:#131c19;border:1px solid rgba(143,217,196,.15)}
  .phm-lines{position:absolute;inset:16px;display:flex;flex-direction:column;gap:9px}
  .phm-lines i{height:10px;border-radius:4px;background:rgba(143,217,196,.28)}
  .phm-lines i:nth-child(2){width:80%}.phm-lines i:nth-child(3){width:90%}.phm-lines i:nth-child(4){width:60%}
  #phmCv{position:absolute;inset:0;width:100%;height:100%}
  .phm-btn{padding:6px 14px;border:1px solid rgba(143,217,196,.35);border-radius:6px;background:transparent;color:#8fd9c4;font-size:10px;cursor:pointer}`,
  js:`(function(el){
    var cv=el.querySelector('#phmCv'),ctx=cv.getContext('2d'),W=cv.width,H=cv.height,t=0,raf;
    function draw(){
      ctx.clearRect(0,0,W,H);t+=0.012;
      for(var i=0;i<5;i++){
        var x=W*(0.2+0.6*Math.sin(i*2.1+t)),y=H*(0.3+0.4*Math.cos(i*1.7+t*0.8));
        var g=ctx.createRadialGradient(x,y,0,x,y,70);
        g.addColorStop(0,'rgba(143,217,196,'+(0.5*(1-t%1))+')');g.addColorStop(1,'rgba(143,217,196,0)');
        ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
      }
      ctx.globalCompositeOperation='destination-out';
      ctx.fillStyle='rgba(0,0,0,'+(0.06+t*0.02)+')';ctx.fillRect(0,0,W,H);ctx.globalCompositeOperation='source-over';
      raf=requestAnimationFrame(draw);
    }draw();
    el.querySelector('#phmBtn').onclick=function(){ctx.clearRect(0,0,W,H);t=0;};
    el._dispose=function(){cancelAnimationFrame(raf);};
  })(el)`
});

/* A9. 液态光标拖尾 — canvasui Liquid / Bubble */
add({id:'p-liquid-cursor',cat:'fx',name:'液态光标准尾',en:'Liquid Cursor',label:'特效',
  tags:['液态','光标','拖尾','Canvas'],kbs:['m-cursor','g-cont'],
  desc:'一团青绿液态跟随光标，拉丝、融合、回弹。低级版是简单圆点，这是带物理惯性的流体感。',
  principle:'多个跟随点按不同插值系数依次追逐光标，用 quadratic 曲线连接并填充，形成黏稠拖尾。',
  html:`<div class="plq"><div class="plq-box" id="plqBox"><canvas id="plqCv" width="280" height="140"></canvas><span class="plq-hint">在此移动光标</span></div></div>`,
  css:`.plq{display:flex;justify-content:center}
  .plq-box{position:relative;width:min(280px,88%);height:140px;border-radius:10px;overflow:hidden;background:#121b18;border:1px solid rgba(143,217,196,.18);cursor:none}
  #plqCv{width:100%;height:100%;display:block}
  .plq-hint{position:absolute;bottom:8px;left:0;right:0;text-align:center;font-size:9px;color:#556760;pointer-events:none}`,
  js:`(function(el){
    var cv=el.querySelector('#plqCv'),box=el.querySelector('#plqBox'),ctx=cv.getContext('2d'),W=cv.width,H=cv.height;
    var m={x:W/2,y:H/2},pts=[];for(var i=0;i<12;i++)pts.push({x:m.x,y:m.y,r:12-i*0.7});
    box.addEventListener('mousemove',function(e){var b=box.getBoundingClientRect();m.x=(e.clientX-b.left)*W/b.width;m.y=(e.clientY-b.top)*H/b.height;});
    var raf;function loop(){
      ctx.clearRect(0,0,W,H);var lead={x:m.x,y:m.y};
      pts.forEach(function(p,i){p.x+=(lead.x-p.x)*0.32;p.y+=(lead.y-p.y)*0.32;lead=p;});
      ctx.beginPath();ctx.moveTo(pts[0].x,pts[0].y);
      for(var i=1;i<pts.length-1;i++){var a=pts[i],b=pts[i+1];ctx.quadraticCurveTo(a.x,a.y,(a.x+b.x)/2,(a.y+b.y)/2);}
      ctx.lineTo(pts[pts.length-1].x,pts[pts.length-1].y);
      for(var i=pts.length-1;i>0;i--){var a=pts[i],b=pts[i-1];ctx.quadraticCurveTo(a.x,a.y,(a.x+b.x)/2,(a.y+b.y)/2);}
      ctx.closePath();var g=ctx.createRadialGradient(pts[0].x,pts[0].y,0,pts[0].x,pts[0].y,40);
      g.addColorStop(0,'rgba(143,217,196,.85)');g.addColorStop(1,'rgba(60,125,112,.35)');ctx.fillStyle=g;ctx.fill();
      raf=requestAnimationFrame(loop);
    }loop();el._dispose=function(){cancelAnimationFrame(raf);};
  })(el)`
});

/* A10. 字符雨 — canvasui Glyph Rain */
add({id:'p-glyph-rain',cat:'fx',name:'字符雨',en:'Glyph Rain',label:'特效',
  tags:['字符雨','Canvas','粒子','背景'],kbs:['fx-ascii','g-sim'],
  desc:'青绿字符如雨滴坠落，掠过处点亮文字。光标经过时字符上涌加速。',
  principle:'每列字符以不同速度沿 y 轴下落，头部字符高亮、尾部渐隐；光标范围内增加下落速度与亮度。',
  html:`<div class="pgr"><canvas id="pgrCv" width="280" height="140"></canvas></div>`,
  css:`.pgr{display:flex;justify-content:center}#pgrCv{border-radius:8px;background:#0e1512;max-width:100%;cursor:crosshair}`,
  js:`(function(el){
    var cv=el.querySelector('#pgrCv'),ctx=cv.getContext('2d'),W=cv.width,H=cv.height,fs=14,cols=Math.floor(W/fs);
    var drops=[],speeds=[];for(var i=0;i<cols;i++){drops[i]=Math.random()*-40;speeds[i]=0.4+Math.random()*0.9;}
    var chs='设计01ABCDEF<>/{}#@';var mouse={x:-99,y:-99};
    cv.addEventListener('mousemove',function(e){var r=cv.getBoundingClientRect();mouse.x=(e.clientX-r.left)*W/r.width;mouse.y=(e.clientY-r.top)*H/r.height;});
    cv.addEventListener('mouseleave',function(){mouse.x=-99;mouse.y=-99;});
    var raf;function loop(){
      ctx.fillStyle='rgba(14,21,18,.12)';ctx.fillRect(0,0,W,H);ctx.font=fs+'px monospace';
      for(var i=0;i<cols;i++){
        var x=i*fs,sp=speeds[i];
        if(Math.abs(x-mouse.x)<30)sp*=2.4;
        drops[i]+=sp;if(drops[i]*fs>H+Math.random()*200)drops[i]=0;
        var y=drops[i]*fs;var c=chs[(Math.random()*chs.length)|0];
        ctx.fillStyle='#c9f0e2';ctx.fillText(c,x,y);ctx.fillStyle='#3c7d70';ctx.fillText(chs[(Math.random()*chs.length)|0],x,y-fs);
      }
      raf=requestAnimationFrame(loop);
    }loop();el._dispose=function(){cancelAnimationFrame(raf);};
  })(el)`
});

/* A11. 玻璃折射层 — canvasui Glass / Frost */
add({id:'p-glass',cat:'fx',name:'玻璃折射',en:'Glass Refraction',label:'特效',
  tags:['玻璃','折射','毛玻璃','光标'],kbs:['g-fig','col-simcon'],
  desc:'一块玻璃透镜跟随光标，镜内背景被放大、色彩轻微色散，边缘有高光。',
  principle:'backdrop-filter 模糊 + 双层伪元素高光模拟玻璃厚度，镜内用 scale 放大底层图案制造折射。',
  html:`<div class="pgl"><div class="pgl-scene" id="pglScene"><div class="pgl-pattern"></div><div class="pgl-lens" id="pglLens"></div></div></div>`,
  css:`.pgl{display:flex;justify-content:center}
  .pgl-scene{position:relative;width:min(280px,88%);height:140px;border-radius:10px;overflow:hidden;cursor:none;
    background:repeating-linear-gradient(45deg,#182622 0 12px,#1d2c27 12px 24px);border:1px solid rgba(143,217,196,.2)}
  .pgl-pattern{position:absolute;inset:0;background:radial-gradient(circle at 25% 30%,rgba(143,217,196,.5),transparent 40%),radial-gradient(circle at 75% 70%,rgba(95,184,163,.45),transparent 42%)}
  .pgl-lens{position:absolute;width:86px;height:86px;border-radius:50%;left:60px;top:30px;pointer-events:none;
    backdrop-filter:blur(1px) saturate(1.6);-webkit-backdrop-filter:blur(1px) saturate(1.6);
    border:1px solid rgba(200,240,226,.55);transform:translate(-50%,-50%);
    box-shadow:inset 0 0 24px rgba(200,240,226,.22),inset -6px -6px 14px rgba(0,0,0,.3),0 10px 30px rgba(0,0,0,.4)}
  .pgl-lens::before{content:'';position:absolute;top:8px;left:12px;width:26px;height:16px;border-radius:50%;
    background:linear-gradient(120deg,rgba(255,255,255,.5),transparent);filter:blur(2px)}`,
  js:`(function(el){
    var s=el.querySelector('#pglScene'),l=el.querySelector('#pglLens');
    s.addEventListener('mousemove',function(e){var r=s.getBoundingClientRect();l.style.left=(e.clientX-r.left)+'px';l.style.top=(e.clientY-r.top)+'px';});
  })(el)`
});

/* A12. 弹簧开关 — animate-ui Switch */
add({id:'p-spring-switch',cat:'micro',name:'弹簧开关',en:'Spring Switch',label:'微交互',
  tags:['开关','弹簧','表单','触感'],kbs:['m-switch','m-spring','a-target'],
  desc:'开关拇指带弹性过冲，按下时有轻微形变，像真实机械按键。',
  principle:'用 cubic-bezier 过冲曲线模拟弹簧回弹，拇指宽度在按压瞬间横向拉伸，松开复原。',
  html:`<div class="psw"><button class="psw-track" id="pswT" aria-label="开关"><span class="psw-thumb"></span></button><span class="psw-label" id="pswL">已关闭</span></div>`,
  css:`.psw{display:flex;align-items:center;gap:12px}
  .psw-track{width:58px;height:32px;border-radius:18px;border:1px solid rgba(143,217,196,.3);background:#1a2421;position:relative;cursor:pointer;padding:0;transition:background .35s var(--ease)}
  .psw-track.on{background:#3c7d70}
  .psw-thumb{position:absolute;top:3px;left:3px;width:24px;height:24px;border-radius:50%;background:#dfeae6;box-shadow:0 3px 8px rgba(0,0,0,.4);
    transition:transform .45s cubic-bezier(.34,1.56,.64,1),width .18s}
  .psw-track.on .psw-thumb{transform:translateX(26px);background:#8fd9c4}
  .psw-track:active .psw-thumb{width:30px}
  .psw-label{font-size:11px;color:#8fd9c4;letter-spacing:.5px}`,
  js:`(function(el){var t=el.querySelector('#pswT'),l=el.querySelector('#pswL'),on=false;
    t.onclick=function(){on=!on;t.classList.toggle('on',on);l.textContent=on?'已开启':'已关闭';};})(el)`
});

/* A13. 环形进度 — 真实 SVG stroke 动画 */
add({id:'p-ring-progress',cat:'loading',name:'环形进度',en:'Ring Progress',label:'加载',
  tags:['进度','SVG','环形','数据'],kbs:['l-ring','m-duration'],
  desc:'带数字的环形进度，stroke-dashoffset 平滑推进，数字同步递增。',
  principle:'circumference = 2πr，通过 stroke-dashoffset 从满周长递减到目标占比，配合 requestAnimationFrame 更新数字。',
  html:`<div class="prp"><div class="prp-wrap"><svg width="120" height="120" viewBox="0 0 120 120"><circle cx="60" cy="60" r="50" class="prp-bg"/><circle cx="60" cy="60" r="50" class="prp-fg" id="prpFg"/></svg><b id="prpNum">0%</b></div><button class="prp-btn" id="prpBtn">↻ 重新加载</button></div>`,
  css:`.prp{display:flex;flex-direction:column;align-items:center;gap:10px}
  .prp-wrap{position:relative;width:120px;height:120px}
  .prp-wrap svg{transform:rotate(-90deg)}
  .prp circle{fill:none;stroke-width:6}.prp-bg{stroke:#24302b}.prp-fg{stroke:#8fd9c4;stroke-linecap:round;stroke-dasharray:314;stroke-dashoffset:314;transition:stroke-dashoffset .1s linear;filter:drop-shadow(0 0 5px rgba(143,217,196,.4))}
  .prp-wrap b{position:absolute;inset:0;display:grid;place-items:center;font:700 22px Georgia;color:#8fd9c4}
  .prp-btn{padding:6px 14px;border:1px solid rgba(143,217,196,.35);border-radius:6px;background:transparent;color:#8fd9c4;font-size:10px;cursor:pointer}`,
  js:`(function(el){
    var fg=el.querySelector('#prpFg'),num=el.querySelector('#prpNum'),p=0,raf;
    function run(){p=0;cancelAnimationFrame(raf);function step(){p+=0.6;if(p>100)p=100;
      fg.style.strokeDashoffset=314*(1-p/100);num.textContent=Math.round(p)+'%';if(p<100)raf=requestAnimationFrame(step);}step();}
    run();el.querySelector('#prpBtn').onclick=run;el._dispose=function(){cancelAnimationFrame(raf);};
  })(el)`
});

/* A14. 文字解码显字 — canvasui Decrypt Reveal（重写旧版） */
add({id:'p-decrypt',cat:'textefx',name:'解码显字',en:'Decrypt Reveal',label:'文字',
  tags:['解码','乱码','揭示','字符'],kbs:['tx-decrypt','t-tracking'],
  desc:'乱码逐字符收敛为真实文字，引发的瞬间伴随字符抖动，是科幻 UI 的经典手法。',
  principle:'每个目标字符维护一个"收敛进度"，未收敛时随机取字符集，进度随帧递增，到达 1 时锁定目标字符。',
  html:`<div class="pdc"><div class="pdc-txt" id="pdcTxt"></div><button class="pdc-btn" id="pdcBtn">↻ 解密</button></div>`,
  css:`.pdc{display:flex;flex-direction:column;align-items:center;gap:12px}
  .pdc-txt{font-family:monospace;font-size:19px;color:#8fd9c4;letter-spacing:2px;min-height:28px;font-weight:700}
  .pdc-btn{padding:6px 14px;border:1px solid rgba(143,217,196,.35);border-radius:6px;background:transparent;color:#8fd9c4;font-size:10px;cursor:pointer}`,
  js:`(function(el){
    var t=el.querySelector('#pdcTxt'),src='DESIGN 2026',set='!<>-_\\\\/[]{}—=+*^?#01',raf;
    function run(){var prog=src.split('').map(function(){return 0;});
      function step(){var out='',done=true;
        for(var i=0;i<src.length;i++){if(prog[i]>=1){out+=src[i]===' '?' ':src[i];}
          else{out+=set[(Math.random()*set.length)|0];prog[i]+=0.03+Math.random()*0.05;done=false;}}
        t.textContent=out;if(!done)raf=requestAnimationFrame(step);}
      step();}
    run();el.querySelector('#pdcBtn').onclick=run;el._dispose=function(){cancelAnimationFrame(raf);};
  })(el)`
});

/* A15. 金属铬流动字 — canvasui Chrome Object 质感（重写旧版 tx-metal） */
add({id:'p-chrome-text',cat:'textefx',name:'液态铬文字',en:'Liquid Chrome',label:'文字',
  tags:['金属','铬','光泽','文字'],kbs:['tx-metal','col-light'],
  desc:'文字表面如液态金属流动，高光随动，冷峻高级。比静态金属渐变多一层流动感。',
  principle:'多层 background-clip:text 渐变叠加，用 background-position 动画驱动高光扫过，配合轻微 hue 变化。',
  html:`<div class="pcr"><div class="pcr-txt">CHROME</div><span class="pcr-tip">液态金属 · 流动高光</span></div>`,
  css:`.pcr{display:flex;flex-direction:column;align-items:center;gap:8px}
  .pcr-txt{font:900 46px/1 Georgia;letter-spacing:2px;
    background:linear-gradient(115deg,#4a5d57 0%,#e8f3ee 18%,#7a8f88 34%,#f5fbf8 50%,#4a5d57 66%,#c9ded6 82%,#3c4b46 100%);
    background-size:250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;
    animation:pcrFlow 6s linear infinite;text-shadow:0 2px 1px rgba(255,255,255,.15)}
  @keyframes pcrFlow{to{background-position:250% 0}}
  .pcr-tip{font-size:9px;color:#6b7d77;letter-spacing:1px}`,
  js:``
});

/* ============================================================
   B. 补充知识词条（约 30 条），扩充 book 的知识覆盖面
   ============================================================ */
var KX=KB;
var newKB=[
  /* UX 定律补充 */
  {id:'q-effort',cat:'uxlaw',term:'认知努力最小化',en:'Cognitive Effort Minimization',def:'用户倾向于选择认知负担最低的路径，界面应减少思考成本。',detail:'从米勒定律延伸：不只是记忆容量，还包括决策、理解、记忆的全部心理成本。减少选择、使用熟悉的模式、提供默认值，都是降低认知努力的手段。',use:'精简选项、默认选中常见值、用图标+文字双重编码、减少表单字段。',tags:['认知','效率','决策']},
  {id:'q-progressive',cat:'uxlaw',term:'渐进披露',en:'Progressive Disclosure',def:'只展示当前必需的信息与功能，将复杂内容分层隐藏，按需呈现。',detail:'降低初始认知负荷的经典策略。把高级选项收进「更多设置」，把详细信息放进展开区，让用户逐步深入而不被淹没。',use:'高级设置折叠、详情页展开更多、向导式分步表单。',tags:['复杂度','分层','信息架构']},
  {id:'q-recognition',cat:'uxlaw',term:'识别优于回忆',en:'Recognition over Recall',def:'识别熟悉选项比从零回忆信息更省力，界面应尽量提供可识别的线索。',detail:'尼ielsen 十大可用性原则之一。回忆要求用户在大脑中检索，识别只需确认。因此可见的选项、历史记录、缩略图都比空白输入框友好。',use:'最近使用、图标按钮、下拉建议、可见路径面包屑。',tags:['记忆','可用性',' Nielsen']},
  {id:'q-forgiveness',cat:'uxlaw',term:'容错原则',en:'Error Forgiveness',def:'好的设计应预防错误发生，并在错误发生时提供清晰的恢复路径。',detail:'包括三层：预防（约束与确认）、容错（撤销与自动保存）、恢复（明确错误说明与修复建议）。永远不要只显示「操作失败」。',use:'撤销重做、自动保存、表单实时校验、人话错误提示。',tags:['错误','容错','恢复']},
  {id:'q-feedback',cat:'uxlaw',term:'反馈原则',en:'Feedback Principle',def:'系统应在合理时间内对每个操作给出明确反馈，让用户知道发生了什么。',detail:'反馈要及时（<100ms 感知即时）、明确（状态可见）、恰当（强度匹配重要性）。无声的成功会让用户重复点击，过度的反馈又会干扰。',use:'按钮 loading 态、Toast 提示、进度条、微动效确认。',tags:['反馈','状态','响应']},
  {id:'q-affordance',cat:'gestalt',term:'示能',en:'Affordance',def:'物体或界面暗示其使用方式的属性，让用户一眼知道该如何操作。',detail:'由 Gibson 提出、Norman 引入设计。按钮的凸起暗示可点、凹槽暗示可输入。数字界面中通过阴影、颜色、形状、光标变化传达可交互性。',use:'按钮立体感、可拖拽手柄、hover 光标变化、下划线表示链接。',tags:['示能','可发现性','交互']},
  {id:'q-signifier',cat:'gestalt',term:'意符',en:'Signifier',def:'明示操作位置与方式的信号，是示能的可见提示。',detail:'与示能配对的概念：示能是"能做什么"，意符是"在哪里、怎么做"。例如门上的把手是示能，把手上的推拉标识是意符。',use:'图标、标签、箭头、微文案引导用户操作。',tags:['意符','引导','信号']},
  /* 字体补充 */
  {id:'q-kerning2',cat:'typo',term:'字偶距微调',en:'Kerning Pair',def:'针对特定字符对调整间距，解决如 AV、To 等组合的视觉空隙。',detail:'字体内置 kerning 表定义字符对的间距调整。CSS 用 font-kerning:auto 启用。大写字母组合与标点相邻处最需要关注。',use:'标题大字、品牌字标、Logo 文字需手动微调。',tags:['字体','间距','排版']},
  {id:'q-optical2',cat:'typo',term:'光学对齐',en:'Optical Alignment',def:'按视觉感知而非几何边界对齐，圆形与尖角需要溢出边界才显对齐。',detail:'几何对齐在技术上精确，但人眼会误判。圆形需略微超出、方形需略微内收，才能看起来齐平。这是高级排版的关键细节。',use:'图标与文字对齐、圆形头像与文本基线、按钮内图标微调。',tags:['对齐','视觉','细节']},
  {id:'q-hierarchy-type',cat:'typo',term:'字体层级',en:'Type Hierarchy',def:'通过字号、字重、颜色、间距建立信息的视觉优先级。',detail:'清晰的层级让读者瞬间识别主次。常用 4–6 级字号，配合字重与颜色区分。比例可参考 1.25（Major Third）或 1.333（Perfect Fourth）模数。',use:'标题/副标/正文/注释四级体系、模块化的 type scale。',tags:['层级','字号','模数']},
  {id:'q-vertical-rhythm',cat:'typo',term:'垂直韵律',en:'Vertical Rhythm',def:'段落、行距、间距基于统一基线网格，形成连贯的纵向节奏。',detail:'设定基础行高（如 24px），所有垂直间距为其整数倍，让多栏、多段落文字在纵向上对齐，阅读更平滑。',use:'长文排版、博客、书籍式页面、多栏布局。',tags:['网格','节奏','正文']},
  /* 色彩补充 */
  {id:'q-tint-shade',cat:'color',term:'色调与色阶',en:'Tint & Shade',def:'在原色中加白得到 tint（明度提高），加黑得到 shade（明度降低），构成色阶。',detail:'设计系统的色彩层级由此构建：主色 + 若干 tint/shade 生成 hover、active、disabled 等状态，保证色彩和谐统一。',use:'按钮状态色、主题色板、背景层次。',tags:['色阶','状态','设计系统']},
  {id:'q-relative-color',cat:'color',term:'相对色彩',en:'Relative Color',def:'色彩感知受相邻色影响，同一颜色在不同背景下看起来不同。',detail:'这是同时对比与 Bezold 效应的统称。选择配色时必须在真实上下文中检验，孤立看色卡容易误判。',use:'深色/浅色主题分别校验、相邻色对比检查。',tags:['感知','对比','上下文']},
  {id:'q-color-meaning',cat:'color',term:'色彩语义',en:'Color Semantics',def:'色彩承载文化与功能含义，应一致地用于表达状态与含义。',detail:'红色表错误/危险、绿色表成功、黄色表警告（在多数场景）。不应仅靠颜色传达信息，需配合图标与文字，照顾色觉障碍用户。',use:'表单校验、状态标签、通知类型。',tags:['语义','状态','无障碍']},
  /* 布局补充 */
  {id:'q-bento',cat:'layout',term:'Bento 网格',en:'Bento Grid',def:'类似日式便当的多尺寸卡片网格，用不同跨度的模块组织异质内容。',detail:'通过 grid 的 span 控制卡片大小，形成有节奏的版面。适合展示功能矩阵、产品介绍、仪表盘，视觉丰富而不杂乱。',use:'产品特性展示、个人主页、SaaS 落地页。',tags:['网格','卡片','布局']},
  {id:'q-sacred',cat:'layout',term:'神圣比例',en:'Sacred Geometry',def:'用黄金比、根号矩形等几何比例组织版面，追求和谐美感。',detail:'从黄金分割（1:1.618）到 ISO 纸张（√2 矩形），这些比例被认为具有天然的视觉和谐感，可作为栅格与留白的底层依据。',use:'版面分割、图片裁切、封面构图。',tags:['比例','几何','构图']},
  {id:'q-safe-area',cat:'layout',term:'安全区域',en:'Safe Area',def:'避开设备刘海、状态栏、圆角等不可交互区域的内容布局边界。',detail:'移动端必须有安全区意识，用 env(safe-area-inset-*) 设置内边距，避免关键内容被系统 UI 遮挡。',use:'移动 App、全面屏设备、固定底栏。',tags:['移动端','适配','安全']},
  /* 动效补充 */
  {id:'q-flip',cat:'motion',term:'FLIP 动画',en:'FLIP Animation',def:'First-Last-Invert-Play：通过 transform 补偿布局变化，实现高性能的位置过渡。',detail:'直接动画 top/left 会触发重排，性能差。FLIP 先记录前后位置，用 transform 反向抵消再从零过渡，只触发合成，60fps 流畅。',use:'列表重排、卡片展开、网格筛选过渡。',tags:['FLIP','性能','布局动画']},
  {id:'q-easing-curve',cat:'motion',term:'缓动曲线',en:'Easing Curve',def:'描述动画速度随时间变化的曲线，决定运动的"手感"。',detail:'ease-out 减速适合入场、ease-in 加速适合退场、ease-in-out 适合位移。自定义 cubic-bezier 可创造品牌化的独特节奏。',use:'所有过渡与动画、微交互、页面转场。',tags:['缓动','贝塞尔','手感']},
  {id:'q-motion-meaning',cat:'motion',term:'有意义的动效',en:'Meaningful Motion',def:'动效应传达空间关系、因果关系或状态变化，而非纯粹的装饰。',detail:'好的动效回答"发生了什么""从哪里来""到哪里去"。空洞的旋转与弹跳会分散注意力，还可能引发晕眩。',use:'页面转场表达层级、共享元素表达关联。',tags:['动效原则','意义','克制']},
  /* 无障碍补充 */
  {id:'q-screenreader',cat:'a11y',term:'屏幕阅读器',en:'Screen Reader',def:'将界面文本转换为语音或盲文的辅助技术，是无障碍设计的核心对象。',detail:'需保证语义化 HTML、正确的 ARIA 标签、合理的焦点顺序、图片 alt 文本。不要用 div 模拟按钮，不要用颜色单独传达信息。',use:'语义标签、aria-label、role、跳过导航链接。',tags:['无障碍','ARIA','语义']},
  {id:'q-wcag-aaa',cat:'a11y',term:'WCAG AAA',en:'WCAG Level AAA',def:'Web 内容无障碍指南的最高合规级别，对比度要求达 7:1（正文）。',detail:'AA 级对比度 4.5:1 是多数网站的目标，AAA 级 7:1 适用于高要求场景。理解门槛、认知无障碍也纳入考量。',use:'政府/公共网站、高对比度模式、老年友好设计。',tags:['WCAG','对比度','标准']},
  {id:'q-motion-a11y',cat:'a11y',term:'减少动态偏好',en:'Reduced Motion',def:'尊重用户在系统中设置的减少动画偏好，降低动效强度。',detail:'通过 @media (prefers-reduced-motion: reduce) 关闭或简化动画，照顾前庭功能障碍与晕动症用户。这是无障碍的基本要求。',use:'全局媒体查询、禁用自动播放、保留状态变化的最小反馈。',tags:['无障碍','动效','媒体查询']},
  /* 设计系统补充 */
  {id:'q-grid-system',cat:'ds',term:'栅格系统',en:'Grid System',def:'由列、间距、边距构成的布局骨架，保证多页面的一致性。',detail:'常见 12 栏栅格，配合 gutter 与 margin。响应式断点下调整列数（如移动 4 栏、桌面 12 栏），让布局有秩序且灵活。',use:'网页布局、后台系统、响应式设计。',tags:['栅格','布局','一致性']},
  {id:'q-variant',cat:'ds',term:'组件变体',en:'Component Variant',def:'同一组件的不同状态与尺寸组合，如按钮的主/次/危险 × 大/中/小。',detail:'变体让组件库覆盖多样场景而保持血缘一致。Figma 的 Variants 与代码的 props 一一对应，是设计与开发的契约。',use:'按钮、输入框、标签的 size/variant 属性。',tags:['组件','变体','Figma']},
  {id:'q-token',cat:'ds',term:'设计令牌',en:'Design Token',def:'将颜色、间距、字体等设计决策命名为变量，作为设计与开发的单一事实来源。',detail:'Token 分层：基础令牌（色值）→ 语义令牌（主色/危险色）→ 组件令牌。修改一处即可全局同步主题，是实现主题化的基础。',use:'主题切换、多品牌、设计-开发一致性。',tags:['Token','变量','主题']},
  /* UI 组件补充 */
  {id:'q-command',cat:'ui',term:'命令面板',en:'Command Palette',def:'通过键盘唤起的全局搜索与操作面板，快速执行命令。',detail:'以 ⌘K 唤起，模糊搜索功能与内容，减少层层点击。是现代效率工具（Figma、Linear、Notion）的标志性交互。',use:'全局搜索、快捷操作、导航跳转。',tags:['命令','快捷键','效率']},
  {id:'q-toast',cat:'ui',term:'轻量提示',en:'Toast',def:'短暂出现在屏幕角落的非模态反馈，不打断当前操作。',detail:'用于确认轻量结果（已保存、已复制）。应自动消失、可手动关闭、支持堆叠，重要操作不适合用 Toast（应用 Modal）。',use:'操作成功提示、后台任务完成通知。',tags:['反馈','提示','非模态']},
  {id:'q-drawer',cat:'ui',term:'抽屉',en:'Drawer',def:'从屏幕边缘滑入的面板，承载次级内容而不离开当前上下文。',detail:'比 Modal 更轻量，适合详情预览、筛选面板、导航菜单。需注意焦点管理与关闭方式（遮罩点击、Esc、关闭按钮）。',use:'详情侧栏、筛选器、移动端导航。',tags:['抽屉','面板','导航']},
  {id:'q-empty',cat:'ui',term:'空状态',en:'Empty State',def:'无内容时的界面状态，用插画与文案引导用户下一步操作。',detail:'好的空状态不是空白，而是机会：解释为什么空、提供行动入口、传达品牌个性。是常被忽略却影响体验的细节。',use:'列表为空、搜索无结果、首次使用引导。',tags:['空状态','引导','文案']},
  /* 设计流程补充 */
  {id:'q-designsystem',cat:'process',term:'设计系统',en:'Design System',def:'组件、规范、原则与工具的系统化集合，支撑团队规模化设计。',detail:'不只是组件库，还包括设计语言、Token、文档、贡献指南。价值在于一致性、效率与可规模化协作。',use:'跨团队协作、多产品线、设计开发协同。',tags:['设计系统','规范','协作']},
  {id:'q-handoff',cat:'process',term:'设计交付',en:'Design Handoff',def:'设计师向开发传递设计意图与标注的过程。',detail:'清晰的标注（尺寸、间距、状态、动效）+ 可交互原型 + 设计 Token，能大幅减少还原偏差与反复沟通。',use:'标注工具、动效说明、组件文档。',tags:['交付','协作','标注']}
];
var _kbSeen={};KB.forEach(function(k){_kbSeen[k.id]=1;});
newKB.forEach(function(k){ if(!_kbSeen[k.id]){ _kbSeen[k.id]=1; KX.push(k); } });

/* ============================================================
   C. 为新词条自动生成概念可视化示例（保证 100% 词条可预览）
   自带深色底，任何主题下都清晰
   ============================================================ */
var viz={
 'q-effort':'<div style="display:flex;align-items:center;gap:8px;font-size:11px;color:#9fb0aa"><span>A</span><span style="color:#8fd9c4">━━ 最短路径</span><span>B</span></div>',
 'q-progressive':'<div style="display:flex;flex-direction:column;gap:5px;width:140px"><div style="padding:5px 9px;background:rgba(143,217,196,.16);border-radius:4px;color:#8fd9c4;font-size:10px">基础选项</div><div style="padding:5px 9px;border:1px dashed #3c7d70;border-radius:4px;color:#5fb8a3;font-size:10px">更多 ▾</div></div>',
 'q-recognition':'<div style="display:flex;gap:6px"><span style="padding:5px 10px;border:1px solid #8fd9c4;border-radius:5px;color:#8fd9c4;font-size:10px">✓ 常见项</span><span style="padding:5px 10px;border:1px solid #2a3a34;border-radius:5px;color:#5a6d66;font-size:10px">其他</span></div>',
 'q-forgiveness':'<div style="display:flex;gap:10px;font-size:11px"><span style="color:#5fb8a3">↶ 撤销</span><span style="color:#8fd9c4">✓ 自动保存</span></div>',
 'q-feedback':'<div style="display:flex;align-items:center;gap:8px"><div style="width:20px;height:20px;border:2px solid #8fd9c4;border-top-color:transparent;border-radius:50%;animation:pspin .8s linear infinite"></div><span style="color:#8fd9c4;font-size:10px">处理中</span></div><style>@keyframes pspin{to{transform:rotate(360deg)}}</style>',
 'q-affordance':'<div style="padding:8px 16px;background:#3c7d70;border-radius:6px;color:#0d1512;font-size:11px;box-shadow:0 4px 0 #2a5a50">可点击 ↗</div>',
 'q-signifier':'<div style="display:flex;align-items:center;gap:8px;font-size:11px;color:#8fd9c4"><span style="font-size:15px">⇥</span> 推 / 拉 标识</div>',
 'q-kerning2':'<div style="font-size:30px;color:#8fd9c4;font-family:Georgia,serif;letter-spacing:-1px">A<span style="color:#5fb8a3">V</span> To</div>',
 'q-optical2':'<div style="display:flex;gap:12px;align-items:center"><span style="width:30px;height:30px;border:1px solid #8fd9c4;border-radius:50%;display:grid;place-items:center;font-size:9px;color:#8fd9c4">圆</span><span style="width:30px;height:30px;border:1px solid #8fd9c4;border-radius:3px;display:grid;place-items:center;font-size:9px;color:#8fd9c4">方</span></div>',
 'q-hierarchy-type':'<div style="display:flex;flex-direction:column;gap:3px;width:150px"><span style="font-size:20px;font-weight:700;color:#e8efec">标题 H1</span><span style="font-size:14px;color:#8fd9c4">副标题 H2</span><span style="font-size:10px;color:#6b7d77">正文 Body</span></div>',
 'q-vertical-rhythm':'<div style="display:flex;flex-direction:column;gap:8px;width:150px"><div style="height:6px;background:#8fd9c4;border-radius:2px"></div><div style="height:6px;background:#5fb8a3;border-radius:2px"></div><div style="height:6px;background:#3c7d70;border-radius:2px"></div></div>',
 'q-tint-shade':'<div style="display:flex;border-radius:6px;overflow:hidden;width:150px"><i style="flex:1;height:28px;background:#c9eadd"></i><i style="flex:1;height:28px;background:#8fd9c4"></i><i style="flex:1;height:28px;background:#3c7d70"></i><i style="flex:1;height:28px;background:#244a41"></i></div>',
 'q-relative-color':'<div style="display:flex;gap:8px"><div style="width:46px;height:36px;background:#0d1512;display:grid;place-items:center"><i style="width:20px;height:20px;background:#8fd9c4"></i></div><div style="width:46px;height:36px;background:#e8efec;display:grid;place-items:center"><i style="width:20px;height:20px;background:#8fd9c4"></i></div></div>',
 'q-color-meaning':'<div style="display:flex;gap:10px;font-size:10px"><span style="color:#c97070">● 错误</span><span style="color:#8fd9c4">● 成功</span><span style="color:#b8cfc4">● 警告</span></div>',
 'q-bento':'<div style="display:grid;grid-template-columns:2fr 1fr;gap:4px;width:150px"><div style="height:26px;background:#8fd9c4;border-radius:4px"></div><div style="background:#3c7d70;border-radius:4px"></div><div style="height:20px;background:#2a3a34;border-radius:4px"></div><div style="height:20px;background:#5fb8a3;border-radius:4px"></div></div>',
 'q-sacred':'<svg width="120" height="70"><rect x="4" y="4" width="74" height="62" fill="none" stroke="#8fd9c4"/><rect x="78" y="4" width="38" height="62" fill="none" stroke="#5fb8a3"/><path d="M4 66 L120 4" stroke="#3c7d70" stroke-dasharray="3 2"/></svg>',
 'q-safe-area':'<div style="width:110px;height:52px;border:2px dashed #3c7d70;border-radius:10px;position:relative"><div style="position:absolute;inset:8px;background:rgba(143,217,196,.2);border-radius:6px;display:grid;place-items:center;font-size:9px;color:#8fd9c4">安全区</div></div>',
 'q-flip':'<div style="display:flex;flex-direction:column;gap:4px;width:130px"><div style="padding:5px;background:#8fd9c4;color:#0d1512;border-radius:4px;font-size:9px">01 → 02</div><div style="padding:5px;background:#24302b;color:#6b7d77;border-radius:4px;font-size:9px">02 → 01</div></div>',
 'q-easing-curve':'<svg width="130" height="60"><path d="M10 50 C40 50 90 10 120 10" stroke="#8fd9c4" stroke-width="2" fill="none"/><path d="M10 50 L120 10" stroke="#2a3a34" stroke-dasharray="3 3"/></svg>',
 'q-motion-meaning':'<div style="display:flex;align-items:center;gap:8px;font-size:10px;color:#9fb0aa"><span style="color:#5fb8a3">起点</span><span style="color:#8fd9c4">⟶ 路径明确 ⟶</span><span style="color:#5fb8a3">终点</span></div>',
 'q-screenreader':'<div style="display:flex;align-items:center;gap:8px;font-size:10px;color:#8fd9c4"><span style="font-size:18px">◉</span> 朗读：提交按钮</div>',
 'q-wcag-aaa':'<div style="display:flex;flex-direction:column;gap:4px;font-size:10px"><span style="background:#0d1512;color:#fff;padding:3px 8px;border-radius:3px">7:1 ✓ AAA</span><span style="background:#0d1512;color:#7a837f;padding:3px 8px;border-radius:3px">3:1 ✕</span></div>',
 'q-motion-a11y':'<div style="display:flex;gap:8px;align-items:center;font-size:10px;color:#8fd9c4"><kbd style="padding:4px 8px;border:1px solid #3c7d70;border-radius:4px">reduce</kbd> 动效降级</div>',
 'q-grid-system':'<div style="display:flex;gap:3px;width:150px">'+Array(12).fill('<i style="flex:1;height:26px;background:rgba(143,217,196,.25);border-radius:2px"></i>').join('')+'</div>',
 'q-variant':'<div style="display:flex;gap:6px;font-size:9px"><span style="padding:5px 9px;background:#8fd9c4;color:#0d1512;border-radius:4px">主/大</span><span style="padding:4px 8px;border:1px solid #8fd9c4;color:#8fd9c4;border-radius:4px">次/小</span></div>',
 'q-token':'<div style="font-family:monospace;font-size:10px;color:#8fd9c4;line-height:1.7">$color-primary<br>$space-4: 16px<br>$radius-md: 8px</div>',
 'q-command':'<div style="display:flex;align-items:center;gap:8px;padding:7px 10px;border:1px solid rgba(143,217,196,.4);border-radius:6px;font-size:10px;color:#8fd9c4"><span>⌕</span> 搜索命令… <kbd style="margin-left:auto;font-size:9px;color:#5fb8a3">⌘K</kbd></div>',
 'q-toast':'<div style="padding:8px 14px;background:#1b2a25;border:1px solid rgba(143,217,196,.35);border-radius:7px;color:#8fd9c4;font-size:10px;box-shadow:0 8px 20px rgba(0,0,0,.4)">✓ 已保存到本地</div>',
 'q-drawer':'<div style="display:flex;gap:6px;font-size:10px"><div style="width:60px;height:36px;background:#182622;border-radius:4px;display:grid;place-items:center;color:#5a6d66">主内容</div><div style="width:40px;height:36px;background:#3c7d70;border-radius:4px;display:grid;place-items:center;color:#0d1512">详情</div></div>',
 'q-empty':'<div style="display:flex;flex-direction:column;align-items:center;gap:5px;font-size:10px;color:#6b7d77"><span style="font-size:24px;color:#3c7d70">◌</span>暂无内容<span style="color:#8fd9c4">＋ 新建</span></div>',
 'q-designsystem':'<div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;width:140px;font-size:9px"><div style="padding:6px;background:rgba(143,217,196,.18);color:#8fd9c4;border-radius:4px">原则</div><div style="padding:6px;background:rgba(143,217,196,.12);color:#8fd9c4;border-radius:4px">Token</div><div style="padding:6px;background:rgba(143,217,196,.12);color:#8fd9c4;border-radius:4px">组件</div><div style="padding:6px;background:rgba(143,217,196,.18);color:#8fd9c4;border-radius:4px">文档</div></div>',
 'q-handoff':'<div style="display:flex;align-items:center;gap:8px;font-size:10px;color:#9fb0aa"><span style="color:#8fd9c4">设计稿</span>⟶<span style="padding:3px 7px;border:1px solid #3c7d70;border-radius:4px;color:#8fd9c4">标注</span>⟶<span style="color:#8fd9c4">代码</span></div>'
};
var covered={};DEMOS.forEach(function(d){(d.kbs||[]).forEach(function(id){covered[id]=1;});});
var kb2cat={uxlaw:'micro',gestalt:'fx',typo:'font',color:'color',layout:'layout',motion:'easing',a11y:'feedback',ds:'rules',ui:'card',process:'rules'};
newKB.forEach(function(k){
  if(covered[k.id]) return;
  // 没有专属可视化的词条只留空，不生成三圆点占位示例——避免无用功
  if(!viz[k.id]) return;
  var v=viz[k.id];
  var c=k.id.replace(/[^a-z0-9]/gi,'-');
  add({id:'auto-'+k.id,cat:kb2cat[k.cat]||'rules',name:k.term,en:k.en,label:'概念',
    tags:(k.tags||[]).slice(0,3).concat(['概念']),kbs:[k.id],desc:k.def,principle:(k.detail||k.def||'').slice(0,72),
    html:'<div class="qz-'+c+'"><div class="qz-tag">DESIGN CONCEPT</div><div class="qz-en">'+k.en+'</div><div class="qz-term">'+k.term+'</div><div class="qz-viz">'+v+'</div></div>',
    css:'.qz-'+c+'{width:88%;max-width:260px;background:#1a1a1d;border:1px solid rgba(255,255,255,.55);border-radius:10px;padding:14px 16px;box-shadow:0 8px 24px rgba(0,0,0,.3)}'+
        '.qz-'+c+' .qz-tag{font:8px monospace;letter-spacing:2px;color:#8a8a90}'+
        '.qz-'+c+' .qz-en{font:italic 14px Georgia,serif;color:#f0f0ee;margin:6px 0 2px}'+
        '.qz-'+c+' .qz-term{font-size:11px;color:#b8b8bd;margin-bottom:10px}'+
        '.qz-'+c+' .qz-viz{display:flex;align-items:center;justify-content:center;min-height:46px}'});
});

/* __PLUS_MORE__ */

})();
