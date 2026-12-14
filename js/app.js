/* ============================================================
   Design Encyclopedia Pro — 应用逻辑
   ============================================================ */
(function(){
'use strict';

var DEMOS = window.DEMOS || [];
var KB = window.KB || [];
var CATS = window.CATS || [];
var KB_CATS = window.KB_CATS || [];
var I18N = window.I18N || {t:function(k){return k;},isEN:function(){return false;},name:function(i){return i.term||i.name||'';}};
function t(k){ return I18N.t(k); }
function dname(item){ return I18N.name(item); }
function catName(c){ if(!c) return ''; return I18N.isEN()&&c.en?c.en:c.name; }
/* 详情正文的英文层（由 i18n-content.js 提供；未翻译时回退中文） */
function kfield(k,f){ return I18N.content('kb',k.id,f,k[f]||''); }
function dfield(d,f){ return I18N.content('demo',d.id,f,d[f]||''); }
function ktags(k){ return I18N.contentTags('kb',k.id,k.tags||[]); }
function dtags(d){ return I18N.contentTags('demo',d.id,d.tags||[]); }
function cdesc(c){ return I18N.content('cats',c&&c.id,'desc',(c&&c.desc)||''); }

/* ---------- 全局状态 ---------- */
/* 一级大分类：把 18 个示例分类归入 4 卷，供左侧三级目录顶部胶囊使用 */
var GROUPS=[
  {id:'g-type',  icon:'Aa', zh:'排版与文字', en:'Type & Typography', cats:['font','textefx','icon']},
  {id:'g-visual',icon:'◈', zh:'色彩与视觉', en:'Color & Visuals',     cats:['color','bg','3d','fx']},
  {id:'g-motion',icon:'∿', zh:'动效与滚动', en:'Motion & Scroll',     cats:['easing','scroll','loading']},
  {id:'g-ui',    icon:'⊞', zh:'界面与系统', en:'UI & Systems',        cats:['micro','nav','form','feedback','card','dataviz','layout','rules']}
];
function groupOf(cat){ for(var i=0;i<GROUPS.length;i++){ if(GROUPS[i].cats.indexOf(cat)>=0) return GROUPS[i]; } return null; }
function groupName(g){ return I18N.isEN()?g.en:g.zh; }
/* 词条一级大分类（与示例页结构统一） */
var KB_GROUPS=[
  {id:'k-principle',icon:'⚖', zh:'原理与定律', en:'Principles & Laws', cats:['uxlaw','gestalt']},
  {id:'k-lang',     icon:'Aa', zh:'语言与色彩', en:'Type & Color',      cats:['typo','color']},
  {id:'k-struct',   icon:'⊞', zh:'结构与动效', en:'Layout & Motion',   cats:['layout','motion']},
  {id:'k-system',   icon:'◈', zh:'系统与流程', en:'Systems & Process', cats:['a11y','ds','ui','process']}
];
function kbGroupOf(cat){ for(var i=0;i<KB_GROUPS.length;i++){ if(KB_GROUPS[i].cats.indexOf(cat)>=0) return KB_GROUPS[i]; } return null; }

var state = {
  view:'cover',        // cover | contents | lexicon | gallery
  demoCat:'all',
  demoGroup:'g-type',  // 当前一级大分类（示例）
  kbCat:'all',
  kbGroup:'k-principle', // 当前一级大分类（词条）
  query:'',
  favs:loadFavs(),
  // 二级抽屉默认全部收起；这里记录当前被展开的分类
  openDemo:{},
  openKB:{}
};

function loadFavs(){
  try{ return JSON.parse(localStorage.getItem('de_favs')||'[]'); }catch(e){ return []; }
}
function saveFavs(){ localStorage.setItem('de_favs',JSON.stringify(state.favs)); }

/* ---------- 工具 ---------- */
function $(s,r){ return (r||document).querySelector(s); }
function $$(s,r){ return Array.prototype.slice.call((r||document).querySelectorAll(s)); }
function esc(s){ return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }
function openDrawer(el){ el.classList.add('open'); $('#drawerMask').classList.add('show'); }
function closeDrawers(){
  $$('.drawer').forEach(function(d){d.classList.remove('open');});
  var m=$('#drawerMask'); if(m)m.classList.remove('show');
  // 从词条跳来的示例：点击空白回退到词条详情（一次性）
  if(demoFromKB){ var kb=demoFromKB; demoFromKB=null; openKB(kb); }
}
/* 强制关闭（不回退），用于显式关闭按钮 / Esc */
function closeDrawersHard(){ demoFromKB=null; $$('.drawer').forEach(function(d){d.classList.remove('open');}); var m=$('#drawerMask'); if(m)m.classList.remove('show'); }
function toast(msg){
  var t=$('#toast'); t.textContent=msg; t.classList.add('show');
  clearTimeout(t._t); t._t=setTimeout(function(){t.classList.remove('show');},2000);
}

/* ---------- 注入所有 demo 的 CSS ---------- */
function injectDemoCSS(){
  var css=DEMOS.map(function(d){return d.css||'';}).join('\n');
  var style=document.createElement('style');
  style.id='demoStyles';
  style.textContent=css;
  document.head.appendChild(style);
}

/* ---------- 语言 ---------- */
function initLang(){
  var saved=localStorage.getItem('de_lang')||'zh';
  I18N.setLang(saved);
  updateLangBtn();
}
function toggleLang(){
  var next=I18N.isEN()?'zh':'en';
  I18N.setLang(next);
  localStorage.setItem('de_lang',next);
  applyI18n();
  updateLangBtn();
  // 重新渲染当前视图与可能打开的详情
  renderCover();
  animateNumbers();
  if(state.view==='contents') renderContents();
  if(state.view==='lexicon') renderLexicon();
  if(state.view==='gallery') renderGallery();
  positionNavSlider(false);
  // 翻译后统一回到内容顶部（不在下方停留）
  scrollMainTop();
  // 刷新当前打开的详情
  var kbOpen=$('#kbDrawer').classList.contains('open');
  var zoomOpen=$('#zoomOverlay').classList.contains('show');
  if(kbOpen && state._curKB) openKB(state._curKB);
  if(zoomOpen && zoomCurrent) openZoom(zoomCurrent.id,zoomFromKB);
  toast(next==='en'?'Switched to English':'已切换为中文');
}
function updateLangBtn(){
  var b=$('#langBtn'); if(b) b.textContent=I18N.isEN()?'中':'EN';
}
function applyI18n(){
  $$('[data-i18n]').forEach(function(el){ var v=t(el.getAttribute('data-i18n')); if(v) el.textContent=v; });
  $$('[data-i18n-ph]').forEach(function(el){ el.setAttribute('placeholder',t(el.getAttribute('data-i18n-ph'))); });
  // 对照副标题：英文模式下显示中文原名，避免与主标题重复
  $$('[data-i18n-alt]').forEach(function(el){
    var key=el.getAttribute('data-i18n-alt'),e=I18N.DICT[key];
    if(!e) return;
    if(!el._orig) el._orig=el.textContent;
    el.textContent=I18N.isEN()?e.zh:el._orig;
  });
}

/* ---------- 主题色（点缀色）---------- */
var ACCENTS=[
  {id:'orange',name:'暖橙',color:'#e8985a'},
  {id:'teal',name:'青绿',color:'#8fd9c4'},
  {id:'blue',name:'雾蓝',color:'#7fa8d9'},
  {id:'violet',name:'淡紫',color:'#a68cd0'},
  {id:'rose',name:'玫红',color:'#d98a9b'}
];
/* ---- 自定义色：由基色派生整套主题变量（明暗主题各一套） ---- */
function hex2rgb(h){ h=h.replace('#',''); if(h.length===3) h=h.split('').map(function(c){return c+c;}).join('');
  return [parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16)]; }
function rgb2hsl(r,g,b){ r/=255;g/=255;b/=255;
  var mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn,h=0,s=0,l=(mx+mn)/2;
  if(d){ s=d/(1-Math.abs(2*l-1));
    if(mx===r) h=((g-b)/d)%6; else if(mx===g) h=(b-r)/d+2; else h=(r-g)/d+4;
    h*=60; if(h<0) h+=360; }
  return [h,s,l]; }
function hsl2hex(h,s,l){ h=((h%360)+360)%360; s=Math.max(0,Math.min(1,s)); l=Math.max(0,Math.min(1,l));
  var c=(1-Math.abs(2*l-1))*s, x=c*(1-Math.abs((h/60)%2-1)), m=l-c/2, r,g,b;
  if(h<60){r=c;g=x;b=0;} else if(h<120){r=x;g=c;b=0;} else if(h<180){r=0;g=c;b=x;}
  else if(h<240){r=0;g=x;b=c;} else if(h<300){r=x;g=0;b=c;} else {r=c;g=0;b=x;}
  return '#'+[r,g,b].map(function(v){return ('0'+Math.round((v+m)*255).toString(16)).slice(-2);}).join(''); }
function hexA(hex,a){ var c=hex2rgb(hex); return 'rgba('+c[0]+','+c[1]+','+c[2]+','+a+')'; }

/* 依据基色与当前主题，生成并写入整套派生变量（内联覆盖 CSS 色板） */
function applyCustomAccent(hex){
  var hsl=rgb2hsl.apply(null,hex2rgb(hex)), h=hsl[0], s=Math.max(.32,hsl[1]);
  var light=document.documentElement.getAttribute('data-theme')==='light';
  // 暗色主题：提亮到中高明度；亮色主题：压暗到中低明度保证对比
  var baseL = light ? Math.min(.46,Math.max(.34,hsl[2]*.82)) : Math.max(.60,Math.min(.70,hsl[2]));
  s = light ? Math.min(.72,s) : Math.min(.68,s);
  var c1=hsl2hex(h,s,baseL);
  var c2=hsl2hex(h,s,baseL-(light?.07:.09));
  var c3=hsl2hex(h,s,light?baseL+.12:baseL+.10);
  var c4=hsl2hex(h,s,baseL+.04);
  var c5=c1;
  var c6=hsl2hex(h,s,light?baseL+.18:baseL+.17);
  var softA=light?.10:.13, lineA=light?.35:.34;
  var vars={
    '--c1':c1,'--c2':c2,'--c3':c3,'--c4':c4,'--c5':c5,'--c6':c6,
    '--accent':c1,'--accent-soft':hexA(c1,softA),'--accent-line':hexA(c1,lineA),
    '--grad':'linear-gradient(135deg,'+c3+','+c2+')',
    '--grad2':'linear-gradient(135deg,'+c4+','+hsl2hex(h,s,baseL-(light?.13:.17))+')',
    '--grad3':'linear-gradient(135deg,'+c6+','+c1+')'
  };
  var root=document.documentElement;
  Object.keys(vars).forEach(function(k){ root.style.setProperty(k,vars[k]); });
}
function clearCustomAccent(){
  var keys=['--c1','--c2','--c3','--c4','--c5','--c6','--accent','--accent-soft','--accent-line','--grad','--grad2','--grad3'];
  keys.forEach(function(k){ document.documentElement.style.removeProperty(k); });
}

function initAccent(){
  var saved=localStorage.getItem('de_accent')||'orange';
  var customHex=localStorage.getItem('de_accent_custom');
  if(saved==='custom'&&customHex){ applyCustomAccent(customHex); }
  else document.documentElement.setAttribute('data-accent',saved);
  renderSwatches();
}
function renderSwatches(){
  var cur=document.documentElement.getAttribute('data-accent')||'orange';
  var box=$('#ppSwatches'); if(!box) return;
  box.innerHTML=ACCENTS.map(function(a){
    return '<button class="pp-sw '+(cur===a.id?'on':'')+'" data-acc="'+a.id+'" title="'+a.name+'"><i style="background:'+a.color+'"></i></button>';
  }).join('')+'<button class="pp-sw '+(cur==='custom'?'on':'')+'" data-acc="custom" title="'+t('palette_custom')+'"><i class="pp-sw-custom-dot"></i></button>';
  $$('.pp-sw',box).forEach(function(b){ b.onclick=function(){ if(b.dataset.acc==='custom') return; setAccent(b.dataset.acc); }; });
  // 自定义色圆点显示当前自定义色或彩环
  var dot=$('.pp-sw-custom-dot',box);
  if(dot){ var ch=localStorage.getItem('de_accent_custom');
    dot.style.background=ch?ch:'conic-gradient(#e8985a,#8fd9c4,#7fa8d9,#a68cd0,#d98a9b,#e8985a)'; }
}
function setAccent(id){
  if(id==='custom') return;
  clearCustomAccent();
  document.documentElement.setAttribute('data-accent',id);
  localStorage.setItem('de_accent',id);
  localStorage.removeItem('de_accent_custom');
  var cp=$('#ppCustomColor'); if(cp){ var a=ACCENTS.find(function(x){return x.id===id;}); if(a) cp.value=a.color; }
  renderSwatches();
}
function initCustomColor(){
  var cp=$('#ppCustomColor'); if(!cp) return;
  var saved=localStorage.getItem('de_accent_custom');
  if(saved) cp.value=saved;
  cp.addEventListener('input',function(){
    var hex=cp.value;
    localStorage.setItem('de_accent_custom',hex);
    localStorage.setItem('de_accent','custom');
    document.documentElement.removeAttribute('data-accent');
    applyCustomAccent(hex);
    renderSwatches();
  });
  var reset=$('#ppReset');
  if(reset) reset.onclick=function(){ setAccent('orange'); };
}

/* ---------- 主题 ---------- */
function initTheme(){
  var saved=localStorage.getItem('de_theme')||'dark';
  document.documentElement.setAttribute('data-theme',saved);
  updateThemeIcon();
}
function toggleTheme(){
  var cur=document.documentElement.getAttribute('data-theme');
  var next=cur==='dark'?'light':'dark';
  document.documentElement.setAttribute('data-theme',next);
  localStorage.setItem('de_theme',next);
  updateThemeIcon();
  // 自定义色需按新主题重新派生（亮色要更深）
  if(localStorage.getItem('de_accent')==='custom'){
    var ch=localStorage.getItem('de_accent_custom'); if(ch) applyCustomAccent(ch);
  }
}
function updateThemeIcon(){
  var b=$('#themeBtn'); if(b) b.textContent=document.documentElement.getAttribute('data-theme')==='dark'?'☀':'☾';
}

/* ---------- 选中色块：定时长果冻缓动 ----------
   位移与宽度共用同一进度曲线，动画时长恒定（与距离无关），距离越远瞬时速度越快。
   使用 easeOutBack 轻微过冲回稳，保留果冻手感，同时消除长距离切换的拖沓与卡顿。 */
var SLIDER_DUR=520;
function applySlider(el,x,w){
  el.style.transform='translateX('+x+'px)';
  el.style.width=w+'px';
}
function easeOutBack(p){
  var c1=1.34, c3=c1+1;
  var q=p-1;
  return 1+c3*q*q*q+c1*q*q;
}
function setSlider(el,x,w){
  if(el.__spring&&el.__spring.raf) cancelAnimationFrame(el.__spring.raf);
  el.__spring={x:x,w:w,tx:x,tw:w,raf:0};
  applySlider(el,x,w);
}
function springSlider(el,target){
  var st=el.__spring;
  if(!st){ setSlider(el,target.x,target.w); return; }
  if(st.raf) cancelAnimationFrame(st.raf);
  var x0=st.x,w0=st.w,dx=target.x-x0,dw=target.w-w0;
  st.tx=target.x; st.tw=target.w;
  if(Math.abs(dx)<.5&&Math.abs(dw)<.5){ st.x=target.x; st.w=target.w; st.raf=0; applySlider(el,st.x,st.w); return; }
  var start=performance.now();
  function frame(now){
    var p=Math.min((now-start)/SLIDER_DUR,1);
    var e=easeOutBack(p);
    st.x=x0+dx*e; st.w=w0+dw*e;
    applySlider(el,st.x,st.w);
    if(p<1){ st.raf=requestAnimationFrame(frame); }
    else{ st.x=target.x; st.w=target.w; st.raf=0; applySlider(el,st.x,st.w); }
  }
  st.raf=requestAnimationFrame(frame);
}
/* 顶栏主分类：色块滑动定位 */
function positionNavSlider(instant){
  var nav=$('.top-nav'),slider=$('#navSlider'),on=$('.nav-tab.on',nav||document);
  if(!nav||!slider||!on) return;
  var target={x:on.offsetLeft,w:on.offsetWidth};
  if(instant||!slider.__spring) setSlider(slider,target.x,target.w);
  else springSlider(slider,target);
}

/* ---------- 视图切换 ---------- */
/* 统一回到内容最上方：html 设了 scroll-behavior:smooth，直接 scrollTo(0,0) 会被平滑滚动
   与滚动锚定干扰，切换视图/分类/语言后常停在下方。这里临时关闭平滑并禁用锚定，强制瞬时归零。 */
function scrollMainTop(){
  var root=document.documentElement;
  var prevBehavior=root.style.scrollBehavior, prevAnchor=root.style.overflowAnchor;
  root.style.scrollBehavior='auto';
  root.style.overflowAnchor='none';
  try{
    window.scrollTo(0,0);
    if(document.body) document.body.scrollTop=0;
    root.scrollTop=0;
  }catch(e){}
  ['.gallery-content','#demoGrid','#kbGrid','.gallery-rail','.sv-scroll','#view-cover','#coverDetail'].forEach(function(s){
    var el=$(s); if(el) el.scrollTop=0;
  });
  var cv=$('#view-cover'); if(cv){ cv._coverPage=0; cv.style.setProperty('--cp','0'); }
  // 下一帧恢复，避免影响用户后续的正常平滑滚动
  requestAnimationFrame(function(){
    root.style.scrollBehavior=prevBehavior;
    root.style.overflowAnchor=prevAnchor;
  });
}
/* 封面两屏抽拉入场：进入哪一屏，哪一屏内容才从下方抽拉渐入（结束后移除动画类，不锁死 hover） */
function playCoverReveal(page){
  var cv=$('#view-cover'); if(!cv) return;
  var el=(page==='detail')?$('#coverDetail'):$('.book-cover',cv);
  if(!el) return;
  el.classList.remove('cover-anim'); void el.offsetWidth;
  el.classList.add('cover-anim');
  clearTimeout(el._revealT);
  el._revealT=setTimeout(function(){ el.classList.remove('cover-anim'); },1850);
}
/* 封面两屏：进度驱动的连续抽拉。下滑进详情、上滑回封面，两个方向都可滚动。
   --cp(0→1) 由外层滚动位置实时写入，内层内容随之平滑位移/淡入淡出，消除硬切。 */
function initCoverPaging(){
  var cv=$('#view-cover'); if(!cv) return;
  cv._coverPage=0;
  var cd=$('#coverDetail')||$('#view-cover .cover-detail');
  var swinging=false;

  function setProgress(){
    var H=cv.clientHeight||1;
    var cp=Math.max(0,Math.min(1,cv.scrollTop/H));
    cv.style.setProperty('--cp',cp.toFixed(4));
    var p=cp>.5?1:0;
    if(p!==cv._coverPage){ cv._coverPage=p; playCoverReveal(p?'detail':'cover'); }
  }
  /* 定时长缓动抽拉：动画期间临时关闭 scroll-snap，避免与 JS 滚动互相打架 */
  function goPage(page){
    if(swinging) return;
    var H=cv.clientHeight||1,start=cv.scrollTop,end=page*H;
    if(Math.abs(end-start)<3) return;
    swinging=true;
    var prevSnap=cv.style.scrollSnapType; cv.style.scrollSnapType='none';
    var t0=performance.now(),dur=680;
    function step(ts){
      var p=Math.min(1,(ts-t0)/dur);
      var e=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2; /* easeInOutCubic */
      cv.scrollTop=start+(end-start)*e;
      if(p<1) requestAnimationFrame(step);
      else{
        cv._coverPage=page; cv.style.scrollSnapType=prevSnap; swinging=false;
        if(page===0&&cd) cd.scrollTop=0;
        setProgress();
      }
    }
    requestAnimationFrame(step);
  }

  cv.addEventListener('scroll',setProgress,{passive:true});
  /* 滚轮：封面下滑进详情；详情滚到顶后再上滑，平滑抽回封面 */
  cv.addEventListener('wheel',function(e){
    if(swinging){ e.preventDefault(); return; }
    var page=cv._coverPage||0;
    if(page===0&&e.deltaY>4){ e.preventDefault(); goPage(1); }
    else if(page===1&&cd&&cd.scrollTop<=1&&e.deltaY<-4){ e.preventDefault(); goPage(0); }
  },{passive:false});
  /* 触摸滑动：同样支持上下两个方向 */
  var touchY=0;
  cv.addEventListener('touchstart',function(e){ touchY=e.touches[0]?e.touches[0].clientY:0; },{passive:true});
  cv.addEventListener('touchend',function(e){
    if(swinging) return;
    var t=e.changedTouches[0]; if(!t) return;
    var dy=t.clientY-touchY; if(Math.abs(dy)<44) return;
    var page=cv._coverPage||0;
    if(page===0&&dy<0) goPage(1);
    else if(page===1&&cd&&cd.scrollTop<=1&&dy>0) goPage(0);
  },{passive:true});

  var next=$('#coverNext');
  if(next) next.onclick=function(){ goPage(1); };
  setProgress();
}
function setView(v){
  state.view=v;
  document.body.setAttribute('data-view',v);
  $$('.view').forEach(function(el){ el.classList.toggle('active',el.id==='view-'+v); });
  $$('.nav-tab').forEach(function(b){ b.classList.toggle('on',b.dataset.view===v); });
  positionNavSlider(false);   // 先启动色块动画，再做重渲染，避免长距离切换时首帧卡顿
  scrollMainTop();
  // 重渲染延后一帧，让动画先拿到第一帧；内容区始终从顶部开始展示
  requestAnimationFrame(function(){
    if(v==='contents') renderContents();
    else if(v==='lexicon') renderLexicon();
    else if(v==='gallery') renderGallery();
    else if(v==='cover') playCoverReveal();
  });
}

/* ---------- 封面 ---------- */
function renderCover(){
  // 英文模式：英文标题升为主视觉，中文缩小为副标题；中文模式反之
  var ct=$('.cover-title'),cs=$('.cover-sub');
  if(ct) ct.innerHTML=I18N.t('cover_title');
  if(cs) cs.textContent=I18N.t('cover_subtitle');
  // 统计数字动画
  var nums=[['demoCount',DEMOS.length],['kbCount',KB.length],['catCount',CATS.length+KB_CATS.length]];
  nums.forEach(function(p){
    var el=$('#'+p[0]); if(!el) return;
    el.textContent='0';
  });
  // 分类预览卡
  var grid=$('#coverCats');
  var all=[];
  CATS.forEach(function(c){ all.push({id:c.id,name:c.name,en:c.en,icon:c.icon,desc:c.desc,type:'demo',count:DEMOS.filter(function(d){return d.cat===c.id;}).length}); });
  KB_CATS.forEach(function(c){ all.push({id:c.id,name:c.name,en:c.en,icon:c.icon,desc:c.desc,type:'kb',count:KB.filter(function(d){return d.cat===c.id;}).length}); });
  grid.innerHTML=all.map(function(c,i){
    return '<a class="cover-cat" style="--i:'+i+'" data-type="'+c.type+'" data-cat="'+c.id+'" href="#">'+
      '<div class="cc-ic">'+c.icon+'</div><div class="cc-txt"><b>'+(I18N.isEN()&&c.en?c.en:c.name)+'</b><span>'+(I18N.isEN()?c.name:c.en)+'</span></div>'+
      '<div class="cc-count">'+c.count+'</div><p>'+esc(cdesc({id:c.id,desc:c.desc}))+'</p></a>';
  }).join('');
  var tiltReduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  $$('.cover-cat',grid).forEach(function(a){
    // 3D 倾斜跟随：光标归一化坐标 → rotateX/rotateY + 高光位置（CSS 变量驱动）
    var tiltRAF=null;
    function resetTilt(){
      if(tiltRAF){ cancelAnimationFrame(tiltRAF); tiltRAF=null; }
      a.classList.remove('tilting');
      a.style.setProperty('--rx','0deg'); a.style.setProperty('--ry','0deg');
      a.style.setProperty('--mx','50%'); a.style.setProperty('--my','50%');
    }
    if(!tiltReduce){
      a.addEventListener('pointermove',function(e){
        if(e.pointerType==='touch') return; // 触摸不倾斜
        var r=a.getBoundingClientRect();
        var px=(e.clientX-r.left)/r.width, py=(e.clientY-r.top)/r.height;
        if(tiltRAF) cancelAnimationFrame(tiltRAF);
        tiltRAF=requestAnimationFrame(function(){
          a.classList.add('tilting');
          a.style.setProperty('--rx',((.5-py)*8).toFixed(2)+'deg');
          a.style.setProperty('--ry',((px-.5)*10).toFixed(2)+'deg');
          a.style.setProperty('--mx',(px*100).toFixed(1)+'%');
          a.style.setProperty('--my',(py*100).toFixed(1)+'%');
        });
      });
      a.addEventListener('pointerleave',resetTilt);
      a.addEventListener('blur',resetTilt); // 键盘失焦回正
    }
    a.addEventListener('click',function(e){
      e.preventDefault();
      resetTilt();
      var type=a.dataset.type,cat=a.dataset.cat;
      if(type==='demo'){ state.demoCat=cat; var g=groupOf(cat); if(g) state.demoGroup=g.id; setView('gallery'); }
      else { state.kbCat=cat; var kg=kbGroupOf(cat); if(kg) state.kbGroup=kg.id; setView('lexicon'); }
    });
  });
  // 精选词条
  var picks=['fitts','hick','jakob','miller','peakend','g-prox','g-sim','g-fig',
             't-scale','col-603010','col-contrast','l-hierarchy2','l-grid','l-negspace',
             'm-easing','m-stagger','ds-token','a-wcag'];
  var pg=$('#coverPicks');
  pg.innerHTML=picks.map(function(id,i){
    var k=KB.find(function(x){return x.id===id;}); if(!k) return '';
    return '<a class="pick-card" style="--i:'+i+'" href="#" data-kb="'+id+'"><span class="pk-en">'+esc(I18N.isEN()?k.term:k.en)+'</span><b>'+esc(dname(k))+'</b><p>'+esc(kfield(k,'def').slice(0,42))+'…</p></a>';
  }).join('');
  $$('.pick-card',pg).forEach(function(a){
    a.addEventListener('click',function(e){ e.preventDefault(); openKB(a.dataset.kb); });
  });
  /* 精选词条横向滚动轴：拖拽拨动 + 进度滑块同步 + 点击抑制 + 键盘/渐隐 */
  var rail=$('#pickRail'),axis=$('#pickAxis'),thumb=axis?axis.querySelector('.pick-axis-thumb'):null;
  if(rail&&axis&&thumb&&!pg.__pickReady){
    pg.__pickReady=true;
    var drag={down:false,moved:false,x0:0,sl0:0};
    function syncAxis(){
      var max=pg.scrollWidth-pg.clientWidth;
      var frac=max>0?pg.scrollLeft/max:0;
      var w=Math.min(140,Math.max(36,pg.clientWidth/Math.max(1,pg.scrollWidth)*axis.clientWidth));
      thumb.style.width=w+'px';
      thumb.style.left=(frac*Math.max(0,axis.clientWidth-w))+'px';
      axis.setAttribute('aria-valuenow',Math.round(frac*100));
      rail.classList.toggle('fade-l',pg.scrollLeft>2);
      rail.classList.toggle('fade-r',max>1&&pg.scrollLeft<max-2);
    }
    pg.addEventListener('scroll',syncAxis,{passive:true});
    window.addEventListener('resize',syncAxis);
    /* 鼠标滚轮：纵向滚轮先横向翻滚精选词条；滚到两端后交还外层封面翻页 */
    function wheelPx(e){
      if(e.deltaMode===1) return e.deltaY*16;
      if(e.deltaMode===2) return e.deltaY*pg.clientWidth;
      return e.deltaY;
    }
    pg.addEventListener('wheel',function(e){
      var max=pg.scrollWidth-pg.clientWidth; if(max<=0) return;
      var d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:wheelPx(e);
      if(!d) return;
      var atStart=pg.scrollLeft<=1, atEnd=pg.scrollLeft>=max-1;
      if((d<0&&atStart)||(d>0&&atEnd)) return; // 边界处不吞事件，交给外层翻页
      e.preventDefault();e.stopPropagation();
      pg.scrollLeft=Math.max(0,Math.min(max,pg.scrollLeft+d));
    },{passive:false,capture:true});
    // 鼠标按住拖拽（触摸交给原生横向滚动，不拦截）
    pg.addEventListener('pointerdown',function(e){
      if(e.pointerType==='touch'||e.button!==0) return;
      drag.down=true;drag.moved=false;drag.x0=e.clientX;drag.sl0=pg.scrollLeft;
    });
    window.addEventListener('pointermove',function(e){
      if(!drag.down) return;
      var dx=e.clientX-drag.x0;
      if(!drag.moved&&Math.abs(dx)>5){drag.moved=true;pg.classList.add('is-dragging');}
      if(drag.moved){pg.scrollLeft=drag.sl0-dx;e.preventDefault();}
    });
    window.addEventListener('pointerup',function(){
      if(!drag.down) return;
      drag.down=false;
      if(drag.moved){pg.classList.remove('is-dragging');setTimeout(function(){drag.moved=false;},0);}
    });
    // 拖拽结束那一瞬的 click 不应打开词条
    pg.addEventListener('click',function(e){ if(drag.moved){e.preventDefault();e.stopPropagation();} },true);
    // 进度轴：点击/拖动定位
    var axisDrag=false;
    function seekAxis(clientX){
      var max=pg.scrollWidth-pg.clientWidth; if(max<=0) return;
      var r=axis.getBoundingClientRect(),w=thumb.offsetWidth,usable=r.width-w;
      var frac=usable>0?Math.max(0,Math.min(1,(clientX-r.left-w/2)/usable)):0;
      pg.scrollLeft=frac*max;
    }
    axis.addEventListener('pointerdown',function(e){axisDrag=true;seekAxis(e.clientX);e.preventDefault();});
    window.addEventListener('pointermove',function(e){if(axisDrag)seekAxis(e.clientX);});
    window.addEventListener('pointerup',function(){axisDrag=false;});
    // 键盘方向键
    pg.addEventListener('keydown',function(e){
      var step=262;
      if(e.key==='ArrowRight'){pg.scrollBy({left:step,behavior:'smooth'});e.preventDefault();}
      else if(e.key==='ArrowLeft'){pg.scrollBy({left:-step,behavior:'smooth'});e.preventDefault();}
    });
    requestAnimationFrame(syncAxis);
  }
}

/* ---------- 目录页（分类下拉抽屉） ---------- */
function tocChapterHTML(c,items,type,en,openDefault){
  var head=type==='kb'
    ? '<a href="#" data-kb="'+items[0].id+'" class="tc-jump" style="display:none"></a>'
    : '';
  var rows=items.map(function(it){
    var attr=type==='kb'?'data-kb="'+it.id+'"':'data-demo="'+it.id+'"';
    var sub=type==='kb'?(en?it.term:it.en):(en?it.name:it.en);
    return '<a href="#" '+attr+' title="'+esc(dname(it))+'"><b>'+esc(dname(it))+'</b><span>'+esc(sub)+'</span></a>';
  }).join('');
  return '<div class="toc-chapter'+(openDefault?' open':'')+'">'+
    '<button class="tc-head" type="button" aria-expanded="'+(openDefault?'true':'false')+'" title="'+t('toc_expand_hint')+'">'+
      '<span class="tc-ic">'+c.icon+'</span>'+
      '<span class="tc-titles"><b>'+catName(c)+'</b><em>'+(en?c.name:c.en)+'</em></span>'+
      '<i class="tc-num">'+items.length+'</i>'+
      '<span class="tc-arrow" aria-hidden="true"></span>'+
    '</button>'+
    '<div class="tc-items"><div class="tc-items-inner">'+rows+'</div></div>'+
  '</div>';
}
function renderContents(){
  var box=$('#contentsBox');
  var en=I18N.isEN();
  // 完整句子单独成行，句末不留多余句号
  var intro=en?'<b>Design Knowledge</b> (terms, laws, principles) and <b>Visual Demos</b> (runnable effects)'
                +'<br><span class="toc-intro-tip">Tap a category to unfold its drawer</span>'
              :'本百科全书分为两大部分：<b>设计知识</b>（名词、定律、法则）与<b>视觉示例</b>（可运行的设计效果）'
                +'<br><span class="toc-intro-tip">点击分类标题可下拉展开抽屉查阅条目</span>';
  // 展开 / 收起按钮：顶部与底部各一份，统一用 data-act 绑定（避免重复 id）
  function toolsHTML(extra){
    return '<div class="toc-tools'+(extra?' '+extra:'')+'">'+
      '<button class="toc-tool" data-act="expand">'+t('toc_expand_all')+'</button>'+
      '<span class="toc-tool-sep"></span>'+
      '<button class="toc-tool" data-act="collapse">'+t('toc_collapse_all')+'</button>'+
      '</div>';
  }
  var html='<div class="toc-intro"><h2>'+t('toc_title')+'</h2><p>'+intro+'</p>'+
    toolsHTML()+'</div>';
  // 知识部分
  html+='<div class="toc-volume"><div class="tv-head"><span class="tv-num">'+t('vol1')+'</span><div><h3>'+(en?'Design Knowledge · Knowledge':'设计知识 · Knowledge')+'</h3><p>'+t('vol1_sub')+'</p></div><span class="tv-count">'+KB.length+' '+t('unit_kb')+'</span></div>';
  html+='<div class="toc-chapters">';
  KB_CATS.forEach(function(c,idx){
    var items=KB.filter(function(k){return k.cat===c.id;});
    if(!items.length) return;
    html+=tocChapterHTML(c,items,'kb',en,false);
  });
  html+='</div></div>';
  // 示例部分
  html+='<div class="toc-volume"><div class="tv-head"><span class="tv-num">'+t('vol2')+'</span><div><h3>'+(en?'Visual Demos · Gallery':'视觉示例 · Gallery')+'</h3><p>'+t('vol2_sub')+'</p></div><span class="tv-count">'+DEMOS.length+' '+t('unit_demo')+'</span></div>';
  html+='<div class="toc-chapters">';
  CATS.forEach(function(c,idx){
    var items=DEMOS.filter(function(d){return d.cat===c.id;});
    if(!items.length) return;
    html+=tocChapterHTML(c,items,'demo',en,false);
  });
  html+='</div></div>';
  // 底部再复制一份展开 / 收起按钮，方便长目录滚动到底后直接操作
  html+=toolsHTML('toc-tools-bottom');
  box.innerHTML=html;
  // 抽屉展开 / 收起
  function setChapter(ch,open){
    ch.classList.toggle('open',open);
    var h=$('.tc-head',ch); if(h) h.setAttribute('aria-expanded',open?'true':'false');
  }
  $$('.tc-head',box).forEach(function(btn){
    btn.onclick=function(){ var ch=btn.closest('.toc-chapter'); setChapter(ch,!ch.classList.contains('open')); };
  });
  $$('.toc-tool[data-act]',box).forEach(function(btn){
    btn.onclick=function(){
      var open=btn.getAttribute('data-act')==='expand';
      $$('.toc-chapter',box).forEach(function(ch){ setChapter(ch,open); });
    };
  });
  $$('a[data-kb]',box).forEach(function(a){ a.onclick=function(e){e.preventDefault();e.stopPropagation();openKB(a.dataset.kb);}; });
  $$('a[data-demo]',box).forEach(function(a){ a.onclick=function(e){e.preventDefault();e.stopPropagation();openDemo(a.dataset.demo);}; });
}

/* ---------- 词条详情抽屉 ---------- */
function openKB(id){
  var k=KB.find(function(x){return x.id===id;}); if(!k) return;
  state._curKB=id;                // 记录当前词条，供语言切换后刷新
  demoFromKB=null;                // 打开词条时清除来源标记
  $$('.drawer').forEach(function(x){x.classList.remove('open');});
  var cat=KB_CATS.find(function(c){return c.id===k.cat;});
  var d=$('#kbDrawer');
  var en=I18N.isEN();
  var faved=state.favs.indexOf('kb:'+id)>=0;
  $('#kbBody').innerHTML=
    '<div class="kd-cat">'+esc(catName(cat))+' · '+esc(cat?(en?cat.name:cat.en):'')+'</div>'+
    '<h2>'+esc(dname(k))+'</h2><div class="kd-en">'+esc(en?k.term:k.en)+'</div>'+
    '<div class="kd-def">'+esc(kfield(k,'def'))+'</div>'+
    '<div class="kd-sec"><h4>'+t('detail_explain')+'</h4><p>'+esc(kfield(k,'detail'))+'</p></div>'+
    '<div class="kd-sec"><h4>'+t('detail_use')+'</h4><p>'+esc(kfield(k,'use'))+'</p></div>'+
    '<div class="kd-tags">'+ktags(k).map(function(x){return '<span>'+esc(x)+'</span>';}).join('')+'</div>'+
    relatedDemosHTML(k)+
    '<div class="kd-actions"><button class="kfav '+(faved?'on':'')+'" data-fav="kb:'+id+'">'+(faved?'★ '+t('kb_faved'):'☆ '+t('kb_fav'))+'</button></div>';
  $$('.kfav',$('#kbBody')).forEach(function(b){ b.onclick=function(){ toggleFav(b.dataset.fav,b); }; });
  $$('.rd-demo',$('#kbBody')).forEach(function(b){ b.onclick=function(){ openDemo(b.dataset.demo,id); }; });
  openDrawer(d);
}

/* 词条关联示例区（可点击跳转预览） */
function relatedDemosHTML(k){
  var ids=(k.demos||[]).slice(0,6);
  if(!ids.length) return '';
  var items=ids.map(function(id){ return DEMOS.find(function(d){return d.id===id;}); }).filter(Boolean);
  if(!items.length) return '';
  return '<div class="related-demos"><div class="rd-head">'+t('related')+' <span>'+items.length+'</span> · '+t('related_tip')+'</div><div class="rd-list">'+
    items.map(function(d,i){
      return '<button class="rd-demo" data-demo="'+d.id+'"><span class="rd-num">'+String(i+1).padStart(2,'0')+'</span><span class="rd-name">'+esc(dname(d))+'</span><span class="rd-arrow">↗</span></button>';
    }).join('')+'</div></div>';
}

/* ---------- 示例详情抽屉 ---------- */
var demoFromKB=null;  // 记录从哪个词条跳转而来
function openDemo(id,fromKB){
  var d=DEMOS.find(function(x){return x.id===id;}); if(!d) return;
  closeDrawersHard();              // 先强制关闭其它抽屉（不触发回退）
  demoFromKB=fromKB||null;         // 再记录来源，避免 setTimeout 期间的状态竞争
  var cat=CATS.find(function(c){return c.id===d.cat;});
  var dr=$('#demoDrawer');
  $('#demoDetailStage').innerHTML='<span class="stage-tag">'+esc(d.label||'DEMO')+'</span>'+d.html;
  var backBar = demoFromKB ? '<button class="back-to-kb" id="backToKb">← 返回词条：'+esc((KB.find(function(x){return x.id===demoFromKB;})||{}).term||'')+'</button>' : '';
  $('#demoBody').innerHTML=
    backBar+
    '<div class="kd-cat">'+esc(cat?cat.name:'')+' · '+esc(cat?cat.en:'')+'</div>'+
    '<h2>'+esc(d.name)+'</h2><div class="kd-en">'+esc(d.en)+'</div>'+
    '<div class="kd-def">'+esc(dfield(d,'desc'))+'</div>'+
    '<div class="kd-sec"><h4>'+t('detail_principle')+'</h4><p>'+esc(dfield(d,'principle'))+'</p></div>'+
    '<div class="kd-tags">'+dtags(d).map(function(x){return '<span>'+esc(x)+'</span>';}).join('')+'</div>'+
    '<div class="code-view"><div class="cv-head"><span>HTML</span><button class="copy-demo">复制代码</button></div><pre>'+esc(d.html)+'</pre></div>'+
    (d.css?'<div class="code-view"><div class="cv-head"><span>CSS</span></div><pre>'+esc(d.css)+'</pre></div>':'')+
    (d.js?'<div class="code-view"><div class="cv-head"><span>JS</span></div><pre>'+esc(d.js)+'</pre></div>':'')+
    '<div class="kd-actions">'+
      '<button class="copy-prompt-btn" data-prompt="'+id+'">✦ 复制 Prompt</button>'+
      '<button class="kfav '+(state.favs.indexOf('demo:'+id)>=0?'on':'')+'" data-fav="demo:'+id+'">'+(state.favs.indexOf('demo:'+id)>=0?'★ 已收藏':'☆ 收藏示例')+'</button>'+
    '</div>';
  var copyBtn=$('.copy-demo',$('#demoBody'));
  if(copyBtn) copyBtn.onclick=function(){
    var code='<!-- HTML -->\n'+d.html+'\n\n/* CSS */\n'+(d.css||'')+'\n\n/* JS */\n'+(d.js||'');
    copyText(code,t('copy_done'));
  };
  var cpBtn=$('.copy-prompt-btn',$('#demoBody'));
  if(cpBtn) cpBtn.onclick=function(){ copyText(d.prompt||('请实现一个「'+d.name+'」效果'),t('prompt_done')); };
  var backBtn=$('#backToKb');
  if(backBtn) backBtn.onclick=function(){ var kb=demoFromKB; demoFromKB=null; closeDrawersHard(); openKB(kb); };
  $$('.kfav',$('#demoBody')).forEach(function(b){ b.onclick=function(){ toggleFav(b.dataset.fav,b); }; });
  openDrawer(dr);
  // 初始化该 demo 的 JS
  runDemoJS($('#demoDetailStage'),d);
}

/* ---------- 收藏散花特效 ---------- */
/* 从被点击的收藏按钮中心迸发一簇花瓣，主题色 + 中性色，短促克制；
   prefers-reduced-motion 下直接跳过，不产生动画。 */
function burstConfetti(btn){
  if(!btn||!btn.getBoundingClientRect) return;
  try{ if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches) return; }catch(e){}
  var r=btn.getBoundingClientRect();
  var ox=r.left+r.width/2, oy=r.top+r.height/2;
  var root=getComputedStyle(document.documentElement);
  // 直接用内容色阶：浅主题色 / 主题色 / 重主题色，随主题色自动重算
  var tl=(root.getPropertyValue('--tone-l1')||'#f0b183').trim();
  var tb=(root.getPropertyValue('--tone-base')||'#e8985a').trim();
  var td=(root.getPropertyValue('--tone-d1')||'#d98245').trim();
  var palette=[tl,tb,td,tl,tb,td];
  var shapes=['petal','dot','petal','dot','petal','dot'];
  var n=14;
  for(var i=0;i<n;i++){
    var piece=document.createElement('i');
    piece.className='confetti-piece '+shapes[i%shapes.length];
    var size=5+Math.random()*5;
    piece.style.width=size.toFixed(1)+'px';
    piece.style.height=(size*(shapes[i%shapes.length]==='petal'?1.35:1)).toFixed(1)+'px';
    piece.style.left=(ox-size/2).toFixed(1)+'px';
    piece.style.top=(oy-size/2).toFixed(1)+'px';
    piece.style.background=palette[i%palette.length];
    // 以按钮为中心向上扇形迸发，左右散开
    var ang=(-160+ (200*(i/(n-1))) + (Math.random()*20-10)) * Math.PI/180;
    var dist=42+Math.random()*66;
    var cx=Math.cos(ang)*dist;
    var cy=Math.sin(ang)*dist+18; // 略带上抛再回落
    piece.style.setProperty('--cx',cx.toFixed(1)+'px');
    piece.style.setProperty('--cy',cy.toFixed(1)+'px');
    piece.style.setProperty('--cr',(Math.random()*720-360).toFixed(0)+'deg');
    piece.style.setProperty('--cs',(0.6+Math.random()*0.5).toFixed(2));
    piece.style.animation='confettiFly '+(620+Math.random()*280).toFixed(0)+'ms cubic-bezier(.22,.7,.3,1) forwards';
    piece.style.animationDelay=(Math.random()*60).toFixed(0)+'ms';
    (document.body||document.documentElement).appendChild(piece);
    (function(el){ setTimeout(function(){ if(el.parentNode) el.parentNode.removeChild(el); },1200); })(piece);
  }
}

