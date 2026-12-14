/* ============================================================
   Design Encyclopedia Pro — 数据增强层
   职责：
   1) 为每个示例生成可直接复制的高质量 AI Prompt
   2) 建立「知识词条 ↔ 视觉示例」双向关联
   3) 在设计系统数据里补充权威出处/延伸阅读
   本文件在 data.js / knowledge.js 之后、app.js 之前加载。
   ============================================================ */
(function(){
'use strict';
var DEMOS=window.DEMOS||[];
var KB=window.KB||[];

/* ---------- 1. 分类映射：示例分类 -> 词条分类（多对多，按相关度排序） ---------- */
var CAT_MAP={
  font:['typo','ds'], textefx:['typo','motion'], color:['color','ds'],
  bg:['color','layout'], easing:['motion','uxlaw'], micro:['uxlaw','ui','a11y'],
  loading:['ui','motion'], nav:['ui','uxlaw'], form:['ui','a11y'],
  feedback:['ui','uxlaw'], card:['ui','layout'], dataviz:['ui','color'],
  layout:['layout','gestalt'], '3d':['motion','layout'], scroll:['motion','uxlaw'],
  fx:['gestalt','motion'], rules:['ds','a11y'], icon:['ui','process']
};

/* ---------- 2. 关键词权重匹配 ---------- */
function tokenize(s){ return String(s||'').toLowerCase().replace(/[^a-z0-9\u4e00-\u9fa5 ]/g,' ').split(/\s+/).filter(Boolean); }
function tok(s){ return String(s||'').toLowerCase().replace(/[^a-z0-9\u4e00-\u9fa5]/g,''); } // 紧凑归一化，用于精确包含
function overlap(a,b){
  var A=tokenize(a),B=tokenize(b),set={},n=0;
  B.forEach(function(w){ set[w]=1; });
  A.forEach(function(w){ if(set[w]&&w.length>1) n++; });
  return n;
}

/* 为每个词条建立示例容器 */
KB.forEach(function(k){ k.demos=[]; });

/* 为每个示例计算 prompt 与关联词条 */
DEMOS.forEach(function(d){
  /* ---- 生成 Prompt ---- */
  if(!d.prompt){
    var kbCats=(CAT_MAP[d.cat]||[]);
    var kbNames=KB.filter(function(k){return kbCats.indexOf(k.cat)>=0;}).slice(0,3).map(function(k){return k.term;}).join('、');
    var tags=(d.tags||[]).join('、');
    d.prompt=
      '你是一位资深前端视觉设计师。请用单个 HTML 文件（内联 CSS + 原生 JS，零外部依赖）实现以下设计效果：\n\n'+
      '【效果名称】'+d.name+(d.en?'（'+d.en+'）':'')+'\n'+
      '【效果说明】'+(d.desc||'')+'\n'+
      '【实现要点】'+(d.principle||'')+'\n'+
      (tags?'【关键要素】'+tags+'\n':'')+
      (kbNames?'【关联设计概念】'+kbNames+'\n':'')+'\n'+
      '【视觉风格要求】\n'+
      '- 克制、高级、克制、再克制；避免堆砌特效与高饱和撞色\n'+
      '- 以黑 / 白 / 灰中性色为基底，单一主题色作为唯一点缀色\n'+
      '- 充足留白、清晰信息层级、精细排版与字重对比\n'+
      '- 统一缓动曲线 cubic-bezier(.22,.7,.3,1)，动效有明确触发逻辑（hover / click / scroll）\n'+
      '- 支持明暗双主题，并适配 prefers-reduced-motion\n\n'+
      '【技术要求】\n'+
      '- 单个 HTML 文件，CSS / JS 全部内联，不引入任何外部库或字体 CDN\n'+
      '- 语义化结构、响应式布局、键盘可访问\n'+
      '- 代码整洁、可直接运行，注释说明关键实现\n\n'+
      '请直接输出完整、可运行的代码。';
  }

  /* ---- 建立关联词条（宁缺毋滥：只认名副其实的语义匹配，不用分类硬塞） ---- */
  if(!d.kbs){
    var dn=tok(d.name), de=tok(d.en), dt=(d.tags||[]).map(tok).join(' ');
    var scored=[];
    KB.forEach(function(k){
      var kt=tok(k.term), ke=tok(k.en), s=0;
      // 中文名：互相包含（≥2字）
      if(kt.length>=2 && (dn.indexOf(kt)>=0 || kt.indexOf(dn)>=0 && dn.length>=2)) s+=8;
      // 英文名：归一化后相等或互相包含（≥3字母，防误匹配）
      if(ke.length>=3 && (de===ke || (de.indexOf(ke)>=0||ke.indexOf(de)>=0) && Math.min(de.length,ke.length)>=4)) s+=8;
      // 标签命中词条术语：强信号
      if(kt.length>=2 && dt.indexOf(kt)>=0) s+=5;
      if(ke.length>=3 && dt.indexOf(ke)>=0) s+=5;
      if(s>=5) scored.push({id:k.id,s:s});
    });
    scored.sort(function(a,b){return b.s-a.s;});
    d.kbs=scored.slice(0,2).map(function(x){return x.id;});
  }
  /* 反向写入词条（仅来自精准关联） */
  d.kbs.forEach(function(id){
    var k=KB.find(function(x){return x.id===id;});
    if(k && k.demos.indexOf(d.id)<0) k.demos.push(d.id);
  });
});

/* 注：不再为无示例词条按分类硬塞示例。概念若没有能抽象出来的优质可视化展示，
   宁可留空（词条页显示占位说明），也不挂名不副实的示例——避免损害内容可信度。 */

window.DEMOS=DEMOS; window.KB=KB;
})();
