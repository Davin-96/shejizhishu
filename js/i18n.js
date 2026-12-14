/* ============================================================
   Design Encyclopedia Pro — 多语言模块 (i18n.js)
   支持 中文 / English 界面切换，面向国际用户。
   加载顺序：... enhance.js -> i18n.js -> app.js
   ============================================================ */
(function(){
'use strict';

var DICT={
  /* 顶栏 / 全局 */
  'search_ph':      {zh:'检索名词、定律、法则、示例…', en:'Search terms, laws, principles, demos…'},
  'nav_cover':      {zh:'封面', en:'Cover'},
  'nav_contents':   {zh:'目录', en:'Contents'},
  'nav_lexicon':    {zh:'词条', en:'Entries'},
  'nav_gallery':    {zh:'示例', en:'Gallery'},
  't_fav':          {zh:'我的收藏', en:'Bookmarks'},
  't_theme':        {zh:'切换主题', en:'Toggle theme'},
  't_palette':      {zh:'主题色', en:'Accent color'},
  't_lang':         {zh:'切换语言 / Switch language', en:'Switch language / 切换语言'},
  'palette_title':  {zh:'点缀色', en:'Accent color'},
  'palette_custom': {zh:'自定义', en:'Custom'},
  'palette_reset':  {zh:'恢复默认', en:'Reset'},
  'palette_note':   {zh:'仅改变界面点缀色，黑白灰基底与示例内容保持不变', en:'Only the accent changes. The neutral base and demo content stay intact.'},
  'backtop':        {zh:'返回顶部', en:'Back to top'},

  /* 封面 */
  'cover_title':    {zh:'设计<em>之书</em>', en:'The Design <em>Encyclopedia</em>'},
  'cover_subtitle': {zh:'The Design Encyclopedia', en:'设计之书'},
  'cover_meta':     {zh:'A VISUAL COMPENDIUM OF DESIGN · 2026 EDITION', en:'A VISUAL COMPENDIUM OF DESIGN · 2026 EDITION'},
  'cover_desc':     {zh:'一部关于设计的视觉百科全书。从名词术语到 UX 定律，从排版法则到动效原理，从设计系统到可直接取用的视觉示例——在这里检索、理解、对照、取用。',
                     en:'A visual encyclopedia of design. From terminology to UX laws, typography rules to motion principles, design systems to ready-to-use examples — search, understand, compare and reuse.'},
  'stat_demo':      {zh:'视觉示例', en:'Demos'},
  'stat_kb':        {zh:'知识词条', en:'Entries'},
  'stat_cat':       {zh:'分类维度', en:'Categories'},
  'cta_contents':   {zh:'翻开目录 →', en:'Open contents →'},
  'cta_gallery':    {zh:'浏览示例', en:'Browse demos'},
  'cover_edition':  {zh:'VOL. 01 · 设计知识 & 视觉示例', en:'VOL. 01 · Knowledge & Visual Demos'},
  'cover_next':     {zh:'向下翻阅', en:'Scroll to explore'},
  'sec_cat':        {zh:'分类总览', en:'Explore by Category'},
  'sec_cat_sub':    {zh:'两大部分，按学科脉络有序排列，点击进入任一分类。', en:'Two parts, organized by discipline. Click any category to explore.'},
  'sec_pick':       {zh:'精选词条', en:"Editor's Picks"},
  'sec_pick_sub':   {zh:'从知识库中挑选的高频核心概念，点击展开完整释义。', en:'Core concepts selected from the knowledge base. Click to read the full entry.'},

  /* 目录 */
  'toc_title':      {zh:'目 录', en:'Contents'},
  'toc_intro1':     {zh:'本百科全书分为两大部分：', en:'This encyclopedia has two parts: '},
  'toc_intro2':     {zh:'（名词、定律、法则）与', en:' (terms, laws, principles) and '},
  'toc_intro3':     {zh:'（可运行的设计效果）。点击任意条目即可查阅。', en:' (runnable design effects). Click any item to read.'},
  'toc_intro_b1':   {zh:'设计知识', en:'Design Knowledge'},
  'toc_intro_b2':   {zh:'视觉示例', en:'Visual Demos'},
  'toc_expand_hint':{zh:'点击展开 / 收起该分类', en:'Click to expand / collapse'},
  'toc_expand_all': {zh:'展开全部', en:'Expand all'},
  'toc_collapse_all':{zh:'收起全部', en:'Collapse all'},
  'vol1':           {zh:'卷 一', en:'VOL. I'},
  'vol1_title':     {zh:'设计知识 · Knowledge', en:'Design Knowledge'},
  'vol1_sub':       {zh:'名词释义、UX 定律、设计法则与流程方法论', en:'Definitions, UX laws, design principles and process methods'},
  'vol2':           {zh:'卷 二', en:'VOL. II'},
  'vol2_title':     {zh:'视觉示例 · Gallery', en:'Visual Demos · Gallery'},
  'vol2_sub':       {zh:'可直接取用的设计效果，涵盖排版、动效、组件等', en:'Ready-to-use effects: typography, motion, components and more'},
  'unit_kb':        {zh:'条', en:''},
  'unit_demo':      {zh:'例', en:''},

  /* 词条视图 */
  'lex_title':      {zh:'设计知识', en:'Design Knowledge'},
  'lex_sub':        {zh:'名词 · 定律 · 法则 · 方法论', en:'Terms · Laws · Principles · Methods'},
  'gallery_title':  {zh:'视觉示例', en:'Visual Demos'},
  'gallery_sub':    {zh:'可直接取用的设计效果', en:'Ready-to-use design effects'},
  'filter_all':     {zh:'全部', en:'All'},
  'rail_label':     {zh:'分类导航', en:'CATEGORIES'},
  'no_demo_here':   {zh:'该分类下暂无示例', en:'No demos in this category yet'},
  'no_kb_here':     {zh:'该分类下暂无词条', en:'No entries in this category yet'},
  'count_kb':       {zh:'条', en:'entries'},
  'count_demo':     {zh:'例', en:'demos'},
  'kb_preview':     {zh:'示例', en:'Demo'},
  'kb_fav':         {zh:'收藏词条', en:'Bookmark entry'},
  'kb_faved':       {zh:'已收藏', en:'Bookmarked'},

  /* 详情抽屉 / 悬浮层 */
  'detail_def':     {zh:'定义', en:'Definition'},
  'detail_explain': {zh:'详解', en:'In detail'},
  'detail_use':     {zh:'应用场景', en:'Use cases'},
  'detail_principle':{zh:'实现原理', en:'How it works'},
  'detail_tags':    {zh:'标签', en:'Tags'},
  'related':        {zh:'关联示例', en:'Related demos'},
  'related_tip':    {zh:'点击进入预览', en:'Click to preview'},
  'back_to_kb':     {zh:'返回词条', en:'Back to entry'},
  'copy_prompt':    {zh:'复制 Prompt', en:'Copy prompt'},
  'copy_code':      {zh:'复制代码', en:'Copy code'},
  'view_code':      {zh:'查看代码', en:'View code'},
  'copy_done':      {zh:'代码已复制', en:'Code copied'},
  'prompt_done':    {zh:'Prompt 已复制，可直接粘贴给 AI', en:'Prompt copied. Paste it into your AI tool.'},
  'fav_done':       {zh:'已收藏', en:'Bookmarked'},
  'unfav_done':     {zh:'已取消收藏', en:'Removed from bookmarks'},

  /* 收藏 */
  'fav_title':      {zh:'我的收藏', en:'Bookmarks'},
  'fav_sub':        {zh:'收藏的词条与示例会保存在本地', en:'Bookmarked entries and demos are saved locally'},
  'fav_empty':      {zh:'暂无收藏\n在词条或示例详情中点击"收藏"\n即可保存到这里', en:'No bookmarks yet\nClick the bookmark button in any entry\nor demo to save it here.'},
  'fav_kb':         {zh:'词', en:'E'},
  'fav_demo':       {zh:'例', en:'D'},

  /* 搜索 */
  'search_kb':      {zh:'设计知识', en:'Design Knowledge'},
  'search_demo':    {zh:'视觉示例', en:'Visual Demos'},
  'search_empty':   {zh:'没有找到相关内容', en:'No results found'},
  'search_tip':     {zh:'试试其他关键词，如「菲茨」「渐变」「对比度」', en:'Try other keywords like Fitts, gradient, contrast'},

  /* 悬浮预览 */
  'zoom_hint':      {zh:'点击空白处或按 Esc 关闭', en:'Click outside or press Esc to close'},
  'replay':         {zh:'重新播放', en:'Replay'},
  'concept':        {zh:'概念', en:'Concept'},
  'demo_label':     {zh:'DEMO', en:'DEMO'}
};

var lang='zh';
function t(key){
  var e=DICT[key];
  if(!e) return key;
  return e[lang]!==undefined?e[lang]:e.zh;
}
function getLang(){ return lang; }
function setLang(l){ lang=(l==='en'?'en':'zh'); document.documentElement.setAttribute('data-lang',lang); }
function isEN(){ return lang==='en'; }

/* 内容字段：英文模式下优先取英文字段，缺失则用中文原文 */
function name(item){ return isEN()&&item.en?item.en:(item.term||item.name||''); }
function desc(item){ return item.desc||item.def||''; }  // 兼容旧调用
/* 详情正文（定义 / 详解 / 场景 / 原理 / 标签 / 分类说明）英文层，缺失时回退中文 */
function content(type,id,field,fallback){
  if(!isEN()) return fallback;
  var map=(window.I18N_CONTENT||{})[type], e=map&&map[id];
  var v=e&&e[field];
  return (v===undefined||v===null||v==='')?fallback:v;
}
function contentTags(type,id,arr){
  if(!isEN()) return arr;
  var map=(window.I18N_CONTENT||{})[type], e=map&&map[id];
  if(!e||!e.tags) return arr;
  return arr.map(function(x,i){ return e.tags[i]||x; });
}

window.I18N={t:t,getLang:getLang,setLang:setLang,isEN:isEN,name:name,desc:desc,
  content:content,contentTags:contentTags,DICT:DICT};
})();
