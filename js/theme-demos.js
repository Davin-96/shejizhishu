/* ============================================================
   theme-demos.js — 让示例内部点缀色跟随主题色
   策略：示例早期以「浅青绿」为点缀（#8fd9c4/#5fb8a3/#3c7d70 …），
   主题色改为可调后这些示例不联动。本层把【非 color 分类】的青绿
   点缀色按明度分三档映射到主题色阶变量；color 分类是色彩教学素材，
   必须保留真实色值，故自动排除。运行时改写、可逆、源码不动。
   加载顺序：enhance.js 之后、app.js 之前。
   Canvas 场景：注入 __accentRGB() 让动画帧实时读取当前主题色，
   这样主题切换后持续重绘的 canvas 粒子/热力图也会跟随。
   ============================================================ */
(function(){
  var D=window.DEMOS||[];

  // 青绿 base 色 → 主题色阶。三档：亮→c3，中→c1，暗→c2
  var MAP={
    // 亮档 (L≥.62) → 亮主题色
    '8fd9c4':'c3','74c7ab':'c3','a8ddcd':'c3','86cbb5':'c3','b8cfc4':'c3','b6e7d7':'c3','c9f0e2':'c3','c9ded6':'c3','e8efec':'c3','e9efec':'c3',
    // 中档 (.42≤L<.62) → 主主题色
    '5fb8a3':'c1','5a9e8c':'c1','6c9488':'c1','7a9e94':'c1','6cc4a8':'c1',
    // 暗档 (L<.42) → 深主题色
    '4a8578':'c2','3c7d70':'c2','356b60':'c2','2f6157':'c2','2f7a63':'c2','2a5a50':'c2',
    // 浅青灰玻璃高光（近白）→ 亮主题色
    'c8e0d8':'c3','c8f0e2':'c3'
  };
  var RGB2HEX={};
  Object.keys(MAP).forEach(function(h){
    RGB2HEX[parseInt(h.slice(0,2),16)+','+parseInt(h.slice(2,4),16)+','+parseInt(h.slice(4,6),16)]=h;
  });
  var VAR={c1:'var(--c1)',c2:'var(--c2)',c3:'var(--c3)'};

  // Canvas 实时读取当前主题色 RGB（每帧调用，主题切换自动跟随）
  window.__accentRGB=function(){
    var v=getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
    var h;
    if(v.charAt(0)==='#'){ h=v.slice(1); if(h.length===3) h=h.split('').map(function(c){return c+c;}).join(''); }
    else { var m=v.match(/\d+/g); if(m) return m[0]+','+m[1]+','+m[2]; h='e8985a'; }
    if(h.length>=6) return parseInt(h.slice(0,2),16)+','+parseInt(h.slice(2,4),16)+','+parseInt(h.slice(4,6),16);
    return '232,152,90';
  };

  function hexRepl(match,h6,aa){
    h6=h6.toLowerCase();
    var tier=MAP[h6]; if(!tier) return match;
    var base=VAR[tier];
    if(aa){
      var pct=Math.round(parseInt(aa,16)/255*1000)/10;
      return 'color-mix(in srgb,'+base+' '+pct+'%,transparent)';
    }
    return base;
  }
  function rgbRepl(match,r,g,b,a){
    var key=(+r)+','+(+g)+','+(+b);
    var h6=RGB2HEX[key]; if(!h6) return match;
    var base=VAR[MAP[h6]];
    if(a!==undefined&&a!==''){
      var av=parseFloat(a); if(av>1) av=av/100;
      return 'color-mix(in srgb,'+base+' '+Math.round(av*1000)/10+'%,transparent)';
    }
    return base;
  }
  function convertCSS(str){
    if(!str) return str;
    str=str.replace(/#([0-9a-fA-F]{6})([0-9a-fA-F]{2})?\b/g,hexRepl);
    str=str.replace(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*([\d.]+%?)\s*)?\)/g,rgbRepl);
    return str;
  }
  // Canvas JS：把固定的青绿 rgba / fillStyle 换成实时读取主题色
  function convertJS(str){
    if(!str) return str;
    str=str.replace(/rgba\(143,217,196,/g,"rgba('+__accentRGB()+',");
    str=str.replace(/rgba\(60,125,112,/g,"rgba('+__accentRGB()+',");
    str=str.replace(/rgba\(95,184,163,/g,"rgba('+__accentRGB()+',");
    str=str.replace(/ctx\.fillStyle='#3c7d70'/g,"ctx.fillStyle='rgb('+__accentRGB()+')'");
    return str;
  }

  /* ---- UI 组件示例：浅色主题下把硬编码深色底翻为浅玻璃 ----
     仅处理界面组件类（form/nav/card/feedback…），背景特效/色彩/3D 等
     依赖深色的分类排除。深色底→--dui-bg，次要灰字→--dui-mute，
     浅前景→--dui-fg，白色半透明描边→--dui-line。
     变量值：缩略舞台 .stage 随明暗主题切换；大预览 .zoom-stage 恒深色原设计。 */
  var DUI_MAP={
    '12121d':'bg','0c0c14':'bg','1a1a28':'bg','2a2a33':'bg',
    '161e1b':'bg','2f3f3a':'bg','182622':'bg','232e2a':'bg','1b2622':'bg','2a3531':'bg',
    '66667e':'mute','9a9a96':'mute','a0a0b5':'mute','5a5a68':'mute',
    '8b9b95':'mute','7f918b':'mute','c3d0cb':'mute',
    'eaeaf2':'fg',
    'ffffff':'line'
  };
  var UI_CATS={form:1,nav:1,card:1,feedback:1,micro:1,loading:1,layout:1,scroll:1,icon:1,rules:1,easing:1};
  function duiHex(match,h6,aa){
    h6=h6.toLowerCase();
    var key=DUI_MAP[h6]; if(!key) return match;
    if(key==='line'&&!aa) return match;            // 纯白不映射（多为高光/文字）
    var base='var(--dui-'+key+')';
    if(aa){ var pct=Math.round(parseInt(aa,16)/255*1000)/10;
      return 'color-mix(in srgb,'+base+' '+pct+'%,transparent)'; }
    return base;
  }
  function convertDUI(str){
    if(!str) return str;
    str=str.replace(/#([0-9a-fA-F]{6})([0-9a-fA-F]{2})?\b/g,duiHex);
    // 3 位纯白文字：色值映射为浅主题深前景，避免浅底白字看不清
    str=str.replace(/(color\s*:\s*)#fff\b/gi,'$1var(--dui-fg)');
    return str;
  }

  var changed=0;
  D.forEach(function(d){
    if(d.cat==='color') return;              // 色彩教学：保留真实色值
    if(d.css){ d.css=convertCSS(d.css); changed++; }
    if(d.html){ d.html=convertCSS(d.html); }
    if(d.js){ d.js=convertCSS(convertJS(d.js)); }
    if(UI_CATS[d.cat]){
      if(d.css) d.css=convertDUI(d.css);
      if(d.html) d.html=convertDUI(d.html);
    }
  });
  window.__themeDemoStats={converted:changed,excludedCat:'color'};
})();
