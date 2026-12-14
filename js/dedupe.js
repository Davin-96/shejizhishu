/* ============================================================
   dedupe.js — 知识词条去重与引用修复
   两轮去重：
   A) 语义去重：多轮扩充产生了「同概念不同译名/不同说法」的重复词条
      （如 字偶距/字偶距微调、明度/明度亮度、网格系统/栅格系统…），
      按人工核对的合并表把次条目并入主条目，合并 demos / tags。
      主条目一律保留封面「精选词条」引用的 canonical id，避免精选失效。
   B) 归一化去重：按 term 归一化分组，保留信息最完整的一条，合并 demos/tags。
   最后把示例 kbs 中指向被删 id 的引用改指保留 id，并剔除失效引用。
   加载顺序：enhance.js 之后、theme-demos.js / app.js 之前。
   ============================================================ */
(function(){
  var KB=window.KB||[], D=window.DEMOS||[];
  var originalCount=KB.length;
  function norm(s){ return String(s||'').toLowerCase().replace(/[^a-z0-9\u4e00-\u9fa5]/g,''); }

  var removed={}; // 被删 id -> 保留 id

  /* ---------- A) 语义级合并表（人工核对，保留右侧 canonical id） ---------- */
  var MANUAL=[
    ['q-kerning2','t-kerning'],        // 字偶距微调 = 字偶距 (Kerning Pair)
    ['c-value','col-light'],          // 明度(Value) = 明度/亮度(Lightness)
    ['a-contrast','col-contrast'],    // 无障碍对比度 = 对比度
    ['a-contrast2','col-contrast'],   // 对比度标准 = 对比度
    ['s2-whitespace','l-negspace'],   // 负空间 = 负空间/留白（保留精选引用的 l-negspace）
    ['q-easing-curve','m-easing'],    // 缓动曲线 = 缓动
    ['a-target','a-touch'],           // 目标尺寸 = 触控目标尺寸
    ['q-tint-shade','col-tintshade'], // 色调与色阶 = 色调/明度阶
    ['s2-tintshade','col-tintshade'], // 色调与色荫 = 色调/明度阶
    ['q-grid-system','l-grid'],       // 栅格系统 = 网格系统（保留精选引用的 l-grid）
    ['q-toast','s2-toast'],           // 轻量提示 = 轻提示
    ['q-affordance','ui-affordance'], // 示能 = 可供性 (Affordance)
    ['s2-proximity','g-prox'],        // 亲密性 = 接近性原则（保留精选引用的 g-prox）
    ['c-temperature2','col-temp'],    // 色彩温度 = 冷暖色
    ['s2-chroma','col-sat'],          // 彩度 = 饱和度
    ['s2-duration','m-timing'],       // 时长与距离 = 时长与节奏
    ['m-choreography','m-stagger'],   // 编排与错峰 = 交错/错落（保留精选引用的 m-stagger）
    ['s2-xheight','t-xheight'],       // x 高度 = x 字高（subdivide 版）
    ['t-xheight2','t-xheight'],       // x 高度 = x 字高（expand 版）
    ['s2-contrast','col-contrast'],   // 对比度标准 = 对比度（expand 版）
    ['l-whitespace2','l-negspace'],   // 负空间 = 负空间/留白（expand 版）
    ['m-easing2','m-easing']          // 缓动曲线 = 缓动（expand 版）
  ];
  var byId={}; KB.forEach(function(k){ byId[k.id]=k; });
  var drop={};
  MANUAL.forEach(function(p){
    var from=byId[p[0]], to=byId[p[1]];
    if(!from||!to||from===to) return;
    (from.demos||[]).forEach(function(id){ if(to.demos.indexOf(id)<0) to.demos.push(id); });
    (from.tags||[]).forEach(function(tg){ if(to.tags.indexOf(tg)<0) to.tags.push(tg); });
    removed[p[0]]=p[1];
    drop[p[0]]=1;
  });
  KB=KB.filter(function(k){ return !drop[k.id]; });

  /* ---------- B) 归一化 term 去重 ---------- */
  var groups={};
  KB.forEach(function(k){ var key=norm(k.term)||k.id; (groups[key]=groups[key]||[]).push(k); });

  var kept=[];
  Object.keys(groups).forEach(function(key){
    var g=groups[key];
    if(g.length===1){ kept.push(g[0]); return; }
    g.forEach(function(k){ k._score=(k.def||'').length+(k.detail||'').length+(k.use||'').length+(k.demos||[]).length*20+(k.tags||[]).length*3; });
    g.sort(function(a,b){return b._score-a._score;});
    var main=g[0];
    g.forEach(function(k){
      if(k===main) return;
      (k.demos||[]).forEach(function(id){ if(main.demos.indexOf(id)<0) main.demos.push(id); });
      (k.tags||[]).forEach(function(tg){ if(main.tags.indexOf(tg)<0) main.tags.push(tg); });
      removed[k.id]=main.id;
    });
    delete main._score;
    kept.push(main);
  });

  // 链式解析：若 canonical 自身又被 B 轮并入别的 id，递归解析到最终保留 id
  function resolve(id,seen){
    seen=seen||{};
    if(removed[id] && !seen[id]){ seen[id]=1; return resolve(removed[id],seen); }
    return id;
  }

  var validIds={};
  kept.forEach(function(k){validIds[k.id]=1;});
  var dangling=0;
  D.forEach(function(d){
    if(!d.kbs) return;
    d.kbs=d.kbs.map(function(id){return resolve(id);})
            .filter(function(id){ if(!validIds[id]){dangling++;return false;} return true; })
            .filter(function(id,i,a){return a.indexOf(id)===i;});
  });
  // 词条 demos 引用同步解析到最终保留 id
  kept.forEach(function(k){
    var arr=k.demos||[];
    for(var i=0;i<arr.length;i++){ arr[i]=resolve(arr[i]); }
    k.demos=arr.filter(function(id,i,a){return a.indexOf(id)===i;});
  });

  /* ---------- C) 示例层去重：同概念/同手法复刻只保留一个 ---------- */
  /* 逐条人工核对：优先保留有主题色、可交互、引用完整的版本；
     概念卡（auto-q-*）与真实组件重复时保留真实组件。 */
  var originalDemoCount = D.length;
  var DEMO_MERGE = [
    ['s2-f-dropcap','f-dropcap'],            // 首字下沉（用户点名）
    ['f-numtab','f-tabular'],                // 等宽数字对齐
    ['e-glitch','tx-glitch'],                // 故障文字
    ['x-marquee','tx-marquee'],              // 无缝跑马灯
    ['tx-decrypt','p-decrypt'],              // 解码显字（保留可重播版）
    ['x-noise','b-noise'],                   // 噪点颗粒
    ['l-ring','p-ring-progress'],            // 环形进度（保留 SVG + 数字版）
    ['auto-q-empty','fb-empty'],             // 空状态：概念卡 vs 真实组件
    ['auto-q-bento','cd-bento'],             // Bento 网格：概念卡 vs 真实组件
    ['auto-q-progressive','x-progressive'],  // 渐进披露：概念卡 vs 交互组件
    ['auto-q-command','n-command'],          // 命令面板：概念卡 vs 真实组件
    ['e-outline','tx-stroke'],               // 描边镂空字
    ['t3-text','tx-3d'],                     // 3D 立体字
    ['m-switch','f-toggle'],                 // 开关控件（保留带 aria-pressed 版）
    ['auto-q-toast','fb-toast'],             // Toast：概念卡 vs 真实组件
    ['fb-banner','fb-alert'],                // 通知横幅
    ['s2-cd-stat','cd-stat'],                // 数据统计卡
    ['t3-flipcard','cd-flip'],               // 翻转卡片
    ['y-masonry','ly-masonry'],              // 瀑布流
    ['p-glyph-rain','fx-ascii'],             // 字符雨（保留全屏沉浸版）
    ['s2-r-spacing','r-spacing'],            // 间距系统
    ['s2-r-radius','r-radius'],              // 圆角系统（内容完全相同）
    ['auto-q-motion-a11y','x-reduce'],       // 减少动态
    ['auto-q-affordance','x-affordance']     // 可供性
  ];
  var demoMap = {}, byDemoId = {};
  D.forEach(function(d){ byDemoId[d.id] = d; });
  DEMO_MERGE.forEach(function(p){
    var from = byDemoId[p[0]], to = byDemoId[p[1]];
    if(!from || !to || from === to) return;
    if(from.kbs && from.kbs.length){
      if(!to.kbs) to.kbs = [];
      from.kbs.forEach(function(kid){ if(to.kbs.indexOf(kid) < 0) to.kbs.push(kid); });
    }
    demoMap[p[0]] = p[1];
  });
  D = D.filter(function(d){ return !demoMap[d.id]; });
  var removedDemoRefs = 0;
  kept.forEach(function(k){
    var next = [];
    (k.demos || []).forEach(function(id){
      if(demoMap[id]){ removedDemoRefs++; return; }
      if(next.indexOf(id) < 0) next.push(id);
    });
    k.demos = next;
  });

  window.__danglingRefs=dangling;
  window.__dedupeStats={before:originalCount,after:kept.length,merged:Object.keys(removed).length,map:removed};
  window.__demoDedupeStats={before:originalDemoCount,after:D.length,merged:Object.keys(demoMap).length,refs:removedDemoRefs,map:demoMap};
  window.KB=kept;
  window.DEMOS=D;
})();