/* ---------- 收藏 ---------- */
function toggleFav(key,btn){
  var i=state.favs.indexOf(key);
  var adding=i<0;
  if(i>=0){ state.favs.splice(i,1); btn.classList.remove('on'); btn.textContent=btn.textContent.replace(/★/,'☆').replace(t('kb_faved'),t('kb_fav')).replace(t('kb_fav'),t('kb_fav')); toast(t('unfav_done')); }
  else { state.favs.push(key); btn.classList.add('on'); btn.textContent=btn.textContent.replace(/☆/,'★').replace(t('kb_fav'),t('kb_faved')); toast(t('fav_done')); }
  saveFavs(); updateFavCount();
  if(adding) burstConfetti(btn);
}
function updateFavCount(){
  var n=state.favs.length, b=$('#favBadge');
  if(n>0){ b.textContent=n; b.style.display='grid'; } else { b.style.display='none'; }
}
function renderFavPanel(){
  var box=$('#favList');
  if(!state.favs.length){ box.innerHTML='<div class="fav-empty">'+esc(t('fav_empty')).replace(/\n/g,'<br>')+'</div>'; return; }
  box.innerHTML=state.favs.map(function(key){
    var type=key.split(':')[0],id=key.split(':')[1];
    var item=type==='kb'?KB.find(function(x){return x.id===id;}):DEMOS.find(function(x){return x.id===id;});
    if(!item) return '';
    return '<div class="fav-item"><span class="fi-cat">'+(type==='kb'?t('fav_kb'):t('fav_demo'))+'</span><span class="fi-name">'+esc(dname(item))+'</span><button data-rm="'+key+'">×</button></div>';
  }).join('');
  $$('button[data-rm]',box).forEach(function(b){ b.onclick=function(){
    state.favs=state.favs.filter(function(x){return x!==b.dataset.rm;}); saveFavs(); renderFavPanel(); updateFavCount();
  };});
  $$('.fav-item .fi-name',box).forEach(function(el,i){
    el.style.cursor='pointer';
    el.onclick=function(){
      var key=state.favs[i];
      if(key.indexOf('kb:')===0) openKB(key.slice(3)); else openDemo(key.slice(5));
    };
  });
}

