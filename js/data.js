/* ============================================================
   Design Encyclopedia Pro — 效果数据
   每个 demo: {id,cat,name,en,desc,principle,tags,label,html,css,js?}
   ============================================================ */
window.CATS = [
  {id:'font',    name:'字体排印',   en:'Typography',      icon:'Aa',  desc:'字体栈 · 字阶 · 字重 · 配对'},
  {id:'textefx', name:'文字特效',   en:'Text Effects',    icon:'T',   desc:'渐变 · 描边 · 故障 · 发光'},
  {id:'color',   name:'色彩系统',   en:'Color System',    icon:'◐', desc:'色板 · 和谐 · 对比 · 令牌'},
  {id:'bg',      name:'背景纹理',   en:'Backgrounds',     icon:'▦', desc:'渐变 · 网格 · 噪点 · 极光'},
  {id:'easing',  name:'缓动曲线',   en:'Easing & Motion', icon:'∿', desc:'贝塞尔 · 弹簧 · 编排'},
  {id:'micro',   name:'微交互',     en:'Micro-interaction',icon:'✥', desc:'按钮 · 悬停 · 光标 · 开关'},
  {id:'loading', name:'加载状态',   en:'Loading',         icon:'◌', desc:'旋转 · 骨架 · 进度 · 叙事'},
  {id:'nav',     name:'导航组件',   en:'Navigation',      icon:'≣', desc:'标签 · 面包屑 · 分页 · 抽屉'},
  {id:'form',    name:'表单控件',   en:'Form Controls',   icon:'⌨', desc:'输入 · 滑块 · 选择 · 上传'},
  {id:'feedback',name:'反馈组件',   en:'Feedback',        icon:'◉', desc:'提示 · 弹窗 · 徽章 · 空状态'},
  {id:'card',    name:'卡片容器',   en:'Cards',           icon:'▤', desc:'玻璃 · Bento · 倾斜 · 定价'},
  {id:'dataviz', name:'数据可视化', en:'Data Viz',        icon:'▥', desc:'图表 · 进度环 · 热力 · 计数'},
  {id:'layout',  name:'布局系统',   en:'Layout',          icon:'⊞', desc:'栅格 · 分屏 · 瀑布 · 响应式'},
  {id:'3d',      name:'3D 与空间',  en:'3D & Spatial',    icon:'◫', desc:'立方 · 轮播 · 视差 · 景深'},
  {id:'scroll',  name:'滚动动效',   en:'Scroll Motion',   icon:'⇅', desc:'揭示 · 视差 · 进度 · 吸附'},
  {id:'fx',      name:'创意特效',   en:'Creative FX',     icon:'✦', desc:'ASCII · 故障 · 粒子 · 液态'},
  {id:'rules',   name:'设计规则',   en:'Design Rules',    icon:'⌗', desc:'间距 · 圆角 · 阴影 · 令牌'},
  {id:'icon',    name:'图标装饰',   en:'Icons & Decor',   icon:'✧', desc:'图标 · 分隔 · 装饰 · Logo'}
];

window.DEMOS = [];
const D = window.DEMOS;

/* ============================================================
   1. 字体排印 Typography
   ============================================================ */
D.push(
{id:'f-scale',cat:'font',name:'模块化字号比例',en:'Modular Scale',label:'CSS',tags:['字号','比例','排版'],
 desc:'用固定比例（1.250）生成和谐的字号阶梯，从正文到标题层层递进。',
 principle:'定义 --ratio，用 calc 逐层相乘，保证所有字号来自同一数学关系。',
 html:`<div class="d-f-scale"><span class="s1">Display 3.05rem</span><span class="s2">H1 2.44rem</span><span class="s3">H2 1.95rem</span><span class="s4">H3 1.56rem</span><span class="s5">Body 1rem</span><span class="s6">Small .8rem</span></div>`,
 css:`.d-f-scale{display:flex;flex-direction:column;gap:3px;width:88%;--ratio:1.25}
 .d-f-scale span{line-height:1.15;letter-spacing:-.02em;color:#f2f2f7}
 .d-f-scale .s1{font-size:3.05rem;font-weight:800}.d-f-scale .s2{font-size:2.44rem;font-weight:750}
 .d-f-scale .s3{font-size:1.95rem;font-weight:700}.d-f-scale .s4{font-size:1.56rem;font-weight:650}
 .d-f-scale .s5{font-size:1rem;font-weight:500;color:#a0a0b5}.d-f-scale .s6{font-size:.8rem;color:#66667e}`},

{id:'f-weights',cat:'font',name:'字重梯度',en:'Font Weights',label:'CSS',tags:['字重','var字体'],
 desc:'同一字体从 100 到 900 的完整字重展示，体现信息层级。',
 principle:'用可变字体的 font-weight 轴，或系统字体的多档位字重。',
 html:`<div class="d-f-weights"><div style="font-weight:100">Thin 100</div><div style="font-weight:200">ExtraLight 200</div><div style="font-weight:300">Light 300</div><div style="font-weight:400">Regular 400</div><div style="font-weight:500">Medium 500</div><div style="font-weight:600">SemiBold 600</div><div style="font-weight:700">Bold 700</div><div style="font-weight:800">ExtraBold 800</div><div style="font-weight:900">Black 900</div></div>`,
 css:`.d-f-weights{width:86%;display:grid;gap:4px;font-size:13px;color:#e8e8f0}
 .d-f-weights div{padding:3px 0;border-bottom:1px solid #ffffff0d}`},

{id:'f-pairs1',cat:'font',name:'衬线 + 无衬线配对',en:'Serif + Sans',label:'CSS',tags:['字体配对','经典'],
 desc:'衬线标题搭配无衬线正文，编辑感与可读性兼得，是杂志与博客的经典配方。',
 principle:'标题用高对比衬线体制造气质，正文用中性无衬线体保证长文可读。',
 html:`<div class="d-f-pairs1"><h3>The Art of <em>Stillness</em></h3><p>A quiet morning is not the absence of motion, but the presence of clarity. Typography sets the tone before a single word is read.</p><span class="by">— FIELD NOTES, No. 07</span></div>`,
 css:`.d-f-pairs1{width:86%;color:#eaeaf2}.d-f-pairs1 h3{font-family:Georgia,'Times New Roman',serif;font-size:30px;font-weight:600;letter-spacing:-.02em;line-height:1.15}
 .d-f-pairs1 em{font-style:italic;color:#8fd9c4}.d-f-pairs1 p{font-family:-apple-system,'Segoe UI',sans-serif;font-size:12.5px;line-height:1.75;color:#a0a0b5;margin-top:10px}
 .d-f-pairs1 .by{display:block;margin-top:12px;font-family:monospace;font-size:9px;letter-spacing:1.5px;color:#66667e}`},

{id:'f-pairs2',cat:'font',name:'无衬线 + 等宽配对',en:'Sans + Mono',label:'CSS',tags:['字体配对','科技'],
 desc:'粗无衬线标题配等宽标签，科技产品与开发者工具常用组合。',
 principle:'等宽字体用于元信息、标签、代码，营造精确与工程感。',
 html:`<div class="d-f-pairs2"><span class="kicker">// RELEASE 2.4.0</span><h3>Build faster.<br>Ship with confidence.</h3><div class="meta"><span>typescript</span><span>0.4ms cold start</span></div></div>`,
 css:`.d-f-pairs2{width:88%;color:#e9efec}.d-f-pairs2 .kicker{font-family:monospace;font-size:9px;color:#5fb8a3;letter-spacing:1px}
 .d-f-pairs2 h3{font-family:-apple-system,'Segoe UI',sans-serif;font-size:27px;font-weight:800;line-height:1.12;letter-spacing:-.03em;margin:8px 0 12px}
 .d-f-pairs2 .meta{display:flex;gap:7px}.d-f-pairs2 .meta span{font-family:monospace;font-size:9px;color:#a0a0b5;border:1px solid #ffffff1a;border-radius:4px;padding:3px 7px}`},

{id:'f-serif',cat:'font',name:'衬线字体栈',en:'Serif Stack',label:'CSS',tags:['字体栈','衬线'],
 desc:'一套跨平台衬线字体栈，优先使用系统优质衬线体。',
 principle:'从最具体的字体回退到通用族，兼顾各操作系统。',
 html:`<div class="d-f-serif"><div class="sample">Typography is the craft of endowing human language with a durable visual form.</div><code>font-family: 'Iowan Old Style','Palatino Linotype',Palatino,Georgia,serif;</code></div>`,
 css:`.d-f-serif{width:90%}.d-f-serif .sample{font-family:'Iowan Old Style','Palatino Linotype',Palatino,Georgia,serif;font-size:19px;line-height:1.5;color:#e9efec}
 .d-f-serif code{display:block;margin-top:14px;font-family:monospace;font-size:9.5px;color:#5fb8a3;line-height:1.5;word-break:break-all}`},

{id:'f-mono',cat:'font',name:'等宽字体栈',en:'Mono Stack',label:'CSS',tags:['字体栈','等宽'],
 desc:'开发者友好的等宽栈，适合代码、数字与终端风格界面。',
 principle:'ui-monospace 优先，回退到 SFMono / Cascadia / Consolas。',
 html:`<div class="d-f-mono"><div class="sample">const speed = 0x2F; // 47<br>while (alive) build();</div><code>font-family: ui-monospace, 'SF Mono', 'Cascadia Code', Consolas, monospace;</code></div>`,
 css:`.d-f-mono{width:90%}.d-f-mono .sample{font-family:ui-monospace,'SF Mono','Cascadia Code',Consolas,monospace;font-size:15px;line-height:1.6;color:#74c7ab}
 .d-f-mono code{display:block;margin-top:14px;font-family:monospace;font-size:9.5px;color:#66667e;line-height:1.5;word-break:break-all}`},

{id:'f-cn',cat:'font',name:'中文字体栈',en:'Chinese Stack',label:'CSS',tags:['字体栈','中文'],
 desc:'为简体中文优化的字体栈，兼顾屏幕渲染与系统覆盖。',
 principle:'苹方/微软雅黑/思源黑体优先，西文部分单独指定避免字形割裂。',
 html:`<div class="d-f-cn"><div class="sample">中文排版的美，在于疏密有致、收放自如。</div><code>font-family: 'PingFang SC','Microsoft YaHei','Source Han Sans SC',sans-serif;</code></div>`,
 css:`.d-f-cn{width:90%}.d-f-cn .sample{font-family:'PingFang SC','Microsoft YaHei','Source Han Sans SC',sans-serif;font-size:21px;line-height:1.6;letter-spacing:.05em;color:#e9efec}
 .d-f-cn code{display:block;margin-top:14px;font-family:monospace;font-size:9.5px;color:#b8cfc4;line-height:1.5;word-break:break-all}`},

{id:'f-leading',cat:'font',name:'行高对比',en:'Line Height',label:'CSS',tags:['行高','可读性'],
 desc:'三档行高对比，展示紧凑、舒适、宽松三种阅读节奏。',
 principle:'正文行高常在 1.5–1.8；标题更紧（1.1–1.3）。',
 html:`<div class="d-f-leading"><div class="col"><span class="lb">1.2 紧凑</span><p>Line height shapes rhythm and reading comfort across paragraphs of text in interfaces.</p></div><div class="col"><span class="lb">1.6 舒适</span><p>Line height shapes rhythm and reading comfort across paragraphs of text in interfaces.</p></div><div class="col"><span class="lb">2.0 宽松</span><p>Line height shapes rhythm and reading comfort across paragraphs of text in interfaces.</p></div></div>`,
 css:`.d-f-leading{display:flex;gap:14px;width:90%}.d-f-leading .col{flex:1}.d-f-leading .lb{font-size:9px;color:#8fd9c4;font-family:monospace}
 .d-f-leading p{font-size:10.5px;color:#a0a0b5;margin-top:6px}.d-f-leading .col:nth-child(1) p{line-height:1.2}.d-f-leading .col:nth-child(2) p{line-height:1.6}.d-f-leading .col:nth-child(3) p{line-height:2}`},

{id:'f-tracking',cat:'font',name:'字距与大小写',en:'Tracking & Case',label:'CSS',tags:['字距','大写'],
 desc:'字间距（letter-spacing）与大小写的组合，决定文字的气质。',
 principle:'大写小字加宽字距显精致；大标题收紧字距显力量。',
 html:`<div class="d-f-tracking"><div class="row"><span class="t1">WIDE TRACKING</span><code>+0.3em / uppercase</code></div><div class="row"><span class="t2">Tight Headline</span><code>-0.04em / display</code></div><div class="row"><span class="t3">Normal body text here</span><code>0 / default</code></div></div>`,
 css:`.d-f-tracking{width:90%;display:grid;gap:12px}.d-f-tracking .row{display:flex;flex-direction:column;gap:3px;border-bottom:1px solid #ffffff0d;padding-bottom:8px}
 .d-f-tracking .t1{font-size:12px;letter-spacing:.3em;color:#e9efec}.d-f-tracking .t2{font-size:22px;letter-spacing:-.04em;font-weight:800;color:#e9efec}
 .d-f-tracking .t3{font-size:12px;color:#a0a0b5}.d-f-tracking code{font-family:monospace;font-size:9px;color:#66667e}`},

{id:'f-dropcap',cat:'font',name:'首字下沉',en:'Drop Cap',label:'CSS',tags:['first-letter','编辑'],
 desc:'段落首字母放大下沉，常见于杂志与故事性排版。',
 principle:'用 ::first-letter 伪元素设置大字号与浮动。',
 html:`<div class="d-f-dropcap"><p>Once upon a quiet morning, the city had not yet decided whether to wake. The streets held their breath, and light arrived slowly, layer by layer, across the rooftops.</p></div>`,
 css:`.d-f-dropcap{width:88%;font-family:Georgia,serif;color:#c9c9d6;font-size:12.5px;line-height:1.7}
 .d-f-dropcap p::first-letter{float:left;font-size:58px;line-height:.82;padding:6px 8px 0 0;color:#8fd9c4;font-weight:700}`},

{id:'f-columns',cat:'font',name:'文本分栏',en:'Text Columns',label:'CSS',tags:['column-count','排版'],
 desc:'用 CSS 多栏布局让文字自动分栏，模拟报纸排版。',
 principle:'column-count + column-gap，配合 column-rule 添加分隔线。',
 html:`<div class="d-f-columns"><p>Good typography is transparent. It lets the reader focus on the message without noticing the vessel. When columns are set with care, the eye moves naturally from one line to the next, resting briefly at the end of each before returning. Rhythm emerges from consistent measure and leading. The result is a page that feels calm, intentional, and quietly confident in its own structure.</p></div>`,
 css:`.d-f-columns{width:92%;column-count:2;column-gap:20px;column-rule:1px solid #ffffff14;font-family:Georgia,serif;font-size:11px;line-height:1.75;color:#a0a0b5;text-align:justify}`},

{id:'f-tabular',cat:'font',name:'等宽数字对齐',en:'Tabular Numbers',label:'CSS',tags:['数字','对齐'],
 desc:'让数字等宽对齐，表格与数据面板中保持纵向整齐。',
 principle:'font-variant-numeric: tabular-nums 让每个数字占相同宽度。',
 html:`<div class="d-f-tabular"><div class="row"><span style="font-variant-numeric:tabular-nums">1,234.00</span><span>$ 8,420.50</span></div><div class="row"><span style="font-variant-numeric:tabular-nums">98,765.31</span><span>$ 1,099.00</span></div><div class="row"><span style="font-variant-numeric:tabular-nums">432.10</span><span>$ 24,680.75</span></div></div>`,
 css:`.d-f-tabular{width:80%;font-family:ui-monospace,monospace;font-size:14px;color:#74c7ab}
 .d-f-tabular .row{display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #ffffff0d}
 .d-f-tabular .row span{font-variant-numeric:tabular-nums}.d-f-tabular .row span:last-child{color:#a0a0b5}`},

{id:'f-underline',cat:'font',name:'下划线样式集',en:'Underline Styles',label:'CSS',tags:['下划线','装饰'],
 desc:'六种不同风格的下划线装饰，从实线到波浪到笔刷。',
 principle:'用 text-decoration 或 linear-gradient 背景实现多样下划线。',
 html:`<div class="d-f-underline"><span class="u1">Solid</span><span class="u2">Dashed</span><span class="u3">Wavy</span><span class="u4">Gradient</span><span class="u5">Brush</span><span class="u6">Offset</span></div>`,
 css:`.d-f-underline{width:90%;display:grid;grid-template-columns:repeat(2,1fr);gap:14px 10px;font-size:14px;color:#eaeaf2}
 .d-f-underline .u1{text-decoration:underline;text-decoration-color:#8fd9c4}
 .d-f-underline .u2{text-decoration:underline dashed;text-decoration-color:#5fb8a3}
 .d-f-underline .u3{text-decoration:underline wavy #b8cfc4}
 .d-f-underline .u4{background:linear-gradient(90deg,#3c7d70,#8fd9c4) bottom/100% 3px no-repeat;padding-bottom:3px}
 .d-f-underline .u5{background:linear-gradient(100deg,transparent 2%,#74c7ab 3% 97%,transparent 98%) bottom/100% 6px no-repeat;border-radius:3px}
 .d-f-underline .u6{border-bottom:2px dotted #66667e;padding-bottom:6px}`}
);

/* ============================================================
   2. 文字特效 Text Effects
   ============================================================ */
