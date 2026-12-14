/* ============================================================
   NoiseBg — Grain Background（AI Canvas · MIT）
   来源：aicanvas.me/r/noise-bg.json（registry:ui，真实组件源码）
   适配说明：原组件为 React + Tailwind。本站为零依赖静态工程，
   故将同一算法等价移植为原生 Canvas；点色改为跟随主题色 --accent。
   ------------------------------------------------------------
   首页（封面）：鼠标照亮 + 邻近连线 + 逐帧缓动（互动特效）。
   其它页（目录/词条/示例）：只绘制一次静态颗粒，不跑动画、不响应鼠标，
   既保留质感又避免干扰阅读，同时省去不必要的逐帧开销。
   ============================================================ */
(function(){
'use strict';
var canvas=document.getElementById('noiseBg');
if(!canvas||!canvas.getContext) return;
var ctx=canvas.getContext('2d');

/* 视觉参数：放大颗粒、降低密度、提高亮度，让背景特效清晰可辨 */
var DENSITY=1/240, MAX_DOTS=1400, RADIUS=260, NEIGHBOUR_D=60;
var BASE_A_DARK=0.28, BASE_A_LIGHT=0.34, PEAK_A=0.62;

var dots=[],pairs=[],animId=0,cw=0,ch=0;
var mouse={x:-99999,y:-99999};
var dotRGB='255,255,255', baseA=BASE_A_DARK;
var interactive=false;   // 当前是否处于首页互动模式

function hex2rgb(h){
  h=h.replace('#','');
  if(h.length===3) h=h.split('').map(function(c){return c+c;}).join('');
  return [parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)];
}
function readTheme(){
  var root=document.documentElement;
  var light=root.getAttribute('data-theme')==='light';
  var acc=(getComputedStyle(root).getPropertyValue('--accent')||'').trim();
  if(!/^#[0-9a-f]{6}$/i.test(acc)) acc='#e8985a';
  dotRGB=hex2rgb(acc).join(',');
  baseA=light?BASE_A_LIGHT:BASE_A_DARK;
}

function build(){
  var dpr=window.devicePixelRatio||1;
  cw=window.innerWidth; ch=window.innerHeight;
  canvas.width=Math.round(cw*dpr);
  canvas.height=Math.round(ch*dpr);
  canvas.style.width=cw+'px';
  canvas.style.height=ch+'px';
  ctx.setTransform(dpr,0,0,dpr,0,0);

  var count=Math.min(Math.round(cw*ch*DENSITY),MAX_DOTS);
  dots=[];
  for(var i=0;i<count;i++) dots.push({x:Math.random()*cw,y:Math.random()*ch,b:0});

  var nd2=NEIGHBOUR_D*NEIGHBOUR_D;
  pairs=[];
  for(var a=0;a<dots.length;a++){
    for(var b=a+1;b<dots.length;b++){
      var dx=dots[a].x-dots[b].x, dy=dots[a].y-dots[b].y;
      if(dx*dx+dy*dy<nd2) pairs.push([dots[a],dots[b]]);
    }
  }
}

/* 绘制一帧。param mode: 'interactive'=逐帧缓动并响应鼠标；'static'=静态底纹 */
function draw(mode){
  ctx.clearRect(0,0,cw,ch);
  var r2=RADIUS*RADIUS, act=(mode==='interactive');
  for(var k=0;k<dots.length;k++){
    var d=dots[k];
    var tgt=0;
    if(act){
      var dx=d.x-mouse.x, dy=d.y-mouse.y, dist2=dx*dx+dy*dy;
      tgt=dist2<r2?Math.exp(-dist2/(r2*0.25)):0;
      d.b+=(tgt>d.b?0.16:0.07)*(tgt-d.b);
      if(d.b<0.004) d.b=0;
    }else d.b=0;
    var alpha=baseA+(PEAK_A-baseA)*d.b;
    var sz=1.8+d.b*2.6;
    ctx.fillStyle='rgba('+dotRGB+','+alpha.toFixed(2)+')';
    ctx.fillRect(d.x-sz/2,d.y-sz/2,sz,sz);
  }
  /* 连线只在首页互动模式出现，静态页不画 */
  if(act){
    for(var p=0;p<pairs.length;p++){
      var A=pairs[p][0], B=pairs[p][1];
      if(A.b<0.05||B.b<0.05) continue;
      var lineAlpha=Math.min(A.b,B.b)*0.22;
      ctx.strokeStyle='rgba('+dotRGB+','+lineAlpha.toFixed(2)+')';
      ctx.lineWidth=0.9;
      ctx.beginPath();
      ctx.moveTo(A.x,A.y);
      ctx.lineTo(B.x,B.y);
      ctx.stroke();
    }
  }
}

function frame(){
  if(!interactive) return;
  draw('interactive');
  animId=requestAnimationFrame(frame);
}

/* 根据当前视图切换：封面=互动，其它页=静态（只画一次） */
function applyViewMode(){
  var v=(document.body&&document.body.getAttribute('data-view'))||'cover';
  var want=(v==='cover');
  if(want===interactive){ if(!want) draw('static'); return; }
  interactive=want;
  if(animId){ cancelAnimationFrame(animId); animId=0; }
  if(interactive){
    for(var i=0;i<dots.length;i++) dots[i].b=0;
    frame();
  }else{
    draw('static');
  }
}

window.addEventListener('mousemove',function(e){ if(!interactive)return; mouse.x=e.clientX; mouse.y=e.clientY; },{passive:true});
window.addEventListener('mouseout',function(e){ if(!interactive)return; if(!e.relatedTarget){ mouse.x=-99999; mouse.y=-99999; } });
window.addEventListener('touchmove',function(e){ if(!interactive)return; var t=e.touches[0]; if(t){ mouse.x=t.clientX; mouse.y=t.clientY; } },{passive:true});
window.addEventListener('touchend',function(){ mouse.x=-99999; mouse.y=-99999; });
window.addEventListener('resize',function(){ build(); applyViewMode(); });

/* 主题色 / 明暗 / 视图切换时重新取色并同步互动模式 */
var mo=new MutationObserver(function(){ readTheme(); applyViewMode(); });
mo.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme','data-accent','style']});
if(document.body) mo.observe(document.body,{attributes:true,attributeFilter:['data-view']});

readTheme(); build(); applyViewMode();
})();