/* ---------- 知识库视图 ---------- */
function renderLexicon(){
  var box=$('#kbGrid');
  var g=KB_GROUPS.find(function(x){return x.id===state.kbGroup;})||KB_GROUPS[0];
  var list=KB.filter(function(k){ return g.cats.indexOf(k.cat)>=0 && (state.kbCat==='all'||k.cat===state.kbCat); });
  box.innerHTML=list.length?list.map(function(k){
    var cat=KB_CATS.find(function(c){return c.id===k.cat;});
    var dn=(k.demos||[]).length;
    var en=I18N.isEN();
    return '<article class="kb-card" data-id="'+k.id+'">'+
      '<div class="kb-top"><span class="kb-cat">'+esc(catName(cat))+'</span><button class="kb-fav '+(state.favs.indexOf('kb:'+k.id)>=0?'on':'')+'" data-fav="kb:'+k.id+'">★</button></div>'+
      '<h3>'+esc(dname(k))+'</h3><div class="kb-en">'+esc(en?k.term:k.en)+'</div>'+
      '<p>'+esc(kfield(k,'def'))+'</p>'+
      '<div class="kb-card-foot"><div class="kb-tags">'+ktags(k).slice(0,3).map(function(x){return '<span>'+esc(x)+'</span>';}).join('')+'</div>'+
      (dn?'<button class="kb-preview" data-preview="'+k.demos[0]+'">▶ '+t('kb_preview')+' '+dn+'</button>':'')+'</div></article>';
  }).join(''):'<div class="gc-empty">'+t('no_kb_here')+'</div>';
  $$('.kb-card',box).forEach(function(c){
    c.addEventListener('click',function(e){ if(e.target.classList.contains('kb-fav')||e.target.classList.contains('kb-preview'))return; openKB(c.dataset.id); });
  });
  $$('.kb-preview',box).forEach(function(b){ b.onclick=function(e){ e.stopPropagation(); openDemo(b.dataset.preview,b.closest('.kb-card').dataset.id); }; });
  $$('.kb-fav',box).forEach(function(b){ b.onclick=function(e){ e.stopPropagation(); toggleFav(b.dataset.fav,b); }; });
  // 词条三级目录（与示例页统一）
  renderKBRail(g);
  var gc=$('#gcKbTitle'); if(gc){
    var cur=KB_CATS.find(function(c){return c.id===state.kbCat;});
    gc.innerHTML='<b>'+esc(groupName(g))+'</b>'+(cur?'<span class="gc-sep">/</span><span>'+esc(catName(cur))+'</span>':'');
  }
  $('#kbResultCount').textContent=list.length+' '+t('count_kb');
}