D.push(
{id:'tx-gradient',cat:'textefx',name:'流动渐变文字',en:'Gradient Text',label:'CSS',tags:['渐变','background-clip'],
 desc:'渐变填充文字并让色彩流动，Hero 大标题常用手法。',
 principle:'background-clip:text + color:transparent + 动画 background-position。',
 html:`<div class="d-tx-gradient">GRADIENT</div>`,
 css:`.d-tx-gradient{font-size:48px;font-weight:850;letter-spacing:-3px;
 background:linear-gradient(90deg,#3c7d70,#8fd9c4,#6c9488,#5fb8a3,#3c7d70);background-size:300% 100%;
 -webkit-background-clip:text;background-clip:text;color:transparent;animation:txgrad 6s linear infinite}
 @keyframes txgrad{to{background-position:300% 0}}`},

{id:'tx-stroke',cat:'textefx',name:'镂空描边字',en:'Outline Text',label:'CSS',tags:['描边','text-stroke'],
 desc:'仅保留文字轮廓的镂空效果，现代感强。',
 principle:'-webkit-text-stroke 设置描边，color:transparent 掏空填充。',
 html:`<div class="d-tx-stroke">OUTLINE</div>`,
 css:`.d-tx-stroke{font-size:52px;font-weight:850;letter-spacing:2px;color:transparent;-webkit-text-stroke:1.5px #8fd9c4;
 text-shadow:0 0 30px rgba(143,217,196,.25)}`},

{id:'tx-neon',cat:'textefx',name:'霓虹发光字',en:'Neon Text',label:'CSS',tags:['霓虹','发光'],
 desc:'多层 text-shadow 叠加出霓虹灯管般的发光。',
 principle:'用多层 shadow 由近及远衰减模拟光晕扩散。',
 html:`<div class="d-tx-neon">NEON</div>`,
 css:`.d-tx-neon{font-size:46px;font-weight:800;letter-spacing:6px;color:#fff;
 text-shadow:0 0 5px #fff,0 0 12px #5fb8a3,0 0 28px #5fb8a3,0 0 50px #4a8578;animation:neon 2.4s ease-in-out infinite}
 @keyframes neon{50%{text-shadow:0 0 3px #fff,0 0 8px #5fb8a3,0 0 18px #5fb8a3,0 0 32px #4a8578}}`},

{id:'tx-glitch',cat:'textefx',name:'故障文字',en:'Glitch Text',label:'CSS',tags:['故障','clip-path'],
 desc:'双色错位与随机裁切形成信号故障效果。',
 principle:'伪元素复制文本，用 clip-path 裁切 + translate 错位并快速切换。',
 html:`<div class="d-tx-glitch" data-text="GLITCH">GLITCH</div>`,
 css:`.d-tx-glitch{position:relative;font-size:46px;font-weight:850;letter-spacing:3px;color:#e9efec}
 .d-tx-glitch::before,.d-tx-glitch::after{content:attr(data-text);position:absolute;inset:0}
 .d-tx-glitch::before{color:#5fb8a3;animation:gl1 2.4s infinite linear alternate-reverse}
 .d-tx-glitch::after{color:#8fd9c4;animation:gl2 3s infinite linear alternate-reverse}
 @keyframes gl1{0%{clip-path:inset(10% 0 80% 0);transform:translate(-3px,1px)}25%{clip-path:inset(50% 0 30% 0);transform:translate(3px,-1px)}50%{clip-path:inset(80% 0 5% 0);transform:translate(-2px,2px)}75%{clip-path:inset(25% 0 60% 0);transform:translate(2px,-2px)}100%{clip-path:inset(65% 0 20% 0)}}
 @keyframes gl2{0%{clip-path:inset(70% 0 15% 0);transform:translate(3px,-1px)}30%{clip-path:inset(20% 0 65% 0);transform:translate(-3px,2px)}60%{clip-path:inset(45% 0 40% 0);transform:translate(2px,-2px)}100%{clip-path:inset(15% 0 70% 0)}}`},

{id:'tx-typewriter',cat:'textefx',name:'打字机',en:'Typewriter',label:'JS',tags:['打字机','逐字'],
 desc:'逐字输出文字并带闪烁光标，适合 Hero 与引导语。',
 principle:'定时器截取字符串前缀，配合 CSS 光标闪烁。',
 html:`<div class="d-tx-typewriter"><span class="tw-text"></span><span class="tw-cursor"></span></div>`,
 css:`.d-tx-typewriter{font-family:ui-monospace,monospace;font-size:16px;color:#74c7ab;white-space:nowrap}
 .d-tx-typewriter .tw-cursor{display:inline-block;width:8px;height:17px;background:#74c7ab;vertical-align:-3px;margin-left:2px;animation:twc .8s step-end infinite}
 @keyframes twc{50%{opacity:0}}`,
 js:`const t=el.querySelector('.tw-text');const str='Design is intelligence made visible.';let i=0,dir=1;
 (function tick(){i+=dir;if(i>=str.length)dir=-1;else if(i<=0)dir=1;t.textContent=str.slice(0,i);
 setTimeout(tick,dir===1?70:35)})();`},

{id:'tx-reveal',cat:'textefx',name:'逐字上浮揭示',en:'Split Reveal',label:'JS',tags:['逐字','入场'],
 desc:'每个字符依次上浮淡入，制造有节奏的入场。',
 principle:'拆分字符为 span，用 animation-delay 递增实现交错。',
 html:`<div class="d-tx-reveal"><span class="rv-word">HELLO WORLD</span></div>`,
 css:`.d-tx-reveal .rv-word{font-size:34px;font-weight:800;letter-spacing:2px;color:#e9efec;display:flex}
 .d-tx-reveal .rv-word span{display:inline-block;opacity:0;transform:translateY(20px) rotateX(-60deg);animation:rvIn .6s var(--ease) forwards}
 @keyframes rvIn{to{opacity:1;transform:none}}`,
 js:`const w=el.querySelector('.rv-word');const text=w.textContent;w.innerHTML='';
 [...text].forEach((ch,i)=>{const s=document.createElement('span');s.textContent=ch===' '?'\\u00a0':ch;s.style.animationDelay=(i*.05)+'s';w.appendChild(s)});`},

{id:'tx-3d',cat:'textefx',name:'3D 立体字',en:'3D Text',label:'CSS',tags:['3D','text-shadow'],
 desc:'用层叠 text-shadow 构造有厚度的立体字。',
 principle:'多层同色 shadow 沿对角堆叠出侧面厚度。',
 html:`<div class="d-tx-3d">DEPTH</div>`,
 css:`.d-tx-3d{font-size:50px;font-weight:850;letter-spacing:1px;color:#e9efec;
 text-shadow:1px 1px #4a8578,2px 2px #4a8578,3px 3px #4a8578,4px 4px #4a8578,5px 5px #4a8578,6px 6px #4a8578,7px 7px #6d28d9,10px 12px 22px rgba(0,0,0,.6)}`},

{id:'tx-metal',cat:'textefx',name:'金属铬质感字',en:'Chrome Text',label:'CSS',tags:['金属','渐变'],
 desc:'上下明暗对比的渐变模拟铬金属反射质感。',
 principle:'多段 stop 的线性渐变 + 细微描边，模拟金属高光与暗部。',
 html:`<div class="d-tx-metal">CHROME</div>`,
 css:`.d-tx-metal{font-size:50px;font-weight:850;letter-spacing:1px;
 background:linear-gradient(180deg,#fff 0%,#c9d1d9 18%,#5b6470 48%,#e8edf2 52%,#8b95a3 72%,#e8edf2 88%,#6b7480 100%);
 -webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(0 4px 8px rgba(0,0,0,.5))}`},

{id:'tx-marquee',cat:'textefx',name:'无缝跑马灯',en:'Marquee',label:'CSS',tags:['跑马灯','循环'],
 desc:'连续滚动的文字带，常用于标语与价格滚动展示。',
 principle:'内容复制两份，translateX -50% 无限循环实现无缝。',
 html:`<div class="d-tx-marquee"><div class="mq-track"><span>DESIGN ✦ MOTION ✦ SYSTEM ✦ TYPE ✦&nbsp;</span><span>DESIGN ✦ MOTION ✦ SYSTEM ✦ TYPE ✦&nbsp;</span></div></div>`,
 css:`.d-tx-marquee{width:100%;overflow:hidden;background:#3c7d7014;padding:14px 0}
 .d-tx-marquee .mq-track{display:flex;width:max-content;animation:mq 14s linear infinite}
 .d-tx-marquee span{font-size:15px;font-weight:750;letter-spacing:2px;color:#a8ddcd;white-space:nowrap}
 @keyframes mq{to{transform:translateX(-50%)}}`},

{id:'tx-wave',cat:'textefx',name:'波浪文字',en:'Wave Text',label:'CSS',tags:['波浪','逐字动画'],
 desc:'每个字符上下波动，像波浪一样起伏。',
 principle:'拆分字符，用正弦相位计算各字 animation-delay。',
 html:`<div class="d-tx-wave"><span>W</span><span>A</span><span>V</span><span>E</span><span>✦</span></div>`,
 css:`.d-tx-wave{display:flex;gap:4px;font-size:40px;font-weight:850;color:#5fb8a3}
 .d-tx-wave span{display:inline-block;animation:wv 1.2s ease-in-out infinite}
 .d-tx-wave span:nth-child(1){animation-delay:0s}.d-tx-wave span:nth-child(2){animation-delay:.15s}
 .d-tx-wave span:nth-child(3){animation-delay:.3s}.d-tx-wave span:nth-child(4){animation-delay:.45s}.d-tx-wave span:nth-child(5){animation-delay:.6s;color:#3c7d70}
 @keyframes wv{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}`},

{id:'tx-decrypt',cat:'textefx',name:'解码显字',en:'Decrypt Reveal',label:'JS',tags:['解码','科幻'],
 desc:'从随机字符逐帧收敛到真实文字，科幻感十足。',
 principle:'每帧随机替换未确定字符，随时间推进锁定越来越多字符。',
 html:`<div class="d-tx-decrypt"><span class="dc-text"></span></div>`,
 css:`.d-tx-decrypt{font-family:ui-monospace,monospace;font-size:22px;font-weight:700;letter-spacing:2px;color:#3c7d70;text-shadow:0 0 20px rgba(60,125,112,.4)}`,
 js:`const t=el.querySelector('.dc-text');const target='ACCESS GRANTED';const chars='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&';let frame=0;
 const timer=setInterval(()=>{const reveal=Math.floor(frame/3);let out='';
 for(let i=0;i<target.length;i++){if(target[i]===' '){out+=' ';continue}out+= i<reveal?target[i]:chars[Math.floor(Math.random()*chars.length)]}
 t.textContent=out;frame++;if(reveal>=target.length){clearInterval(timer);t.textContent=target}},60);`},

{id:'tx-highlight',cat:'textefx',name:'笔刷高亮',en:'Brush Highlight',label:'CSS',tags:['高亮','背景'],
 desc:'文字下方出现手绘笔刷般的高亮色块。',
 principle:'linear-gradient 背景配合 background-size 动画从左展开。',
 html:`<div class="d-tx-highlight"><span>Ideas need <em>space</em> to breathe.</span></div>`,
 css:`.d-tx-highlight{font-size:19px;font-family:Georgia,serif;color:#eaeaf2}
 .d-tx-highlight em{font-style:normal;position:relative;z-index:1;padding:0 4px}
 .d-tx-highlight em::before{content:"";position:absolute;left:0;bottom:2px;width:100%;height:55%;background:linear-gradient(100deg,#74c7abcc,#5fb8a3aa);
 z-index:-1;transform:scaleX(0);transform-origin:left;animation:hl 3s ease-in-out infinite}
 @keyframes hl{0%,10%{transform:scaleX(0)}40%,80%{transform:scaleX(1)}100%{transform:scaleX(0)}}`},

{id:'tx-emboss',cat:'textefx',name:'浮雕文字',en:'Emboss',label:'CSS',tags:['浮雕','阴影'],
 desc:'明暗双向阴影制造纸张压印般的浮雕效果。',
 principle:'一明一暗两个 text-shadow 模拟凹凸。',
 html:`<div class="d-tx-emboss">EMBOSS</div>`,
 css:`.d-tx-emboss{font-size:46px;font-weight:850;letter-spacing:3px;color:#1a1a26;
 text-shadow:-1px -1px 1px rgba(255,255,255,.18),1px 1px 1px rgba(0,0,0,.9)}`},

{id:'tx-gradient-outline',cat:'textefx',name:'渐变描边字',en:'Gradient Outline',label:'CSS',tags:['描边','渐变'],
 desc:'描边使用渐变色，结合透明填充，精致而有层次。',
 principle:'background-clip:text 应用于 -webkit-text-stroke 的组合需配合透明文字。',
 html:`<div class="d-tx-gradient-outline">BORDER</div>`,
 css:`.d-tx-gradient-outline{font-size:50px;font-weight:850;letter-spacing:2px;color:transparent;
 -webkit-text-stroke:2px #8fd9c4;background:linear-gradient(135deg,#3c7d7033,#5fb8a333);-webkit-background-clip:text;background-clip:text;
 text-shadow:0 0 40px rgba(143,217,196,.3)}`}
);

/* ============================================================
   3. 色彩系统 Color System
   ============================================================ */
D.push(
{id:'c-harmony',cat:'color',name:'色轮和谐配色',en:'Color Harmony',label:'CSS',tags:['配色','色轮'],
 desc:'互补、邻近、三色、分裂互补四种经典配色关系。',
 principle:'基于色相环的固定角度关系生成协调色组。',
 html:`<div class="d-c-harmony"><div class="set"><span class="t">互补 180°</span><i style="background:#3c7d70"></i><i style="background:#86cbb5"></i></div><div class="set"><span class="t">邻近 30°</span><i style="background:#3c7d70"></i><i style="background:#8fd9c4"></i><i style="background:#6c9488"></i></div><div class="set"><span class="t">三色 120°</span><i style="background:#c97070"></i><i style="background:#5a9e8c"></i><i style="background:#eab308"></i></div><div class="set"><span class="t">分裂互补</span><i style="background:#0ea5e9"></i><i style="background:#6c9488"></i><i style="background:#c97070"></i></div></div>`,
 css:`.d-c-harmony{width:90%;display:grid;gap:9px}.d-c-harmony .set{display:flex;align-items:center;gap:6px}
 .d-c-harmony .t{font-size:9.5px;color:var(--txt-dim,#a0a0b5);width:64px;flex:none}
 .d-c-harmony i{width:34px;height:34px;border-radius:8px;box-shadow:0 3px 10px rgba(0,0,0,.3)}`},

{id:'c-scale',cat:'color',name:'单色色阶',en:'Tint & Shade Scale',label:'CSS',tags:['色阶','token'],
 desc:'由一个主色派生的 9 级色阶，从浅到深构成设计令牌基础。',
 principle:'固定色相，规律调整明度/饱和度生成层级色。',
 html:`<div class="d-c-scale"><i style="background:#f3e8ff"></i><i style="background:#e9d5ff"></i><i style="background:#d8b4fe"></i><i style="background:#c084fc"></i><i style="background:#3c7d70"></i><i style="background:#9333ea"></i><i style="background:#7e22ce"></i><i style="background:#6b21a8"></i><i style="background:#581c87"></i></div>`,
 css:`.d-c-scale{display:flex;gap:4px;width:92%}.d-c-scale i{flex:1;height:70px;border-radius:6px;transition:transform .3s}
 .d-c-scale i:hover{transform:translateY(-8px)}`},

{id:'c-contrast',cat:'color',name:'对比度示意',en:'Contrast & Accessibility',label:'CSS',tags:['对比度','无障碍'],
 desc:'展示不同前景背景对比度，WCAG 要求正文至少 4.5:1。',
 principle:'用相对亮度公式计算对比值，指导可读配色。',
 html:`<div class="d-c-contrast"><div class="c1">AAA 7:1 <span>高可读</span></div><div class="c2">AA 4.5:1 <span>正文合格</span></div><div class="c3">3:1 <span>仅大字</span></div><div class="c4">1.8:1 <span>不合格</span></div></div>`,
 css:`.d-c-contrast{width:90%;display:grid;gap:5px;font-size:12px;font-weight:650}
 .d-c-contrast div{padding:8px 12px;border-radius:7px;display:flex;justify-content:space-between}
 .d-c-contrast span{font-size:10px;font-weight:400}
 .d-c-contrast .c1{background:#111;color:#fff}.d-c-contrast .c2{background:#595959;color:#fff}
 .d-c-contrast .c3{background:#949494;color:#fff}.d-c-contrast .c4{background:#c9c9c9;color:#e0e0e0}`},

{id:'c-oklch',cat:'color',name:'OKLCH 感知均匀色',en:'OKLCH Colors',label:'CSS',tags:['oklch','现代CSS'],
 desc:'OKLCH 色彩空间让明度感知均匀，调色更直观。',
 principle:'oklch(L C H) 中 L 是感知明度，改变 L 得到视觉等距的色阶。',
 html:`<div class="d-c-oklch"><i style="background:oklch(95% .08 300)"></i><i style="background:oklch(85% .12 300)"></i><i style="background:oklch(75% .16 300)"></i><i style="background:oklch(65% .19 300)"></i><i style="background:oklch(55% .21 300)"></i><i style="background:oklch(45% .19 300)"></i></div><code>oklch(65% .19 300)</code>`,
 css:`.d-c-oklch{display:flex;gap:5px;width:90%}.d-c-oklch i{flex:1;height:56px;border-radius:7px}
 .d-c-oklch code{font-family:monospace;font-size:9px;color:#3c7d70;margin-top:10px;display:block}`},

{id:'c-mix',cat:'color',name:'color-mix 混色',en:'Color Mix',label:'CSS',tags:['color-mix','现代CSS'],
 desc:'在 CSS 中直接混合两种颜色，无需预计算。',
 principle:'color-mix(in oklab, A x%, B) 在指定色彩空间按比例混合。',
 html:`<div class="d-c-mix"><div class="bar"><span style="background:color-mix(in srgb,#3c7d70 100%,#5fb8a3)"></span><span style="background:color-mix(in srgb,#3c7d70 75%,#5fb8a3)"></span><span style="background:color-mix(in srgb,#3c7d70 50%,#5fb8a3)"></span><span style="background:color-mix(in srgb,#3c7d70 25%,#5fb8a3)"></span><span style="background:color-mix(in srgb,#3c7d70 0%,#5fb8a3)"></span></div><code>#3c7d70 → #5fb8a3</code></div>`,
 css:`.d-c-mix{width:88%}.d-c-mix .bar{display:flex;gap:4px}.d-c-mix .bar span{flex:1;height:64px;border-radius:6px}
 .d-c-mix code{display:block;text-align:center;font-family:monospace;font-size:9px;color:#66667e;margin-top:10px}`},

{id:'c-palette',cat:'color',name:'经典配色方案',en:'Curated Palettes',label:'CSS',tags:['色板','灵感'],
 desc:'四套精心挑选的配色方案，可直接用于项目。',
 principle:'每套包含主色、辅助色、强调色与中性色。',
 html:`<div class="d-c-palette"><div class="p"><span>Vivid</span><i style="background:#356b60"></i><i style="background:#5a9e8c"></i><i style="background:#b8cfc4"></i><i style="background:#0f172a"></i></div><div class="p"><span>Mint</span><i style="background:#0d9488"></i><i style="background:#5eead4"></i><i style="background:#f0fdfa"></i><i style="background:#134e4a"></i></div><div class="p"><span>Coral</span><i style="background:#f4511e"></i><i style="background:#9cc4b6"></i><i style="background:#eef2ef"></i><i style="background:#3e2723"></i></div><div class="p"><span>Mono</span><i style="background:#18181b"></i><i style="background:#52525b"></i><i style="background:#a1a1aa"></i><i style="background:#fafafa"></i></div></div>`,
 css:`.d-c-palette{width:90%;display:grid;gap:8px}.d-c-palette .p{display:flex;align-items:center;gap:5px}
 .d-c-palette span{font-size:9px;color:var(--txt-dim,#a0a0b5);width:42px;flex:none}
 .d-c-palette i{flex:1;height:32px;border-radius:6px}`},

{id:'c-duotone',cat:'color',name:'双色调效果',en:'Duotone',label:'CSS',tags:['双色','滤镜'],
 desc:'用两种颜色重新映射图像或色块，形成统一视觉。',
 principle:'mix-blend-mode 配合滤镜实现双色映射。',
 html:`<div class="d-c-duotone"><div class="duo"><div class="shape">✦</div></div></div>`,
 css:`.d-c-duotone .duo{width:150px;height:110px;border-radius:12px;background:#356b60;position:relative;overflow:hidden;display:grid;place-items:center}
 .d-c-duotone .duo::after{content:"";position:absolute;inset:0;background:#f472b6;mix-blend-mode:screen;opacity:.75}
 .d-c-duotone .shape{font-size:56px;color:#fff;mix-blend-mode:overlay;z-index:2;position:relative}`},

{id:'c-semantic',cat:'color',name:'语义色彩令牌',en:'Semantic Tokens',label:'CSS',tags:['语义','设计令牌'],
 desc:'成功、警告、危险、信息四类语义色，保持界面含义一致。',
 principle:'用语义命名的变量，主题切换时只需替换变量值。',
 html:`<div class="d-c-semantic"><div class="s"><i style="background:#6cc4a8"></i> Success — 操作成功</div><div class="s"><i style="background:#b8cfc4"></i> Warning — 需要注意</div><div class="s"><i style="background:#c97070"></i> Danger — 危险操作</div><div class="s"><i style="background:#5a9e8c"></i> Info — 提示信息</div></div>`,
 css:`.d-c-semantic{width:86%;display:grid;gap:9px}.d-c-semantic .s{display:flex;align-items:center;gap:10px;font-size:11.5px;color:var(--txt-dim,#a0a0b5)}
 .d-c-semantic i{width:14px;height:14px;border-radius:4px;flex:none}`},

{id:'c-gradient-mesh',cat:'color',name:'多色渐变网格',en:'Gradient Mesh',label:'CSS',tags:['渐变','网格'],
 desc:'多个径向渐变叠加，形成柔和的彩色云雾背景。',
 principle:'多层 radial-gradient 定位在不同角落叠加。',
 html:`<div class="d-c-gradient-mesh"></div>`,
 css:`.d-c-gradient-mesh{width:92%;height:130px;border-radius:14px;
 background:radial-gradient(at 18% 22%,#356b60 0,transparent 50%),radial-gradient(at 82% 18%,#5a9e8c 0,transparent 50%),
 radial-gradient(at 78% 82%,#7a9e94 0,transparent 50%),radial-gradient(at 20% 85%,#4a8578 0,transparent 50%),#16211e}`}
);

/* ============================================================
   4. 背景纹理 Backgrounds
   ============================================================ */