/* 侧栏一级胶囊：统一的横向色块滑动定位器 */
function capRailHTML(groups,current){
  return '<div class="sv-caps"><div class="sv-cap-strip"><span class="sv-cap-slider" aria-hidden="true"></span>'+
    groups.map(function(x){
      return '<button class="sv-cap '+(x.id===current?'on':'')+'" data-g="'+x.id+'" title="'+esc(groupName(x))+'">'+
        '<span class="sv-cap-ic">'+esc(x.icon)+'</span><span class="sv-cap-tx">'+esc(groupName(x))+'</span></button>';
    }).join('')+'</div></div>';
}
function captureCap(rail){
  var strip=$('.sv-cap-strip',rail||document),slider=$('.sv-cap-slider',rail||document);
  if(!strip||!slider) return null;
  var st=slider.__spring;
  if(st){
    if(st.raf) cancelAnimationFrame(st.raf);
    return {x:st.x,w:st.w};
  }
  var b=slider.getBoundingClientRect(),sb=strip.getBoundingClientRect();
  return {x:b.left-sb.left,w:b.width};
}
function positionCapSlider(rail,instant,from){
  var caps=$('.sv-caps',rail||document),strip=$('.sv-cap-strip',rail||document),
      slider=$('.sv-cap-slider',rail||document),on=$('.sv-cap.on',rail||document);
  if(!caps||!strip||!slider||!on) return;
  var tx=on.offsetLeft,tw=on.offsetWidth;
  if(from&&typeof from.x==='number'&&typeof from.w==='number'&&from.w>0) setSlider(slider,from.x,from.w);
  if(instant||!slider.__spring) setSlider(slider,tx,tw);
  else springSlider(slider,{x:tx,w:tw});
  // 一级分类保持初始位置：不做横向居中滚动，避免条纹位移与侧溢
  caps.scrollLeft=0;
}
function positionCapSliderAll(){
  ['#galleryRail','#kbRail'].forEach(function(sel){
    var rail=$(sel); if(rail&&$('.sv-cap.on',rail)) positionCapSlider(rail,true);
  });
}

/* 词条页三级目录：一级大类胶囊（滑动变阻器）+ 二级分类 + 三级词条项 */
function renderKBRail(g){
  var rail=$('#kbRail'); if(!rail) return;
  var h=capRailHTML(KB_GROUPS,g.id);
  h+='<div class="sv-scroll">';
  g.cats.forEach(function(catId){
    var c=KB_CATS.find(function(x){return x.id===catId;}); if(!c) return;
    var items=KB.filter(function(k){return k.cat===catId;});
    var expanded=!!state.openKB[catId];
    h+='<div class="sv-group '+(expanded?'open':'')+'">'+
       '<button class="sv-cat '+(expanded?'on':'')+'" data-c="'+catId+'">'+
         '<span class="sv-cat-ic">'+c.icon+'</span><span class="sv-cat-nm">'+esc(catName(c))+'</span>'+
         '<i>'+items.length+'</i><span class="sv-caret">›</span></button>'+
       '<div class="sv-children"><div class="sv-children-inner">'+items.map(function(k){
         return '<button class="sv-demo" data-kb="'+k.id+'" title="'+esc(dname(k))+'">'+esc(dname(k))+'</button>';
       }).join('')+'</div></div></div>';
  });
  h+='</div>';
  rail.innerHTML=h;
  var from=rail._capFrom||null; rail._capFrom=null;
  requestAnimationFrame(function(){ positionCapSlider(rail,!from,from); });
  $$('.sv-cap',rail).forEach(function(b){ b.onclick=function(){
    if(state.kbGroup===b.dataset.g)return;
    rail._capFrom=captureCap(rail);
    state.kbGroup=b.dataset.g; state.kbCat='all'; renderLexicon(); scrollMainTop();
  }; });
  $$('.sv-group>.sv-cat',rail).forEach(function(b){ b.onclick=function(){ selectKBCat(b.dataset.c); }; });
  $$('.sv-caret',rail).forEach(function(b){ b.onclick=function(e){
    e.stopPropagation();
    toggleKBCat(b.closest('.sv-group').querySelector('.sv-cat').dataset.c);
  }; });
  $$('.sv-demo',rail).forEach(function(b){ b.onclick=function(e){ e.stopPropagation(); openKB(b.dataset.kb); }; });
}