D.push(
{id:'b-mesh',cat:'bg',name:'流体网格渐变',en:'Animated Mesh',label:'CSS',tags:['渐变','动画背景'],
 desc:'四色径向渐变缓缓流动，现代落地页最流行的背景。',
 principle:'background-size 放大 + 动画 background-position。',
 html:`<div class="d-b-mesh"></div>`,
 css:`.d-b-mesh{width:94%;height:150px;border-radius:14px;background-color:#16211e;
 background-image:radial-gradient(at 20% 20%,#356b60 0,transparent 50%),radial-gradient(at 80% 10%,#5a9e8c 0,transparent 50%),
 radial-gradient(at 75% 80%,#7a9e94 0,transparent 50%),radial-gradient(at 15% 85%,#4a8578 0,transparent 50%);
 background-size:200% 200%;animation:bmesh 14s ease-in-out infinite}
 @keyframes bmesh{0%,100%{background-position:0 0}50%{background-position:100% 100%}}`},

{id:'b-grid',cat:'bg',name:'科技网格',en:'Tech Grid',label:'CSS',tags:['网格','科技'],
 desc:'线性渐变绘制网格，径向遮罩让中心清晰四周淡出。',
 principle:'background-image 双向 linear-gradient + mask-image 径向淡出。',
 html:`<div class="d-b-grid"></div>`,
 css:`.d-b-grid{width:94%;height:150px;border-radius:14px;background-color:#08080f;
 background-image:linear-gradient(#3c7d7028 1px,transparent 1px),linear-gradient(90deg,#3c7d7028 1px,transparent 1px);
 background-size:26px 26px;mask-image:radial-gradient(ellipse at center,#000 25%,transparent 78%);
 -webkit-mask-image:radial-gradient(ellipse at center,#000 25%,transparent 78%);animation:bgrid 5s linear infinite}
 @keyframes bgrid{to{background-position:26px 26px}}`},

{id:'b-dots',cat:'bg',name:'点阵背景',en:'Dot Pattern',label:'CSS',tags:['点阵','图案'],
 desc:'规则圆点阵列，简洁的科技装饰底纹。',
 principle:'radial-gradient 画单点，通过 background-size 平铺。',
 html:`<div class="d-b-dots"></div>`,
 css:`.d-b-dots{width:94%;height:150px;border-radius:14px;background-color:#0d0d16;
 background-image:radial-gradient(circle,#3c7d7050 1.5px,transparent 1.5px);background-size:18px 18px}`},

{id:'b-noise',cat:'bg',name:'噪点颗粒',en:'Noise Grain',label:'CSS',tags:['噪点','纹理'],
 desc:'SVG feTurbulence 生成胶片颗粒，叠加在色彩背景上增添质感。',
 principle:'内联 SVG 噪声 data URI 作为叠加层，mix-blend-mode 融合。',
 html:`<div class="d-b-noise"><span>FILM GRAIN</span></div>`,
 css:`.d-b-noise{width:94%;height:150px;border-radius:14px;position:relative;overflow:hidden;display:grid;place-items:center;
 background:linear-gradient(135deg,#356b60,#5a9e8c)}
 .d-b-noise::after{content:"";position:absolute;inset:0;opacity:.22;pointer-events:none;mix-blend-mode:overlay;
 background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
 .d-b-noise span{font-size:15px;font-weight:800;letter-spacing:3px;color:#fff;position:relative;z-index:2}`},

{id:'b-aurora',cat:'bg',name:'极光流动',en:'Aurora',label:'CSS',tags:['极光','动画背景'],
 desc:'宽幅渐变带模糊旋转，模拟极光飘动。',
 principle:'大尺寸渐变条 + blur + 交替旋转形变。',
 html:`<div class="d-b-aurora"><i></i><i></i></div>`,
 css:`.d-b-aurora{width:94%;height:150px;border-radius:14px;background:#06060c;position:relative;overflow:hidden}
 .d-b-aurora i{position:absolute;left:-30%;width:160%;height:70%;top:15%;border-radius:50%;filter:blur(30px);
 background:linear-gradient(90deg,transparent,#74c7ab66,#5fb8a388,#3c7d7066,transparent);animation:baur 8s ease-in-out infinite alternate}
 .d-b-aurora i:nth-child(2){top:45%;animation-duration:11s;animation-direction:alternate-reverse;opacity:.65}
 @keyframes baur{0%{transform:translateX(-10%) rotate(-6deg) scaleY(.7)}100%{transform:translateX(10%) rotate(6deg) scaleY(1.2)}}`},

{id:'b-stripes',cat:'bg',name:'斜向条纹',en:'Diagonal Stripes',label:'CSS',tags:['条纹','repeating'],
 desc:'repeating-linear-gradient 绘制斜纹，可作警示或装饰底纹。',
 principle:'repeating-linear-gradient 指定角度与色带宽度。',
 html:`<div class="d-b-stripes"></div>`,
 css:`.d-b-stripes{width:94%;height:150px;border-radius:14px;
 background:repeating-linear-gradient(45deg,#1a1a26 0 14px,#232338 14px 28px)}`},

{id:'b-checker',cat:'bg',name:'棋盘格',en:'Checkerboard',label:'CSS',tags:['棋盘','conic'],
 desc:'conic-gradient 一行代码绘制棋盘格。',
 principle:'conic-gradient 四象限 + background-size 平铺。',
 html:`<div class="d-b-checker"></div>`,
 css:`.d-b-checker{width:94%;height:150px;border-radius:14px;background-color:#f4f4f8;
 background-image:conic-gradient(#1a1a26 25%,transparent 0 50%,#1a1a26 0 75%,transparent 0);background-size:32px 32px}`},

{id:'b-topo',cat:'bg',name:'等高线纹理',en:'Topographic',label:'SVG',tags:['等高线','纹理'],
 desc:'同心不规则曲线模拟地形等高线地图。',
 principle:'多层 SVG 椭圆路径叠加，形成地形起伏感。',
 html:`<div class="d-b-topo"><svg viewBox="0 0 200 150" preserveAspectRatio="none"><g fill="none" stroke="#5fb8a3" stroke-width="1" opacity=".5"><ellipse cx="100" cy="75" rx="20" ry="12"/><ellipse cx="100" cy="75" rx="35" ry="22"/><ellipse cx="100" cy="75" rx="52" ry="33"/><ellipse cx="100" cy="75" rx="70" ry="45"/><ellipse cx="100" cy="75" rx="90" ry="58"/></g></svg></div>`,
 css:`.d-b-topo{width:94%;height:150px;border-radius:14px;background:#07141a;overflow:hidden}
 .d-b-topo svg{width:100%;height:100%}`},

{id:'b-stars',cat:'bg',name:'星空',en:'Starfield',label:'CSS',tags:['星空','box-shadow'],
 desc:'用多重 box-shadow 绘制静态星点，缓慢闪烁。',
 principle:'单个元素的 box-shadow 列出大量坐标点。',
 html:`<div class="d-b-stars"><i></i></div>`,
 css:`.d-b-stars{width:94%;height:150px;border-radius:14px;background:radial-gradient(ellipse at bottom,#1b2735,#090a0f);position:relative;overflow:hidden}
 .d-b-stars i{position:absolute;left:50%;top:50%;width:1.5px;height:1.5px;border-radius:50%;background:transparent;
 box-shadow:20px 10px #fff,-30px 40px #fff,60px -20px #fff,-70px 25px #fff,90px 55px #fff,-95px -35px #fff,40px 70px #fff,-50px -50px #fff,110px 5px #fff,-110px 60px #fff,15px -55px #fff,75px 30px #fff;
 animation:stars 4s ease-in-out infinite}
 @keyframes stars{50%{opacity:.35}}`},

{id:'b-glass',cat:'bg',name:'玻璃拟态背景',en:'Glassmorphism',label:'CSS',tags:['玻璃','backdrop-filter'],
 desc:'彩色背景上叠加半透明模糊面板，玻璃质感立现。',
 principle:'backdrop-filter:blur + 半透明背景 + 细微白色边框。',
 html:`<div class="d-b-glass"><div class="gblob g1"></div><div class="gblob g2"></div><div class="gpanel">Glass Panel</div></div>`,
 css:`.d-b-glass{width:94%;height:150px;border-radius:14px;background:#0e0e18;position:relative;overflow:hidden;display:grid;place-items:center}
 .d-b-glass .gblob{position:absolute;border-radius:50%;filter:blur(28px)}
 .d-b-glass .g1{width:110px;height:110px;background:#3c7d70;top:5px;left:25px}
 .d-b-glass .g2{width:100px;height:100px;background:#5fb8a3;bottom:5px;right:25px}
 .d-b-glass .gpanel{position:relative;z-index:2;padding:14px 26px;border-radius:12px;font-weight:700;font-size:14px;color:#fff;
 background:rgba(255,255,255,.12);backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.28);box-shadow:0 8px 30px rgba(0,0,0,.3)}`}
);

/* ============================================================
   5. 缓动曲线 Easing & Motion
   ============================================================ */
D.push(
{id:'e-curves',cat:'easing',name:'缓动曲线可视化',en:'Easing Curves',label:'CSS',tags:['缓动','贝塞尔'],
 desc:'七种常用缓动曲线的运动示意，直观感受速度变化。',
 principle:'cubic-bezier 控制加减速；linear/ease-in/ease-out 是预设特例。',
 html:`<div class="d-e-curves"><div class="track"><i style="animation-timing-function:linear">linear</i></div><div class="track"><i style="animation-timing-function:ease-in">ease-in</i></div><div class="track"><i style="animation-timing-function:ease-out">ease-out</i></div><div class="track"><i style="animation-timing-function:ease-in-out">ease-in-out</i></div><div class="track"><i style="animation-timing-function:cubic-bezier(.68,-.6,.27,1.6)">back</i></div><div class="track"><i style="animation-timing-function:cubic-bezier(.22,1,.36,1)">expo</i></div></div>`,
 css:`.d-e-curves{width:92%;display:grid;gap:7px}
 .d-e-curves .track{height:24px;border-radius:6px;background:#ffffff0a;position:relative;overflow:hidden}
 .d-e-curves i{position:absolute;left:2px;top:2px;height:20px;line-height:20px;padding:0 8px;border-radius:5px;background:var(--grad,linear-gradient(135deg,#3c7d70,#8fd9c4));
 font-size:9px;font-style:normal;color:#fff;white-space:nowrap;animation:ecur 3s ease-in-out infinite}
 @keyframes ecur{0%{transform:translateX(0)}50%{transform:translateX(calc(100% - 60px))}100%{transform:translateX(0)}}`},

{id:'e-spring',cat:'easing',name:'弹簧回弹',en:'Spring Bounce',label:'CSS',tags:['弹簧','回弹'],
 desc:'带过冲的弹簧动画，比标准缓动更有物理感。',
 principle:'cubic-bezier 的 y 值超过 1 制造过冲回弹。',
 html:`<div class="d-e-spring"><div class="ball" onclick="this.style.animation='none';void this.offsetWidth;this.style.animation=''">点击我</div></div>`,
 css:`.d-e-spring .ball{width:82px;height:82px;border-radius:50%;background:linear-gradient(135deg,#3c7d70,#8fd9c4);display:grid;place-items:center;
 font-size:11px;color:#fff;font-weight:700;cursor:pointer;box-shadow:0 8px 24px rgba(60,125,112,.4);
 animation:spring 3s cubic-bezier(.68,-.55,.27,1.55) infinite}
 @keyframes spring{0%,10%{transform:translateY(0) scale(1)}30%{transform:translateY(-48px) scale(1.08)}50%{transform:translateY(0) scale(.92)}62%{transform:translateY(-14px)}72%,100%{transform:translateY(0) scale(1)}}`},

{id:'e-stagger',cat:'easing',name:'交错编排',en:'Stagger',label:'CSS',tags:['交错','编排'],
 desc:'多个元素依次入场，形成有节奏的序列动画。',
 principle:'为每个子元素设置递增的 animation-delay。',
 html:`<div class="d-e-stagger"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>`,
 css:`.d-e-stagger{display:flex;gap:7px;align-items:flex-end;height:80px}
 .d-e-stagger i{width:16px;border-radius:4px;background:linear-gradient(180deg,#8fd9c4,#3c7d70);height:16px;animation:stag 2.4s ease-in-out infinite}
 .d-e-stagger i:nth-child(1){animation-delay:0s}.d-e-stagger i:nth-child(2){animation-delay:.1s}.d-e-stagger i:nth-child(3){animation-delay:.2s}
 .d-e-stagger i:nth-child(4){animation-delay:.3s}.d-e-stagger i:nth-child(5){animation-delay:.4s}.d-e-stagger i:nth-child(6){animation-delay:.5s}
 .d-e-stagger i:nth-child(7){animation-delay:.6s}.d-e-stagger i:nth-child(8){animation-delay:.7s}
 @keyframes stag{0%,100%{height:16px;opacity:.4}50%{height:70px;opacity:1}}`},

{id:'e-shared',cat:'easing',name:'共享元素过渡（FLIP）',en:'FLIP Transition',label:'JS',tags:['FLIP','过渡'],
 desc:'点击方块展开到全屏再收回，位置连续无跳变。',
 principle:'First-Last-Invert-Play：测量前后矩形，用 transform 反向补偿后播放。',
 html:`<div class="d-e-shared"><div class="flip-box" id="flipBox"><span>CLICK TO EXPAND</span></div></div>`,
 css:`.d-e-shared{width:100%;height:100%;display:grid;place-items:center}
 .d-e-shared .flip-box{width:130px;height:70px;border-radius:12px;background:linear-gradient(135deg,#3c7d70,#8fd9c4);
 display:grid;place-items:center;cursor:pointer;transition:all .5s var(--ease,#cubic-bezier(.22,.7,.3,1));position:relative;z-index:5}
 .d-e-shared .flip-box span{font-size:9px;color:#fff;font-weight:700}
 .d-e-shared .flip-box.expanded{width:94%;height:88%;border-radius:18px}`,
 js:`const b=el.querySelector('#flipBox');b.addEventListener('click',()=>{b.classList.toggle('expanded');b.querySelector('span').textContent=b.classList.contains('expanded')?'CLICK TO COLLAPSE':'CLICK TO EXPAND'});`},

{id:'e-velocity',cat:'easing',name:'速度感残影',en:'Velocity Streak',label:'CSS',tags:['速度','运动模糊'],
 desc:'元素高速移动时拉出残影，表现速度与惯性。',
 principle:'多层渐变拖尾 + skew 形变模拟运动模糊。',
 html:`<div class="d-e-velocity"><i></i></div>`,
 css:`.d-e-velocity{width:94%;height:90px;position:relative;overflow:hidden;border-radius:8px}
 .d-e-velocity i{position:absolute;top:38px;width:40px;height:14px;border-radius:7px;
 background:linear-gradient(90deg,transparent,#5fb8a3);filter:blur(1px);animation:vel 2.6s cubic-bezier(.6,0,.4,1) infinite}
 @keyframes vel{0%{transform:translateX(-40px) skewX(-40deg);opacity:0}20%{opacity:1}80%{opacity:1}100%{transform:translateX(300px) skewX(-20deg);opacity:0}}`}
);

/* ============================================================
   6. 微交互 Micro-interaction
   ============================================================ */