/* 词条二级分类：单击立即展开/收起；展开时同步筛选，收起时回到全部 */
function selectKBCat(id){
  if(id==='all'){ state.kbCat='all'; renderLexicon(); scrollMainTop(); return; }
  var willOpen=!state.openKB[id];
  state.openKB[id]=willOpen;
  if(willOpen) state.kbCat=id;
  else if(state.kbCat===id) state.kbCat='all';
  renderLexicon(); scrollMainTop();
}
function toggleKBCat(id){ selectKBCat(id); }

/* ---------- 示例画廊视图 ---------- */
function demoCardHTML(d){
  var fav=state.favs.indexOf('demo:'+d.id)>=0;
  var en=I18N.isEN();
  return '<article class="demo-card" data-id="'+d.id+'">'+
    '<div class="card-top"><span class="card-dot"></span><span class="card-title">'+esc(dname(d))+'</span>'+
    '<span class="card-en">'+esc(en?d.name:d.en)+'</span></div>'+
    '<div class="stage"><span class="stage-tag">'+esc(d.label||t('demo_label'))+'</span>'+d.html+
    '<div class="stage-acts">'+
      '<button class="sact sact-zoom dzoom" title="放大预览"><span class="sa-ic">⤢</span><span class="sa-tx">放大</span></button>'+
      '<button class="sact dprompt" title="复制 Prompt"><span class="sa-ic">✦</span></button>'+
      '<button class="sact dfav '+(fav?'on':'')+'" data-fav="demo:'+d.id+'" title="收藏"><span class="sa-ic">'+(fav?'★':'☆')+'</span></button>'+
      '<button class="sact dcode" title="查看代码"><span class="sa-ic">{ }</span></button>'+
    '</div></div>'+
    '<div class="card-body"><p>'+esc(dfield(d,'desc'))+'</p>'+
    '<div class="tags">'+dtags(d).map(function(x){return '<span class="tag">'+esc(x)+'</span>';}).join('')+'</div></div>'+
    '<div class="code-panel"><pre>'+esc(d.html)+'\n\n/* CSS */\n'+(d.css||'')+(d.js?'\n\n/* JS */\n'+d.js:'')+'</pre>'+
    '<div class="copy-bar"><button class="copy-btn">复制代码</button></div></div></article>';
}
function renderGallery(){
  var box=$('#demoGrid');
  var g=GROUPS.find(function(x){return x.id===state.demoGroup;})||GROUPS[0];
  // 右侧列表：一级大类 + 二级分类双重筛选
  var list=DEMOS.filter(function(d){ return g.cats.indexOf(d.cat)>=0 && (state.demoCat==='all'||d.cat===state.demoCat); });
  box.innerHTML=list.length?list.map(demoCardHTML).join(''):'<div class="gc-empty">'+t('no_demo_here')+'</div>';
  $$('.demo-card',box).forEach(function(c){
    var d=DEMOS.find(function(x){return x.id===c.dataset.id;});
    // 初始化 JS 效果
    runDemoJS($('.stage',c),d);
    // 放大预览
    $('.dzoom',c).onclick=function(e){ e.stopPropagation(); openZoom(d.id,null,$('.stage',c)); };
    // 复制 Prompt
    $('.dprompt',c).onclick=function(e){ e.stopPropagation(); copyText(d.prompt||('请实现一个「'+d.name+'」效果'),t('prompt_done')); };
    // 收藏
    $('.dfav',c).onclick=function(e){ e.stopPropagation(); toggleFav('demo:'+d.id,this); };
    // 代码展开
    $('.dcode',c).onclick=function(e){ e.stopPropagation(); $('.code-panel',c).classList.toggle('open'); };
    $('.copy-btn',c).onclick=function(e){ e.stopPropagation(); copyText('<!-- HTML -->\n'+d.html+'\n\n/* CSS */\n'+(d.css||'')+(d.js?'\n\n/* JS */\n'+d.js:''),t('copy_done')); };
    // 点击卡片打开详情
    c.addEventListener('click',function(e){
      if(e.target.closest('.stage-acts')||e.target.closest('.code-panel')) return;
      openDemo(d.id);
    });
  });
  // 左侧三级分类目录：一级胶囊 → 二级分类 → 三级示例
  renderRail(g);
  // 右侧标题（当前大类 + 二级分类）
  var gc=$('#gcTitle'); if(gc){
    var cur=CATS.find(function(c){return c.id===state.demoCat;});
    gc.innerHTML='<b>'+esc(groupName(g))+'</b>'+(cur?'<span class="gc-sep">/</span><span>'+esc(catName(cur))+'</span>':'');
  }
  $('#demoResultCount').textContent=list.length+' '+t('count_demo');
}

/* 左侧三级目录：顶部一级胶囊 + 二级分类（可展开）+ 三级示例子项 */
function renderRail(g){
  var rail=$('#galleryRail'); if(!rail) return;
  var h=capRailHTML(GROUPS,g.id);
  h+='<div class="sv-scroll">';
  g.cats.forEach(function(catId){
    var c=CATS.find(function(x){return x.id===catId;}); if(!c) return;
    var items=DEMOS.filter(function(d){return d.cat===catId;});
    var expanded=!!state.openDemo[catId];
    h+='<div class="sv-group '+(expanded?'open':'')+'">'+
       '<button class="sv-cat '+(expanded?'on':'')+'" data-c="'+catId+'">'+
         '<span class="sv-cat-ic">'+c.icon+'</span><span class="sv-cat-nm">'+esc(catName(c))+'</span>'+
         '<i>'+items.length+'</i><span class="sv-caret">›</span></button>'+
       '<div class="sv-children"><div class="sv-children-inner">'+items.map(function(d){
         return '<button class="sv-demo" data-demo="'+d.id+'" title="'+esc(dname(d))+'">'+esc(dname(d))+'</button>';
       }).join('')+'</div></div></div>';
  });
  h+='</div>';
  rail.innerHTML=h;
  // 一级胶囊：滑动变阻器滑块定位（横向位移 + 宽度同步过渡）
  var from=rail._capFrom||null; rail._capFrom=null;
  requestAnimationFrame(function(){ positionCapSlider(rail,!from,from); });
  window.__positionCapSlider=function(){ positionCapSlider(rail,false); };
  $$('.sv-cap',rail).forEach(function(b){ b.onclick=function(){ selectDemoGroup(b.dataset.g); }; });
  // 二级分类：整行点击筛选；已选中时再次点击收起/展开
  $$('.sv-group>.sv-cat',rail).forEach(function(b){ b.onclick=function(){ selectDemoCat(b.dataset.c); }; });
  $$('.sv-caret',rail).forEach(function(b){ b.onclick=function(e){
    e.stopPropagation();
    toggleDemoCat(b.closest('.sv-group').querySelector('.sv-cat').dataset.c);
  }; });
  // 三级示例：直接放大预览
  $$('.sv-demo',rail).forEach(function(b){ b.onclick=function(e){ e.stopPropagation(); openZoom(b.dataset.demo); }; });
}

/* 切换一级大分类：保留滑动起点，让色块从旧位置平滑滑到新位置 */
function selectDemoGroup(gid){
  if(state.demoGroup===gid) return;
  var rail=$('#galleryRail');
  if(rail) rail._capFrom=captureCap(rail);
  state.demoGroup=gid; state.demoCat='all';
  renderGallery(); scrollMainTop();
}
/* 示例二级分类：单击立即展开/收起；展开时同步筛选，收起时回到全部 */
function selectDemoCat(id){
  if(id==='all'){ state.demoCat='all'; renderGallery(); scrollMainTop(); return; }
  var willOpen=!state.openDemo[id];
  state.openDemo[id]=willOpen;
  if(willOpen) state.demoCat=id;
  else if(state.demoCat===id) state.demoCat='all';
  renderGallery(); scrollMainTop();
}
function toggleDemoCat(id){ selectDemoCat(id); }

/* ---------- 运行 demo JS ---------- */
function runDemoJS(container,d){
  if(!d.js) return;
  try{
    var fn=new Function('el',d.js);
    fn(container);
  }catch(e){ /* 静默，避免单个效果失败影响整体 */ }
}