D.push(
{id:'m-ripple',cat:'micro',name:'涟漪按钮',en:'Ripple Button',label:'JS',tags:['按钮','涟漪'],
 desc:'点击处扩散水波涟漪，Material Design 经典交互反馈。',
 principle:'点击事件坐标生成绝对定位圆，缩放淡出后移除节点。',
 html:`<button class="d-m-ripple" type="button">点击产生涟漪</button>`,
 css:`.d-m-ripple{position:relative;overflow:hidden;padding:13px 26px;border:0;border-radius:11px;background:linear-gradient(135deg,#3c7d70,#8fd9c4);
 color:#fff;font-weight:650;font-size:13px;box-shadow:0 8px 24px rgba(143,217,196,.3)}
 .d-m-ripple .rw{position:absolute;border-radius:50%;background:rgba(255,255,255,.5);transform:translate(-50%,-50%) scale(0);pointer-events:none;animation:mrp .65s ease-out forwards}
 @keyframes mrp{to{transform:translate(-50%,-50%) scale(1);opacity:0}}`,
 js:`el.querySelector('button').addEventListener('click',function(e){const r=this.getBoundingClientRect(),s=Math.max(r.width,r.height)*2;
 const w=document.createElement('span');w.className='rw';w.style.cssText+='width:'+s+'px;height:'+s+'px;left:'+(e.clientX-r.left)+'px;top:'+(e.clientY-r.top)+'px';
 this.appendChild(w);setTimeout(()=>w.remove(),650)});`},

{id:'m-magnetic',cat:'micro',name:'磁吸按钮',en:'Magnetic Button',label:'JS',tags:['按钮','磁吸','光标'],
 desc:'鼠标靠近时按钮被"吸"向光标，离开后弹回。',
 principle:'mousemove 计算光标与中心偏移，按比例 translate。',
 html:`<button class="d-m-magnetic" type="button">Magnetic</button>`,
 css:`.d-m-magnetic{padding:14px 30px;border-radius:12px;border:1px solid rgba(60,125,112,.4);background:rgba(60,125,112,.14);
 color:#fff;font-weight:650;font-size:13px;transition:transform .18s ease,background .3s}
 .d-m-magnetic:hover{background:rgba(60,125,112,.26)}`,
 js:`const b=el.querySelector('button');b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();
 b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.32)+'px,'+((e.clientY-r.top-r.height/2)*.32)+'px)'});
 b.addEventListener('mouseleave',()=>b.style.transform='translate(0,0)');`},

{id:'m-neon',cat:'micro',name:'霓虹发光按钮',en:'Neon Button',label:'CSS',tags:['按钮','霓虹'],
 desc:'悬停时按钮被霓虹光环绕点亮。',
 principle:'内外 box-shadow 叠加，悬停增大发光半径。',
 html:`<button class="d-m-neon" type="button">NEON</button>`,
 css:`.d-m-neon{padding:13px 30px;border-radius:10px;border:1px solid #5fb8a388;background:transparent;color:#5fb8a3;
 font-weight:700;letter-spacing:2px;font-size:13px;transition:all .35s}
 .d-m-neon:hover{color:#fff;background:#5fb8a318;box-shadow:0 0 22px #5fb8a388,inset 0 0 14px #5fb8a344}`},

{id:'m-fill',cat:'micro',name:'滑动填充按钮',en:'Fill Button',label:'CSS',tags:['按钮','填充'],
 desc:'悬停时色彩从底部滑入填满按钮。',
 principle:'伪元素 transform:translateY 从 100% 到 0。',
 html:`<button class="d-m-fill" type="button"><span>Hover me</span></button>`,
 css:`.d-m-fill{padding:13px 28px;border-radius:10px;border:1px solid #8fd9c4;background:transparent;color:#8fd9c4;
 font-weight:650;font-size:13px;position:relative;overflow:hidden;transition:color .4s}
 .d-m-fill span{position:relative;z-index:2}
 .d-m-fill::before{content:"";position:absolute;inset:0;background:#8fd9c4;transform:translateY(101%);transition:transform .45s cubic-bezier(.22,.7,.3,1)}
 .d-m-fill:hover{color:#fff}.d-m-fill:hover::before{transform:translateY(0)}`},

{id:'m-press',cat:'micro',name:'立体按压按钮',en:'3D Press',label:'CSS',tags:['按钮','3D'],
 desc:'用底部色块制造厚度，按下时整体下沉。',
 principle:'box-shadow 模拟侧面厚度，:active 减小 translateY 与阴影。',
 html:`<button class="d-m-press" type="button">PRESS</button>`,
 css:`.d-m-press{padding:13px 28px;border:0;border-radius:11px;background:linear-gradient(135deg,#5fb8a3,#5a9e8c);color:#fff;
 font-weight:700;font-size:13px;box-shadow:0 6px 0 #2f6157,0 10px 18px rgba(0,0,0,.4);transition:transform .12s,box-shadow .12s}
 .d-m-press:active{transform:translateY(5px);box-shadow:0 1px 0 #2f6157,0 3px 6px rgba(0,0,0,.4)}`},

{id:'m-flow-border',cat:'micro',name:'流光边框',en:'Flowing Border',label:'CSS',tags:['按钮','边框','conic'],
 desc:'锥形渐变沿边框旋转，形成流光溢彩的描边。',
 principle:'conic-gradient 旋转 + 内遮罩露出边框区域。',
 html:`<button class="d-m-flow" type="button"><span>Flowing</span></button>`,
 css:`.d-m-flow{padding:2px;border:0;border-radius:12px;position:relative;isolation:isolate;background:transparent}
 .d-m-flow::before{content:"";position:absolute;inset:-2px;border-radius:14px;z-index:-2;
 background:conic-gradient(from 0deg,#3c7d70,#8fd9c4,#6c9488,#5fb8a3,#3c7d70);animation:mflow 3s linear infinite}
 .d-m-flow::after{content:"";position:absolute;inset:0;border-radius:10px;z-index:-1;background:#15151f}
 .d-m-flow span{display:block;padding:12px 26px;color:#fff;font-weight:650;font-size:13px}
 @keyframes mflow{to{transform:rotate(360deg)}}`},

{id:'m-lift',cat:'micro',name:'悬停抬升',en:'Hover Lift',label:'CSS',tags:['悬停','卡片'],
 desc:'卡片悬停时上浮并加深阴影，最通用的微交互。',
 principle:'translateY + box-shadow 同步过渡。',
 html:`<div class="d-m-lift"><div class="lc"><span>✦</span><b>Elevate</b><p>Hover to lift</p></div></div>`,
 css:`.d-m-lift .lc{width:130px;padding:18px;border-radius:14px;background:#1a1a28;border:1px solid #ffffff14;cursor:pointer;
 transition:transform .4s var(--ease,#cubic-bezier(.22,.7,.3,1)),box-shadow .4s}
 .d-m-lift .lc:hover{transform:translateY(-8px);box-shadow:0 20px 40px rgba(0,0,0,.5)}
 .d-m-lift .lc span{font-size:22px;color:#3c7d70}.d-m-lift .lc b{display:block;margin:8px 0 3px;font-size:13px;color:#e9efec}
 .d-m-lift .lc p{font-size:10px;color:#66667e}`},

{id:'m-tilt',cat:'micro',name:'3D 倾斜跟随',en:'3D Tilt',label:'JS',tags:['3D','光标','卡片'],
 desc:'卡片跟随鼠标位置倾斜，高光同步移动。',
 principle:'光标归一化坐标映射为 rotateX/rotateY，CSS 变量驱动高光。',
 html:`<div class="d-m-tilt"><div class="tc"><b>TILT ME</b><p>Move your cursor</p></div></div>`,
 css:`.d-m-tilt .tc{width:160px;height:110px;border-radius:14px;padding:18px;background:linear-gradient(135deg,#1c2b28,#182421);
 border:1px solid #3c7d7055;transform-style:preserve-3d;transition:transform .12s ease;position:relative;overflow:hidden}
 .d-m-tilt .tc b{font-size:14px;color:#fff;transform:translateZ(25px);display:block}
 .d-m-tilt .tc p{font-size:10px;color:#a0a0b5;margin-top:6px;transform:translateZ(15px)}
 .d-m-tilt .tc::after{content:"";position:absolute;inset:0;pointer-events:none;
 background:radial-gradient(300px circle at var(--mx,50%) var(--my,50%),#ffffff22,transparent 40%)}`,
 js:`const c=el.querySelector('.tc');c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;
 c.style.transform='rotateX('+((.5-py)*20)+'deg) rotateY('+((px-.5)*20)+'deg)';c.style.setProperty('--mx',px*100+'%');c.style.setProperty('--my',py*100+'%')});
 c.addEventListener('mouseleave',()=>c.style.transform='rotateX(0) rotateY(0)');`},

{id:'m-cursor',cat:'micro',name:'光标光晕',en:'Cursor Glow',label:'JS',tags:['光标','光晕'],
 desc:'柔和光晕实时跟随鼠标，为区域增添探索感。',
 principle:'CSS 变量传递坐标，径向渐变定位光斑。',
 html:`<div class="d-m-cursor"><span>Move cursor around</span></div>`,
 css:`.d-m-cursor{width:100%;height:100%;min-height:190px;position:relative;display:grid;place-items:center;cursor:crosshair}
 .d-m-cursor::before{content:"";position:absolute;left:var(--mx,50%);top:var(--my,50%);width:150px;height:150px;
 transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle,#3c7d7044,transparent 65%);pointer-events:none}
 .d-m-cursor span{font-size:12px;color:#66667e;position:relative}`,
 js:`el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect();el.style.setProperty('--mx',(e.clientX-r.left)+'px');el.style.setProperty('--my',(e.clientY-r.top)+'px')});`},

{id:'m-switch',cat:'micro',name:'开关 Toggle',en:'Toggle Switch',label:'CSS',tags:['开关','表单'],
 desc:'平滑的状态开关，含滑块位移动画。',
 principle:'checkbox + :checked 状态驱动滑块 transform。',
 html:`<label class="d-m-switch"><input type="checkbox" checked><span class="track"><span class="thumb"></span></span><b>Airplane Mode</b></label>`,
 css:`.d-m-switch{display:flex;align-items:center;gap:12px;cursor:pointer;font-size:13px;color:var(--txt-dim,#a0a0b5)}
 .d-m-switch input{display:none}
 .d-m-switch .track{width:46px;height:26px;border-radius:13px;background:#333342;position:relative;transition:background .3s}
 .d-m-switch .thumb{position:absolute;left:3px;top:3px;width:20px;height:20px;border-radius:50%;background:#fff;transition:transform .3s cubic-bezier(.22,.7,.3,1)}
 .d-m-switch input:checked+.track{background:#3c7d70}
 .d-m-switch input:checked+.track .thumb{transform:translateX(20px)}`},

{id:'m-marquee-hover',cat:'micro',name:'悬停滚动文字',en:'Hover Marquee',label:'CSS',tags:['悬停','滚动'],
 desc:'悬停时文字开始横向滚动，常用于标签与列表。',
 principle:'hover 触发 animation-play-state 或启动 translate 动画。',
 html:`<div class="d-m-marquee-hover"><span>SCROLL ON HOVER → SCROLL ON HOVER → SCROLL ON HOVER →</span></div>`,
 css:`.d-m-marquee-hover{width:92%;overflow:hidden;border-radius:8px;background:#3c7d7014;padding:12px 0;white-space:nowrap}
 .d-m-marquee-hover span{display:inline-block;font-size:13px;font-weight:700;color:#a8ddcd;letter-spacing:1px;transform:translateX(0);transition:transform 3s linear}
 .d-m-marquee-hover:hover span{transform:translateX(-40%)}`}
);

/* ============================================================
   7. 加载状态 Loading
   ============================================================ */
D.push(
{id:'l-orbit',cat:'loading',name:'三层轨道加载',en:'Orbit Spinner',label:'CSS',tags:['加载','旋转'],
 desc:'三层圆环不同速度反向旋转，层次感丰富。',
 principle:'嵌套 border-top-color 圆环，各自旋转动画。',
 html:`<div class="d-l-orbit"><i></i><i></i><i></i></div>`,
 css:`.d-l-orbit{width:56px;height:56px;position:relative;animation:lorb 1.4s linear infinite}
 .d-l-orbit i{position:absolute;inset:0;border-radius:50%;border:2px solid transparent;border-top-color:#3c7d70}
 .d-l-orbit i:nth-child(2){inset:8px;border-top-color:#8fd9c4;animation:lorb 1s linear infinite reverse}
 .d-l-orbit i:nth-child(3){inset:16px;border-top-color:#5fb8a3;animation:lorb .7s linear infinite}
 @keyframes lorb{to{transform:rotate(360deg)}}`},

{id:'l-dots',cat:'loading',name:'波浪圆点',en:'Bouncing Dots',label:'CSS',tags:['加载','圆点'],
 desc:'五个圆点依次跳动，形成波浪节奏。',
 principle:'递增 animation-delay 制造波浪。',
 html:`<div class="d-l-dots"><i></i><i></i><i></i><i></i><i></i></div>`,
 css:`.d-l-dots{display:flex;gap:8px}.d-l-dots i{width:11px;height:11px;border-radius:50%;animation:ldot 1.2s ease-in-out infinite}
 .d-l-dots i:nth-child(1){background:#8fd9c4;animation-delay:0s}.d-l-dots i:nth-child(2){background:#3c7d70;animation-delay:.12s}
 .d-l-dots i:nth-child(3){background:#5fb8a3;animation-delay:.24s}.d-l-dots i:nth-child(4){background:#74c7ab;animation-delay:.36s}
 .d-l-dots i:nth-child(5){background:#b8cfc4;animation-delay:.48s}
 @keyframes ldot{0%,60%,100%{transform:translateY(0);opacity:.4}30%{transform:translateY(-15px);opacity:1}}`},

{id:'l-ring',cat:'loading',name:'环形进度',en:'Conic Progress',label:'CSS',tags:['加载','进度','conic'],
 desc:'conic-gradient 配合 @property 实现角度动画的进度环。',
 principle:'@property 注册角度变量使其可动画，驱动 conic-gradient。',
 html:`<div class="d-l-ring"><span>72%</span></div>`,
 css:`.d-l-ring{width:74px;height:74px;border-radius:50%;display:grid;place-items:center;position:relative;
 background:conic-gradient(#3c7d70 0deg,#5fb8a3 var(--deg,260deg),#ffffff12 var(--deg,260deg));animation:lring 3s ease-in-out infinite}
 .d-l-ring::after{content:"";position:absolute;inset:7px;border-radius:50%;background:#101019}
 .d-l-ring span{position:relative;z-index:2;font-size:13px;font-weight:700;color:#5fb8a3}
 @keyframes lring{0%{--deg:30deg}100%{--deg:340deg}}
 @property --deg{syntax:'<angle>';initial-value:0deg;inherits:false}`},

{id:'l-skeleton',cat:'loading',name:'骨架屏',en:'Skeleton Screen',label:'CSS',tags:['加载','骨架屏'],
 desc:'内容加载前的灰色占位块，带扫光动画。',
 principle:'线性渐变背景平移模拟扫光效果。',
 html:`<div class="d-l-skeleton"><div class="sk-avatar"></div><div class="sk-lines"><i></i><i></i><i></i></div></div>`,
 css:`.d-l-skeleton{display:flex;gap:12px;width:86%;align-items:center}
 .d-l-skeleton .sk-avatar{width:44px;height:44px;border-radius:50%;flex:none}
 .d-l-skeleton i,.d-l-skeleton .sk-avatar{background:linear-gradient(90deg,#1e1e2c 25%,#33334a 50%,#1e1e2c 75%);background-size:200% 100%;animation:lshim 1.5s linear infinite;border-radius:5px}
 .d-l-skeleton .sk-lines{flex:1;display:grid;gap:8px}.d-l-skeleton .sk-lines i{height:10px}
 .d-l-skeleton .sk-lines i:nth-child(2){width:80%}.d-l-skeleton .sk-lines i:nth-child(3){width:55%}
 @keyframes lshim{to{background-position:-200% 0}}`},

{id:'l-bar',cat:'loading',name:'进度条',en:'Progress Bar',label:'CSS',tags:['加载','进度条'],
 desc:'带条纹动画的进度条，直观展示加载百分比。',
 principle:'内层宽度表示进度，条纹背景平移制造动感。',
 html:`<div class="d-l-bar"><div class="pb"><span></span></div><em>Uploading 68%</em></div>`,
 css:`.d-l-bar{width:86%}.d-l-bar .pb{height:10px;border-radius:5px;background:#ffffff12;overflow:hidden}
 .d-l-bar .pb span{display:block;height:100%;width:68%;border-radius:5px;background:repeating-linear-gradient(45deg,#3c7d70 0 10px,#4a8578 10px 20px);background-size:28px 28px;animation:lpb 1s linear infinite}
 .d-l-bar em{display:block;text-align:right;margin-top:8px;font-size:10px;font-style:normal;color:#66667e}
 @keyframes lpb{to{background-position:28px 0}}`},

{id:'l-runway',cat:'loading',name:'飞机跑道加载',en:'Runway Loader',label:'JS',tags:['加载','叙事','创意'],
 desc:'小飞机沿跑道滑行，到 100% 时抬头起飞——带叙事感的加载（源自 AI Canvas）。',
 principle:'进度值驱动飞机水平位移，达到终点叠加 rotation 抬头。',
 html:`<div class="d-l-runway"><div class="rw-track"><div class="rw-plane">✈</div><div class="rw-fill"></div></div><div class="rw-label"><span>Preparing for takeoff</span><b>0%</b></div></div>`,
 css:`.d-l-runway{width:90%}.d-l-runway .rw-track{height:8px;border-radius:4px;background:#ffffff12;position:relative}
 .d-l-runway .rw-fill{height:100%;width:0;border-radius:4px;background:linear-gradient(90deg,#3c7d70,#5fb8a3);transition:width .2s linear}
 .d-l-runway .rw-plane{position:absolute;top:-16px;left:0;font-size:20px;z-index:3;transition:left .2s linear,transform .5s;transform:rotate(0)}
 .d-l-runway .rw-plane.fly{transform:translateY(-14px) rotate(-25deg)}
 .d-l-runway .rw-label{display:flex;justify-content:space-between;margin-top:14px;font-size:10px;color:#66667e}
 .d-l-runway .rw-label b{color:#5fb8a3;font-variant-numeric:tabular-nums}`,
 js:`const fill=el.querySelector('.rw-fill'),plane=el.querySelector('.rw-plane'),pct=el.querySelector('.rw-label b');let p=0;
 const t=setInterval(()=>{p+=Math.random()*9;if(p>=100){p=100;plane.classList.add('fly');clearInterval(t)}
 fill.style.width=p+'%';plane.style.left='calc('+p+'% - '+Math.min(p,95)*.18+'px)';pct.textContent=Math.floor(p)+'%'},260);`},

{id:'l-wave',cat:'loading',name:'声波加载',en:'Audio Wave',label:'CSS',tags:['加载','声波'],
 desc:'跳动的频谱柱，适合音频或处理中状态。',
 principle:'多根竖条用不同延时与时长做高度动画。',
 html:`<div class="d-l-wave"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>`,
 css:`.d-l-wave{display:flex;gap:4px;align-items:center;height:50px}
 .d-l-wave i{width:5px;border-radius:3px;background:linear-gradient(180deg,#8fd9c4,#3c7d70);animation:lwave 1s ease-in-out infinite}
 .d-l-wave i:nth-child(1){animation-delay:0s}.d-l-wave i:nth-child(2){animation-delay:.1s}.d-l-wave i:nth-child(3){animation-delay:.2s}
 .d-l-wave i:nth-child(4){animation-delay:.3s}.d-l-wave i:nth-child(5){animation-delay:.4s}.d-l-wave i:nth-child(6){animation-delay:.3s}
 .d-l-wave i:nth-child(7){animation-delay:.2s}.d-l-wave i:nth-child(8){animation-delay:.1s}.d-l-wave i:nth-child(9){animation-delay:0s}
 @keyframes lwave{0%,100%{height:10px}50%{height:46px}}`},

{id:'l-counter',cat:'loading',name:'数字递增',en:'Number Counter',label:'JS',tags:['加载','数字'],
 desc:'数字从 0 平滑递增到目标值，常用于统计展示。',
 principle:'requestAnimationFrame 配合缓动函数插值。',
 html:`<div class="d-l-counter"><b class="ct">0</b><span>users online</span></div>`,
 css:`.d-l-counter{text-align:center}.d-l-counter .ct{display:block;font-size:44px;font-weight:800;color:#74c7ab;font-variant-numeric:tabular-nums;letter-spacing:-2px}
 .d-l-counter span{font-size:10px;color:#66667e;letter-spacing:1px;text-transform:uppercase}`,
 js:`const t=el.querySelector('.ct');let s=null;const target=12840,dur=1600;
 function step(ts){if(!s)s=ts;const p=Math.min((ts-s)/dur,1);const e=1-Math.pow(1-p,3);t.textContent=Math.floor(e*target).toLocaleString();if(p<1)requestAnimationFrame(step)}
 requestAnimationFrame(step);`}
);

/* ============================================================
   8. 导航组件 Navigation
   ============================================================ */
D.push(
{id:'n-tabs',cat:'nav',name:'滑动标签页',en:'Sliding Tabs',label:'JS',tags:['标签','导航'],
 desc:'标签切换时高亮块滑动到当前项，内容随之切换。',
 principle:'绝对定位的 indicator 根据激活项 offsetLeft/Width 移动。',
 html:`<div class="d-n-tabs"><div class="tabs"><span class="ind"></span><button class="on">Overview</button><button>Specs</button><button>Reviews</button></div><div class="panel">Overview content here</div></div>`,
 css:`.d-n-tabs{width:90%}.d-n-tabs .tabs{display:flex;position:relative;border-bottom:1px solid #ffffff14}
 .d-n-tabs .tabs button{flex:1;padding:9px;background:transparent;border:0;color:#66667e;font-size:11px;font-weight:600;position:relative;z-index:2;transition:color .3s}
 .d-n-tabs .tabs button.on{color:#fff}
 .d-n-tabs .ind{position:absolute;bottom:-1px;height:2px;background:#3c7d70;transition:all .35s cubic-bezier(.22,.7,.3,1)}
 .d-n-tabs .panel{padding-top:16px;font-size:12px;color:#a0a0b5}`,
 js:`const box=el.querySelector('.tabs'),ind=box.querySelector('.ind'),panel=el.querySelector('.panel'),btns=[...box.querySelectorAll('button')];
 function move(b){ind.style.left=b.offsetLeft+'px';ind.style.width=b.offsetWidth+'px';btns.forEach(x=>x.classList.toggle('on',x===b));panel.textContent=b.textContent+' content here'}
 move(btns[0]);btns.forEach(b=>b.onclick=()=>move(b));`},

{id:'n-breadcrumb',cat:'nav',name:'面包屑导航',en:'Breadcrumb',label:'CSS',tags:['面包屑','导航'],
 desc:'展示当前页面在层级结构中的位置。',
 principle:'用分隔符连接各级链接，末级为当前页。',
 html:`<nav class="d-n-breadcrumb"><a>Home</a><span>/</span><a>Products</a><span>/</span><a>Accessories</a><span>/</span><b>Headphones</b></nav>`,
 css:`.d-n-breadcrumb{display:flex;align-items:center;gap:8px;font-size:11px;color:#66667e;flex-wrap:wrap}
 .d-n-breadcrumb a{color:#a0a0b5;transition:color .2s}.d-n-breadcrumb a:hover{color:#3c7d70}
 .d-n-breadcrumb b{color:#8fd9c4;font-weight:600}`},

{id:'n-pagination',cat:'nav',name:'分页',en:'Pagination',label:'JS',tags:['分页','导航'],
 desc:'带省略号与前后翻页的分页组件。',
 principle:'根据当前页计算省略位置，动态渲染页码。',
 html:`<div class="d-n-pagination"><button class="pv">‹</button><div class="pages"></div><button class="nx">›</button></div>`,
 css:`.d-n-pagination{display:flex;gap:5px;align-items:center}
 .d-n-pagination button,.d-n-pagination .pages span{min-width:30px;height:30px;border-radius:8px;border:1px solid #ffffff14;background:transparent;
 color:#a0a0b5;font-size:11px;display:grid;place-items:center;transition:all .25s}
 .d-n-pagination button:hover,.d-n-pagination .pages span:not(.dots):hover{border-color:#3c7d70;color:#fff}
 .d-n-pagination .pages{display:flex;gap:5px}.d-n-pagination .pages span.on{background:#3c7d70;color:#fff;border-color:#3c7d70}
 .d-n-pagination .pages .dots{border:0;color:#66667e}`,
 js:`const pages=el.querySelector('.pages');let cur=2;const total=8;
 function render(){let arr=[1];if(cur>3)arr.push('…');for(let i=Math.max(2,cur-1);i<=Math.min(total-1,cur+1);i++)arr.push(i);if(cur<total-2)arr.push('…');arr.push(total);
 pages.innerHTML=arr.map(p=>p==='…'?'<span class="dots">…</span>':'<span class="'+(p===cur?'on':'')+'">'+p+'</span>').join('');
 pages.querySelectorAll('span:not(.dots)').forEach(s=>s.onclick=()=>{cur=+s.textContent;render()})}
 render();el.querySelector('.pv').onclick=()=>{if(cur>1){cur--;render()}};el.querySelector('.nx').onclick=()=>{if(cur<total){cur++;render()}};`},

{id:'n-stepper',cat:'nav',name:'步骤条',en:'Stepper',label:'CSS',tags:['步骤','进度'],
 desc:'横向步骤指示器，清晰展示多步流程进度。',
 principle:'圆点 + 连线，done/active/upcoming 三态样式。',
 html:`<div class="d-n-stepper"><div class="step done"><i>✓</i><span>Account</span></div><div class="step done"><i>✓</i><span>Profile</span></div><div class="step active"><i>3</i><span>Payment</span></div><div class="step"><i>4</i><span>Done</span></div></div>`,
 css:`.d-n-stepper{display:flex;width:92%;align-items:flex-start}
 .d-n-stepper .step{flex:1;display:flex;flex-direction:column;align-items:center;gap:6px;position:relative;font-size:9.5px;color:#66667e}
 .d-n-stepper .step::before{content:"";position:absolute;top:12px;left:-50%;width:100%;height:2px;background:#ffffff14;z-index:-1}
 .d-n-stepper .step:first-child::before{display:none}
 .d-n-stepper .step.done::before,.d-n-stepper .step.active::before{background:#3c7d70}
 .d-n-stepper i{width:24px;height:24px;border-radius:50%;border:2px solid #ffffff24;display:grid;place-items:center;font-style:normal;font-size:10px;background:#12121d}
 .d-n-stepper .done i{background:#3c7d70;border-color:#3c7d70;color:#fff}
 .d-n-stepper .active i{border-color:#3c7d70;color:#3c7d70;box-shadow:0 0 0 4px #3c7d7022}
 .d-n-stepper .active span{color:#fff}`},

{id:'n-sidebar',cat:'nav',name:'侧边栏导航',en:'Sidebar Nav',label:'CSS',tags:['侧边栏','导航'],
 desc:'带图标与激活态的侧边栏菜单。',
 principle:'激活项高亮背景与左侧指示条。',
 html:`<aside class="d-n-sidebar"><div class="ns-item active"><i>⌂</i> Dashboard</div><div class="ns-item"><i>▤</i> Projects</div><div class="ns-item"><i>◎</i> Analytics</div><div class="ns-item"><i>⚙</i> Settings</div></aside>`,
 css:`.d-n-sidebar{width:180px;padding:10px;background:#12121d;border:1px solid #ffffff14;border-radius:12px}
 .d-n-sidebar .ns-item{display:flex;align-items:center;gap:10px;padding:9px 11px;border-radius:8px;font-size:11.5px;color:#a0a0b5;cursor:pointer;transition:all .25s}
 .d-n-sidebar .ns-item i{font-style:normal;font-size:14px}
 .d-n-sidebar .ns-item:hover{background:#ffffff0a;color:#fff}
 .d-n-sidebar .ns-item.active{background:#3c7d7022;color:#fff;font-weight:600}`},

{id:'n-pills',cat:'nav',name:'胶囊分段控件',en:'Segmented Pills',label:'JS',tags:['胶囊','分段'],
 desc:'iOS 风格分段控件，滑块在选项间滑动。',
 principle:'滑块绝对定位，按激活索引计算 translateX。',
 html:`<div class="d-n-pills"><div class="seg"><span class="sg-bg"></span><button class="on">Day</button><button>Week</button><button>Month</button></div></div>`,
 css:`.d-n-pills .seg{display:flex;position:relative;padding:3px;background:#ffffff0a;border-radius:10px}
 .d-n-pills .seg button{flex:1;padding:7px 16px;border:0;background:transparent;color:#66667e;font-size:11px;font-weight:600;position:relative;z-index:2;transition:color .3s}
 .d-n-pills .seg button.on{color:#fff}
 .d-n-pills .sg-bg{position:absolute;top:3px;bottom:3px;left:3px;width:calc(33.33% - 2px);background:#3c7d70;border-radius:8px;transition:transform .35s cubic-bezier(.22,.7,.3,1)}`,
 js:`const seg=el.querySelector('.seg'),bg=seg.querySelector('.sg-bg'),btns=[...seg.querySelectorAll('button')];
 btns.forEach((b,i)=>b.onclick=()=>{bg.style.transform='translateX('+(i*100)+'%)';btns.forEach(x=>x.classList.toggle('on',x===b))});`}
);

/* ============================================================
   9. 表单控件 Form Controls
   ============================================================ */
D.push(
{id:'f-float',cat:'form',name:'浮动标签输入',en:'Floating Label',label:'CSS',tags:['输入','浮动标签'],
 desc:'聚焦或有内容时标签上浮到边框上，节省空间且清晰。',
 principle:':focus 与 :not(:placeholder-shown) 触发标签 transform。',
 html:`<div class="d-f-float"><div class="field"><input type="text" id="ff1" placeholder=" "><label for="ff1">Email address</label></div></div>`,
 css:`.d-f-float{width:86%}.d-f-float .field{position:relative}
 .d-f-float input{width:100%;height:48px;border-radius:10px;border:1.5px solid #ffffff24;background:#12121d;color:#fff;padding:0 14px;font-size:13px;outline:none;transition:border-color .25s}
 .d-f-float input:focus{border-color:#3c7d70}
 .d-f-float label{position:absolute;left:14px;top:15px;font-size:13px;color:#66667e;pointer-events:none;transition:all .25s var(--ease,#cubic-bezier(.22,.7,.3,1))}
 .d-f-float input:focus+label,.d-f-float input:not(:placeholder-shown)+label{top:-8px;font-size:10px;color:#3c7d70;background:#0c0c14;padding:0 5px}`},

{id:'f-search',cat:'form',name:'动画搜索框',en:'Animated Search',label:'CSS',tags:['搜索','输入'],
 desc:'聚焦时宽度展开并出现搜索图标动画。',
 principle:'transition width + 图标旋转淡入。',
 html:`<div class="d-f-search"><div class="sb"><span class="ic">⌕</span><input type="text" placeholder="Search..."><kbd>⌘K</kbd></div></div>`,
 css:`.d-f-search .sb{display:flex;align-items:center;gap:9px;width:100%;max-width:230px;height:42px;border-radius:12px;border:1px solid #ffffff1c;background:#12121d;padding:0 12px;transition:all .35s var(--ease,#cubic-bezier(.22,.7,.3,1))}
 .d-f-search .sb:focus-within{max-width:280px;border-color:#3c7d70;box-shadow:0 0 0 3px #3c7d7022}
 .d-f-search .ic{font-size:18px;color:#66667e;transition:color .3s,transform .3s}
 .d-f-search .sb:focus-within .ic{color:#3c7d70;transform:rotate(-15deg)}
 .d-f-search input{flex:1;background:transparent;border:0;outline:none;color:#fff;font-size:12px;min-width:0}
 .d-f-search kbd{font-family:monospace;font-size:9px;color:#66667e;border:1px solid #ffffff1c;border-radius:4px;padding:2px 5px}`},

{id:'f-slider',cat:'form',name:'自定义滑块',en:'Range Slider',label:'CSS',tags:['滑块','range'],
 desc:'美化原生 range，填充部分用渐变高亮。',
 principle:'accent-color 或用背景渐变动态反映进度。',
 html:`<div class="d-f-slider"><input type="range" min="0" max="100" value="65"><span>Volume: 65%</span></div>`,
 css:`.d-f-slider{width:86%}.d-f-slider input{width:100%;height:6px;border-radius:3px;appearance:none;background:linear-gradient(90deg,#3c7d70 65%,#ffffff18 65%);outline:none}
 .d-f-slider input::-webkit-slider-thumb{appearance:none;width:18px;height:18px;border-radius:50%;background:#fff;box-shadow:0 0 0 4px #3c7d7044,0 2px 8px rgba(0,0,0,.5);cursor:pointer}
 .d-f-slider span{display:block;margin-top:12px;font-size:11px;color:#a0a0b5}`,
 js:`const r=el.querySelector('input'),s=el.querySelector('span');r.oninput=()=>{r.style.background='linear-gradient(90deg,#3c7d70 '+r.value+'%,#ffffff18 '+r.value+'%)';s.textContent='Volume: '+r.value+'%'};`},

{id:'f-checkbox',cat:'form',name:'自定义复选框',en:'Checkbox',label:'CSS',tags:['复选','表单'],
 desc:'带勾选动画的复选框，勾选时绘制对勾。',
 principle:':checked 触发 SVG 对勾 path 的 stroke-dashoffset 动画。',
 html:`<div class="d-f-checkbox"><label><input type="checkbox" checked><span class="cb"><svg viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg></span> Accept terms</label><label><input type="checkbox"><span class="cb"><svg viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg></span> Subscribe</label></div>`,
 css:`.d-f-checkbox{display:grid;gap:12px}.d-f-checkbox label{display:flex;align-items:center;gap:10px;font-size:12px;color:#a0a0b5;cursor:pointer}
 .d-f-checkbox input{display:none}.d-f-checkbox .cb{width:20px;height:20px;border-radius:6px;border:2px solid #ffffff30;display:grid;place-items:center;transition:all .25s}
 .d-f-checkbox .cb svg{width:13px;fill:none;stroke:#fff;stroke-width:3;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:30;stroke-dashoffset:30;transition:stroke-dashoffset .3s .1s}
 .d-f-checkbox input:checked+.cb{background:#3c7d70;border-color:#3c7d70}
 .d-f-checkbox input:checked+.cb svg{stroke-dashoffset:0}`},

{id:'f-radio',cat:'form',name:'自定义单选',en:'Radio Buttons',label:'CSS',tags:['单选','表单'],
 desc:'圆点缩放动画的单选按钮组。',
 principle:':checked 时内圆 scale 从 0 到 1。',
 html:`<div class="d-f-radio"><label><input type="radio" name="r1" checked><span class="rd"></span> Standard</label><label><input type="radio" name="r1"><span class="rd"></span> Express</label><label><input type="radio" name="r1"><span class="rd"></span> Overnight</label></div>`,
 css:`.d-f-radio{display:grid;gap:11px}.d-f-radio label{display:flex;align-items:center;gap:10px;font-size:12px;color:#a0a0b5;cursor:pointer}
 .d-f-radio input{display:none}.d-f-radio .rd{width:19px;height:19px;border-radius:50%;border:2px solid #ffffff30;display:grid;place-items:center;transition:border-color .25s}
 .d-f-radio .rd::after{content:"";width:9px;height:9px;border-radius:50%;background:#3c7d70;transform:scale(0);transition:transform .28s cubic-bezier(.34,1.56,.64,1)}
 .d-f-radio input:checked+.rd{border-color:#3c7d70}.d-f-radio input:checked+.rd::after{transform:scale(1)}`},

{id:'f-otp',cat:'form',name:'验证码输入',en:'OTP Input',label:'JS',tags:['验证码','输入'],
 desc:'六位验证码输入框，自动跳焦与退格回退。',
 principle:'监听 input，满一位自动 focus 下一格，退格回退。',
 html:`<div class="d-f-otp"><div class="otp"><input maxlength="1"><input maxlength="1"><input maxlength="1"><input maxlength="1"><input maxlength="1"><input maxlength="1"></div></div>`,
 css:`.d-f-otp .otp{display:flex;gap:7px}.d-f-otp input{width:36px;height:44px;text-align:center;font-size:18px;font-weight:700;border-radius:9px;
 border:1.5px solid #ffffff24;background:#12121d;color:#fff;outline:none;transition:all .25s}
 .d-f-otp input:focus{border-color:#3c7d70;box-shadow:0 0 0 3px #3c7d7022}`,
 js:`const ins=[...el.querySelectorAll('input')];ins.forEach((inp,i)=>{
 inp.addEventListener('input',()=>{inp.value=inp.value.replace(/\\D/g,'');if(inp.value&&i<ins.length-1)ins[i+1].focus()});
 inp.addEventListener('keydown',e=>{if(e.key==='Backspace'&&!inp.value&&i>0)ins[i-1].focus()})});ins[0].focus();`},

{id:'f-select',cat:'form',name:'下拉选择',en:'Custom Select',label:'JS',tags:['下拉','选择'],
 desc:'自定义下拉菜单，展开带缩放淡入动画。',
 principle:'按钮切换菜单显隐，选项点击回填并关闭。',
 html:`<div class="d-f-select"><div class="sel"><button class="trigger">Choose framework <span>▾</span></button><div class="menu"><div>React</div><div>Vue</div><div>Svelte</div><div>Solid</div></div></div></div>`,
 css:`.d-f-select{width:80%}.d-f-select .sel{position:relative}
 .d-f-select .trigger{width:100%;padding:11px 14px;border-radius:9px;border:1px solid #ffffff24;background:#12121d;color:#a0a0b5;font-size:12px;display:flex;justify-content:space-between}
 .d-f-select .menu{position:absolute;top:calc(100% + 6px);left:0;right:0;background:#1a1a28;border:1px solid #ffffff1c;border-radius:9px;padding:5px;
 opacity:0;transform:translateY(-6px) scale(.98);pointer-events:none;transition:all .25s var(--ease,#cubic-bezier(.22,.7,.3,1));z-index:10;box-shadow:0 12px 30px rgba(0,0,0,.5)}
 .d-f-select .menu.open{opacity:1;transform:none;pointer-events:auto}
 .d-f-select .menu div{padding:8px 10px;border-radius:6px;font-size:12px;color:#a0a0b5;cursor:pointer}
 .d-f-select .menu div:hover{background:#3c7d7022;color:#fff}`,
 js:`const sel=el.querySelector('.sel'),trig=sel.querySelector('.trigger'),menu=sel.querySelector('.menu');
 trig.onclick=e=>{e.stopPropagation();menu.classList.toggle('open')};
 menu.querySelectorAll('div').forEach(o=>o.onclick=()=>{trig.firstChild.textContent=o.textContent+' ';menu.classList.remove('open')});
 document.addEventListener('click',()=>menu.classList.remove('open'));`},

{id:'f-upload',cat:'form',name:'拖放上传',en:'Dropzone',label:'CSS',tags:['上传','拖放'],
 desc:'虚线边框上传区，悬停高亮。',
 principle:'border dashed + hover 状态改变边框与背景。',
 html:`<div class="d-f-upload"><div class="dz"><div class="ic">⇪</div><b>Drop files here or <span>browse</span></b><p>PNG, JPG up to 8MB</p></div></div>`,
 css:`.d-f-upload{width:90%}.d-f-upload .dz{border:2px dashed #ffffff28;border-radius:12px;padding:22px;text-align:center;transition:all .3s;cursor:pointer}
 .d-f-upload .dz:hover{border-color:#3c7d70;background:#3c7d700a}
 .d-f-upload .ic{font-size:26px;color:#3c7d70;margin-bottom:6px}
 .d-f-upload b{font-size:12px;color:#eaeaf2;display:block}.d-f-upload b span{color:#3c7d70}
 .d-f-upload p{font-size:10px;color:#66667e;margin-top:5px}`}
);

/* ============================================================
   10. 反馈组件 Feedback
   ============================================================ */
D.push(
{id:'fb-toast',cat:'feedback',name:'轻提示 Toast',en:'Toast',label:'JS',tags:['提示','通知'],
 desc:'点击按钮弹出自动消失的轻提示。',
 principle:'动态创建提示节点，定时移除。',
 html:`<div class="d-fb-toast"><button class="tb-btn">Show toast</button><div class="tb-wrap"></div></div>`,
 css:`.d-fb-toast .tb-btn{padding:11px 20px;border-radius:9px;border:1px solid #3c7d7066;background:#3c7d701a;color:#a8ddcd;font-size:12px;font-weight:600}
 .d-fb-toast .tb-wrap{position:absolute;bottom:10px;left:50%;transform:translateX(-50%);z-index:20;display:grid;gap:6px}
 .d-fb-toast .toast-i{background:#1a1a28;border:1px solid #3c7d7055;border-radius:9px;padding:10px 16px;font-size:11px;color:#fff;
 box-shadow:0 8px 24px rgba(0,0,0,.5);animation:tin .35s var(--ease,#cubic-bezier(.22,.7,.3,1))}
 @keyframes tin{from{opacity:0;transform:translateY(14px)}}`,
 js:`const w=el.querySelector('.tb-wrap');el.querySelector('.tb-btn').onclick=()=>{
 const t=document.createElement('div');t.className='toast-i';t.textContent='✓ Changes saved successfully';w.appendChild(t);
 setTimeout(()=>t.remove(),2200)};`},

{id:'fb-badge',cat:'feedback',name:'徽章集',en:'Badges',label:'CSS',tags:['徽章','标签'],
 desc:'状态徽章、计数徽章、点点通知等多种形态。',
 principle:'小圆角胶囊 + 语义色 + 可选小圆点。',
 html:`<div class="d-fb-badge"><span class="bg success">Active</span><span class="bg warn">Pending</span><span class="bg danger">Failed</span><span class="bg info">Beta</span><span class="bg dot"><i></i> Live</span><span class="bg count">Notifications <b>12</b></span></div>`,
 css:`.d-fb-badge{display:flex;gap:7px;flex-wrap:wrap;justify-content:center}
 .d-fb-badge .bg{font-size:10px;padding:4px 9px;border-radius:100px;font-weight:600;display:inline-flex;align-items:center;gap:5px}
 .d-fb-badge .success{background:#6cc4a822;color:#86cbb5}.d-fb-badge .warn{background:#b8cfc422;color:#b8cfc4}
 .d-fb-badge .danger{background:#c9707022;color:#cf8b8b}.d-fb-badge .info{background:#5a9e8c22;color:#86cbb5}
 .d-fb-badge .dot{background:#ffffff0a;color:#a0a0b5}.d-fb-badge .dot i{width:6px;height:6px;border-radius:50%;background:#86cbb5;box-shadow:0 0 8px #86cbb5}
 .d-fb-badge .count{background:#3c7d7022;color:#a8ddcd}.d-fb-badge .count b{background:#3c7d70;color:#fff;border-radius:8px;padding:0 5px;font-size:9px}`},

{id:'fb-modal',cat:'feedback',name:'模态弹窗',en:'Modal',label:'JS',tags:['弹窗','模态'],
 desc:'点击打开居中弹窗，带遮罩与缩放淡入。',
 principle:'固定定位遮罩 + 弹窗 transform scale 动画。',
 html:`<div class="d-fb-modal"><button class="mo-open">Open dialog</button><div class="mo-mask"><div class="mo-box"><h4>Confirm action</h4><p>Are you sure you want to continue? This cannot be undone.</p><div class="mo-act"><button class="cancel">Cancel</button><button class="confirm">Confirm</button></div></div></div></div>`,
 css:`.d-fb-modal{position:relative}.d-fb-modal .mo-open{padding:11px 20px;border-radius:9px;border:0;background:linear-gradient(135deg,#3c7d70,#8fd9c4);color:#fff;font-size:12px;font-weight:600}
 .d-fb-modal .mo-mask{position:absolute;inset:0;background:rgba(0,0,0,.7);backdrop-filter:blur(4px);display:grid;place-items:center;
 opacity:0;pointer-events:none;transition:opacity .35s;z-index:20}
 .d-fb-modal .mo-mask.open{opacity:1;pointer-events:auto}
 .d-fb-modal .mo-box{width:80%;background:#1a1a28;border:1px solid #ffffff1c;border-radius:14px;padding:22px;transform:scale(.9) translateY(10px);transition:transform .35s var(--ease,#cubic-bezier(.22,.7,.3,1))}
 .d-fb-modal .mo-mask.open .mo-box{transform:none}
 .d-fb-modal .mo-box h4{font-size:15px;color:#fff;margin-bottom:8px}.d-fb-modal .mo-box p{font-size:11px;color:#a0a0b5;line-height:1.6}
 .d-fb-modal .mo-act{display:flex;justify-content:flex-end;gap:8px;margin-top:18px}
 .d-fb-modal .mo-act button{padding:8px 16px;border-radius:8px;font-size:11px;font-weight:600;border:1px solid #ffffff24;background:transparent;color:#a0a0b5}
 .d-fb-modal .mo-act .confirm{background:#3c7d70;border-color:#3c7d70;color:#fff}`,
 js:`const m=el.querySelector('.mo-mask');el.querySelector('.mo-open').onclick=()=>m.classList.add('open');
 el.querySelector('.cancel').onclick=()=>m.classList.remove('open');el.querySelector('.confirm').onclick=()=>m.classList.remove('open');
 m.onclick=e=>{if(e.target===m)m.classList.remove('open')};`},

{id:'fb-tooltip',cat:'feedback',name:'工具提示',en:'Tooltip',label:'CSS',tags:['提示','悬停'],
 desc:'悬停时出现的说明气泡，带小箭头。',
 principle:'伪元素 content:text + 绝对定位，:hover 显隐。',
 html:`<div class="d-fb-tooltip"><button data-tip="Copy to clipboard">Hover me</button></div>`,
 css:`.d-fb-tooltip button{position:relative;padding:11px 20px;border-radius:9px;border:1px solid #ffffff24;background:#12121d;color:#eaeaf2;font-size:12px}
 .d-fb-tooltip button::after{content:attr(data-tip);position:absolute;bottom:calc(100% + 10px);left:50%;transform:translateX(-50%) translateY(6px);
 background:#3c7d70;color:#fff;font-size:10px;padding:6px 10px;border-radius:6px;white-space:nowrap;opacity:0;pointer-events:none;transition:all .28s var(--ease,#cubic-bezier(.22,.7,.3,1))}
 .d-fb-tooltip button:hover::after{opacity:1;transform:translateX(-50%) translateY(0)}`},

{id:'fb-empty',cat:'feedback',name:'空状态',en:'Empty State',label:'CSS',tags:['空状态','插画'],
 desc:'列表为空时的占位提示，引导用户操作。',
 principle:'居中图标 + 标题 + 说明 + 行动按钮。',
 html:`<div class="d-fb-empty"><div class="ic">📭</div><h4>No messages yet</h4><p>When you receive messages, they'll show up here.</p><button>Compose message</button></div>`,
 css:`.d-fb-empty{text-align:center}.d-fb-empty .ic{font-size:38px;margin-bottom:8px;filter:grayscale(.3)}
 .d-fb-empty h4{font-size:14px;color:#eaeaf2;margin-bottom:5px}.d-fb-empty p{font-size:11px;color:#66667e;margin-bottom:14px}
 .d-fb-empty button{padding:9px 18px;border-radius:8px;border:0;background:#3c7d70;color:#fff;font-size:11px;font-weight:600}`},

{id:'fb-alert',cat:'feedback',name:'通知横幅',en:'Alert Banner',label:'CSS',tags:['警告','横幅'],
 desc:'页面顶部的信息横幅，区分成功、警告、错误。',
 principle:'左侧色条 + 图标 + 文案 + 关闭按钮。',
 html:`<div class="d-fb-alert"><div class="al"><span>ℹ</span><div><b>Heads up</b><p>Your trial ends in 3 days.</p></div><button>×</button></div></div>`,
 css:`.d-fb-alert{width:90%}.d-fb-alert .al{display:flex;align-items:center;gap:11px;padding:12px 14px;border-radius:10px;
 background:#5a9e8c14;border:1px solid #5a9e8c33;border-left:3px solid #5a9e8c}
 .d-fb-alert .al>span{font-size:18px;color:#86cbb5}.d-fb-alert .al>div{flex:1}
 .d-fb-alert b{font-size:12px;color:#eaeaf2;display:block}.d-fb-alert p{font-size:10.5px;color:#a0a0b5;margin-top:2px}
 .d-fb-alert button{background:transparent;border:0;color:#66667e;font-size:16px}`}
);