/* ---------- 悬浮预览（示例统一走此入口，承载全部信息） ---------- */
var zoomCurrent=null;
var zoomFromKB=null;
var zoomKeptKB=false;   // 词条抽屉是否在预览期间保持打开（退出时原样还原，不再凭空滑出）
var zoomSourceRect=null; // 触发缩略图的位置尺寸（仅作记录，不再用于大距离飞入）
var zoomFullBleed=false; // 全屏类示例（css/html 含 height:100%）需给内容层高度基准，否则塌陷为 0
function openZoom(id,fromKB,sourceEl){
  var d=DEMOS.find(function(x){return x.id===id;}); if(!d) return;
  zoomSourceRect=sourceEl?sourceEl.getBoundingClientRect():null;
  // 从词条抽屉点开的示例：保留词条抽屉原位（含滚动位置），预览层盖在其上；退出时直接露出原状
  zoomKeptKB=!!(fromKB&&$('#kbDrawer')&&$('#kbDrawer').classList.contains('open'));
  if(!zoomKeptKB) closeDrawersHard();
  zoomCurrent=d;
  zoomFullBleed=/height\s*:\s*100%/.test(d.css||'')||/height\s*:\s*100%/.test(d.html||'');
  zoomFromKB=fromKB||null;
  var cat=CATS.find(function(c){return c.id===d.cat;});
  $('#zoomName').textContent=dname(d);
  // 返回词条按钮
  var back=$('#zoomBack');
  if(zoomFromKB){ var kb=KB.find(function(x){return x.id===zoomFromKB;})||{}; back.style.display='inline-flex'; back.textContent='← '+t('back_to_kb')+'：'+esc(dname(kb)); }
  else back.style.display='none';
  // 收藏按钮状态同步
  var fav=$('#zoomFav'); var faved=state.favs.indexOf('demo:'+id)>=0;
  fav.textContent=faved?'★':'☆';
  fav.classList.toggle('on',faved);
  fav.onclick=function(){ toggleFav('demo:'+id,fav); };
  // 代码面板
  var code='<!-- HTML -->\n'+d.html+'\n\n/* CSS */\n'+(d.css||'')+(d.js?'\n\n/* JS */\n'+d.js:'');
  $('#zoomCodeText').textContent=code;
  $('#zoomCodePanel').classList.remove('open');
  $('#zoomCode').classList.remove('on');
  // 舞台：内容包进 zoom-inner，按设计基准宽度渲染后整体放大，适配大预览
  var stage=$('#zoomStage');
  stage.innerHTML='<span class="stage-tag">'+esc(d.label||t('demo_label'))+'</span><div class="zoom-inner">'+d.html+'</div>';
  stage.className='zoom-stage';
  stage.style.transition=''; stage.style.transform=''; stage.style.opacity='';
  // 先在隐藏态同步量测并锁定内容尺寸，让面板高度在入场动画开始前就稳定，
  // 避免动画中途因内容放大导致面板变高/位移——这是「点击预览向上跳」的根因。
  fitZoomStage();
  $('#zoomOverlay').classList.add('show');
  document.body.style.overflow='hidden';
  // 全屏类示例的 JS 依赖 fitZoomStage 设好的高度基准（已在其中初始化），普通示例立即初始化。
  if(!zoomFullBleed) runDemoJS(stage,d);
  flipZoomIn(stage);
}
/* 舞台入场：原地轻微上浮放大 + 淡入，不再从缩略图屏幕坐标大距离飞入。
   旧实现按卡片矩形 compute dx/dy，卡片在视口下方时纵向位移可达 700px，
   观感就是「预览页向上跳一下」；改为以舞台中心为原点的小幅缩放，稳定且克制。 */
function flipZoomIn(stage){
  if(!stage) return;
  var tr=stage.getBoundingClientRect();
  if(!tr.width||!tr.height) return;
  // 内容尺寸已在隐藏态锁定，舞台只做极轻微的中心缩放淡入，不做纵向位移，
  // 避免预览打开瞬间出现「向上跳一下」的观感。
  stage.style.transformOrigin='center center';
  stage.style.transition='none';
  stage.style.transform='scale(.99)';
  stage.style.opacity='.4';
  void stage.offsetWidth;
  requestAnimationFrame(function(){
    stage.style.transition='transform .5s cubic-bezier(.22,1,.3,1),opacity .4s var(--ease)';
    stage.style.transform='none';
    stage.style.opacity='1';
  });
}
/* 让示例内容按比例放大以充分利用舞台，同时不溢出，舞台外框尺寸保持统一；
   内容以「轻微回弹的缩放 + 淡入」呈现，与舞台入场动画错峰衔接，避免硬切 */
function fitZoomStage(){
  var stage=$('#zoomStage'); var inner=$('.zoom-inner',stage); if(!inner) return;
  // 全屏类示例（粒子/字符雨/涟漪/热力图等）依赖 height:100% 撑开 canvas 或图层，
  // 而 .zoom-inner 本身无固定高度会令其塌陷为 0（画面几乎空白）。
  // 量测前给内容层一个明确高度基准，让百分比高度能正确解析，量后再按舞台缩放。
  var cs0=getComputedStyle(stage);
  var availW0=stage.clientWidth-parseFloat(cs0.paddingLeft)-parseFloat(cs0.paddingRight)-8;
  var availH0=stage.clientHeight-parseFloat(cs0.paddingTop)-parseFloat(cs0.paddingBottom)-8;
  if(zoomFullBleed){
    // 全屏类示例让内容层直接铺满舞台内容区，不再受 440px 基准宽限制，
    // 这样粒子/字符雨/涟漪等 canvas 或绝对定位画面能真实占满预览舞台。
    inner.style.width=Math.max(200,Math.round(availW0))+'px';
    inner.style.height=Math.max(200,Math.round(availH0))+'px';
    // 子层此刻才拿到百分比高度对应的真实尺寸，初始化 JS（canvas.resize 等）须在此之后
    void inner.offsetHeight;
    if(zoomCurrent) runDemoJS(stage,zoomCurrent);
  } else {
    inner.style.height='';
    inner.style.width='';
  }
  // 量测阶段：关闭过渡、用原始尺寸量测（transform 置 none 保证 getBoundingClientRect 准确）
  inner.style.transition='none';
  inner.style.opacity='0';
  inner.style.transform='none';
  // 可用区域：舞台内容盒减去内边距（stage 有 padding）
  var cs=getComputedStyle(stage);
  var padX=parseFloat(cs.paddingLeft)+parseFloat(cs.paddingRight);
  var padY=parseFloat(cs.paddingTop)+parseFloat(cs.paddingBottom);
  var availW=stage.clientWidth-padX-8;
  var availH=stage.clientHeight-padY-8;
  // zoom-inner 基准宽 440px；量测内容实际尺寸（transform 不影响 offsetWidth）
  var cw=inner.offsetWidth||440;
  var ch=inner.offsetHeight||200;
  // 展开态补偿：下拉菜单/弹出层多为 position:absolute，脱离文档流，
  // offsetHeight 量不到其展开后的高度。量测时内联强制它们可见（禁用过渡），
  // 再读相对 inner 的实际边界，把超出部分计入，避免展开后被 stage 裁掉。
  var needW=cw, needH=ch, probes=[];
  var probeStartsLow=false; // 是否存在「从主体下半部向下展开」的真实面板（而非覆盖式装饰层）
  inner.style.alignSelf=''; inner.style.transformOrigin='center center';
  try{
    $$('*',inner).forEach(function(el){
      var s=getComputedStyle(el);
      if(s.position!=='absolute'&&s.position!=='fixed') return;
      if(s.display==='none') return;
      var saved={o:el.style.opacity,t:el.style.transform,v:el.style.visibility,tr:el.style.transition};
      el.style.transition='none';
      el.style.opacity='1';
      el.style.transform='none';
      el.style.visibility='visible';
      probes.push({el:el,saved:saved});
    });
    if(probes.length){
      void inner.offsetWidth; // 强制重排，让内联可见态生效
      var ir=inner.getBoundingClientRect();
      probes.forEach(function(p){
        var r=p.el.getBoundingClientRect();
        needH=Math.max(needH, r.bottom-ir.top);
        needW=Math.max(needW, r.right-ir.left);
        // 底部超出主体、且顶部起点在主体高度 55% 以下，才视为向下展开的面板
        if(r.bottom-ir.top>ch*1.1 && r.top-ir.top>ch*0.55) probeStartsLow=true;
      });
      probes.forEach(function(p){
        p.el.style.opacity=p.saved.o; p.el.style.transform=p.saved.t;
        p.el.style.visibility=p.saved.v; p.el.style.transition=p.saved.tr;
      });
    }
  }catch(e){}
  if(cw<=0||ch<=0) return;
  var scale;
  if(zoomFullBleed){
    scale=1; // 内容层已铺满舞台内容区，无需再缩放
  } else {
    scale=Math.min(availW/needW,availH/needH);
    scale=Math.max(1,Math.min(scale,3.2));   // 至少原尺寸，最多放大 3.2 倍，避免超大
  }
  // 贴顶只在「展开后的绝对元素明显位于主体下方」时启用（真·下拉菜单场景）。
  // 装饰性大尺寸背景层（极光/光束/噪点/透视环等）虽然把 needH 探测虚高，但它们是
  // 覆盖/溢出在主体四周的画布层，并非从主体底部向下展开，若据此贴顶会造成内容偏上、
  // 下方大片留白。用「探测元素最上沿是否落在主体下半部」来区分两类：
  //   · 下拉菜单：展开面板 top 接近主体底部（在主体下半部开始向下）→ 贴顶
  //   · 装饰画布：left/top 常为负或很小、覆盖整个主体 → 居中
  var singleDown=!zoomFullBleed && needH>ch*1.25 && probeStartsLow;
  if(singleDown){ inner.style.alignSelf='start'; inner.style.transformOrigin='top center'; }
  else { inner.style.alignSelf='center'; inner.style.transformOrigin='center center'; }
  // 尺寸已在隐藏态量测锁定：直接定格最终缩放与不透明度，不再做二次缩放/回弹。
  // 入场观感统一交给遮罩淡入，避免内容在动画中途放大把面板顶得上下跳动。
  inner.style.transition='none';
  inner.style.opacity='1';
  inner.style.transform='scale('+scale.toFixed(3)+')';
}
/* 重新播放：重建舞台内容并重跑该示例的 JS / 入场适配，让动画类示例从头演示 */
function replayZoom(){
  if(!zoomCurrent) return;
  var d=zoomCurrent, stage=$('#zoomStage'); if(!stage) return;
  // 舞台脉冲反馈
  stage.classList.remove('replaying'); void stage.offsetWidth; stage.classList.add('replaying');
  setTimeout(function(){ stage.classList.remove('replaying'); },650);
  // 重建内容：重新注入 HTML，重置缩放与透明度，再重跑 JS + 入场适配
  var inner=$('.zoom-inner',stage);
  if(inner){ inner.style.transition='none'; inner.style.opacity='0'; inner.style.transform='scale(.86)'; }
  stage.innerHTML='<span class="stage-tag">'+esc(d.label||t('demo_label'))+'</span><div class="zoom-inner">'+d.html+'</div>';
  if(!zoomFullBleed) runDemoJS(stage,d); // 全屏类由 fitZoomStage 设好高度基准后再初始化
  requestAnimationFrame(function(){ requestAnimationFrame(function(){ fitZoomStage(); }); });
}
function closeZoom(backToKB){
  var kb=zoomFromKB, keptKB=zoomKeptKB;
  var overlay=$('#zoomOverlay'), stage=$('#zoomStage');
  function finish(){
    overlay.classList.remove('show');
    document.body.style.overflow='';
    stage.style.transition=''; stage.style.transform=''; stage.style.opacity='';
    zoomCurrent=null; zoomFromKB=null; zoomKeptKB=false; zoomSourceRect=null; zoomFullBleed=false;
    // 词条抽屉若一直在原位，直接露出即可；仅当它不是预先打开时才按需补开
    if(backToKB&&kb&&!keptKB) openKB(kb);
  }
  // 原地轻微下沉淡出，与入场对称；不再飞回缩略图坐标，避免关闭时反向跳动
  if(overlay.classList.contains('show')){
    stage.style.transition='transform .34s cubic-bezier(.4,0,.75,.2),opacity .3s ease';
    stage.style.transform='translateY(12px) scale(.97)';
    stage.style.opacity='.2';
    setTimeout(finish,320);
    return;
  }
  finish();
}
/* openDemo 保留为兼容别名：一律走悬浮预览，不再打开侧拉抽屉 */
function openDemo(id,fromKB){ openZoom(id,fromKB); }