/* ============================================================
   11. 卡片容器 Cards
   ============================================================ */
D.push(
{id:'cd-glass',cat:'card',name:'毛玻璃卡片',en:'Glass Card',label:'CSS',tags:['玻璃','backdrop-filter'],
 desc:'半透明背景配合背景模糊，通透高级。',
 principle:'backdrop-filter:blur + 半透明渐变 + 内高光边框。',
 html:`<div class="d-cd-glass"><div class="gb g1"></div><div class="gb g2"></div><div class="glass"><h4>Glass Card</h4><p>Frosted glass effect with backdrop blur and subtle borders.</p></div></div>`,
 css:`.d-cd-glass{width:100%;height:100%;position:relative;display:grid;place-items:center;overflow:hidden;background:#0e0e18}
 .d-cd-glass .gb{position:absolute;border-radius:50%;filter:blur(30px)}
 .d-cd-glass .g1{width:120px;height:120px;background:#3c7d70;top:8px;left:30px}
 .d-cd-glass .g2{width:110px;height:110px;background:#5fb8a3;bottom:8px;right:30px}
 .d-cd-glass .glass{position:relative;z-index:2;width:75%;padding:18px;border-radius:15px;
 background:linear-gradient(135deg,#ffffff1f,#ffffff08);backdrop-filter:blur(14px);border:1px solid #ffffff36;
 box-shadow:0 12px 40px rgba(0,0,0,.4),inset 0 1px 0 #ffffff40}
 .d-cd-glass h4{font-size:14px;color:#fff;margin-bottom:6px}.d-cd-glass p{font-size:10.5px;color:#ffffffb0;line-height:1.6}`},

{id:'cd-bento',cat:'card',name:'Bento 网格',en:'Bento Grid',label:'CSS',tags:['Bento','网格'],
 desc:'不同尺寸方块组合的 Bento 布局，信息密度高且有序。',
 principle:'CSS Grid + grid-column/row span 拼出不等宽格子。',
 html:`<div class="d-cd-bento"><div class="bt big"><span>✦</span><b>Build</b></div><div class="bt"><span>⚡</span><b>Fast</b></div><div class="bt"><span>◈</span><b>Simple</b></div><div class="bt wide"><span>∞</span><b>Scale</b></div></div>`,
 css:`.d-cd-bento{display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(2,58px);gap:7px;width:90%}
 .d-cd-bento .bt{border-radius:11px;background:#1a1a28;border:1px solid #ffffff12;padding:10px;display:flex;flex-direction:column;justify-content:space-between;cursor:pointer;transition:all .3s}
 .d-cd-bento .bt:hover{background:#3c7d701a;border-color:#3c7d7044;transform:translateY(-2px)}
 .d-cd-bento .big{grid-row:span 2;background:linear-gradient(160deg,#1c2b28,#182421)}
 .d-cd-bento .wide{grid-column:span 2}
 .d-cd-bento span{font-size:16px;color:#3c7d70}.d-cd-bento b{font-size:10px;color:#eaeaf2}`},

{id:'cd-pricing',cat:'card',name:'定价卡',en:'Pricing Card',label:'CSS',tags:['定价','卡片'],
 desc:'SaaS 常见的定价卡，突出推荐套餐。',
 principle:'强调卡片用渐变边框与"Popular"标签区分。',
 html:`<div class="d-cd-pricing"><div class="pc"><span class="plan">Pro</span><div class="price">$<b>29</b>/mo</div><ul><li>✓ Unlimited projects</li><li>✓ Advanced analytics</li><li>✓ Priority support</li></ul><button>Get started</button></div></div>`,
 css:`.d-cd-pricing{width:78%}.d-cd-pricing .pc{border-radius:15px;padding:20px;background:#15151f;border:1px solid #3c7d7055;position:relative;
 box-shadow:0 0 0 1px #3c7d7022,0 16px 40px rgba(0,0,0,.4)}
 .d-cd-pricing .plan{position:absolute;top:-10px;right:14px;background:linear-gradient(135deg,#3c7d70,#8fd9c4);color:#fff;font-size:9px;padding:3px 9px;border-radius:100px;font-weight:700}
 .d-cd-pricing .price{font-size:13px;color:#a0a0b5;margin:6px 0 14px}.d-cd-pricing .price b{font-size:34px;color:#fff;letter-spacing:-2px}
 .d-cd-pricing ul{list-style:none;display:grid;gap:8px;margin-bottom:18px}.d-cd-pricing li{font-size:11px;color:#a0a0b5}
 .d-cd-pricing button{width:100%;padding:10px;border-radius:9px;border:0;background:linear-gradient(135deg,#3c7d70,#8fd9c4);color:#fff;font-weight:650;font-size:12px}`},

{id:'cd-profile',cat:'card',name:'用户资料卡',en:'Profile Card',label:'CSS',tags:['资料','卡片'],
 desc:'带头像、标签和数据的个人资料卡。',
 principle:'顶部渐变封面 + 悬浮头像 + 数据统计行。',
 html:`<div class="d-cd-profile"><div class="card"><div class="cover"></div><div class="avatar">A</div><div class="info"><h4>Awen Chen</h4><span>Product Designer</span></div><div class="stats"><div><b>12.4k</b><span>Followers</span></div><div><b>328</b><span>Projects</span></div><div><b>96</b><span>Awards</span></div></div></div></div>`,
 css:`.d-cd-profile .card{width:200px;border-radius:15px;background:#15151f;border:1px solid #ffffff14;overflow:hidden;position:relative}
 .d-cd-profile .cover{height:58px;background:linear-gradient(135deg,#3c7d70,#8fd9c4,#6c9488)}
 .d-cd-profile .avatar{position:absolute;top:34px;left:16px;width:48px;height:48px;border-radius:50%;background:#2d2d40;border:3px solid #15151f;
 display:grid;place-items:center;font-size:20px;font-weight:800;color:#a8ddcd}
 .d-cd-profile .info{padding:32px 16px 12px}.d-cd-profile h4{font-size:14px;color:#fff}.d-cd-profile .info span{font-size:10px;color:#8fd9c4}
 .d-cd-profile .stats{display:flex;border-top:1px solid #ffffff10;padding:12px 0}
 .d-cd-profile .stats div{flex:1;text-align:center;border-right:1px solid #ffffff10}.d-cd-profile .stats div:last-child{border:0}
 .d-cd-profile .stats b{display:block;font-size:13px;color:#fff}.d-cd-profile .stats span{font-size:8.5px;color:#66667e}`},

{id:'cd-stat',cat:'card',name:'数据统计卡',en:'Stat Card',label:'CSS',tags:['统计','数据'],
 desc:'带趋势指示的数据指标卡。',
 principle:'大号数字 + 涨跌标签 + 迷你趋势。',
 html:`<div class="d-cd-stat"><div class="sc"><span class="lb">Total Revenue</span><b>$48,294</b><div class="trend"><span class="up">↑ 14.8%</span> vs last month</div></div></div>`,
 css:`.d-cd-stat{width:80%}.d-cd-stat .sc{padding:18px;border-radius:13px;background:#15151f;border:1px solid #ffffff14}
 .d-cd-stat .lb{font-size:10px;color:#66667e;text-transform:uppercase;letter-spacing:1px}
 .d-cd-stat b{display:block;font-size:30px;color:#fff;letter-spacing:-1.5px;margin:6px 0}
 .d-cd-stat .trend{font-size:10px;color:#66667e}.d-cd-stat .up{color:#86cbb5;background:#6cc4a818;padding:2px 7px;border-radius:5px;margin-right:5px}`},

{id:'cd-flip',cat:'card',name:'翻转卡片',en:'Flip Card',label:'CSS',tags:['翻转','3D'],
 desc:'悬停翻转显示背面内容。',
 principle:'preserve-3d + backface-visibility:hidden，hover 旋转 180°。',
 html:`<div class="d-cd-flip"><div class="fc"><div class="front">Front ✦</div><div class="back">Back details</div></div></div>`,
 css:`.d-cd-flip{perspective:700px}.d-cd-flip .fc{width:180px;height:120px;position:relative;transform-style:preserve-3d;transition:transform .7s var(--ease,#cubic-bezier(.22,.7,.3,1));cursor:pointer}
 .d-cd-flip:hover .fc{transform:rotateY(180deg)}
 .d-cd-flip .front,.d-cd-flip .back{position:absolute;inset:0;border-radius:14px;display:grid;place-items:center;backface-visibility:hidden;font-weight:700;font-size:14px}
 .d-cd-flip .front{background:linear-gradient(135deg,#3c7d70,#8fd9c4);color:#fff}
 .d-cd-flip .back{background:#1a1a28;color:#5fb8a3;border:1px solid #5fb8a344;transform:rotateY(180deg)}`},

{id:'cd-glow-border',cat:'card',name:'跟随式发光边框',en:'Glow Border',label:'JS',tags:['边框','发光','光标'],
 desc:'悬停时发光边框跟随鼠标移动。',
 principle:'径向渐变 mask 做描边，CSS 变量传递光标坐标。',
 html:`<div class="d-cd-glow"><div class="gc"><h4>Glow Border</h4><p>Hover to see the light follow.</p></div></div>`,
 css:`.d-cd-glow .gc{width:180px;padding:20px;border-radius:14px;background:#12121d;position:relative;border:1px solid #ffffff10}
 .d-cd-glow .gc::before{content:"";position:absolute;inset:-1px;border-radius:15px;padding:1px;
 background:radial-gradient(180px circle at var(--mx,50%) var(--my,50%),#8fd9c4,transparent 45%);
 -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;
 opacity:0;transition:opacity .3s;pointer-events:none}
 .d-cd-glow .gc:hover::before{opacity:1}
 .d-cd-glow h4{font-size:14px;color:#fff}.d-cd-glow p{font-size:10.5px;color:#66667e;margin-top:6px}`,
 js:`const c=el.querySelector('.gc');c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')});`}
);

/* ============================================================
   12. 数据可视化 Data Viz
   ============================================================ */
D.push(
{id:'dv-bar',cat:'dataviz',name:'柱状图',en:'Bar Chart',label:'CSS',tags:['图表','柱状'],
 desc:'带渐变与悬停提示的柱状图。',
 principle:'flex 布局 + 百分比高度 + hover 高亮。',
 html:`<div class="d-dv-bar"><div class="chart"><div class="bar" style="--h:45%"><i></i><span>Mon</span></div><div class="bar" style="--h:70%"><i></i><span>Tue</span></div><div class="bar" style="--h:55%"><i></i><span>Wed</span></div><div class="bar" style="--h:90%"><i></i><span>Thu</span></div><div class="bar" style="--h:65%"><i></i><span>Fri</span></div><div class="bar" style="--h:80%"><i></i><span>Sat</span></div><div class="bar" style="--h:50%"><i></i><span>Sun</span></div></div></div>`,
 css:`.d-dv-bar .chart{display:flex;gap:8px;align-items:flex-end;height:130px;width:90%}
 .d-dv-bar .bar{flex:1;display:flex;flex-direction:column;align-items:center;gap:6px;height:100%;justify-content:flex-end}
 .d-dv-bar .bar i{width:100%;max-width:22px;height:var(--h);border-radius:5px 5px 2px 2px;background:linear-gradient(180deg,#8fd9c4,#3c7d70);
 opacity:.75;transition:all .3s;cursor:pointer}
 .d-dv-bar .bar:hover i{opacity:1;transform:scaleY(1.05);box-shadow:0 0 16px #3c7d7066}
 .d-dv-bar .bar span{font-size:9px;color:#66667e}`},

{id:'dv-donut',cat:'dataviz',name:'环形图',en:'Donut Chart',label:'CSS',tags:['图表','环形','conic'],
 desc:'conic-gradient 绘制多段环形统计图。',
 principle:'conic-gradient 按百分比分段 + 内圆挖空。',
 html:`<div class="d-dv-donut"><div class="donut"><div class="hole"><b>68%</b><span>Complete</span></div></div></div>`,
 css:`.d-dv-donut .donut{width:120px;height:120px;border-radius:50%;display:grid;place-items:center;
 background:conic-gradient(#3c7d70 0 45%,#8fd9c4 45% 68%,#5fb8a3 68% 88%,#ffffff12 88% 100%)}
 .d-dv-donut .hole{width:82px;height:82px;border-radius:50%;background:#0c0c14;display:grid;place-items:center;align-content:center}
 .d-dv-donut .hole b{font-size:22px;color:#fff}.d-dv-donut .hole span{font-size:8px;color:#66667e}`},

{id:'dv-sparkline',cat:'dataviz',name:'迷你折线图',en:'Sparkline',label:'SVG',tags:['图表','折线','SVG'],
 desc:'小巧的折线趋势图，常嵌入表格或卡片。',
 principle:'SVG polyline + 渐变填充区域。',
 html:`<div class="d-dv-sparkline"><svg viewBox="0 0 200 70" preserveAspectRatio="none"><defs><linearGradient id="spg" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#74c7ab" stop-opacity=".4"/><stop offset="1" stop-color="#74c7ab" stop-opacity="0"/></linearGradient></defs><path d="M0 55 L28 40 L56 48 L84 22 L112 32 L140 12 L168 25 L200 8 L200 70 L0 70Z" fill="url(#spg)"/><polyline points="0,55 28,40 56,48 84,22 112,32 140,12 168,25 200,8" fill="none" stroke="#74c7ab" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg></div>`,
 css:`.d-dv-sparkline{width:88%}.d-dv-sparkline svg{width:100%;height:80px}`},

{id:'dv-heatmap',cat:'dataviz',name:'热力图',en:'Heatmap',label:'CSS',tags:['图表','热力'],
 desc:'GitHub 贡献图风格的热力方格。',
 principle:'网格方块按数值深浅着色。',
 html:`<div class="d-dv-heatmap" id="heat"></div>`,
 css:`.d-dv-heatmap{display:grid;grid-template-columns:repeat(12,1fr);gap:4px;width:88%}
 .d-dv-heatmap i{aspect-ratio:1;border-radius:3px;background:#ffffff0d}`,
 js:`const h=el.querySelector('#heat');for(let k=0;k<84;k++){const c=document.createElement('i');
 const lv=Math.floor(Math.random()*5);c.style.background=['#ffffff0d','#3c7d7033','#3c7d7066','#3c7d7099','#3c7d70'][lv];h.appendChild(c)}`},

{id:'dv-radial',cat:'dataviz',name:'多层进度环',en:'Radial Rings',label:'CSS',tags:['图表','进度环'],
 desc:'同心多层进度环，各表示不同指标。',
 principle:'多层 conic-gradient 圆环嵌套。',
 html:`<div class="d-dv-radial"><div class="ring r1"><div class="ring r2"><div class="ring r3"><span>3 metrics</span></div></div></div></div>`,
 css:`.d-dv-radial .ring{border-radius:50%;display:grid;place-items:center}
 .d-dv-radial .r1{width:130px;height:130px;background:conic-gradient(#3c7d70 0 78%,#ffffff0d 78%)}
 .d-dv-radial .r2{width:100px;height:100px;background:conic-gradient(#8fd9c4 0 55%,#ffffff0d 55%)}
 .d-dv-radial .r3{width:70px;height:70px;background:conic-gradient(#5fb8a3 0 88%,#ffffff0d 88%)}
 .d-dv-radial .r3 span{width:48px;height:48px;border-radius:50%;background:#0c0c14;display:grid;place-items:center;font-size:8px;color:#66667e;text-align:center}`},

{id:'dv-gauge',cat:'dataviz',name:'半圆仪表盘',en:'Gauge',label:'CSS',tags:['图表','仪表盘'],
 desc:'半圆仪表盘展示单一指标完成度。',
 principle:'半圆 conic-gradient + 指针旋转。',
 html:`<div class="d-dv-gauge"><div class="gauge"><div class="needle"></div><div class="val">72</div></div></div>`,
 css:`.d-dv-gauge .gauge{width:130px;height:65px;border-radius:130px 130px 0 0;position:relative;overflow:hidden;
 background:conic-gradient(from 270deg,#5fb8a3 0 72%,#ffffff12 72% 100%)}
 .d-dv-gauge .gauge::after{content:"";position:absolute;inset:9px 9px 0;border-radius:110px 110px 0 0;background:#0c0c14}
 .d-dv-gauge .needle{position:absolute;left:50%;bottom:0;width:3px;height:48px;background:#fff;transform-origin:bottom center;transform:translateX(-50%) rotate(50deg);z-index:3;border-radius:3px}
 .d-dv-gauge .val{position:absolute;bottom:4px;left:50%;transform:translateX(-50%);font-size:20px;font-weight:800;color:#fff;z-index:4}`},

{id:'dv-counter',cat:'dataviz',name:'滚动数字',en:'Rolling Number',label:'JS',tags:['数字','动画'],
 desc:'数字带缓动滚动到目标值，带千分位。',
 principle:'rAF 插值 + easeOutCubic 缓动。',
 html:`<div class="d-dv-counter"><b class="num">0</b><span>Active users</span></div>`,
 css:`.d-dv-counter{text-align:center}.d-dv-counter .num{font-size:42px;font-weight:850;color:#fff;letter-spacing:-2px;font-variant-numeric:tabular-nums;
 background:linear-gradient(135deg,#3c7d70,#5fb8a3);-webkit-background-clip:text;background-clip:text;color:transparent}
 .d-dv-counter span{font-size:10px;color:#66667e;text-transform:uppercase;letter-spacing:1px}`,
 js:`const t=el.querySelector('.num');let start=null;const target=98342;
 function step(ts){if(!start)start=ts;const p=Math.min((ts-start)/2000,1),e=1-Math.pow(1-p,3);
 t.textContent=Math.floor(e*target).toLocaleString();if(p<1)requestAnimationFrame(step)}requestAnimationFrame(step);`}
);

/* ============================================================
   13. 布局系统 Layout
   ============================================================ */
D.push(
{id:'ly-grid12',cat:'layout',name:'12 栏栅格',en:'12-Column Grid',label:'CSS',tags:['栅格','布局'],
 desc:'经典 12 栏栅格，展示不同跨度的列如何组合。',
 principle:'grid-template-columns:repeat(12,1fr)，元素用 grid-column span。',
 html:`<div class="d-ly-grid12"><div class="g"><i class="c6"></i><i class="c6"></i></div><div class="g"><i class="c4"></i><i class="c4"></i><i class="c4"></i></div><div class="g"><i class="c3"></i><i class="c9"></i></div></div>`,
 css:`.d-ly-grid12{width:92%;display:grid;gap:7px}.d-ly-grid12 .g{display:grid;grid-template-columns:repeat(12,1fr);gap:5px}
 .d-ly-grid12 i{height:26px;border-radius:5px;background:#3c7d7044;border:1px solid #3c7d7066}
 .d-ly-grid12 .c6{grid-column:span 6}.d-ly-grid12 .c4{grid-column:span 4}.d-ly-grid12 .c3{grid-column:span 3}.d-ly-grid12 .c9{grid-column:span 9;background:#5fb8a344;border-color:#5fb8a366}`},

{id:'ly-bento',cat:'layout',name:'Bento 布局',en:'Bento Layout',label:'CSS',tags:['Bento','网格'],
 desc:'大块+小块拼贴的现代布局，苹果发布会常用。',
 principle:'grid-auto-flow + span 拼出主次分明的模块。',
 html:`<div class="d-ly-bento"><div class="b x">Hero</div><div class="b">A</div><div class="b">B</div><div class="b w">Wide</div><div class="b">C</div></div>`,
 css:`.d-ly-bento{display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:44px;gap:6px;width:90%}
 .d-ly-bento .b{border-radius:9px;background:#1a1a28;border:1px solid #ffffff12;display:grid;place-items:center;font-size:10px;color:#a0a0b5}
 .d-ly-bento .x{grid-row:span 2;grid-column:span 2;background:linear-gradient(135deg,#1c2b28,#182421);color:#a8ddcd;font-size:13px}
 .d-ly-bento .w{grid-column:span 2}`},

{id:'ly-masonry',cat:'layout',name:'瀑布流',en:'Masonry',label:'CSS',tags:['瀑布流','columns'],
 desc:'不等高内容错落排列的瀑布流布局。',
 principle:'columns 多栏布局让元素自然填充各列。',
 html:`<div class="d-ly-masonry"><i style="height:60px"></i><i style="height:90px"></i><i style="height:45px"></i><i style="height:75px"></i><i style="height:55px"></i><i style="height:100px"></i><i style="height:40px"></i><i style="height:70px"></i></div>`,
 css:`.d-ly-masonry{width:88%;columns:3;column-gap:7px}
 .d-ly-masonry i{display:block;border-radius:8px;background:linear-gradient(160deg,#3c7d70,#8fd9c4);margin-bottom:7px;opacity:.8;break-inside:avoid}
 .d-ly-masonry i:nth-child(2n){background:linear-gradient(160deg,#5fb8a3,#5a9e8c)}
 .d-ly-masonry i:nth-child(3n){background:linear-gradient(160deg,#6c9488,#b8cfc4)}`},

{id:'ly-split',cat:'layout',name:'分屏布局',en:'Split Screen',label:'CSS',tags:['分屏','布局'],
 desc:'左右分屏布局，一侧视觉一侧内容。',
 principle:'grid 两列 + gap，配合不同背景区分。',
 html:`<div class="d-ly-split"><div class="visual">VISUAL</div><div class="content"><h4>Design & Code</h4><p>A balanced split layout for modern landing pages.</p><button>Explore →</button></div></div>`,
 css:`.d-ly-split{display:grid;grid-template-columns:1fr 1fr;width:94%;height:150px;border-radius:13px;overflow:hidden;border:1px solid #ffffff14}
 .d-ly-split .visual{background:linear-gradient(135deg,#356b60,#5a9e8c);display:grid;place-items:center;font-size:13px;font-weight:800;letter-spacing:2px;color:#fff}
 .d-ly-split .content{padding:18px;background:#12121d;display:flex;flex-direction:column;justify-content:center}
 .d-ly-split h4{font-size:15px;color:#fff;margin-bottom:8px}.d-ly-split p{font-size:10.5px;color:#a0a0b5;line-height:1.6}
 .d-ly-split button{margin-top:14px;align-self:flex-start;padding:7px 14px;border-radius:7px;border:1px solid #3c7d7066;background:transparent;color:#a8ddcd;font-size:10px}`},

{id:'ly-aspect',cat:'layout',name:'宽高比容器',en:'Aspect Ratio',label:'CSS',tags:['宽高比','响应式'],
 desc:'用 aspect-ratio 固定比例，图片视频自适应不跳动。',
 principle:'aspect-ratio 配合 object-fit:cover。',
 html:`<div class="d-ly-aspect"><div class="box"><span>16:9</span></div><div class="box sq"><span>1:1</span></div><div class="box portrait"><span>3:4</span></div></div>`,
 css:`.d-ly-aspect{display:flex;gap:9px;align-items:flex-start;width:90%}
 .d-ly-aspect .box{flex:1;aspect-ratio:16/9;border-radius:8px;background:linear-gradient(135deg,#3c7d70,#8fd9c4);display:grid;place-items:center;font-size:10px;color:#fff;font-weight:700}
 .d-ly-aspect .sq{aspect-ratio:1}.d-ly-aspect .portrait{aspect-ratio:3/4;background:linear-gradient(135deg,#5fb8a3,#5a9e8c)}`},

{id:'ly-container',cat:'layout',name:'容器查询',en:'Container Queries',label:'CSS',tags:['容器查询','响应式'],
 desc:'卡片根据自身容器宽度而非视口调整布局，真正的组件级响应式。',
 principle:'container-type:inline-size + @container 查询。',
 html:`<div class="d-ly-container"><div class="cq"><div class="cq-card"><div class="cq-ic">✦</div><div class="cq-txt"><h4>Responsive</h4><p>Adapts to container width, not viewport.</p></div></div></div></div>`,
 css:`.d-ly-container{width:94%}.d-ly-container .cq{container-type:inline-size;resize:horizontal;overflow:auto;border:1px dashed #ffffff28;border-radius:10px;padding:6px}
 .d-ly-container .cq-card{display:flex;flex-direction:column;gap:8px;background:#1a1a28;border-radius:9px;padding:14px}
 .d-ly-container .cq-ic{font-size:24px;color:#3c7d70}.d-ly-container h4{font-size:13px;color:#fff}.d-ly-container p{font-size:10px;color:#66667e;margin-top:4px}
 @container(min-width:220px){.d-ly-container .cq-card{flex-direction:row;align-items:center}}`}
);

/* ============================================================
   14. 3D 与空间
   ============================================================ */
D.push(
{id:'t3-cube',cat:'3d',name:'旋转立方体',en:'CSS Cube',label:'CSS',tags:['3D','立方体'],
 desc:'六个面构成的真正 3D 立方体持续旋转。',
 principle:'preserve-3d + 每面 translateZ(half) 定位。',
 html:`<div class="d-t3-cube"><div class="scene"><div class="cube"><div>1</div><div>2</div><div>3</div><div>4</div><div>5</div><div>6</div></div></div></div>`,
 css:`.d-t3-cube .scene{width:90px;height:90px;perspective:500px}
 .d-t3-cube .cube{width:100%;height:100%;position:relative;transform-style:preserve-3d;animation:tcube 12s linear infinite}
 .d-t3-cube .cube div{position:absolute;width:90px;height:90px;border:1px solid #3c7d7088;background:#3c7d7022;display:grid;place-items:center;color:#fff;font-weight:700;font-size:16px}
 .d-t3-cube .cube div:nth-child(1){transform:translateZ(45px)}.d-t3-cube .cube div:nth-child(2){transform:rotateY(90deg) translateZ(45px)}
 .d-t3-cube .cube div:nth-child(3){transform:rotateY(180deg) translateZ(45px)}.d-t3-cube .cube div:nth-child(4){transform:rotateY(-90deg) translateZ(45px)}
 .d-t3-cube .cube div:nth-child(5){transform:rotateX(90deg) translateZ(45px)}.d-t3-cube .cube div:nth-child(6){transform:rotateX(-90deg) translateZ(45px)}
 @keyframes tcube{to{transform:rotateX(360deg) rotateY(360deg)}}`},

{id:'t3-carousel',cat:'3d',name:'3D 轮播',en:'3D Carousel',label:'CSS',tags:['3D','轮播'],
 desc:'卡片沿圆柱排列并旋转，形成 3D 轮播。',
 principle:'每卡片 rotateY + translateZ 排在圆柱面。',
 html:`<div class="d-t3-carousel"><div class="carousel"><div class="cell">A</div><div class="cell">B</div><div class="cell">C</div><div class="cell">D</div><div class="cell">E</div><div class="cell">F</div></div></div>`,
 css:`.d-t3-carousel{height:190px;perspective:800px}.d-t3-carousel .carousel{width:90px;height:120px;position:relative;margin:35px auto;transform-style:preserve-3d;animation:tc 14s linear infinite}
 .d-t3-carousel .cell{position:absolute;width:90px;height:120px;border-radius:12px;display:grid;place-items:center;font-weight:800;font-size:20px;color:#fff;
 background:linear-gradient(135deg,#3c7d70,#8fd9c4);border:1px solid #ffffff33;backface-visibility:hidden}
 .d-t3-carousel .cell:nth-child(1){transform:rotateY(0) translateZ(150px)}
 .d-t3-carousel .cell:nth-child(2){transform:rotateY(60deg) translateZ(150px)}
 .d-t3-carousel .cell:nth-child(3){transform:rotateY(120deg) translateZ(150px)}
 .d-t3-carousel .cell:nth-child(4){transform:rotateY(180deg) translateZ(150px)}
 .d-t3-carousel .cell:nth-child(5){transform:rotateY(240deg) translateZ(150px)}
 .d-t3-carousel .cell:nth-child(6){transform:rotateY(300deg) translateZ(150px)}
 @keyframes tc{to{transform:rotateY(-360deg)}}`},

{id:'t3-parallax',cat:'3d',name:'鼠标视差层',en:'Pointer Parallax',label:'JS',tags:['3D','视差','光标'],
 desc:'多个图层按不同深度跟随鼠标，产生视差。',
 principle:'各层用不同系数 translate，远景移动小近景移动大。',
 html:`<div class="d-t3-parallax"><div class="pl l1">✦</div><div class="pl l2">◈</div><div class="pl l3">✧</div><div class="pl core">CORE</div></div>`,
 css:`.d-t3-parallax{width:100%;height:100%;min-height:190px;position:relative;display:grid;place-items:center;perspective:500px;overflow:hidden}
 .d-t3-parallax .pl{position:absolute;color:#3c7d70;transition:transform .15s ease}
 .d-t3-parallax .l1{font-size:40px;top:30px;left:40px;opacity:.4}
 .d-t3-parallax .l2{font-size:30px;bottom:35px;right:50px;color:#5fb8a3;opacity:.5}
 .d-t3-parallax .l3{font-size:24px;top:50px;right:60px;color:#8fd9c4;opacity:.5}
 .d-t3-parallax .core{position:relative;font-size:14px;font-weight:800;color:#fff;padding:16px 28px;border-radius:12px;background:linear-gradient(135deg,#3c7d70,#8fd9c4)}`,
 js:`el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect(),dx=(e.clientX-r.left-r.width/2)/r.width,dy=(e.clientY-r.top-r.height/2)/r.height;
 el.querySelectorAll('.pl').forEach((p,i)=>{const k=(i+1)*30;p.style.transform='translate('+dx*k+'px,'+dy*k+'px)'})});`},

{id:'t3-stack',cat:'3d',name:'3D 卡片堆叠',en:'Card Stack',label:'CSS',tags:['3D','堆叠'],
 desc:'多层卡片错位堆叠，悬停展开。',
 principle:'绝对定位 + translate/rotate 错位，hover 归位。',
 html:`<div class="d-t3-stack"><div class="stack"><div class="lay l3"></div><div class="lay l2"></div><div class="lay l1"></div></div></div>`,
 css:`.d-t3-stack .stack{width:120px;height:150px;position:relative;perspective:600px}
 .d-t3-stack .lay{position:absolute;inset:0;border-radius:14px;background:linear-gradient(135deg,#3c7d70,#8fd9c4);transition:transform .5s var(--ease,#cubic-bezier(.22,.7,.3,1));box-shadow:0 10px 30px rgba(0,0,0,.4)}
 .d-t3-stack .l1{transform:rotate(0)}.d-t3-stack .l2{transform:rotate(8deg) translate(6px,4px);opacity:.7}
 .d-t3-stack .l3{transform:rotate(-8deg) translate(-6px,4px);opacity:.45}
 .d-t3-stack .stack:hover .l2{transform:rotate(16deg) translate(20px,10px)}.d-t3-stack .stack:hover .l3{transform:rotate(-16deg) translate(-20px,10px)}`},

{id:'t3-depth',cat:'3d',name:'景深分层',en:'Depth of Field',label:'CSS',tags:['3D','景深','模糊'],
 desc:'前景清晰背景模糊，模拟摄影景深。',
 principle:'不同层用不同 blur 与 scale 区分远近。',
 html:`<div class="d-t3-depth"><div class="depth"><span class="far">FAR</span><span class="mid">MID</span><span class="near">NEAR</span></div></div>`,
 css:`.d-t3-depth .depth{width:100%;height:100%;min-height:190px;display:grid;place-items:center;position:relative;overflow:hidden}
 .d-t3-depth span{position:absolute;font-weight:800;letter-spacing:3px}
 .d-t3-depth .far{font-size:60px;color:#3c7d7033;filter:blur(6px);transform:scale(1.3)}
 .d-t3-depth .mid{font-size:40px;color:#3c7d7077;filter:blur(2px)}
 .d-t3-depth .near{font-size:22px;color:#fff;filter:none;z-index:2;background:#3c7d7044;padding:8px 18px;border-radius:8px}`}
);

/* ============================================================
   15. 滚动动效 Scroll Motion (演示为自循环模拟)
   ============================================================ */
D.push(
{id:'s-reveal',cat:'scroll',name:'滚动揭示',en:'Scroll Reveal',label:'JS',tags:['滚动','揭示'],
 desc:'元素进入视口时淡入上移，滚动页面的基础动效。',
 principle:'IntersectionObserver 检测进入视口，添加可见类触发过渡。',
 html:`<div class="d-s-reveal" id="srBox"><div><i>01</i><b>Design</b></div><div><i>02</i><b>Motion</b></div><div><i>03</i><b>Ship</b></div></div>`,
 css:`.d-s-reveal{display:flex;gap:10px;width:92%}
 .d-s-reveal div{flex:1;padding:16px 10px;border-radius:10px;background:#1a1a28;border:1px solid #ffffff12;text-align:center;
 opacity:0;transform:translateY(24px);transition:all .6s var(--ease,#cubic-bezier(.22,.7,.3,1))}
 .d-s-reveal div.in{opacity:1;transform:none}
 .d-s-reveal i{font-style:normal;font-size:9px;color:#8fd9c4;font-family:monospace}.d-s-reveal b{display:block;font-size:12px;color:#fff;margin-top:5px}`,
 js:`const items=el.querySelectorAll('#srBox > div');items.forEach((it,i)=>setTimeout(()=>it.classList.add('in'),i*180));`},

{id:'s-progress',cat:'scroll',name:'阅读进度条',en:'Scroll Progress',label:'JS',tags:['滚动','进度条'],
 desc:'页面顶部随滚动增长的阅读进度条。',
 principle:'scrollY / (scrollHeight - innerHeight) 计算百分比。',
 html:`<div class="d-s-progress"><div class="sp-track"><i class="sp-fill"></i></div><span>0%</span></div>`,
 css:`.d-s-progress{width:90%}.d-s-progress .sp-track{height:6px;border-radius:3px;background:#ffffff12;overflow:hidden}
 .d-s-progress .sp-fill{display:block;height:100%;width:0;background:linear-gradient(90deg,#3c7d70,#8fd9c4);transition:width .1s}
 .d-s-progress span{display:block;margin-top:9px;font-size:11px;color:#a0a0b5;font-variant-numeric:tabular-nums}`,
 js:`const f=el.querySelector('.sp-fill'),s=el.querySelector('span');let p=0;
 const t=setInterval(()=>{p=(p+2)%102;f.style.width=Math.min(p,100)+'%';s.textContent=Math.min(Math.floor(p),100)+'%';if(p>=101)p=0},50);`},

{id:'s-parallax',cat:'scroll',name:'视差背景',en:'Parallax Layers',label:'CSS',tags:['视差','滚动'],
 desc:'文字与背景以不同速度移动，产生纵深感。',
 principle:'背景层与前景层用不同动画速度模拟视差。',
 html:`<div class="d-s-parallax"><div class="sky"></div><div class="mid">✦ ✦ ✦</div><div class="fore">FOREGROUND</div></div>`,
 css:`.d-s-parallax{width:94%;height:150px;border-radius:13px;position:relative;overflow:hidden;background:#16211e}
 .d-s-parallax .sky{position:absolute;inset:-50%;background:radial-gradient(circle at 50% 50%,#356b6055,transparent 60%);animation:sp1 8s ease-in-out infinite alternate}
 .d-s-parallax .mid{position:absolute;inset:0;display:grid;place-items:center;font-size:30px;color:#8fd9c466;letter-spacing:20px;animation:sp2 5s ease-in-out infinite alternate}
 .d-s-parallax .fore{position:absolute;inset:0;display:grid;place-items:center;font-size:16px;font-weight:800;color:#fff;letter-spacing:3px}
 @keyframes sp1{to{transform:translateY(30px) scale(1.1)}}@keyframes sp2{to{transform:translateY(-15px)}}`},

{id:'s-snap',cat:'scroll',name:'吸附滚动',en:'Scroll Snap',label:'CSS',tags:['吸附','滑动'],
 desc:'滑动时自动吸附到每一屏，常见于全屏展示。',
 principle:'scroll-snap-type + scroll-snap-align。',
 html:`<div class="d-s-snap"><div class="snap-box"><div class="pg p1">01</div><div class="pg p2">02</div><div class="pg p3">03</div></div></div>`,
 css:`.d-s-snap{width:92%}.d-s-snap .snap-box{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;border-radius:10px;gap:0;scrollbar-width:none}
 .d-s-snap .snap-box::-webkit-scrollbar{display:none}
 .d-s-snap .pg{flex:0 0 100%;height:110px;scroll-snap-align:start;display:grid;place-items:center;font-size:30px;font-weight:800;color:#fff}
 .d-s-snap .p1{background:linear-gradient(135deg,#3c7d70,#8fd9c4)}.d-s-snap .p2{background:linear-gradient(135deg,#5fb8a3,#5a9e8c)}.d-s-snap .p3{background:linear-gradient(135deg,#6c9488,#b8cfc4)}`}
);

/* ============================================================
   16. 创意特效 Creative FX
   ============================================================ */