/* ---------- 全局搜索 ---------- */
function doSearch(q){
  state.query=q.trim().toLowerCase();
  var wrap=$('.search-wrap'); if(wrap) wrap.classList.toggle('has-value',!!q.trim());
  var box=$('#searchResults');
  if(!state.query){ box.classList.remove('show'); box.innerHTML=''; return; }
  var kbHits=KB.filter(function(k){
    return (k.term+' '+k.en+' '+kfield(k,'def')+' '+kfield(k,'detail')+' '+ktags(k).join(' ')).toLowerCase().indexOf(state.query)>=0;
  }).slice(0,8);
  var demoHits=DEMOS.filter(function(d){
    return (d.name+' '+d.en+' '+dfield(d,'desc')+' '+dfield(d,'principle')+' '+dtags(d).join(' ')).toLowerCase().indexOf(state.query)>=0;
  }).slice(0,8);
  var html='';
  var en=I18N.isEN();
  if(kbHits.length){
    html+='<div class="sr-group"><h4>'+t('search_kb')+' <span>'+kbHits.length+'</span></h4>';
    html+=kbHits.map(function(k){return '<a href="#" data-kb="'+k.id+'"><b>'+esc(dname(k))+'</b><em>'+esc(en?k.term:k.en)+'</em><p>'+esc(kfield(k,'def').slice(0,50))+'…</p></a>';}).join('')+'</div>';
  }
  if(demoHits.length){
    html+='<div class="sr-group"><h4>'+t('search_demo')+' <span>'+demoHits.length+'</span></h4>';
    html+=demoHits.map(function(d){return '<a href="#" data-demo="'+d.id+'"><b>'+esc(dname(d))+'</b><em>'+esc(en?d.name:d.en)+'</em><p>'+esc(dfield(d,'desc').slice(0,50))+'…</p></a>';}).join('')+'</div>';
  }
  if(!html) html='<div class="sr-empty">'+(en?t('search_empty')+' "'+esc(q)+'"':'没有找到"'+esc(q)+'"相关内容')+'<br>'+t('search_tip')+'</div>';
  box.innerHTML=html;
  box.classList.add('show');
  $$('a[data-kb]',box).forEach(function(a){ a.onclick=function(e){e.preventDefault();box.classList.remove('show');$('#searchInput').value='';openKB(a.dataset.kb);}; });
  $$('a[data-demo]',box).forEach(function(a){ a.onclick=function(e){e.preventDefault();box.classList.remove('show');$('#searchInput').value='';openDemo(a.dataset.demo);}; });
}

/* ---------- 复制文本 ---------- */
function copyText(text,msg,onDone){
  if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(function(){ if(onDone) onDone(); else toast(msg||'已复制'); },function(){fallbackCopy(text,msg,onDone);});
  } else fallbackCopy(text,msg,onDone);
}
function fallbackCopy(text,msg,onDone){
  var ta=document.createElement('textarea');ta.value=text;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();
  try{document.execCommand('copy'); if(onDone) onDone(); else toast(msg||'已复制');}catch(e){toast('复制失败，请手动复制');}
  document.body.removeChild(ta);
}
/* 复制代码成功反馈：按钮上方浮出成功字样 + 从按钮迸发花瓣。
   气泡挂在 body（fixed），避免被胶囊框的 overflow:hidden 裁掉。 */
function showCodeCopyDone(btn){
  var r=btn.getBoundingClientRect();
  var tip=document.createElement('span');
  tip.className='copy-ok-tip';
  tip.textContent=t('copy_done')||'代码已复制';
  tip.style.left=(r.left+r.width/2).toFixed(1)+'px';
  tip.style.top=(r.top-36).toFixed(1)+'px';
  (document.body||document.documentElement).appendChild(tip);
  setTimeout(function(){ if(tip.parentNode) tip.parentNode.removeChild(tip); },1100);
  btn.classList.add('copied');
  setTimeout(function(){ btn.classList.remove('copied'); },460);
  burstConfetti(btn);
}

/* ---------- 初始化 ---------- */
function init(){
  injectDemoCSS();
  initTheme();
  initAccent();
  initCustomColor();
  initLang();
  applyI18n();
  document.body.setAttribute('data-view',state.view);
  positionNavSlider(true);
  updateFavCount();
  renderCover();
  initCoverPaging();
  playCoverReveal('cover');

  // 导航 tab
  $$('.nav-tab').forEach(function(b){ b.onclick=function(){ setView(b.dataset.view); }; });
  $('#logoHome').onclick=function(e){ e.preventDefault(); setView('cover'); };
  // 封面 CTA
  $('#goContents').onclick=function(){setView('contents');};
  $('#goGallery').onclick=function(){setView('gallery');};

  // 语言
  $('#langBtn').onclick=toggleLang;
  // 主题（明暗）
  $('#themeBtn').onclick=toggleTheme;
  // 主题色面板
  var palette=$('#palettePanel');
  $('#paletteBtn').onclick=function(e){ e.stopPropagation(); palette.classList.toggle('open'); };
  palette.onclick=function(e){ e.stopPropagation(); };
  document.addEventListener('click',function(){ palette.classList.remove('open'); });
  // 收藏：同一按钮可展开 / 隐藏；点击面板外或 Esc 也可关闭
  var favPanel=$('#favPanel');
  $('#favBtn').onclick=function(e){
    e.stopPropagation();
    var willOpen=!favPanel.classList.contains('open');
    favPanel.classList.toggle('open',willOpen);
    $('#favBtn').classList.toggle('on',willOpen);
    if(willOpen) renderFavPanel();
  };
  $('#favClose').onclick=function(){ favPanel.classList.remove('open'); $('#favBtn').classList.remove('on'); };
  document.addEventListener('click',function(e){
    if(favPanel.classList.contains('open')&&!e.target.closest('#favPanel')&&!e.target.closest('#favBtn')){
      favPanel.classList.remove('open'); $('#favBtn').classList.remove('on');
    }
  });
  // 抽屉关闭：遮罩点击=回退，×按钮=强制关闭
  $$('.drawer-close').forEach(function(b){ b.onclick=function(){ closeDrawersHard(); }; });
  $('#drawerMask').onclick=closeDrawers;
  // 悬浮预览
  $('#zoomClose').onclick=function(){ closeZoom(false); };
  $('#zoomBack').onclick=function(){ closeZoom(true); };
  $('#zoomCopy').onclick=function(){ if(zoomCurrent) copyText(zoomCurrent.prompt||('请实现一个「'+zoomCurrent.name+'」效果'),t('prompt_done')); };
  $('#zoomReplay').onclick=function(){ replayZoom(); };
  // 代码面板展开/收起 + 复制
  $('#zoomCode').onclick=function(){
    var p=$('#zoomCodePanel'),open=p.classList.toggle('open');
    this.classList.toggle('on',open);
  };
  $('#zoomCodeCopy').onclick=function(){ var btn=this,c=$('#zoomCodeText').textContent; copyText(c,t('copy_done'),function(){showCodeCopyDone(btn);}); };
  // 点击舞台外的任意空白区域退出：从词条跳来的回退到词条（含顶栏/底栏/四周；排除舞台内交互与按钮）
  $('#zoomOverlay').onclick=function(e){
    if(e.target.closest('.zoom-stage')) return;
    if(e.target.closest('button')) return;
    if(e.target.closest('.zoom-codepanel')) return;
    closeZoom(true);
  };

  // 搜索
  var si=$('#searchInput');
  si.addEventListener('input',function(){ doSearch(si.value); });
  si.addEventListener('focus',function(){ if(si.value) doSearch(si.value); });
  document.addEventListener('click',function(e){ if(!e.target.closest('.search-wrap')) $('#searchResults').classList.remove('show'); });
  document.addEventListener('keydown',function(e){
    if((e.metaKey||e.ctrlKey)&&e.key==='k'){ e.preventDefault(); si.focus(); si.select(); }
    if(e.key==='Escape'){
      if($('#zoomOverlay').classList.contains('show')) closeZoom();
      else { closeDrawersHard(); $('#favPanel').classList.remove('open'); $('#favBtn').classList.remove('on'); }
      $('#searchResults').classList.remove('show');
    }
  });

  // 返回顶部
  var bt=$('#backtop');
  window.addEventListener('scroll',function(){ bt.classList.toggle('show',window.scrollY>500); },{passive:true});
  bt.onclick=function(){window.scrollTo({top:0,behavior:'smooth'});};
  // 窗口尺寸变化时重算放大预览的适配倍率
  window.addEventListener('resize',function(){
    positionNavSlider(false);
    positionCapSliderAll();
    if($('#zoomOverlay').classList.contains('show')) fitZoomStage();
  });

  // 统计数字动画
  animateNumbers();
}
function animateNumbers(){
  [['demoCount',DEMOS.length],['kbCount',KB.length],['catCount',CATS.length+KB_CATS.length]].forEach(function(p){
    var el=$('#'+p[0]); if(!el)return;
    var start=null,target=p[1];
    function step(ts){ if(!start)start=ts; var prog=Math.min((ts-start)/1100,1),e=1-Math.pow(1-prog,3);
      el.textContent=Math.floor(e*target); if(prog<1)requestAnimationFrame(step); }
    requestAnimationFrame(step);
  });
}

if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init);
else init();

})();