D.push(
{id:'fx-particles',cat:'fx',name:'粒子连线',en:'Particle Network',label:'JS',tags:['粒子','Canvas'],
 desc:'粒子自由运动并自动连线，科技感背景经典。',
 principle:'Canvas 逐帧更新坐标，距离小于阈值时画线。',
 html:`<div class="d-fx-particles"><canvas class="pc"></canvas></div>`,
 css:`.d-fx-particles{width:100%;height:100%;position:relative}.d-fx-particles canvas{width:100%;height:100%;display:block;position:absolute;inset:0}`,
 js:`const cv=el.querySelector('canvas'),ctx=cv.getContext('2d');let W,H,pts=[];
 function resize(){const r=cv.getBoundingClientRect();W=r.width;H=r.height;const d=window.devicePixelRatio||1;cv.width=W*d;cv.height=H*d;ctx.setTransform(d,0,0,d,0,0)}
 resize();for(let i=0;i<30;i++)pts.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.6,vy:(Math.random()-.5)*.6});
 (function draw(){ctx.clearRect(0,0,W,H);pts.forEach((p,a)=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
 ctx.beginPath();ctx.arc(p.x,p.y,1.8,0,7);ctx.fillStyle='#3c7d70';ctx.fill();
 for(let b=a+1;b<pts.length;b++){const q=pts[b],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<70){ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);
 ctx.strokeStyle='rgba(60,125,112,'+(.25*(1-d/70))+')';ctx.lineWidth=1;ctx.stroke()}}});requestAnimationFrame(draw)})();`},

{id:'fx-glitch-img',cat:'fx',name:'图片故障撕裂',en:'Image Glitch',label:'CSS',tags:['故障','图片'],
 desc:'图片周期性撕裂、色偏与像素拉伸。',
 principle:'多层伪元素背景图 + clip-path 抖动 + 色彩偏移。',
 html:`<div class="d-fx-glitch"><div class="gi"></div></div>`,
 css:`.d-fx-glitch .gi{width:160px;height:110px;border-radius:10px;position:relative;overflow:hidden;
 background:linear-gradient(135deg,#667eea,#764ba2,#f093fb)}
 .d-fx-glitch .gi::before,.d-fx-glitch .gi::after{content:"";position:absolute;inset:0;background:inherit}
 .d-fx-glitch .gi::before{animation:gg1 2.5s steps(2) infinite;mix-blend-mode:screen}
 .d-fx-glitch .gi::after{animation:gg2 3s steps(2) infinite;mix-blend-mode:screen}
 @keyframes gg1{0%,90%{clip-path:inset(0 0 100% 0);transform:none}92%{clip-path:inset(20% 0 60% 0);transform:translateX(-8px)}94%{clip-path:inset(70% 0 10% 0);transform:translateX(8px)}96%,100%{clip-path:inset(0 0 100% 0)}}
 @keyframes gg2{0%,85%{clip-path:inset(100% 0 0 0);transform:none;filter:hue-rotate(90deg)}88%{clip-path:inset(40% 0 45% 0);transform:translateX(10px)}92%,100%{clip-path:inset(100% 0 0 0)}}`},

{id:'fx-ascii',cat:'fx',name:'ASCII 字符雨',en:'Glyph Rain',label:'JS',tags:['ASCII','字符'],
 desc:'字符如雨滴般坠落，赛博朋克经典视觉。',
 principle:'Canvas 绘制列字符，逐帧下移并随机替换字符。',
 html:`<div class="d-fx-ascii"><canvas class="ac"></canvas></div>`,
 css:`.d-fx-ascii{width:100%;height:100%;position:relative}.d-fx-ascii canvas{position:absolute;inset:0;width:100%;height:100%}`,
 js:`const cv=el.querySelector('.ac'),ctx=cv.getContext('2d'),chars='01アイウエオカキクケコ#$%&';let W,H,cols,drops=[];
 function resize(){const r=cv.getBoundingClientRect();W=r.width;H=r.height;const d=window.devicePixelRatio||1;cv.width=W*d;cv.height=H*d;ctx.setTransform(d,0,0,d,0,0);cols=Math.floor(W/14);drops=Array(cols).fill(0).map(()=>Math.random()*-40)}
 resize();(function draw(){ctx.fillStyle='rgba(9,9,14,.12)';ctx.fillRect(0,0,W,H);ctx.font='12px monospace';
 drops.forEach((y,i)=>{ctx.fillStyle=Math.random()>.98?'#fff':'#5fb8a3';ctx.fillText(chars[Math.floor(Math.random()*chars.length)],i*14,y*14);
 if(y*14>H&&Math.random()>.975)drops[i]=0;else drops[i]+=.6});requestAnimationFrame(draw)})();`},

{id:'fx-ripple',cat:'fx',name:'水波涟漪',en:'Water Ripple',label:'CSS',tags:['涟漪','水波'],
 desc:'点击处泛起多层水波并折射背景。',
 principle:'多个同心圆 scale 放大 + 透明环 + 灰度滤镜。',
 html:`<div class="d-fx-ripple" id="ripArea"><div class="water">Click anywhere</div></div>`,
 css:`.d-fx-ripple{width:100%;height:100%;position:relative;overflow:hidden;cursor:crosshair}
 .d-fx-ripple .water{position:absolute;inset:0;display:grid;place-items:center;font-size:12px;color:#a0a0b5;background:linear-gradient(135deg,#16211e,#0b1a2e)}
 .d-fx-ripple .rw{position:absolute;border:2px solid #5fb8a388;border-radius:50%;transform:translate(-50%,-50%) scale(0);pointer-events:none;animation:wrip 1.2s ease-out forwards}
 @keyframes wrip{to{transform:translate(-50%,-50%) scale(1);opacity:0}}`,
 js:`(function(){var host=el.querySelector('.d-fx-ripple')||el;host.addEventListener('click',e=>{var r=host.getBoundingClientRect();for(var k=0;k<3;k++){
 var w=document.createElement('div');w.className='rw';var s=220+k*60;w.style.cssText='width:'+s+'px;height:'+s+'px;left:'+(e.clientX-r.left)+'px;top:'+(e.clientY-r.top)+'px;animation-delay:'+(k*.12)+'s';
 host.appendChild(w);setTimeout(function(){w.remove()},1500)}})})();`},

{id:'fx-vhs',cat:'fx',name:'VHS 复古扫描',en:'VHS Retro',label:'CSS',tags:['复古','扫描线'],
 desc:'扫描线、色彩 bleed 与抖动，还原老式录像带质感。',
 principle:'重复线性渐变做扫描线 + 色彩偏移动画。',
 html:`<div class="d-fx-vhs"><div class="vhs"><span>VHS 1994</span></div></div>`,
 css:`.d-fx-vhs .vhs{width:170px;height:110px;border-radius:8px;position:relative;overflow:hidden;display:grid;place-items:center;
 background:linear-gradient(135deg,#8fd9c4,#3c7d70,#5fb8a3);background-size:200% 200%;animation:vhsbg 4s linear infinite}
 .d-fx-vhs .vhs::after{content:"";position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(0,0,0,.25) 0 1px,transparent 1px 3px);animation:vhsline 8s linear infinite}
 .d-fx-vhs span{position:relative;z-index:2;font-family:monospace;font-size:14px;font-weight:800;color:#fff;text-shadow:2px 0 #f00,-2px 0 #0ff;letter-spacing:2px}
 @keyframes vhsbg{to{background-position:200% 0}}@keyframes vhsline{to{background-position-y:100px}}`},

{id:'fx-frost',cat:'fx',name:'霜冻融化',en:'Frost Melt',label:'CSS',tags:['霜冻','玻璃'],
 desc:'冰霜覆盖页面，悬停处融化出透明区域。',
 principle:'backdrop-filter blur + 径向 mask 跟随光标挖空。',
 html:`<div class="d-fx-frost" id="frostArea"><div class="base">Move cursor to melt</div><div class="ice"></div></div>`,
 css:`.d-fx-frost{width:100%;height:100%;position:relative;overflow:hidden;cursor:crosshair}
 .d-fx-frost .base{position:absolute;inset:0;display:grid;place-items:center;background:linear-gradient(135deg,#6c9488,#8fd9c4,#3c7d70);font-size:12px;color:#fff;font-weight:700}
 .d-fx-frost .ice{position:absolute;inset:0;background:rgba(200,224,216,.35);backdrop-filter:blur(8px);
 -webkit-mask-image:radial-gradient(circle 70px at var(--mx,50%) var(--my,50%),transparent 0,#000 100%);
 mask-image:radial-gradient(circle 70px at var(--mx,50%) var(--my,50%),transparent 0,#000 100%)}`,
 js:`el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect();el.style.setProperty('--mx',(e.clientX-r.left)+'px');el.style.setProperty('--my',(e.clientY-r.top)+'px')});`},

{id:'fx-shimmer',cat:'fx',name:'扫光效果',en:'Shimmer',label:'CSS',tags:['扫光','高光'],
 desc:'斜向光带扫过表面，常用于高级卡片与按钮。',
 principle:'伪元素线性渐变 + translateX 循环扫过。',
 html:`<div class="d-fx-shimmer"><div class="sh-card"><span>PREMIUM</span></div></div>`,
 css:`.d-fx-shimmer .sh-card{width:160px;height:100px;border-radius:12px;position:relative;overflow:hidden;display:grid;place-items:center;
 background:linear-gradient(135deg,#1c2b28,#182421);border:1px solid #3c7d7044}
 .d-fx-shimmer .sh-card::before{content:"";position:absolute;top:-50%;left:-60%;width:45%;height:200%;
 background:linear-gradient(90deg,transparent 0%,rgba(255,255,255,.1) 30%,rgba(255,255,255,.85) 50%,rgba(255,255,255,.1) 70%,transparent 100%);
 transform:rotate(25deg);animation:shim 2.4s cubic-bezier(.45,0,.55,1) infinite}
 .d-fx-shimmer span{font-size:13px;font-weight:800;letter-spacing:2px;color:#a8ddcd}
 @keyframes shim{0%{transform:translateX(0) rotate(25deg)}100%{transform:translateX(480%) rotate(25deg)}}`}
);

/* ============================================================
   17. 设计规则 Design Rules
   ============================================================ */
D.push(
{id:'r-spacing',cat:'rules',name:'间距系统',en:'Spacing Scale',label:'CSS',tags:['间距','4pt'],
 desc:'基于 4px 基准的间距阶梯，保证界面节奏统一。',
 principle:'4/8/12/16/24/32… 的倍数构成间距令牌。',
 html:`<div class="d-r-spacing"><div><span>4</span><i style="height:4px"></i></div><div><span>8</span><i style="height:8px"></i></div><div><span>12</span><i style="height:12px"></i></div><div><span>16</span><i style="height:16px"></i></div><div><span>24</span><i style="height:24px"></i></div><div><span>32</span><i style="height:32px"></i></div><div><span>48</span><i style="height:48px"></i></div></div>`,
 css:`.d-r-spacing{display:flex;align-items:flex-end;gap:9px;width:92%}
 .d-r-spacing div{display:flex;flex-direction:column;align-items:center;gap:5px;flex:1}
 .d-r-spacing span{font-size:9px;color:#66667e;font-family:monospace}
 .d-r-spacing i{width:100%;background:linear-gradient(180deg,#3c7d70,#8fd9c4);border-radius:3px}`},

{id:'r-radius',cat:'rules',name:'圆角系统',en:'Radius Scale',label:'CSS',tags:['圆角','令牌'],
 desc:'从锐利到全圆的圆角阶梯。',
 principle:'0/4/8/12/16/999px 对应不同组件类型。',
 html:`<div class="d-r-radius"><i style="border-radius:2px">2</i><i style="border-radius:6px">6</i><i style="border-radius:12px">12</i><i style="border-radius:20px">20</i><i style="border-radius:50%">∞</i></div>`,
 css:`.d-r-radius{display:flex;gap:9px}.d-r-radius i{width:54px;height:54px;display:grid;place-items:center;background:linear-gradient(135deg,#3c7d70,#8fd9c4);font-style:normal;font-size:11px;color:#fff;font-weight:700}`},

{id:'r-shadow',cat:'rules',name:'阴影层级',en:'Elevation',label:'CSS',tags:['阴影','层级'],
 desc:'六级阴影高度，模拟元素离页面的距离。',
 principle:'阴影越深越扩散，表示层级越高。',
 html:`<div class="d-r-shadow"><i style="box-shadow:0 1px 2px #0006">1</i><i style="box-shadow:0 2px 6px #0007">2</i><i style="box-shadow:0 4px 12px #0008">3</i><i style="box-shadow:0 8px 20px #0009">4</i><i style="box-shadow:0 16px 36px #000a">5</i></div>`,
 css:`.d-r-shadow{display:flex;gap:14px;align-items:center}.d-r-shadow i{width:46px;height:46px;border-radius:9px;background:#1f1f2e;display:grid;place-items:center;font-style:normal;font-size:11px;color:#a0a0b5}`},

{id:'r-zindex',cat:'rules',name:'z-index 层级规范',en:'Z-index Layers',label:'CSS',tags:['层级','z-index'],
 desc:'标准化的层级数值，避免层级混乱。',
 principle:'base=0, dropdown=100, modal=1000, toast=2000。',
 html:`<div class="d-r-zindex"><div class="layer" style="--z:1;left:10px">base 0</div><div class="layer" style="--z:2;left:40px">dropdown 100</div><div class="layer" style="--z:3;left:70px">modal 1000</div><div class="layer" style="--z:4;left:100px">toast 2000</div></div>`,
 css:`.d-r-zindex{position:relative;width:230px;height:110px}
 .d-r-zindex .layer{position:absolute;bottom:10px;width:80px;height:80px;border-radius:9px;background:linear-gradient(135deg,hsl(calc(var(--z)*60) 70% 55%),hsl(calc(var(--z)*60+40) 70% 50%));
 display:grid;place-items:center;font-size:8.5px;color:#fff;font-weight:700;text-align:center;padding:5px;z-index:var(--z)}`},

{id:'r-type-token',cat:'rules',name:'字号令牌表',en:'Type Tokens',label:'CSS',tags:['字号','令牌'],
 desc:'命名化的字号令牌，团队共用保持一致性。',
 principle:'text-xs / sm / base / lg / xl / 2xl… 语义化命名。',
 html:`<div class="d-r-type-token"><div><code>text-xs</code><span>12px</span></div><div><code>text-sm</code><span>14px</span></div><div><code>text-base</code><span>16px</span></div><div><code>text-lg</code><span>18px</span></div><div><code>text-xl</code><span>20px</span></div><div><code>text-3xl</code><span>30px</span></div></div>`,
 css:`.d-r-type-token{width:86%;display:grid;gap:7px}.d-r-type-token div{display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #ffffff0d;padding-bottom:5px}
 .d-r-type-token code{font-family:monospace;font-size:11px;color:#5fb8a3}.d-r-type-token span{font-size:10px;color:#66667e}`},

{id:'r-touch',cat:'rules',name:'触控热区',en:'Touch Targets',label:'CSS',tags:['触控','无障碍'],
 desc:'最小 44px 触控热区，保证移动端易用性。',
 principle:'视觉可以小，但可点击区域至少 44×44px。',
 html:`<div class="d-r-touch"><div class="t"><button class="small">✕</button><span>视觉 24px<br>热区 44px</span></div><div class="t"><button class="ok">✕</button><span>合规热区</span></div></div>`,
 css:`.d-r-touch{display:flex;gap:24px}.d-r-touch .t{display:flex;flex-direction:column;align-items:center;gap:8px}
 .d-r-touch button{border:1px dashed #c9707088;background:#c9707018;color:#fff;border-radius:8px;font-size:13px}
 .d-r-touch .small{width:24px;height:24px;outline:8px solid #c9707022;outline-offset:2px}
 .d-r-touch .ok{width:44px;height:44px;border-color:#5fb8a388;background:#5fb8a318}
 .d-r-touch span{font-size:9px;color:#66667e;text-align:center;line-height:1.5}`},

{id:'r-grid',cat:'rules',name:'基线网格',en:'Baseline Grid',label:'CSS',tags:['基线','网格'],
 desc:'水平基线辅助线，让文字与元素对齐到统一节奏。',
 principle:'背景用 repeating-linear-gradient 绘制基线。',
 html:`<div class="d-r-grid"><div class="bg"><h4>Aligned to baseline</h4><p>Every element snaps to the 8px grid for visual harmony.</p></div></div>`,
 css:`.d-r-grid{width:92%}.d-r-grid .bg{padding:12px 16px;border-radius:10px;background-color:#12121d;
 background-image:repeating-linear-gradient(0deg,transparent 0 7px,#3c7d7020 7px 8px)}
 .d-r-grid h4{font-size:15px;color:#fff;line-height:24px}.d-r-grid p{font-size:11px;color:#a0a0b5;line-height:24px}`}
);

/* ============================================================
   18. 图标与装饰 Icons & Decor
   ============================================================ */
D.push(
{id:'i-set',cat:'icon',name:'线性图标集',en:'Line Icons',label:'SVG',tags:['图标','SVG'],
 desc:'统一的 1.5px 线性图标，风格一致。',
 principle:'统一 viewBox、stroke-width 与圆角，保证视觉一致。',
 html:`<div class="d-i-set"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/></svg><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 9h18"/></svg><svg viewBox="0 0 24 24"><path d="M12 3l9 8h-3v9h-5v-6h-2v6H6v-9H3z"/></svg><svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 1 3 6M4 17v-5h5"/></svg><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></div>`,
 css:`.d-i-set{display:flex;gap:14px}.d-i-set svg{width:30px;height:30px;fill:none;stroke:#3c7d70;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round;transition:transform .3s,stroke .3s;cursor:pointer}
 .d-i-set svg:hover{transform:translateY(-4px);stroke:#8fd9c4}`},

{id:'i-animated',cat:'icon',name:'动画图标',en:'Animated Icons',label:'CSS',tags:['图标','动画'],
 desc:'悬停时图标产生形变动画，如太阳变月亮。',
 principle:'SVG path 的 stroke-dashoffset 与 transform 组合动画。',
 html:`<div class="d-i-animated"><div class="ic-wrap"><svg viewBox="0 0 24 24" class="sun"><circle cx="12" cy="12" r="4"/><g class="rays"><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/></g></svg></div><span>Hover</span></div>`,
 css:`.d-i-animated{display:flex;flex-direction:column;align-items:center;gap:8px}
 .d-i-animated .ic-wrap{width:64px;height:64px;border-radius:16px;background:#1a1a28;display:grid;place-items:center;border:1px solid #ffffff14;cursor:pointer}
 .d-i-animated svg{width:32px;height:32px;fill:none;stroke:#b8cfc4;stroke-width:1.8;stroke-linecap:round}
 .d-i-animated .rays{transform-origin:12px 12px;transition:transform .6s cubic-bezier(.34,1.56,.64,1)}
 .d-i-animated circle{transition:r .4s}
 .d-i-animated .ic-wrap:hover .rays{transform:rotate(90deg) scale(.7)}
 .d-i-animated .ic-wrap:hover circle{r:7;stroke:#6c9488}
 .d-i-animated span{font-size:9px;color:#66667e}`},

{id:'i-divider',cat:'icon',name:'装饰分隔线',en:'Ornament Dividers',label:'CSS',tags:['分隔线','装饰'],
 desc:'带菱形装饰的分隔线，优雅地区分内容区块。',
 principle:'伪元素画菱形 + 线性渐变线条。',
 html:`<div class="d-i-divider"><div class="dv"><span></span><i>✦</i><span></span></div><div class="dv"><span></span><i>◆</i><span></span></div></div>`,
 css:`.d-i-divider{width:88%;display:grid;gap:22px}.d-i-divider .dv{display:flex;align-items:center;gap:12px}
 .d-i-divider .dv span{flex:1;height:1px;background:linear-gradient(90deg,transparent,#3c7d7066,transparent)}
 .d-i-divider .dv i{font-style:normal;color:#3c7d70;font-size:13px}`},

{id:'i-logo',cat:'icon',name:'几何 Logo 构造',en:'Geometric Logos',label:'CSS',tags:['Logo','几何'],
 desc:'用简单几何形状构造的抽象 Logo。',
 principle:'圆形/方形/三角形通过 clip-path 与叠加组合。',
 html:`<div class="d-i-logo"><div class="lg l1"><i></i><i></i></div><div class="lg l2"><i></i><i></i><i></i></div><div class="lg l3"><i></i></div></div>`,
 css:`.d-i-logo{display:flex;gap:18px}.d-i-logo .lg{width:52px;height:52px;position:relative}
 .d-i-logo .lg i{position:absolute;display:block}
 .d-i-logo .l1 i:first-child{width:34px;height:34px;border-radius:50%;background:#3c7d70;top:0;left:0}
 .d-i-logo .l1 i:last-child{width:34px;height:34px;border-radius:50%;background:#8fd9c4;bottom:0;right:0;mix-blend-mode:screen}
 .d-i-logo .l2 i{width:0;height:0;border-left:13px solid transparent;border-right:13px solid transparent;border-bottom:24px solid #5fb8a3;top:4px;left:13px}
 .d-i-logo .l2 i:nth-child(2){border-bottom-color:#3c7d70;top:20px;left:0}
 .d-i-logo .l2 i:nth-child(3){border-bottom-color:#8fd9c4;top:20px;left:26px}
 .d-i-logo .l3 i{width:52px;height:52px;background:conic-gradient(from 45deg,#3c7d70,#8fd9c4,#6c9488,#3c7d70);clip-path:polygon(50% 0,100% 50%,50% 100%,0 50%)}`}
);

/* ===== 示例数据结束 ===== */





