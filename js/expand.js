/* ============================================================
   Design Encyclopedia Pro — 内容扩展包
   目标：为知识词条补齐一一对应的可视化示例，并扩充词条/示例总量。
   所有示例沿用「灰阶 + 浅青绿」克制配色，真实可运行。
   结构：{id,cat,name,en,label,tags,desc,principle,html,css,js?,kbs?}
   ============================================================ */
window.CATS = window.CATS || [];
window.DEMOS = window.DEMOS || [];
var EX = window.DEMOS;

/* ============================================================
   A. UX 定律概念演示（对应缺失词条）
   ============================================================ */
EX.push(
/* 美学可用性效应 */
{id:'x-aesthetic',cat:'rules',name:'美学可用性对比',en:'Aesthetic Effect',label:'交互',tags:['美学','信任','感知'],kbs:['aesthetic'],
 desc:'同样功能的两个卡片，精致版让人主观觉得更好用、更可信。拖动滑块观察感知差异。',
 principle:'美观提升容忍度与信任感，但不改变真实功能——用间距、对齐、材质细节制造品质感。',
 html:`<div class="d-aes"><div class="aes-card bad"><div class="ah">功能卡片</div><p>相同的内容与功能</p><button>确认</button></div><div class="aes-card good"><div class="ah">功能卡片</div><p>相同的内容与功能</p><button>确认</button></div></div>`,
 css:`.d-aes{display:flex;gap:14px;align-items:center}
 .aes-card{width:130px;padding:14px;border-radius:10px;background:#1a2421}
 .aes-card.bad{border:1px solid #444;background:#151917;box-shadow:none}
 .aes-card.bad .ah{font-size:13px;color:#ccc;font-weight:700}
 .aes-card.bad p{font-size:10px;color:#888;margin:8px 0 12px}
 .aes-card.bad button{font-size:10px;padding:6px 12px;border:0;background:#555;color:#fff;border-radius:2px}
 .aes-card.good{border:1px solid rgba(143,217,196,.28);background:linear-gradient(160deg,#1c2b27,#17201d);box-shadow:0 10px 30px rgba(0,0,0,.4)}
 .aes-card.good .ah{font-size:13px;color:#e8efec;font-weight:700;letter-spacing:.2px}
 .aes-card.good p{font-size:10px;color:#9fb0aa;margin:8px 0 12px;line-height:1.5}
 .aes-card.good button{font-size:10px;padding:7px 14px;border:0;background:#8fd9c4;color:#0d1512;border-radius:7px;font-weight:700}`},

/* 峰终定律 */
{id:'x-peakend',cat:'loading',name:'峰终体验曲线',en:'Peak-End Rule',label:'JS',tags:['情绪','记忆','体验'],kbs:['peakend'],
 desc:'进度流程中，开始、高峰与结束三个时刻被记住。点击重放，观察高潮与收尾的强化。',
 principle:'体验评价由峰值与终点主导——在高潮处与完成态投入最强的视觉反馈。',
 html:`<div class="d-peak"><svg width="240" height="120" viewBox="0 0 240 120"><path d="M10 100 Q60 95 100 40 T170 30 Q210 25 230 15" fill="none" stroke="#2f3f3a" stroke-width="2"/><path id="peakPath" d="M10 100 Q60 95 100 40 T170 30 Q210 25 230 15" fill="none" stroke="#8fd9c4" stroke-width="2.5" stroke-dasharray="300" stroke-dashoffset="300"/><g id="peakDots"></g></svg><button class="peak-btn">重放体验</button></div>`,
 css:`.d-peak{display:flex;flex-direction:column;align-items:center;gap:8px}
 .peak-btn{font-size:10px;padding:6px 14px;border:1px solid rgba(143,217,196,.3);background:transparent;color:#8fd9c4;border-radius:6px;cursor:pointer}
 .peak-dot{fill:#8fd9c4;transition:r .3s}`,
 js:`var p=el.querySelector('#peakPath'),g=el.querySelector('#peakDots'),b=el.querySelector('.peak-btn');
 var pts=[[10,100],[60,72],[100,40],[140,34],[170,30],[200,22],[230,15]];
 function draw(){p.style.transition='none';p.style.strokeDashoffset=300;g.innerHTML='';
  requestAnimationFrame(function(){p.style.transition='stroke-dashoffset 1.6s cubic-bezier(.4,0,.2,1)';p.style.strokeDashoffset=0;
   pts.forEach(function(pt,i){setTimeout(function(){var c=document.createElementNS('http://www.w3.org/2000/svg','circle');c.setAttribute('cx',pt[0]);c.setAttribute('cy',pt[1]);c.setAttribute('r',(i===2||i===6)?6:3);c.setAttribute('class','peak-dot');c.style.opacity=(i===2||i===6)?1:.5;g.appendChild(c);},(i/pts.length)*1600);});});}
 draw();b.onclick=draw;`},

/* 序列位置效应 */
{id:'x-serial',cat:'nav',name:'首尾记忆强化',en:'Serial Position',label:'CSS',tags:['记忆','顺序','列表'],kbs:['serial'],
 desc:'列表首尾项最易被记住。中间的导航项容易被忽略——用视觉权重补偿中间区域。',
 principle:'首因效应+近因效应——把关键信息放在两端，中间项用强调色或图标提升辨识。',
 html:`<div class="d-serial"><div class="sl-item first">首页 · 首因</div><div class="sl-item">产品</div><div class="sl-item">方案</div><div class="sl-item">团队</div><div class="sl-item">关于</div><div class="sl-item last">联系 · 近因</div></div>`,
 css:`.d-serial{display:flex;flex-direction:column;gap:4px;width:170px}
 .sl-item{font-size:11px;padding:7px 12px;border-radius:6px;color:#7f918b;background:#161e1b;display:flex;justify-content:space-between}
 .sl-item.first,.sl-item.last{background:rgba(143,217,196,.14);color:#8fd9c4;font-weight:700;border:1px solid rgba(143,217,196,.25)}
 .sl-item.last::after{content:'◉';font-size:8px}`},

/* 冯·雷斯托夫效应 */
{id:'x-vond',cat:'card',name:'隔离效应',en:'Von Restorff',label:'CSS',tags:['突出','差异','记忆'],kbs:['vond'],
 desc:'一组相似元素中，与众不同的那个最容易被记住——用单一强调色制造记忆锚点。',
 principle:'差异创造注意力锚点，主 CTA 用与周围形成对比的青绿色即可脱颖而出。',
 html:`<div class="d-vond"><div class="vd">标准</div><div class="vd">标准</div><div class="vd hot">推荐</div><div class="vd">标准</div><div class="vd">标准</div></div>`,
 css:`.d-vond{display:flex;gap:8px;align-items:center}
 .vd{width:52px;height:56px;display:grid;place-items:center;font-size:11px;border-radius:8px;background:#1b2421;color:#8b9b95;border:1px solid #2a3531}
 .vd.hot{background:#8fd9c4;color:#0d1512;font-weight:800;transform:scale(1.12);box-shadow:0 8px 24px rgba(143,217,196,.25);border:0}`},

/* 多尔蒂阈值 */
{id:'x-doherty',cat:'feedback',name:'响应速度阈值',en:'Doherty Threshold',label:'CSS',tags:['性能','响应','流畅'],kbs:['doherty'],
 desc:'系统响应控制在 400ms 内，用户才能保持专注与流畅感。对比慢/快两种反馈。',
 principle:'400ms 内给出反馈——用即时微状态（涟漪、骨架、进度）填补等待感知。',
 html:`<div class="d-doh"><div class="dh-row"><span>慢速 1.2s</span><div class="dh-track"><i class="slow"></i></div><b>分心</b></div><div class="dh-row"><span>快速 0.4s</span><div class="dh-track"><i class="fast"></i></div><b class="ok">专注</b></div></div>`,
 css:`.d-doh{display:flex;flex-direction:column;gap:14px;width:230px}
 .dh-row{display:flex;align-items:center;gap:8px;font-size:10px;color:#9fb0aa}
 .dh-row>span{width:52px}.dh-row b{width:28px;text-align:right;color:#c97070}
 .dh-row b.ok{color:#8fd9c4}
 .dh-track{flex:1;height:6px;background:#1c2622;border-radius:3px;overflow:hidden}
 .dh-track i{display:block;height:100%;border-radius:3px}
 .dh-track .slow{width:85%;background:linear-gradient(90deg,#b8cfc4,#c97070);animation:slowGrow 1.2s infinite}
 .dh-track .fast{width:30%;background:#8fd9c4;animation:fastGrow .4s infinite}
 @keyframes slowGrow{0%{width:0}100%{width:85%}}@keyframes fastGrow{0%{width:0}100%{width:30%}}`},

/* 奥卡姆剃刀 */
{id:'x-occam',cat:'form',name:'化繁为简',en:"Occam's Razor",label:'CSS',tags:['简化','必要','表单'],kbs:['occam'],
 desc:'如无必要，勿增实体。删掉冗余字段后，表单更聚焦、完成率更高。',
 principle:'每增加一个元素都要证明其必要——默认删除，只在确有必要时保留。',
 html:`<div class="d-occ"><div class="oc-card"><div class="oc-t">复杂版 · 7 字段</div><div class="oc-fld"></div><div class="oc-fld"></div><div class="oc-fld"></div><div class="oc-fld"></div><div class="oc-fld"></div><div class="oc-fld"></div><div class="oc-fld"></div></div><div class="oc-arrow">→</div><div class="oc-card hi"><div class="oc-t">精简版 · 2 字段</div><div class="oc-fld"></div><div class="oc-fld"></div></div></div>`,
 css:`.d-occ{display:flex;align-items:center;gap:14px}
 .oc-card{width:110px;padding:12px;border:1px solid #2a3531;border-radius:9px;background:#161e1b}
 .oc-card.hi{border-color:rgba(143,217,196,.35);background:#182622}
 .oc-t{font-size:10px;color:#8b9b95;margin-bottom:10px}.oc-card.hi .oc-t{color:#8fd9c4}
 .oc-fld{height:12px;background:#232e2a;border-radius:3px;margin-bottom:6px}
 .oc-arrow{color:#5fb8a3;font-size:18px}`},

/* 帕累托法则 */
{id:'x-pareto',cat:'dataviz',name:'二八分布',en:'Pareto Principle',label:'CSS',tags:['80/20','聚焦','图表'],kbs:['pareto'],
 desc:'80% 的结果来自 20% 的成因。柱状图显示少数关键功能贡献了大部分价值。',
 principle:'识别关键少数——优先打磨贡献最大的 20% 功能，而非平均用力。',
 html:`<div class="d-pare"><div class="pr-bars"><i style="--h:88%"></i><i style="--h:16%"></i><i style="--h:11%"></i><i style="--h:8%"></i><i style="--h:6%"></i><i style="--h:4%"></i><i style="--h:3%"></i></div><div class="pr-note">前 20% 功能 → 88% 价值</div></div>`,
 css:`.d-pare{display:flex;flex-direction:column;align-items:center;gap:8px;width:200px}
 .pr-bars{display:flex;align-items:flex-end;gap:6px;height:100px;width:100%}
 .pr-bars i{flex:1;height:var(--h);background:#2f3f3a;border-radius:3px 3px 0 0;position:relative}
 .pr-bars i:first-child{background:#8fd9c4}
 .pr-note{font-size:10px;color:#8fd9c4}`},

/* 泰斯勒定律 */
{id:'x-tesler',cat:'micro',name:'复杂度守恒',en:"Tesler's Law",label:'JS',tags:['复杂度','权衡','交互'],kbs:['tesler'],
 desc:'系统复杂度守恒——拖动滑块，减少界面复杂度必然转移到用户身上。找到平衡点。',
 principle:'复杂度不可消除只能转移——把复杂度放在系统侧（自动填充）而非用户侧。',
 html:`<div class="d-tes"><div class="ts-labels"><span>界面简单</span><span>用户负担</span></div><input type="range" min="0" max="100" value="30" class="ts-range"><div class="ts-bars"><div class="ts-b sys"><i></i><span>系统</span></div><div class="ts-b usr"><i></i><span>用户</span></div></div></div>`,
 css:`.d-tes{width:220px}.ts-labels{display:flex;justify-content:space-between;font-size:9px;color:#7f918b;margin-bottom:6px}
 .ts-range{width:100%;accent-color:#8fd9c4}
 .ts-bars{display:flex;flex-direction:column;gap:8px;margin-top:12px}
 .ts-b{display:flex;align-items:center;gap:8px;font-size:10px;color:#9fb0aa}
 .ts-b i{height:8px;background:#5fb8a3;border-radius:4px;transition:width .2s}
 .ts-b.usr i{background:#c9a86a}
 .ts-b span{width:28px}`,
 js:`var r=el.querySelector('.ts-range'),si=el.querySelectorAll('.ts-b i');
 function upd(){var v=+r.value;si[0].style.width=(100-v)+'%';si[1].style.width=v+'%';}
 r.oninput=upd;upd();`},

/* 波斯特尔定律 */
{id:'x-postel',cat:'form',name:'宽容输入',en:"Postel's Law",label:'JS',tags:['容错','输入','格式化'],kbs:['postel'],
 desc:'发送时保守，接收时宽容——输入各种格式的电话号码，系统自动规范化。',
 principle:'对用户输入宽容——自动去除空格、补全省略，减少用户的精确性负担。',
 html:`<div class="d-post"><input class="po-in" placeholder="输入电话：138 0013 8000 或 13800138000"><div class="po-out">规范化结果：<b>—</b></div></div>`,
 css:`.d-post{width:240px;display:flex;flex-direction:column;gap:10px}
 .po-in{padding:10px 12px;background:#161e1b;border:1px solid #2f3f3a;border-radius:7px;color:#e8efec;font-size:12px;outline:none}
 .po-in:focus{border-color:#8fd9c4}
 .po-out{font-size:10px;color:#7f918b}.po-out b{color:#8fd9c4;font-family:monospace}`,
 js:`var i=el.querySelector('.po-in'),o=el.querySelector('.po-out b');
 i.oninput=function(){var d=this.value.replace(/\\D/g,'').slice(0,11);o.textContent=d.replace(/(\\d{3})(\\d{4})(\\d{4})/,'$1 $2 $3')||'—';};`},

/* 帕金森定律 */
{id:'x-parkinson',cat:'loading',name:'时间膨胀',en:"Parkinson's Law",label:'JS',tags:['时间','效率','限制'],kbs:['parkinson'],
 desc:'工作会膨胀以填满所有可用时间。给同一任务设定不同时限，进度自动适配。',
 principle:'设定紧迫而合理的时限——用倒计时、截止提示对抗时间膨胀，提升效率。',
 html:`<div class="d-park"><div class="pk-row"><span>给 10 分钟</span><div class="pk-t"><i></i></div></div><div class="pk-row"><span>给 2 小时</span><div class="pk-t"><i class="long"></i></div></div><button class="pk-btn">切换时限</button></div>`,
 css:`.d-park{width:220px;display:flex;flex-direction:column;gap:9px}
 .pk-row{display:flex;align-items:center;gap:8px;font-size:10px;color:#9fb0aa}.pk-row span{width:56px}
 .pk-t{flex:1;height:7px;background:#1c2622;border-radius:4px;overflow:hidden}
 .pk-t i{display:block;height:100%;background:#8fd9c4;transition:width .5s}
 .pk-btn{font-size:9px;padding:5px 10px;background:transparent;border:1px solid rgba(143,217,196,.3);color:#8fd9c4;border-radius:5px;cursor:pointer;align-self:flex-start}`,
 js:`var btn=el.querySelector('.pk-btn'),bars=el.querySelectorAll('.pk-t i'),flip=false;
 btn.onclick=function(){flip=!flip;bars[0].style.width=flip?'95%':'35%';bars[1].style.width=flip?'40%':'90%';};
 bars[0].style.width='35%';bars[1].style.width='90%';`},

/* 福格行为模型 */
{id:'x-fogg',cat:'rules',name:'行为三角',en:"Fogg Model",label:'CSS',tags:['动机','能力','触发'],kbs:['fogg'],
 desc:'行为 = 动机 × 能力 × 触发。三者同时满足，行动才会发生。缺一不可。',
 principle:'行为发生需动机、能力、触发三要素交汇——降低能力门槛比提升动机更有效。',
 html:`<div class="d-fogg"><div class="fg-node m">动机</div><div class="fg-node c">能力</div><div class="fg-node t">触发</div><div class="fg-core">行为</div><div class="fg-eq">B = M · A · T</div></div>`,
 css:`.d-fogg{position:relative;width:200px;height:140px;display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:8px}
 .fg-node{font-size:10px;padding:8px 12px;border-radius:20px;background:#1b2622;color:#9fb0aa;border:1px solid #2f3f3a}
 .fg-node.c{color:#8fd9c4;border-color:rgba(143,217,196,.4)}
 .fg-core{font-size:13px;font-weight:800;color:#8fd9c4;position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);background:#0e1613;padding:8px 14px;border-radius:50%;border:1px solid #8fd9c4}
 .fg-eq{position:absolute;bottom:6px;font-family:monospace;font-size:10px;color:#5fb8a3}`},

/* 认知负荷 */
{id:'x-cognitive',cat:'layout',name:'分组降负荷',en:'Cognitive Load',label:'CSS',tags:['认知','分组','信息'],kbs:['cognitive'],
 desc:'同样 6 项信息：无序排列 vs 分组归类。后者显著降低工作记忆负担。',
 principle:'通过分组、层级与留白降低外在认知负荷——让结构替用户记忆。',
 html:`<div class="d-cog"><div class="cg-col"><div class="cg-t">分散</div><span>姓名</span><span>城市</span><span>电话</span><span>年龄</span><span>职业</span><span>邮箱</span></div><div class="cg-arrow">→</div><div class="cg-col hi"><div class="cg-t">分组</div><div class="cg-g"><b>基本信息</b><span>姓名 · 年龄 · 职业</span></div><div class="cg-g"><b>联系方式</b><span>电话 · 邮箱 · 城市</span></div></div></div>`,
 css:`.d-cog{display:flex;align-items:center;gap:12px}
 .cg-col{width:110px;font-size:9px;color:#7f918b;display:flex;flex-direction:column;gap:4px}
 .cg-t{font-size:10px;color:#8b9b95;margin-bottom:4px}.cg-col.hi .cg-t{color:#8fd9c4}
 .cg-col span{padding:4px 6px;background:#161e1b;border-radius:3px}
 .cg-arrow{color:#5fb8a3}.cg-g{padding:7px;background:#182622;border:1px solid rgba(143,217,196,.2);border-radius:5px}
 .cg-g b{display:block;color:#8fd9c4;margin-bottom:3px}.cg-g span{background:none;padding:0;line-height:1.5}`},

/* 组块化 */
{id:'x-chunking',cat:'font',name:'数字组块',en:'Chunking',label:'CSS',tags:['记忆','分组','数字'],kbs:['chunking'],
 desc:'连续数字难以记忆，分段组块后更易读取——这是米勒定律的直接应用。',
 principle:'把长串信息切成 3-4 位一组——号码、卡号、验证码都用空格或连字符分隔。',
 html:`<div class="d-chunk"><div class="ch-row"><span>裸数字</span><b class="raw">492912345678</b></div><div class="ch-row"><span>组块化</span><b class="ok">4929 1234 5678</b></div></div>`,
 css:`.d-chunk{width:240px;display:flex;flex-direction:column;gap:16px}
 .ch-row{display:flex;align-items:center;gap:14px;font-size:10px;color:#7f918b}
 .ch-row b{font-family:monospace;font-size:15px;letter-spacing:1px;color:#8b9b95}
 .ch-row b.ok{color:#8fd9c4;letter-spacing:2px}`},

/* 心智模型 */
{id:'x-mental',cat:'icon',name:'惯例图标',en:'Mental Model',label:'CSS',tags:['惯例','图标','预期'],kbs:['mental'],
 desc:'遵循用户已有的心智模型——熟悉的图标无需学习就能理解，创新图标需要额外教育成本。',
 principle:'沿用通用隐喻（放大镜=搜索、齿轮=设置）——符合预期的设计降低学习成本。',
 html:`<div class="d-mental"><div class="mn"><svg viewBox="0 0 24 24" width="20" height="20"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 16l5 5" stroke="currentColor" stroke-width="2"/></svg><span>搜索</span><i>熟悉</i></div><div class="mn odd"><svg viewBox="0 0 24 24" width="20" height="20"><path d="M4 12l8-8 8 8-8 8z" fill="none" stroke="currentColor" stroke-width="2"/></svg><span>搜索</span><i>陌生</i></div></div>`,
 css:`.d-mental{display:flex;gap:18px}
 .mn{display:flex;flex-direction:column;align-items:center;gap:6px;color:#8fd9c4;font-size:10px}
 .mn span{color:#c3d0cb}.mn i{font-style:normal;font-size:8px;color:#5fb8a3}
 .mn.odd{color:#7f918b}.mn.odd i{color:#9a8a6a}`},

/* 选择性注意 */
{id:'x-selective',cat:'fx',name:'注意捕获',en:'Selective Attention',label:'JS',tags:['注意','视觉搜索','突出'],kbs:['selective'],
 desc:'人会选择性地过滤信息。点击"开始"后，在干扰项中快速定位目标——突兀的颜色会捕获注意。',
 principle:'用运动与对比捕获选择性注意——关键变化要足够显著才能突破用户的注意力过滤。',
 html:`<div class="d-sel"><div class="se-grid" id="seGrid"></div><button class="se-btn">开始测试</button></div>`,
 css:`.d-sel{display:flex;flex-direction:column;align-items:center;gap:8px}
 .se-grid{display:grid;grid-template-columns:repeat(6,1fr);gap:4px;width:150px}
 .se-grid i{width:20px;height:20px;background:#24302b;border-radius:3px;transition:background .2s}
 .se-grid i.target{background:#8fd9c4}
 .se-btn{font-size:9px;padding:5px 12px;background:transparent;border:1px solid rgba(143,217,196,.3);color:#8fd9c4;border-radius:5px;cursor:pointer}`,
 js:`var g=el.querySelector('#seGrid'),b=el.querySelector('.se-btn');
 function build(target){g.innerHTML='';for(var i=0;i<24;i++){var x=document.createElement('i');if(i===target)x.className='target';g.appendChild(x);}}
 build(7);b.onclick=function(){var t=Math.floor(Math.random()*24);build(t);};`}

);
/* ============================================================
   B. 格式塔原理 + 字体术语 + 色彩术语（对应缺失词条）
   ============================================================ */
EX.push(
/* 图形-背景 */
{id:'x-gfig',cat:'fx',name:'正负形',en:'Figure-Ground',label:'JS',tags:['格式塔','正负形','感知'],kbs:['g-fig'],
 desc:'视觉系统自动区分主体（图）与背景（底）。点击切换，观察同一图形的双关解读。',
 principle:'明确图底关系——主体与背景要有足够对比，避免模棱两可的视觉歧义。',
 html:`<div class="d-gfig"><svg width="150" height="130" viewBox="0 0 150 130"><rect id="fgBg" width="150" height="130" fill="#1b2622"/><path id="fgShape" d="M75 15 C40 15 20 40 20 65 C20 90 40 115 75 115 C50 100 45 80 45 65 C45 50 50 30 75 15Z M75 15 C110 15 130 40 130 65 C130 90 110 115 75 115 C100 100 105 80 105 65 C105 50 100 30 75 15Z" fill="#8fd9c4"/></svg><button class="fg-btn">切换图底</button></div>`,
 css:`.d-gfig{display:flex;flex-direction:column;align-items:center;gap:6px}
 .fg-btn{font-size:9px;padding:5px 12px;background:transparent;border:1px solid rgba(143,217,196,.3);color:#8fd9c4;border-radius:5px;cursor:pointer}`,
 js:`var flipped=false,sh=el.querySelector('#fgShape'),bg=el.querySelector('#fgBg'),b=el.querySelector('.fg-btn');
 b.onclick=function(){flipped=!flipped;sh.setAttribute('fill',flipped?'#1b2622':'#8fd9c4');bg.setAttribute('fill',flipped?'#8fd9c4':'#1b2622');};`},

/* 简洁性原则 */
{id:'x-pragnanz',cat:'icon',name:'完形简化',en:'Prägnanz',label:'CSS',tags:['格式塔','简洁','完形'],kbs:['g-pragnanz'],
 desc:'人倾向于把复杂图形简化为最美、最稳定的形式。同样是圆，完整圆比破碎圆更易识别。',
 principle:'追求简洁完形——用户会自动"脑补"不完整信息，设计应顺应这种简化倾向。',
 html:`<div class="d-prag"><div class="pg-item"><div class="pg-ring full"></div><span>完整</span></div><div class="pg-item"><div class="pg-ring broken"></div><span>破碎</span></div><div class="pg-item"><div class="pg-ring wobble"></div><span>规整</span></div></div>`,
 css:`.d-prag{display:flex;gap:26px}
 .pg-item{display:flex;flex-direction:column;align-items:center;gap:8px;font-size:10px;color:#7f918b}
 .pg-ring{width:52px;height:52px;border-radius:50%;border:4px solid #8fd9c4}
 .pg-ring.broken{border-color:#8fd9c4 #8fd9c4 #2f3f3a #2f3f3a;transform:rotate(30deg)}
 .pg-ring.wobble{border-radius:48% 52% 45% 55%;opacity:.75}`},

/* 共同区域 */
{id:'x-gregion',cat:'layout',name:'共同区域',en:'Common Region',label:'CSS',tags:['格式塔','分组','区域'],kbs:['g-region'],
 desc:'处在同一封闭区域内的元素被视为一组。用容器边界替代物理距离来分组。',
 principle:'用共同的背景框/卡片边界明确分组——比单纯靠近更强烈的归属信号。',
 html:`<div class="d-gregion"><div class="gr-group"><span>A1</span><span>A2</span><span>A3</span></div><div class="gr-group"><span>B1</span><span>B2</span><span>B3</span></div></div>`,
 css:`.d-gregion{display:flex;gap:14px}
 .gr-group{display:flex;gap:6px;padding:12px;background:#182622;border:1px solid rgba(143,217,196,.25);border-radius:9px}
 .gr-group:last-child{border-color:rgba(143,217,196,.12);background:#161e1b}
 .gr-group span{width:26px;height:26px;display:grid;place-items:center;font-size:9px;border-radius:5px;background:#23302b;color:#8fd9c4}`},

/* 共同命运 */
{id:'x-gfate',cat:'easing',name:'共同命运',en:'Common Fate',label:'JS',tags:['格式塔','同步运动','分组'],kbs:['g-fate'],
 desc:'朝同一方向运动的元素被感知为一组。同步摆动的点被视为一个整体。',
 principle:'用同步运动表达关联——列表项一起入场，让用户感知它们属于同一组。',
 html:`<div class="d-gfate"><div class="gf-dots" id="gfDots"></div><button class="gf-btn">同步摆动</button></div>`,
 css:`.d-gfate{display:flex;flex-direction:column;align-items:center;gap:12px}
 .gf-dots{display:flex;gap:10px}
 .gf-dots i{width:12px;height:12px;border-radius:50%;background:#8fd9c4;transition:transform .4s}
 .gf-btn{font-size:9px;padding:5px 12px;background:transparent;border:1px solid rgba(143,217,196,.3);color:#8fd9c4;border-radius:5px;cursor:pointer}`,
 js:`var dots=el.querySelectorAll('#gfDots i'),b=el.querySelector('.gf-btn'),up=false;
 for(var i=0;i<8;i++){var d=document.createElement('i');el.querySelector('#gfDots').appendChild(d);}
 dots=el.querySelectorAll('#gfDots i');
 b.onclick=function(){up=!up;dots.forEach(function(d,i){d.style.transform='translateY('+(up?-18:0)+'px)';});};`},

/* 对称与秩序 */
{id:'x-gsym',cat:'layout',name:'对称秩序',en:'Symmetry & Order',label:'CSS',tags:['格式塔','对称','平衡'],kbs:['g-sym'],
 desc:'对称结构传达稳定、正式与秩序感。中轴对称布局常用于仪表盘与官网首页。',
 principle:'对称带来稳定与庄重——需要活泼破局时，用轻微不对称制造张力。',
 html:`<div class="d-gsym"><div class="gs-row"><i></i><i></i><i></i></div><div class="gs-row mid"><i></i><i class="core"></i><i></i></div><div class="gs-row"><i></i><i></i><i></i></div></div>`,
 css:`.d-gsym{display:flex;flex-direction:column;gap:6px;align-items:center}
 .gs-row{display:flex;gap:6px}.gs-row i{width:22px;height:22px;border-radius:4px;background:#24302b}
 .gs-row.mid i.core{background:#8fd9c4;box-shadow:0 0 20px rgba(143,217,196,.3)}`},

/* 字偶距 */
{id:'x-kerning',cat:'font',name:'字偶距对比',en:'Kerning',label:'CSS',tags:['字体','字偶距','排版'],kbs:['t-kerning'],
 desc:'AV 这类字母组合需要收紧字偶距，否则中间会出现难看的空隙。上排默认，下排已调整。',
 principle:'字偶距调整特定字母对的间距——大写标题与 Logo 尤其需要手动优化 kerning。',
 html:`<div class="d-kern"><div class="kn-row">AVATAR WAVE</div><div class="kn-row tight">AVATAR WAVE</div><div class="kn-note">font-kerning: normal ↔ none</div></div>`,
 css:`.d-kern{display:flex;flex-direction:column;gap:10px}
 .kn-row{font-family:Georgia,serif;font-size:30px;font-weight:700;color:#8b9b95;letter-spacing:2px}
 .kn-row.tight{color:#8fd9c4;letter-spacing:-1px;font-kerning:normal}
 .kn-note{font-family:monospace;font-size:9px;color:#5fb8a3}`},

/* 展示字体 */
{id:'x-display',cat:'font',name:'展示字体',en:'Display Type',label:'CSS',tags:['字体','标题','展示'],kbs:['t-display'],
 desc:'展示字体为标题而生——高对比、强个性，用于短文本吸睛，不适合正文长文。',
 principle:'展示字体放大到 48px 以上才显张力——用它制造第一印象，正文另选中性字体。',
 html:`<div class="d-disp"><div class="dp-word">ELEGANCE</div><div class="dp-sub">Display type makes the statement</div></div>`,
 css:`.d-disp{text-align:center}.dp-word{font-family:Georgia,serif;font-size:44px;font-weight:700;letter-spacing:-2px;color:#e8efec;line-height:1}
 .dp-sub{font-family:monospace;font-size:9px;letter-spacing:3px;color:#5fb8a3;margin-top:8px}`},

/* 字面与字重对比 */
{id:'x-tcontrast',cat:'font',name:'字重对比',en:'Type Contrast',label:'CSS',tags:['字体','字重','层级'],kbs:['t-contrast'],
 desc:'同一行内混用极细与极粗字重，制造强烈对比与节奏感——编辑设计的常用手法。',
 principle:'字重对比建立视觉层级——粗细差异越大，主次越分明，但需保持克制不滥用。',
 html:`<div class="d-tcon"><span class="thin">LIGHT</span><span class="bold">BOLD</span><span class="thin">THIN</span></div>`,
 css:`.d-tcon{display:flex;align-items:baseline;gap:8px;font-size:26px}
 .d-tcon .thin{font-weight:200;color:#7f918b}
 .d-tcon .bold{font-weight:900;color:#8fd9c4}`},

/* 连字 */
{id:'x-ligature',cat:'font',name:'连字效果',en:'Ligatures',label:'CSS',tags:['字体','连字','排印'],kbs:['t-ligature'],
 desc:'fi、ffi 等字母组合通过连字合并成一个字形，避免冲突并提升阅读流畅度。',
 principle:'启用 font-variant-ligatures——优质排印会合并特定字母对，让文字更顺滑。',
 html:`<div class="d-lig"><div class="lg-on">office fine flight</div><div class="lg-off">office fine flight</div></div>`,
 css:`.d-lig{display:flex;flex-direction:column;gap:8px;font-family:Georgia,serif;font-size:22px}
 .lg-on{color:#8fd9c4;font-variant-ligatures:common-ligatures}
 .lg-off{color:#6b7d77;font-variant-ligatures:none;text-decoration:line-through;text-decoration-color:#3a4a45}`},

/* em 与 rem */
{id:'x-em',cat:'font',name:'em / rem 嵌套',en:'em vs rem',label:'CSS',tags:['字体','单位','响应式'],kbs:['t-em'],
 desc:'em 相对父元素，rem 相对根元素。嵌套容器中，em 会逐层放大，rem 保持稳定。',
 principle:'rem 用于全局尺寸保证一致性，em 用于组件内部实现相对缩放。',
 html:`<div class="d-em"><div class="em-parent">父级 16px · em 逐层放大<div class="em-child">子级 em<div class="em-child">孙级 em</div></div></div><div class="em-rem">rem 始终稳定</div></div>`,
 css:`.d-em{font-size:11px;color:#8b9b95;width:210px}
 .em-child{font-size:1.3em;color:#a8ddcd;margin-left:8px}
 .em-rem{font-size:.85rem;color:#8fd9c4;margin-top:8px;padding-top:8px;border-top:1px solid #2f3f3a}`},

/* 单色配色 */
{id:'x-mono',cat:'color',name:'单色阶',en:'Monochromatic',label:'CSS',tags:['配色','单色','明度'],kbs:['col-mono'],
 desc:'只用一个色相，通过明度与饱和度变化构建层次——最安全、最统一的配色方案。',
 principle:'单色配色靠明度差建立层级——适合强调品牌色，但需注意对比度别让文字看不清。',
 html:`<div class="d-mono"><i style="--l:22%"></i><i style="--l:38%"></i><i style="--l:55%"></i><i style="--l:72%"></i><i style="--l:88%"></i></div>`,
 css:`.d-mono{display:flex;gap:0;border-radius:8px;overflow:hidden;width:230px}
 .d-mono i{flex:1;height:80px;background:hsl(163 40% var(--l))}`},

/* 60-30-10 */
{id:'x-603010',cat:'color',name:'60-30-10 法则',en:'60-30-10 Rule',label:'CSS',tags:['配色','比例','平衡'],kbs:['col-603010'],
 desc:'60% 主色 + 30% 辅助色 + 10% 强调色——经典配色比例，层次分明又有焦点。',
 principle:'主色定基调、辅助色丰富、强调色点睛——严格控制比例避免色彩平均用力。',
 html:`<div class="d-603"><div class="sx main"><b>60%</b><span>主色</span></div><div class="sx sub"><b>30%</b><span>辅助</span></div><div class="sx acc"><b>10%</b><span>强调</span></div></div>`,
 css:`.d-603{display:flex;width:240px;height:80px;border-radius:8px;overflow:hidden}
 .sx{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px}
 .sx b{font-size:16px}.sx span{font-size:9px}
 .sx.main{flex:6;background:#182622;color:#9fb0aa}
 .sx.sub{flex:3;background:#3c7d70;color:#e8efec}
 .sx.acc{flex:1;background:#8fd9c4;color:#0d1512}`},

/* 中性色 */
{id:'x-neutral',cat:'color',name:'中性灰阶',en:'Neutral Colors',label:'CSS',tags:['配色','灰色','基底'],kbs:['col-neutral'],
 desc:'黑、白、以及不同明度的灰——中性色构成界面基底，让强调色有发挥空间。',
 principle:'中性色占界面 80% 以上——它们是舞台，彩色是演员，别让舞台喧宾夺主。',
 html:`<div class="d-neu"><i style="--c:#f2f4f3"></i><i style="--c:#d8ddda"></i><i style="--c:#a8b0ad"></i><i style="--c:#6b7572"></i><i style="--c:#3a4a45"></i><i style="--c:#1a2421"></i><i style="--c:#0e1613"></i></div>`,
 css:`.d-neu{display:flex;border-radius:8px;overflow:hidden;width:240px}
 .d-neu i{flex:1;height:60px;background:var(--c)}`},

/* 首屏 */
{id:'x-above',cat:'layout',name:'首屏原则',en:'Above the Fold',label:'JS',tags:['布局','首屏','价值主张'],kbs:['l-above'],
 desc:'首屏必须传达核心价值主张。点击滚动，对比"有价值"与"被浪费"的两种首屏。',
 principle:'首屏是黄金广告位——标题、价值主张与核心 CTA 必须在无滚动时全部可见。',
 html:`<div class="d-above"><div class="af-screen"><div class="af-nav">LOGO　导航</div><div class="af-hero"><h4 id="afTitle">让设计更有价值</h4><p>一句话讲清你是谁、能带来什么</p><button>开始使用</button></div></div><button class="af-btn">切换版本</button></div>`,
 css:`.d-above{display:flex;flex-direction:column;align-items:center;gap:6px}
 .af-screen{width:220px;border:1px solid #2f3f3a;border-radius:8px;overflow:hidden;background:#18181b}
 .af-nav{font-size:8px;color:#5fb8a3;padding:8px 12px;border-bottom:1px solid #232e2a}
 .af-hero{padding:16px 12px;text-align:center}.af-hero h4{font-size:13px;color:#e8efec;margin:0 0 6px}
 .af-hero p{font-size:9px;color:#7f918b;margin:0 0 10px}
 .af-hero button{font-size:9px;padding:5px 12px;background:#8fd9c4;color:#0d1512;border:0;border-radius:5px;font-weight:700}
 .af-btn{font-size:9px;padding:4px 10px;background:transparent;border:1px solid rgba(143,217,196,.3);color:#8fd9c4;border-radius:5px;cursor:pointer}`,
 js:`var bad=false,t=el.querySelector('#afTitle'),p=el.querySelector('.af-hero p'),b=el.querySelector('.af-btn');
 b.onclick=function(){bad=!bad;t.textContent=bad?'欢迎来到我们的网站': '让设计更有价值';p.textContent=bad?'这里是一些装饰性的横幅内容':'一句话讲清你是谁、能带来什么';};`}

);
/* ============================================================
   C. 动效原理 + 无障碍 + 设计系统（对应缺失词条）
   ============================================================ */
EX.push(
/* 惯性/动量 */
{id:'x-momentum',cat:'easing',name:'惯性滑动',en:'Momentum',label:'JS',tags:['动效','惯性','物理'],kbs:['m-momentum'],
 desc:'拖拽卡片松手后带惯性继续滑动并缓停——物理感让交互更真实自然。',
 principle:'用速度衰减模型（v *= friction）模拟动量——真实世界的运动都有惯性。',
 html:`<div class="d-mom"><div class="mo-track" id="moTrack"><div class="mo-card">拖拽我 →</div></div><div class="mo-hint">按住拖动，松手看惯性</div></div>`,
 css:`.d-mom{width:230px;display:flex;flex-direction:column;gap:6px}
 .mo-track{height:60px;background:#18181b;border:1px solid #232e2a;border-radius:8px;position:relative;overflow:hidden}
 .mo-card{position:absolute;left:10px;top:14px;width:90px;height:32px;display:grid;place-items:center;font-size:10px;color:#0d1512;background:#8fd9c4;border-radius:6px;cursor:grab;user-select:none}
 .mo-card:active{cursor:grabbing}
 .mo-hint{font-size:9px;color:#5fb8a3}`,
 js:`var card=el.querySelector('.mo-card'),track=el.querySelector('#moTrack');
 var x=10,v=0,drag=false,lastX=0,raf;
 card.onpointerdown=function(e){drag=true;lastX=e.clientX;card.setPointerCapture(e.pointerId);cancelAnimationFrame(raf);};
 card.onpointermove=function(e){if(!drag)return;var d=e.clientX-lastX;x+=d;v=d;lastX=e.clientX;card.style.left=x+'px';};
 card.onpointerup=function(){drag=false;(function step(){v*=.94;x+=v;var max=track.clientWidth-90,min=0;if(x>max){x=max;v=0}if(x<min){x=min;v=0}card.style.left=x+'px';if(Math.abs(v)>.2)raf=requestAnimationFrame(step);})();};`},

/* 内容优先动效 */
{id:'x-contentfirst',cat:'scroll',name:'内容优先',en:'Content First',label:'JS',tags:['动效','内容','加载'],kbs:['m-contentfirst'],
 desc:'先呈现文字内容，装饰与图像随后淡入——让用户第一时间获取信息，而非等待装饰。',
 principle:'信息优先于装饰——核心内容立即出现，视觉修饰渐进加载，降低感知等待。',
 html:`<div class="d-cf"><div class="cf-card"><div class="cf-text">重要的内容先到达</div><div class="cf-deco" id="cfDeco"></div></div><button class="cf-btn">重放</button></div>`,
 css:`.d-cf{display:flex;flex-direction:column;align-items:center;gap:8px}
 .cf-card{width:210px;padding:16px;background:#161e1b;border:1px solid #2f3f3a;border-radius:8px}
 .cf-text{font-size:14px;font-weight:700;color:#e8efec}
 .cf-deco{height:6px;background:#8fd9c4;border-radius:3px;margin-top:10px;transform:scaleX(0);transform-origin:left;transition:transform .6s .15s}
 .cf-btn{font-size:9px;padding:4px 10px;background:transparent;border:1px solid rgba(143,217,196,.3);color:#8fd9c4;border-radius:5px;cursor:pointer}`,
 js:`var d=el.querySelector('#cfDeco'),b=el.querySelector('.cf-btn');
 function play(){d.style.transition='none';d.style.transform='scaleX(0)';requestAnimationFrame(function(){d.style.transition='transform .6s .15s';d.style.transform='scaleX(1)';});}
 play();b.onclick=play;`},

/* 单一 rAF 时钟 */
{id:'x-raf',cat:'easing',name:'统一时钟',en:'Single rAF',label:'JS',tags:['动效','性能','rAF'],kbs:['m-raf'],
 desc:'多个动画共用一条 requestAnimationFrame 时间轴，而非各自 setInterval——同步且省电。',
 principle:'用单一 rAF 循环驱动所有动画——避免多个定时器造成的抖动与性能浪费。',
 html:`<div class="d-raf"><div class="rf-dots"><i></i><i></i><i></i><i></i><i></i></div><div class="rf-clock">一条 rAF 时间轴 · 5 个动画同步</div></div>`,
 css:`.d-raf{display:flex;flex-direction:column;align-items:center;gap:12px}
 .rf-dots{display:flex;gap:10px}
 .rf-dots i{width:14px;height:14px;border-radius:50%;background:#8fd9c4}
 .rf-clock{font-size:9px;color:#5fb8a3;font-family:monospace}`,
 js:`var dots=el.querySelectorAll('.rf-dots i'),start=performance.now();
 for(var i=0;i<5;i++){var d=document.createElement('i');el.querySelector('.rf-dots').appendChild(d);}
 dots=el.querySelectorAll('.rf-dots i');
 (function loop(ts){dots.forEach(function(d,i){var p=(ts-start)/1000+i*.2;d.style.transform='translateY('+Math.sin(p*2)*10+'px)';d.style.opacity=.5+.5*Math.sin(p*2);});requestAnimationFrame(loop);})(performance.now());`},

/* 减少动态偏好 */
{id:'x-reduce',cat:'easing',name:'减少动态',en:'Reduced Motion',label:'JS',tags:['无障碍','动效','偏好'],kbs:['m-reduce'],
 desc:'尊重 prefers-reduced-motion 偏好——为敏感用户提供静态替代，避免眩晕。',
 principle:'检测系统减少动态偏好并降级——可访问性要求动效可被关闭。',
 html:`<div class="d-red"><div class="rd-ball" id="rdBall">●</div><div class="rd-status" id="rdStatus">检测中…</div><button class="rd-btn">切换偏好模拟</button></div>`,
 css:`.d-red{display:flex;flex-direction:column;align-items:center;gap:10px}
 .rd-ball{font-size:26px;color:#8fd9c4;animation:rdBounce 1.2s infinite}
 @keyframes rdBounce{0%,100%{transform:translateY(0)}50%{transform:translateY(-24px)}}
 .rd-status{font-size:10px;color:#9fb0aa;font-family:monospace}
 .rd-btn{font-size:9px;padding:5px 10px;background:transparent;border:1px solid rgba(143,217,196,.3);color:#8fd9c4;border-radius:5px;cursor:pointer}`,
 js:`var ball=el.querySelector('#rdBall'),st=el.querySelector('#rdStatus'),b=el.querySelector('.rd-btn'),reduced=false;
 function apply(){ball.style.animation=reduced?'none':'rdBounce 1.2s infinite';st.textContent=reduced?'⊕ 已减少动态':'✦ 完整动效';}
 var mq=window.matchMedia('(prefers-reduced-motion: reduce)');reduced=mq.matches;apply();
 b.onclick=function(){reduced=!reduced;apply();};`},

/* 性能预算 */
{id:'x-perf',cat:'easing',name:'性能预算',en:'Performance Budget',label:'JS',tags:['动效','性能','硬件加速'],kbs:['m-perf'],
 desc:'transform/opacity 走 GPU 合成层，不触发重排；改变 width/top 则触发 layout——性能差 10 倍。',
 principle:'只动 transform 与 opacity——它们由合成线程处理，不引起昂贵的重排与重绘。',
 html:`<div class="d-perf"><div class="pf-row"><span>transform</span><div class="pf-t"><i class="gpu"></i></div><b>60fps</b></div><div class="pf-row"><span>width</span><div class="pf-t"><i class="cpu"></i></div><b class="bad">卡顿</b></div></div>`,
 css:`.d-perf{width:240px;display:flex;flex-direction:column;gap:14px}
 .pf-row{display:flex;align-items:center;gap:8px;font-size:10px;color:#9fb0aa}
 .pf-row span{width:58px;font-family:monospace}.pf-row b{width:40px;text-align:right;color:#8fd9c4}
 .pf-row b.bad{color:#c97070}
 .pf-t{flex:1;height:8px;background:#1c2622;border-radius:4px;overflow:hidden}
 .pf-t i{display:block;width:20px;height:100%;background:#8fd9c4;border-radius:4px}
 .pf-t i.gpu{animation:gpuMove 1.4s linear infinite}
 .pf-t i.cpu{animation:cpuMove 1.4s linear infinite}
 @keyframes gpuMove{0%{transform:translateX(0)}100%{transform:translateX(180px)}}
 @keyframes cpuMove{0%{width:20px}50%{width:180px}100%{width:20px}}`},

/* 焦点可见 */
{id:'x-focus',cat:'form',name:'焦点可见',en:'Focus Visible',label:'CSS',tags:['无障碍','焦点','键盘'],kbs:['a-focus'],
 desc:'键盘用户靠焦点环定位当前元素。用 Tab 键体验——清晰的焦点框是可访问性底线。',
 principle:'永远不要删除 outline——用 :focus-visible 提供明显的焦点指示，照顾键盘用户。',
 html:`<div class="d-focus"><button>按钮一</button><button>按钮二</button><input placeholder="按Tab聚焦"><span class="fhint">试试按 Tab 键</span></div>`,
 css:`.d-focus{display:flex;flex-wrap:wrap;gap:8px;width:230px;align-items:center}
 .d-focus button,.d-focus input{font-size:10px;padding:7px 12px;background:#1b2622;border:1px solid #2f3f3a;border-radius:6px;color:#c3d0cb}
 .d-focus button:focus-visible,.d-focus input:focus-visible{outline:2px solid #8fd9c4;outline-offset:2px}
 .fhint{font-size:9px;color:#5fb8a3;width:100%}`},

/* ARIA */
{id:'x-aria',cat:'feedback',name:'ARIA 标签',en:'ARIA Labels',label:'CSS',tags:['无障碍','ARIA','语义'],kbs:['a-aria'],
 desc:'图标按钮若无文字，屏幕阅读器无法识别。aria-label 提供无障碍名称。',
 principle:'为纯图标控件补 aria-label——让辅助技术理解控件用途，而非只靠视觉。',
 html:`<div class="d-aria"><button class="ab" aria-label="收藏">☆</button><button class="ab" aria-label="分享">↗</button><button class="ab" aria-label="删除">✕</button><div class="ac"><code>&lt;button aria-label="收藏"&gt;☆&lt;/button&gt;</code></div></div>`,
 css:`.d-aria{display:flex;flex-direction:column;align-items:center;gap:12px}
 .ab{width:34px;height:34px;font-size:16px;background:#1b2622;border:1px solid #2f3f3a;border-radius:7px;color:#8fd9c4;cursor:pointer;transition:all .2s}
 .ab:hover{border-color:#8fd9c4;background:rgba(143,217,196,.1)}
 .ac{font-size:9px;color:#5fb8a3;font-family:monospace}`},

/* 替代文本 */
{id:'x-alt',cat:'feedback',name:'替代文本',en:'Alt Text',label:'JS',tags:['无障碍','图片','替代文本'],kbs:['a-alt'],
 desc:'图片加载失败时，alt 文本替代显示——既服务视障用户，也在断图时提供信息。',
 principle:'每张有意义图片都要写描述性 alt——装饰性图片用 alt="" 让屏幕阅读器跳过。',
 html:`<div class="d-alt"><div class="al-img" id="alImg"><span class="al-broken">🖼</span></div><div class="al-cap">alt="一只坐在窗边的猫"</div><button class="al-btn">模拟加载失败</button></div>`,
 css:`.d-alt{display:flex;flex-direction:column;align-items:center;gap:6px}
 .al-img{width:150px;height:70px;background:linear-gradient(135deg,#24302b,#1b2622);border-radius:7px;display:grid;place-items:center;position:relative;overflow:hidden}
 .al-img.ok::after{content:'';position:absolute;inset:0;background:radial-gradient(circle at 60% 40%,#5fb8a3,transparent 60%)}
 .al-broken{font-size:20px;opacity:.6}
 .al-cap{font-size:9px;color:#8fd9c4;font-family:monospace}
 .al-btn{font-size:9px;padding:4px 10px;background:transparent;border:1px solid rgba(143,217,196,.3);color:#8fd9c4;border-radius:5px;cursor:pointer}`,
 js:`var img=el.querySelector('#alImg'),b=el.querySelector('.al-btn'),cap=el.querySelector('.al-cap'),ok=true;
 img.classList.add('ok');b.onclick=function(){ok=!ok;img.classList.toggle('ok',ok);cap.textContent=ok?'图片已加载':'alt="一只坐在窗边的猫"';};`},

/* 语义化 HTML */
{id:'x-semantic',cat:'layout',name:'语义化结构',en:'Semantic HTML',label:'CSS',tags:['无障碍','语义','结构'],kbs:['a-semantic'],
 desc:'用 header/nav/main/footer 替代无意义的 div——屏幕阅读器据此建立文档大纲。',
 principle:'用正确的语义标签表达结构——它是无障碍的基础，也让代码自解释。',
 html:`<div class="d-sem"><div class="sm-tag header">&lt;header&gt;</div><div class="sm-tag nav">&lt;nav&gt;</div><div class="sm-tag main">&lt;main&gt;　内容区域</div><div class="sm-tag footer">&lt;footer&gt;</div></div>`,
 css:`.d-sem{display:flex;flex-direction:column;gap:4px;width:220px}
 .sm-tag{font-family:monospace;font-size:10px;padding:8px 12px;border-radius:5px;color:#8fd9c4;background:rgba(143,217,196,.08);border-left:2px solid #8fd9c4}
 .sm-tag.nav{border-color:#5fb8a3;color:#a8ddcd}
 .sm-tag.main{background:#1b2622;color:#c3d0cb;border-color:#3c7d70;flex:1}
 .sm-tag.footer{border-color:#3a4a45;color:#7f918b}`},

/* 色盲友好 */
{id:'x-cvd',cat:'color',name:'色盲友好',en:'Colorblind Safe',label:'CSS',tags:['无障碍','配色','色盲'],kbs:['a-cvd'],
 desc:'不只靠颜色传达信息——同为红绿，左侧仅用颜色区分会误导，右侧加形状与图标后清晰可辨。',
 principle:'用颜色+形状/文字双通道编码——约 8% 男性有色觉障碍，不能只依赖颜色。',
 html:`<div class="d-cvd"><div class="cv-col"><div class="cv-t">仅靠颜色</div><div class="cv-i ok">● 通过</div><div class="cv-i bad">● 失败</div></div><div class="cv-col"><div class="cv-t">颜色+形状</div><div class="cv-i ok">✓ 通过</div><div class="cv-i bad">✕ 失败</div></div></div>`,
 css:`.d-cvd{display:flex;gap:20px}
 .cv-col{display:flex;flex-direction:column;gap:8px}
 .cv-t{font-size:9px;color:#8b9b95}
 .cv-i{font-size:11px;color:#9fb0aa}.cv-i.ok{color:#8fd9c4}.cv-i.bad{color:#c97070}`},

/* 原子设计 */
{id:'x-atomic',cat:'rules',name:'原子设计',en:'Atomic Design',label:'CSS',tags:['设计系统','原子','层级'],kbs:['ds-atomic'],
 desc:'原子→分子→ organism→模板→页面，五层递进构成设计系统的结构方法论。',
 principle:'从最小单元逐层组合——保证一致性的同时支持灵活复用。',
 html:`<div class="d-atomic"><div class="at-row"><div class="at-atom"></div><div class="at-atom"></div><div class="at-atom"></div><span>原子</span></div><div class="at-arrow">↓</div><div class="at-row"><div class="at-mol"><i></i><i></i></div><div class="at-mol"><i></i><i></i></div><span>分子</span></div><div class="at-arrow">↓</div><div class="at-org"><i></i><i></i><i></i></div></div>`,
 css:`.d-atomic{display:flex;flex-direction:column;align-items:center;gap:4px}
 .at-row{display:flex;align-items:center;gap:6px}.at-row span{font-size:9px;color:#7f918b;margin-left:6px}
 .at-atom{width:14px;height:14px;border-radius:3px;background:#3c7d70}
 .at-mol{display:flex;gap:2px;padding:4px;border:1px solid rgba(143,217,196,.25);border-radius:4px}
 .at-mol i{width:10px;height:10px;background:#5fb8a3;border-radius:2px}
 .at-arrow{color:#5fb8a3;font-size:10px}
 .at-org{display:flex;gap:3px;padding:5px;border:1px solid #8fd9c4;border-radius:5px}
 .at-org i{width:22px;height:14px;background:#8fd9c4;border-radius:2px;opacity:.8}`},

/* 组件变体 */
{id:'x-variant',cat:'card',name:'按钮变体矩阵',en:'Component Variants',label:'CSS',tags:['设计系统','变体','组件'],kbs:['ds-variant'],
 desc:'同一组件的不同状态与样式构成变体矩阵——Figma 变体属性的核心思想。',
 principle:'用属性组合定义组件变体——type × state 覆盖所有情况，避免重复造轮子。',
 html:`<div class="d-var"><div class="vr-row"><span>primary</span><button class="vbtn p">按钮</button><button class="vbtn p h">悬停</button><button class="vbtn p d">禁用</button></div><div class="vr-row"><span>secondary</span><button class="vbtn s">按钮</button><button class="vbtn s h">悬停</button><button class="vbtn s d">禁用</button></div></div>`,
 css:`.d-var{display:flex;flex-direction:column;gap:8px}
 .vr-row{display:flex;align-items:center;gap:6px}.vr-row span{font-size:8px;color:#7f918b;width:52px;font-family:monospace}
 .vbtn{font-size:9px;padding:6px 10px;border-radius:5px;border:0}
 .vbtn.p{background:#8fd9c4;color:#0d1512}.vbtn.p.h{background:#a8ddcd}.vbtn.p.d{opacity:.4}
 .vbtn.s{background:transparent;color:#8fd9c4;border:1px solid rgba(143,217,196,.4)}
 .vbtn.s.h{background:rgba(143,217,196,.12)}.vbtn.s.d{opacity:.4}`},

/* 主题切换 */
{id:'x-theme',cat:'rules',name:'主题令牌切换',en:'Theme Tokens',label:'JS',tags:['设计系统','主题','令牌'],kbs:['ds-theme'],
 desc:'同一组件通过切换 CSS 变量令牌实现明暗主题——改令牌即可全局换肤。',
 principle:'用语义化令牌（--bg/--text）而非硬编码颜色——主题切换只改令牌值。',
 html:`<div class="d-theme" id="dTheme" data-m="dark"><div class="th-card"><b>设计令牌</b><p>一处修改，全局生效</p></div><button class="th-btn">切换主题</button></div>`,
 css:`.d-theme{--bg:#1b2622;--fg:#e8efec;--ac:#8fd9c4;display:flex;flex-direction:column;align-items:center;gap:8px}
 .d-theme[data-m="light"]{--bg:#eef2ef;--fg:#1a2421;--ac:#2f7a63}
 .th-card{width:180px;padding:14px;background:var(--bg);color:var(--fg);border-radius:8px;transition:all .3s;border:1px solid var(--ac)}
 .th-card b{font-size:12px}.th-card p{font-size:10px;opacity:.7;margin:6px 0 0}
 .th-btn{font-size:9px;padding:5px 10px;background:var(--ac);color:var(--bg);border:0;border-radius:5px;cursor:pointer;font-weight:700}`,
 js:`var box=el.querySelector('#dTheme'),b=el.querySelector('.th-btn');
 b.onclick=function(){box.dataset.m=box.dataset.m==='dark'?'light':'dark';};`},

/* 一致性原则 */
{id:'x-consistency',cat:'rules',name:'一致性对照',en:'Consistency',label:'CSS',tags:['设计系统','一致性','规范'],kbs:['ds-consistency'],
 desc:'相同功能用相同样式——左侧按钮圆角/颜色各异显得混乱，右侧统一后专业可信。',
 principle:'同一语义的组件保持视觉一致——一致性是设计系统存在的首要理由。',
 html:`<div class="d-cons"><div class="cs-col"><div class="cs-t">不一致</div><button class="c1">按钮</button><button class="c2">按钮</button><button class="c3">按钮</button></div><div class="cs-col"><div class="cs-t ok">一致</div><button class="c4">按钮</button><button class="c4">按钮</button><button class="c4">按钮</button></div></div>`,
 css:`.d-cons{display:flex;gap:24px}
 .cs-col{display:flex;flex-direction:column;gap:7px}
 .cs-t{font-size:9px;color:#7f918b}.cs-t.ok{color:#8fd9c4}
 .cs-col button{font-size:9px;padding:6px 12px}
 .c1{border-radius:2px;background:#3c7d70;color:#fff;border:0}
 .c2{border-radius:14px;background:transparent;color:#8fd9c4;border:1px solid #8fd9c4}
 .c3{border-radius:5px;background:#5fb8a3;color:#0d1512;border:0}
 .c4{border-radius:6px;background:#8fd9c4;color:#0d1512;border:0;font-weight:700}`},

/* 设计系统文档 */
{id:'x-doc',cat:'rules',name:'组件文档卡',en:'Component Doc',label:'CSS',tags:['设计系统','文档','规范'],kbs:['ds-doc'],
 desc:'每个组件都配用途、属性与使用规范——文档让设计系统可被团队正确使用。',
 principle:'组件文档含示例、属性表与注意事项——它是设计系统的使用说明书。',
 html:`<div class="d-doc"><div class="dc-head"><b>Button</b><span>组件 / 操作</span></div><div class="dc-preview"><button>Primary Button</button></div><div class="dc-meta"><div><b>Props</b><span>size · variant · disabled</span></div><div><b>Usage</b><span>每屏主操作 ≤ 1 个</span></div></div></div>`,
 css:`.d-doc{width:220px;border:1px solid #2f3f3a;border-radius:9px;overflow:hidden;background:#161e1b}
 .dc-head{padding:10px 12px;border-bottom:1px solid #232e2a;display:flex;justify-content:space-between;align-items:center}
 .dc-head b{font-size:12px;color:#e8efec}.dc-head span{font-size:8px;color:#5fb8a3}
 .dc-preview{padding:16px;display:grid;place-items:center;background:#131a17}
 .dc-preview button{font-size:10px;padding:7px 14px;background:#8fd9c4;color:#0d1512;border:0;border-radius:6px;font-weight:700}
 .dc-meta{padding:10px 12px;display:flex;flex-direction:column;gap:5px}
 .dc-meta div{display:flex;justify-content:space-between;font-size:9px}
 .dc-meta b{color:#8fd9c4}.dc-meta span{color:#7f918b;font-family:monospace}`},

/* 渐进披露 */
{id:'x-progressive',cat:'feedback',name:'渐进披露',en:'Progressive Disclosure',label:'JS',tags:['UI','展开','信息'],kbs:['ui-progressive'],
 desc:'默认只显示核心信息，点击"更多"才展开细节——避免一次性淹没用户。',
 principle:'按需展示信息——先给概要，用户需要时再逐层深入，降低认知负荷。',
 html:`<div class="d-prog"><div class="pg-content">订单已确认，预计 3 天内送达。<div class="pg-more" id="pgMore">物流单号：SF1234567<br>收货地址：北京市朝阳区…<br>支付方式：已支付 ¥299</div></div><button class="pg-btn">显示详情 ▾</button></div>`,
 css:`.d-prog{width:230px}.pg-content{font-size:11px;color:#9fb0aa;line-height:1.6}
 .pg-more{max-height:0;overflow:hidden;transition:max-height .4s;color:#7f918b;font-size:10px}
 .pg-more.open{max-height:100px}
 .pg-btn{font-size:9px;padding:5px 10px;margin-top:8px;background:transparent;border:1px solid rgba(143,217,196,.3);color:#8fd9c4;border-radius:5px;cursor:pointer}`,
 js:`var m=el.querySelector('#pgMore'),b=el.querySelector('.pg-btn');
 b.onclick=function(){var open=m.classList.toggle('open');b.textContent=open?'收起 ▴':'显示详情 ▾';};`},

/* 乐观 UI */
{id:'x-optimistic',cat:'feedback',name:'乐观更新',en:'Optimistic UI',label:'JS',tags:['UI','反馈','感知性能'],kbs:['ui-optimistic'],
 desc:'点击立即显示"已发送"，后台异步确认——先假设成功，失败再回滚，体验更流畅。',
 principle:'即时反馈假设操作成功——减少等待感，但必须准备好失败时的回滚与提示。',
 html:`<div class="d-opt"><div class="op-msg" id="opMsg">准备发送…</div><button class="op-btn">发送消息</button></div>`,
 css:`.d-opt{display:flex;flex-direction:column;align-items:center;gap:12px}
 .op-msg{font-size:11px;color:#9fb0aa;padding:10px 16px;background:#161e1b;border-radius:7px;border:1px solid #2f3f3a;min-width:160px;text-align:center}
 .op-msg.sent{color:#8fd9c4;border-color:rgba(143,217,196,.4)}
 .op-btn{font-size:10px;padding:7px 14px;background:#8fd9c4;color:#0d1512;border:0;border-radius:6px;font-weight:700;cursor:pointer}`,
 js:`var m=el.querySelector('#opMsg'),b=el.querySelector('.op-btn');
 b.onclick=function(){m.textContent='✓ 已发送（乐观更新）';m.classList.add('sent');b.disabled=true;
  setTimeout(function(){/* 模拟后台确认 */},800);};`},

/* 可供性 */
{id:'x-affordance',cat:'micro',name:'可点击暗示',en:'Affordance',label:'CSS',tags:['UI','可供性','交互'],kbs:['ui-affordance'],
 desc:'按钮要有"看起来可点"的暗示——立体投影、指针光标、悬停反馈共同传达可交互性。',
 principle:'视觉线索暗示操作方式——阴影表示可按，下划线表示可点，光标形状给即时提示。',
 html:`<div class="d-aff"><button class="af-btn1">扁平（弱暗示）</button><button class="af-btn2">立体（强暗示）</button><a class="af-link">链接文字</a></div>`,
 css:`.d-aff{display:flex;align-items:center;gap:14px}
 .af-btn1{font-size:10px;padding:8px 12px;background:#1b2622;color:#9fb0aa;border:1px solid #2f3f3a;border-radius:6px}
 .af-btn2{font-size:10px;padding:8px 12px;background:#8fd9c4;color:#0d1512;border:0;border-radius:6px;box-shadow:0 4px 0 #3c7d70;cursor:pointer;transition:transform .1s,box-shadow .1s;font-weight:700}
 .af-btn2:active{transform:translateY(3px);box-shadow:0 1px 0 #3c7d70}
 .af-link{font-size:10px;color:#8fd9c4;text-decoration:underline;cursor:pointer}`}

);
/* ============================================================
   D. 设计流程（对应缺失词条，补齐全部 56 个）
   ============================================================ */
EX.push(
{id:'x-double',cat:'rules',name:'双钻模型',en:'Double Diamond',label:'CSS',tags:['流程','双钻','发散收敛'],kbs:['p-double'],
 desc:'发现→定义→开发→交付，两次发散与收敛——先做对的事，再把事做对。',
 principle:'双钻强调"先探索问题空间，再解决"——避免过早收敛到错误方案。',
 html:`<div class="d-double"><svg width="230" height="120" viewBox="0 0 230 120"><path d="M15 20 L60 55 L15 100 L115 100 L215 100 L170 55 L215 20 L115 20 Z" fill="none" stroke="#3c7d70" stroke-width="2"/><text x="60" y="62" fill="#8fd9c4" font-size="8" text-anchor="middle">探索</text><text x="170" y="62" fill="#8fd9c4" font-size="8" text-anchor="middle">开发</text><text x="115" y="14" fill="#7f918b" font-size="7" text-anchor="middle">问题</text><text x="115" y="114" fill="#7f918b" font-size="7" text-anchor="middle">方案</text></svg></div>`,
 css:`.d-double{display:grid;place-items:center}`},

{id:'x-designthink',cat:'rules',name:'设计思维五阶段',en:'Design Thinking',label:'CSS',tags:['流程','设计思维','共情'],kbs:['p-designthink'],
 desc:'共情→定义→构思→原型→测试，以人为中心的创新方法论。',
 principle:'从理解用户出发，通过快速原型与测试迭代——过程非线性，可随时回退。',
 html:`<div class="d-dt"><div class="dt-s"><b>1</b><span>共情</span></div><i>→</i><div class="dt-s"><b>2</b><span>定义</span></div><i>→</i><div class="dt-s on"><b>3</b><span>构思</span></div><i>→</i><div class="dt-s"><b>4</b><span>原型</span></div><i>→</i><div class="dt-s"><b>5</b><span>测试</span></div></div>`,
 css:`.d-dt{display:flex;align-items:center;gap:5px}
 .dt-s{display:flex;flex-direction:column;align-items:center;gap:4px}
 .dt-s b{width:26px;height:26px;display:grid;place-items:center;border-radius:50%;background:#24302b;color:#9fb0aa;font-size:11px}
 .dt-s span{font-size:8px;color:#7f918b}
 .dt-s.on b{background:#8fd9c4;color:#0d1512}.dt-s.on span{color:#8fd9c4}
 .dt-s~i,.dt-s+i{color:#5fb8a3;font-size:10px}`},

{id:'x-persona',cat:'card',name:'用户画像卡',en:'Persona',label:'CSS',tags:['流程','画像','用户'],kbs:['p-persona'],
 desc:'基于研究的典型用户原型——把抽象用户变成具体的人，帮助团队建立共识。',
 principle:'画像基于真实数据而非想象——包含目标、痛点与行为，是决策的共同参照。',
 html:`<div class="d-persona"><div class="ps-av">李</div><div class="ps-info"><b>李明 · 产品经理</b><span>28 岁 / 一线城市</span><p>目标：高效管理多个项目<br>痛点：工具分散，信息不同步</p><div class="ps-tags"><i>效率至上</i><i>移动办公</i></div></div></div>`,
 css:`.d-persona{display:flex;gap:12px;width:230px;padding:14px;background:#161e1b;border:1px solid #2f3f3a;border-radius:9px}
 .ps-av{width:48px;height:48px;border-radius:50%;background:linear-gradient(135deg,#5fb8a3,#8fd9c4);display:grid;place-items:center;font-size:20px;color:#0d1512;font-weight:700;flex:none}
 .ps-info b{font-size:12px;color:#e8efec}.ps-info span{font-size:9px;color:#7f918b;display:block;margin:3px 0 7px}
 .ps-info p{font-size:9px;color:#9fb0aa;line-height:1.6;margin:0 0 8px}
 .ps-tags{display:flex;gap:4px}.ps-tags i{font-style:normal;font-size:8px;padding:3px 7px;background:rgba(143,217,196,.12);color:#8fd9c4;border-radius:10px}`},

{id:'x-wireframe',cat:'layout',name:'线框灰盒',en:'Wireframe',label:'CSS',tags:['流程','线框','布局'],kbs:['p-wireframe'],
 desc:'低保真线框图聚焦结构与层级，不涉及视觉细节——用灰度块表达内容位置。',
 principle:'先结构后视觉——线框阶段只解决"放什么、在哪里"，避免过早纠结颜色。',
 html:`<div class="d-wire"><div class="wr-head"></div><div class="wr-body"><div class="wr-side"></div><div class="wr-main"><div class="wr-line w80"></div><div class="wr-line w60"></div><div class="wr-boxes"><i></i><i></i><i></i></div></div></div></div>`,
 css:`.d-wire{width:230px;height:120px;border:1px solid #3c7d70;border-radius:6px;padding:6px;display:flex;flex-direction:column;gap:5px;background:#18181b}
 .wr-head{height:16px;background:#24302b;border-radius:3px}
 .wr-body{display:flex;gap:5px;flex:1}
 .wr-side{width:40px;background:#1e2a25;border-radius:3px}
 .wr-main{flex:1;display:flex;flex-direction:column;gap:5px}
 .wr-line{height:7px;background:#24302b;border-radius:2px}.wr-line.w80{width:80%}.wr-line.w60{width:60%}
 .wr-boxes{display:flex;gap:5px;flex:1}.wr-boxes i{flex:1;background:#2a3a34;border:1px dashed #3c7d70;border-radius:3px}`},

{id:'x-prototype',cat:'card',name:'低保真到高保真',en:'Prototype Fidelity',label:'CSS',tags:['流程','原型','保真度'],kbs:['p-prototype'],
 desc:'原型从纸笔草图到可交互高保真逐级演进——不同阶段用不同精度的原型验证不同问题。',
 principle:'按验证目标选择保真度——早期用低保真快速试错，后期用高保真验证细节。',
 html:`<div class="d-proto"><div class="pt low"><div class="pt-scribble"></div><span>低保真</span></div><i>→</i><div class="pt mid"><div class="pt-mid"></div><span>中保真</span></div><i>→</i><div class="pt high"><div class="pt-high">按钮</div><span>高保真</span></div></div>`,
 css:`.d-proto{display:flex;align-items:center;gap:8px}
 .pt{display:flex;flex-direction:column;align-items:center;gap:6px}.pt span{font-size:8px;color:#7f918b}
 .pt>i{color:#5fb8a3}
 .pt-scribble{width:44px;height:34px;background:#1b2622;border:1px dashed #5fb8a3;border-radius:3px;position:relative;overflow:hidden}
 .pt-scribble::after{content:'';position:absolute;left:6px;top:8px;width:30px;height:2px;background:#5fb8a3;transform:rotate(-6deg);box-shadow:0 8px 0 #5fb8a3}
 .pt-mid{width:44px;height:34px;background:#24302b;border-radius:3px}
 .pt-high{width:44px;height:34px;background:#182622;border:1px solid rgba(143,217,196,.4);border-radius:5px;display:grid;place-items:center;font-size:8px;color:#8fd9c4}`},

{id:'x-usability',cat:'dataviz',name:'可用性指标',en:'Usability Metrics',label:'CSS',tags:['流程','测试','指标'],kbs:['p-usability'],
 desc:'可用性测试量化三要素：效率（时间）、效果（完成率）、满意度（主观评分）。',
 principle:'用数据验证设计——任务完成率、耗时与错误率是可复用性最直接的证据。',
 html:`<div class="d-usa"><div class="us-metric"><span>完成率</span><div class="us-bar"><i style="--w:92%"></i></div><b>92%</b></div><div class="us-metric"><span>满意度</span><div class="us-bar"><i style="--w:86%"></i></div><b>4.3/5</b></div><div class="us-metric"><span>平均耗时</span><div class="us-bar"><i style="--w:65%"></i></div><b>48s</b></div></div>`,
 css:`.d-usa{width:240px;display:flex;flex-direction:column;gap:11px}
 .us-metric{display:flex;align-items:center;gap:8px;font-size:10px;color:#9fb0aa}
 .us-metric span{width:48px}.us-metric b{width:38px;text-align:right;color:#8fd9c4;font-family:monospace}
 .us-bar{flex:1;height:7px;background:#1c2622;border-radius:4px;overflow:hidden}
 .us-bar i{display:block;height:100%;width:var(--w);background:#5fb8a3;border-radius:4px}`},

{id:'x-heuristic',cat:'feedback',name:'启发式评估',en:'Heuristic Evaluation',label:'CSS',tags:['流程','评估','尼尔森'],kbs:['p-heuristic'],
 desc:'用尼尔森十大可用性原则逐项审查界面——低成本发现明显问题的专家评估法。',
 principle:'按原则清单逐条检查——结构化的评估比随意走查更容易发现系统性问题。',
 html:`<div class="d-heur"><div class="hh-item ok">✓　系统状态可见</div><div class="hh-item ok">✓　匹配现实世界</div><div class="hh-item bad">✕　用户控制与自由</div><div class="hh-item ok">✓　一致性与标准</div><div class="hh-item bad">✕　错误预防</div></div>`,
 css:`.d-heur{width:200px;display:flex;flex-direction:column;gap:5px}
 .hh-item{font-size:10px;padding:6px 10px;border-radius:5px;background:#161e1b;color:#9fb0aa}
 .hh-item.ok{border-left:2px solid #8fd9c4}
 .hh-item.bad{border-left:2px solid #c97070;color:#c9b0ae}`},

{id:'x-ia',cat:'nav',name:'信息架构树',en:'Information Architecture',label:'CSS',tags:['流程','信息架构','导航'],kbs:['p-ia'],
 desc:'信息架构是内容的组织与分类结构——清晰的树状层级是可用导航的基础。',
 principle:'先规划信息架构再做界面——层级深度与分类逻辑决定用户能否找到内容。',
 html:`<div class="d-ia"><div class="ia-root">网站</div><div class="ia-branch"><div class="ia-node">产品</div><div class="ia-node">关于</div><div class="ia-node">支持</div></div><div class="ia-leaf"><span>介绍</span><span>定价</span><span>文档</span></div></div>`,
 css:`.d-ia{display:flex;flex-direction:column;align-items:center;gap:6px}
 .ia-root{font-size:10px;padding:6px 16px;background:#8fd9c4;color:#0d1512;border-radius:5px;font-weight:700}
 .ia-branch{display:flex;gap:10px;position:relative}
 .ia-branch::before{content:'';position:absolute;top:-6px;left:20%;right:20%;height:1px;background:#3c7d70}
 .ia-node{font-size:9px;padding:5px 10px;background:#1b2622;border:1px solid #2f3f3a;border-radius:4px;color:#9fb0aa}
 .ia-leaf{display:flex;gap:8px}.ia-leaf span{font-size:8px;color:#5fb8a3}`},

{id:'x-iter',cat:'easing',name:'迭代循环',en:'Iterative Design',label:'JS',tags:['流程','迭代','循环'],kbs:['p-iter'],
 desc:'设计→测试→学习→再设计，循环往复持续演进——好设计是改出来的。',
 principle:'接受不完美，快速迭代——每一轮都用反馈缩小与目标的差距。',
 html:`<div class="d-iter"><svg width="130" height="110" viewBox="0 0 130 110"><circle cx="65" cy="55" r="38" fill="none" stroke="#2f3f3a" stroke-width="2"/><path d="M65 17 A38 38 0 0 1 103 55" fill="none" stroke="#8fd9c4" stroke-width="3"/><polygon points="103,55 96,50 96,60" fill="#8fd9c4"/><text x="65" y="30" fill="#9fb0aa" font-size="8" text-anchor="middle">设计</text><text x="95" y="58" fill="#9fb0aa" font-size="8">测试</text><text x="65" y="86" fill="#9fb0aa" font-size="8" text-anchor="middle">学习</text><text x="32" y="58" fill="#9fb0aa" font-size="8">优化</text></svg><div class="it-count" id="itCount">第 1 轮</div><button class="it-btn">下一轮</button></div>`,
 css:`.d-iter{display:flex;flex-direction:column;align-items:center;gap:4px}
 .it-count{font-size:10px;color:#8fd9c4;font-family:monospace}
 .it-btn{font-size:9px;padding:4px 10px;background:transparent;border:1px solid rgba(143,217,196,.3);color:#8fd9c4;border-radius:5px;cursor:pointer}`,
 js:`var n=1,c=el.querySelector('#itCount'),b=el.querySelector('.it-btn');
 b.onclick=function(){n++;c.textContent='第 '+n+' 轮';};`}

);
/* ============================================================
   E. 知识词条扩充（约 80 条，覆盖经典定律与前沿概念）
   ============================================================ */
var KX = window.KB;
KX.push(
/* ---- UX 定律补充 ---- */
{id:'l-gutenberg',cat:'uxlaw',term:'古腾堡图表',en:'Gutenberg Diagram',def:'人们阅读屏幕内容时形成 Z 形视觉动线：左上→右上→左下→右下。',detail:'也叫 Z 模式。用户从左到右扫过顶部，视线斜向左下，再从左到右扫过底部。关键信息与 CTA 应放在 Z 的拐角处。',use:'把 Logo 放左上、CTA 放右下或 Z 的终点；重要信息沿 Z 线布置。',tags:['视觉动线','阅读','布局']},
{id:'l-endsley',cat:'uxlaw',term:'心流理论',en:'Flow State',def:'当挑战与技能匹配时，用户进入高度专注、忘记时间的心流状态。',detail:'Csikszentmihalyi 提出。心流需要：明确目标、即时反馈、挑战与能力平衡。过难焦虑，过易无聊。',use:'渐进难度、即时正向反馈、减少打断，帮助用户进入心流。',tags:['心流','专注','动机']},
{id:'l-zeitgeist',cat:'uxlaw',term:'蔡格尼克效应',en:'Zeigarnik Effect',def:'未完成的任务比已完成的任务更占据记忆——人们对"未完成"耿耿于怀。',detail:'Bluma Zeigarnik 发现服务员能记住未结账订单。进度条、待办清单利用此效应制造"完成驱动力"。',use:'用进度条显示完成度；用"还剩 2 步"激励用户继续。',tags:['记忆','进度','动机']},
{id:'l-bench',cat:'uxlaw',term:'本尼斯定律',en:"Bennett's Law",def:'任何足够先进的技术，都与魔法无异——旨在强调优秀体验的"无感"。',detail:'延伸自 Clarke 第三定律。最好的设计让用户无需理解原理就能使用，体验如魔法般自然。',use:'隐藏复杂性，让用户专注目标而非机制。',tags:['无感','简化','体验']},
{id:'l-serialpos',cat:'uxlaw',term:'宜家效应',en:'IKEA Effect',def:'用户对亲手参与创造的事物赋予更高价值。',detail:'当用户投入劳动，会产生情感依恋并高估成果价值。适度的自定义与参与感能提升用户黏性。',use:'让用户参与配置、组装、个性化——投入越多，越难离开。',tags:['参与感','价值','黏性']},
{id:'l-reciprocity',cat:'uxlaw',term:'互惠原则',en:'Reciprocity',def:'人们倾向于回报他人的善意——先给予能提升后续转化。',detail:'Cialdini 影响力原则之一。免费试用、有价值内容、小赠品能触发用户的回报心理。',use:'先提供免费价值再引导付费；给不如先给。',tags:['说服','转化','心理']},
{id:'l-scarcity',cat:'uxlaw',term:'稀缺效应',en:'Scarcity',def:'稀缺的资源 perceived 更有价值——"限时""限量"能提升吸引力。',detail:'Cialdini 影响力原则。机会越稀缺，人们越觉得宝贵，害怕错过（FOMO）。需谨慎使用，避免虚假稀缺损害信任。',use:'真实的限时优惠、库存提示；但避免过度制造焦虑。',tags:['稀缺','FOMO','转化']},
{id:'l-anchor',cat:'uxlaw',term:'锚定效应',en:'Anchoring Effect',def:'人们做判断时过度依赖最先获得的信息（锚点）。',detail:'先展示高价再展示折扣价，用户会觉得后者划算；第一个数字会成为后续判断参照。',use:'定价页先展示高价套餐；划线价制造锚点。',tags:['定价','判断','心理']},
{id:'l-default',cat:'uxlaw',term:'默认选项效应',en:'Default Effect',def:'人们倾向于接受默认选项——默认设置极大影响选择。',detail:'器官捐献同意率在"默认捐献"国家高达 90%+，在"默认不捐献"国家仅 10%。默认即强大推力。',use:'把推荐/最优选项设为默认；谨慎处理有副作用默认值。',tags:['默认','选择','助推']},
{id:'l-loss',cat:'uxlaw',term:'损失厌恶',en:'Loss Aversion',def:'人们对损失的敏感约为同等收益的两倍——失去 100 元的痛苦大于得到 100 元的快乐。',detail:'Kahneman 前景理论核心。框架效应：说"省 100 元"不如说"避免损失 100 元"有力。',use:'强调"避免失去"；试用后收回制造损失感；谨慎用于伦理设计。',tags:['前景理论','损失','框架']},
{id:'l-endowment',cat:'uxlaw',term:'禀赋效应',en:'Endowment Effect',def:'一旦拥有某物，人们对其估值会显著提高。',detail:'拥有产生依恋。免费试用让用户产生"这是我的"心理，从而更不愿放弃。',use:'免费试用、个性化配置、"你的专属"等措辞强化拥有感。',tags:['拥有','估值','试用']},
/* ---- 格式塔补充 ---- */
{id:'g-continuation',cat:'gestalt',term:'连续性原则',en:'Good Continuation',def:'眼睛倾向于沿平滑路径追踪元素，而非突然转折。',detail:'用户会沿着线条、曲线、排列方向继续看下去。设计中的引导线与对齐利用此原则建立视线流。',use:'用对齐与线条引导视线；避免突兀的断点打断阅读流。',tags:['格式塔','连续','视线']},
{id:'g-closure2',cat:'gestalt',term:'闭合性原则',en:'Closure',def:'即使图形不完整，大脑也会自动补全缺失部分将其视为完整形状。',detail:'用户能"脑补"不完整的图形。Logo 设计常用留白让观者参与完形，制造记忆点。',use:'用负空间构造 Logo；不必画全，留给用户想象。',tags:['格式塔','闭合','完形']},
{id:'g-proximity2',cat:'gestalt',term:'接近性原则',en:'Proximity',def:'彼此靠近的元素被视为一组。',detail:'距离是最强的分组信号。元素间距小于组间距时，用户自然将其归为一类。',use:'用间距分组表单、卡片；相关元素靠近，无关元素拉开。',tags:['格式塔','距离','分组']},
{id:'g-similarity2',cat:'gestalt',term:'相似性原则',en:'Similarity',def:'形状、颜色、大小相似的元素被视为一组。',detail:'相似的元素被感知为同类。用颜色区分不同功能类别，用相同样式统一同类元素。',use:'同类按钮用同色；不同状态用不同色；保持风格一致。',tags:['格式塔','相似','分类']},
/* ---- 字体术语补充 ---- */
{id:'t-xheight2',cat:'typo',term:'x 高度',en:'X-Height',def:'小写字母 x 的高度，是衡量字体视觉大小与可读性的关键指标。',detail:'x 高度大的字体在小字号下更易读（如 Verdana）；x 高度小的字体显得优雅但小字难辨。',use:'正文选 x 高度适中的字体；小屏幕优先大 x 高度。',tags:['字体','可读性','度量']},
{id:'t-counter',cat:'typo',term:'字怀',en:'Counter',def:'字母内部或周围的封闭/开放空间，如 o、e 中间的空白。',detail:'字怀大小影响字体的开放度与可读性。字怀小的字体在小字号下容易糊成一团。',use:'小字号避免字怀小的字体；高对比屏幕注意字怀清晰度。',tags:['字体','空隙','可读性']},
{id:'t-terminal',cat:'typo',term:'笔画端头',en:'Terminal',def:'笔画末端的收尾形态，可平切、圆润或带装饰。',detail:'端头形态决定字体的气质：衬线体常带装饰端头，无衬线多为平切。',use:'品牌字体选择时关注端头细节传达的调性。',tags:['字体','笔画','细节']},
{id:'t-vertical',cat:'typo',term:'垂直度量',en:'Vertical Metrics',def:'包括 ascender、descender、cap height、x-height 等决定字体垂直排布的度量值。',detail:'统一的垂直度量保证多字体混排时基线对齐、行高一致。设计系统应定义字体度量规范。',use:'多字体混排时统一垂直度量；确保基线对齐、行高一致。',tags:['字体','度量','排版']},
{id:'t-optical',cat:'typo',term:'光学尺寸',en:'Optical Size',def:'可变字体根据字号自动调整笔画粗细与细节，优化不同尺寸下的显示效果。',detail:'大字号用高对比细笔画（显示用），小字号用低对比粗笔画（正文用）。opsz 轴自动适配。',use:'使用可变字体的 opsz 轴；标题与正文自动获得最优字形。',tags:['可变字体','字号','优化']},
/* ---- 色彩术语补充 ---- */
{id:'c-value',cat:'color',term:'明度',en:'Value',def:'颜色的明暗程度，是色彩三要素之一（色相、饱和度、明度）。',detail:'明度差是信息层级的基础。忽略色觉差异，仅用明度也能建立清晰对比（灰度测试法）。',use:'用明度差区分层级；灰度截图检查对比是否充分。',tags:['色彩','明度','对比']},
{id:'c-chroma',cat:'color',term:'彩度',en:'Chroma',def:'色彩的鲜艳程度，与饱和度相近，描述颜色偏离灰色的程度。',detail:'高彩色吸睛但易疲劳，低彩色（莫兰迪色）克制高级。克制设计倾向降低彩度。',use:'大面积用低彩度，小面积点缀用高彩度。',tags:['色彩','彩度','克制']},
{id:'c-simultaneous',cat:'color',term:'同时对比',en:'Simultaneous Contrast',def:'相邻颜色会互相影响感知——同一灰色在不同底色上看起来不同。',detail:'颜色感知是相对的。灰色在黑底上显亮，在白底上显暗。设计时需在实际上下文中验证颜色。',use:'在实际背景中测试颜色；不要孤立看色卡。',tags:['色彩','感知','对比']},
{id:'c-bezold',cat:'color',term:'贝索德效应',en:'Bezold Effect',def:'一个颜色的外观会因相邻颜色不同而改变——同色在不同配色中显得更亮或更暗。',detail:'色彩相对性现象。品牌色在不同背景上观感不同，需在多种上下文验证一致性。',use:'在多背景验证品牌色；提供深浅背景两版色值。',tags:['色彩','感知','品牌']},
/* ---- 布局术语补充 ---- */
{id:'l-baseline',cat:'layout',term:'基线网格',en:'Baseline Grid',def:'让所有文字基线对齐到统一水平网格，制造垂直节奏与秩序。',detail:'基线网格是精密排版的基础，让多行文本与多栏内容在垂直方向对齐，视觉更整齐。',use:'正文行高设为基线网格的整数倍；多栏内容基线对齐。',tags:['布局','网格','排版']},
{id:'l-modular',cat:'layout',term:'模块网格',en:'Modular Grid',def:'由多个列与行交叉形成的二维网格系统，提供最灵活的结构。',detail:'模块网格结合列与行，形成单元格矩阵，适合复杂布局如仪表盘、杂志。',use:'复杂界面用模块网格；Bento 布局本质是模块网格。',tags:['布局','网格','Bento']},
{id:'l-hierarchy2',cat:'layout',term:'视觉层级',en:'Visual Hierarchy',def:'通过大小、颜色、对比、位置等引导用户按重要顺序浏览信息。',detail:'层级决定信息优先级。用户先看大的、对比强的、位置突出的。设计师须主动管理层级。',use:'用字阶、字重、颜色明度建立层级；主次分明。',tags:['布局','层级','信息']},
/* ---- 动效术语补充 ---- */
{id:'m-overshoot',cat:'motion',term:'过冲与回弹',en:'Overshoot & Bounce',def:'动画超出目标值再回弹，模拟真实物理惯性，带来生动的弹性感。',detail:'cubic-bezier 的 Y 值超过 1 可做过冲；弹簧物理引擎可模拟更自然的回弹。适度使用显高级，过度显廉价。',use:'按钮按下、弹窗出现用轻微回弹；克制幅度。',tags:['动效','弹性','物理']},
{id:'m-timing',cat:'motion',term:'时长与节奏',en:'Duration & Timing',def:'动画时长需匹配距离与振幅——小变化快（150-300ms），大变化慢（300-500ms）。',detail:'Material Design 建议：微交互 150-250ms，元素入场 250-400ms，大转场 400-600ms。过快看不清，过慢拖沓。',use:'按变化幅度选择时长；同组动画保持节奏统一。',tags:['动效','时长','节奏']},
{id:'m-choreography',cat:'motion',term:'编排与错峰',en:'Stagger & Choreography',def:'多个元素依次延时入场（错峰），制造有序的节奏感而非同时出现。',detail:'stagger 让列表项逐个入场，视线被依次引导。延时通常 50-100ms 递增。',use:'列表、卡片网格用错峰入场；控制总时长避免拖沓。',tags:['动效','编排','错峰']},
/* ---- 无障碍补充 ---- */
{id:'a-contrast2',cat:'a11y',term:'对比度标准',en:'Contrast Ratio',def:'WCAG 要求正文文字与背景对比度 ≥ 4.5:1，大字 ≥ 3:1（AAA 为 7:1）。',detail:'对比度用相对亮度计算。低于标准会让色弱、老年人难以阅读。设计时需用工具验证。',use:'正文 ≥4.5:1；大字 ≥3:1；用 Contrast Checker 验证。',tags:['无障碍','对比度','WCAG']},
{id:'a-target',cat:'a11y',term:'目标尺寸',en:'Target Size',def:'可点击目标至少 24×24px（WCAG 2.2 AA），推荐 44×44px（移动端）。',detail:'过小的点击目标难以精确操作，对运动障碍用户尤其困难。图标按钮需保证足够热区。',use:'触摸目标 ≥44px；用 padding 扩大点击区而非视觉尺寸。',tags:['无障碍','触控','尺寸']},
/* ---- 设计系统补充 ---- */
{id:'d-semantic',cat:'ds',term:'语义化令牌',en:'Semantic Tokens',def:'用用途命名令牌（--color-primary）而非具体值（--color-blue-500），便于主题切换。',detail:'令牌分层：基础令牌（色值）→语义令牌（用途）→组件令牌。语义令牌是主题化的关键。',use:'组件只引用语义令牌；换肤时只需重映射语义层。',tags:['设计系统','令牌','主题']},
{id:'d-component',cat:'ds',term:'组件 API',en:'Component API',def:'组件对外暴露的属性、插槽与事件集合，是设计与开发的契约。',detail:'良好的组件 API 覆盖常见变体与状态，命名清晰、职责单一。是设计系统可复用性的核心。',use:'定义清晰的 props 与状态；避免组件过度膨胀。',tags:['设计系统','组件','API']},

/* ---- 更多 UX 定律 ---- */
{id:'l-effort',cat:'uxlaw',term:'最小努力原则',en:'Principle of Least Effort',def:'用户总是倾向于选择花费最少精力的方式完成任务。',detail:'Zipf 提出。用户会走最短路径、点最显眼的按钮、用最少步骤。降低操作成本即提升转化。',use:'减少步骤、自动填充、默认值、快捷操作。',tags:['效率','努力','行为']},
{id:'l-story',cat:'uxlaw',term:'故事效应',en:'Story Effect',def:'叙事比罗列事实更易被记住与传播——故事激活大脑多个区域。',detail:'人类用故事组织记忆。品牌叙事、引导流程用故事结构，比干巴巴的功能列表更有感染力。',use:' onboarding 用故事线；用场景化文案替代功能描述。',tags:['叙事','记忆','情感']},
{id:'l-peak',cat:'uxlaw',term:'单峰原则',en:'Peak Focus',def:'一个界面应只有一个视觉焦点——多个焦点等于没有焦点。',detail:'用户注意力有限。当所有元素都在喊"看我"，用户什么也看不到。主次分明才能有效传达。',use:'每屏只突出一个主 CTA；其余元素降级处理。',tags:['焦点','注意力','视觉']},
{id:'l-aesthetic2',cat:'uxlaw',term:'视觉简洁性',en:'Visual Simplicity',def:'在信息量不变的前提下，减少视觉噪声能提升理解速度与好感度。',detail:'简洁不是信息少，而是组织有序。留白、对齐、一致性降低认知负担。',use:'删除不必要的装饰；用留白替代边框分组。',tags:['简洁','留白','认知']},

/* ---- 更多术语 ---- */
{id:'t-hinting',cat:'typo',term:'字体微调',en:'Hinting',def:'字体在低分辨率屏幕上调整字形轮廓以对齐像素网格，提升小字清晰度。',detail:'hinting 让字形在低分辨率下依然清晰，但过度 hinting 会扭曲字形。高 DPI 屏幕上影响变小。',use:'低分辨率场景关注字体 hinting；高 DPI 优先字形本身。',tags:['字体','渲染','清晰度']},
{id:'c-temperature2',cat:'color',term:'色彩温度',en:'Color Temperature',def:'色彩给人的冷暖感受——蓝绿偏冷（后退），红橙偏暖（前进）。',detail:'暖色前进、刺激、有活力；冷色后退、平静、专业。温度影响空间感与情绪。',use:'CTA 用暖色前进；背景用冷色后退；克制设计多用中性偏冷。',tags:['色彩','温度','情绪']},
{id:'l-whitespace2',cat:'layout',term:'负空间',en:'Negative Space',def:'元素周围的空白区域，是主动的设计元素而非"剩余空间"。',detail:'负空间定义形状、分组、层级。充足的留白让内容呼吸，是高级感的关键来源。',use:'给内容充足呼吸空间；用留白替代可见边框。',tags:['布局','留白','高级感']},
{id:'m-easing2',cat:'motion',term:'缓动曲线',en:'Easing Curve',def:'动画速度随时间变化的曲线——决定运动的"手感"与自然度。',detail:'线性运动显得机械；ease-out（快入慢出）符合物理直觉。自定义 cubic-bezier 塑造独特节奏。',use:'入场用 ease-out，退场用 ease-in；统一全站缓动曲线。',tags:['动效','缓动','手感']},
{id:'a-keyboard2',cat:'a11y',term:'键盘导航',en:'Keyboard Navigation',def:'所有交互必须可通过键盘完成——Tab 切换、Enter 激活、Esc 关闭。',detail:'许多用户无法使用鼠标。保证焦点顺序合理、焦点可见、快捷键符合预期是基本要求。',use:'保证 Tab 顺序符合视觉顺序；为复杂组件实现方向键导航。',tags:['无障碍','键盘','焦点']},
{id:'d-token',cat:'ds',term:'设计令牌',en:'Design Tokens',def:'以变量形式存储设计决策（颜色、间距、字号），是设计系统的最小单位。',detail:'令牌让设计决策集中管理、跨平台同步。改变一个令牌，全局生效。是实现一致性的技术基础。',use:'把颜色、间距、字号抽象为令牌；设计与开发共用同一套令牌。',tags:['设计系统','令牌','一致性']}
);

// 为新词条初始化 demos 容器（enhance.js 会重建，这里先占位）
KX.forEach(function(k){ if(!k.demos) k.demos=[]; });
/* ============================================================
   F. 为剩余词条自动生成概念可视化示例（确保 100% 词条可预览）
   ============================================================ */
var kb2demo={uxlaw:'micro',gestalt:'fx',typo:'font',color:'color',layout:'layout',motion:'easing',a11y:'feedback',ds:'rules',ui:'card',process:'rules'};
/* 每个词条的可视化片段（内联样式，自带深色底通用框） */
var vizMap={
 'l-gutenberg':'<svg width="120" height="64"><path d="M8 12 L112 12 L8 52 L112 52" stroke="#8fd9c4" stroke-width="2" fill="none"/><circle cx="8" cy="12" r="3" fill="#8fd9c4"/><circle cx="112" cy="12" r="3" fill="#8fd9c4"/></svg>',
 'l-bench':'<div style="font-size:15px;color:#8fd9c4;letter-spacing:6px">✦ ── ✧</div>',
 'l-serialpos':'<div style="display:flex;gap:8px"><i style="width:26px;height:26px;display:grid;place-items:center;background:#8fd9c4;color:#0d1512;border-radius:5px;font-style:normal;font-size:11px">A</i><i style="width:26px;height:26px;display:grid;place-items:center;background:#24302b;color:#6b7d77;border-radius:5px;font-style:normal;font-size:11px">B</i><i style="width:26px;height:26px;display:grid;place-items:center;background:#24302b;color:#6b7d77;border-radius:5px;font-style:normal;font-size:11px">C</i><i style="width:26px;height:26px;display:grid;place-items:center;background:#8fd9c4;color:#0d1512;border-radius:5px;font-style:normal;font-size:11px">D</i></div>',
 'l-reciprocity':'<div style="display:flex;align-items:center;gap:12px;font-size:12px"><span style="color:#8fd9c4">给予</span><span style="color:#5fb8a3">⟶</span><span style="color:#8fd9c4">回报</span></div>',
 'l-scarcity':'<div style="padding:8px 14px;background:rgba(143,217,196,.12);border:1px solid rgba(143,217,196,.4);border-radius:6px;color:#8fd9c4;font-size:12px">仅剩 2 件 · 限时</div>',
 'l-anchor':'<div style="display:flex;align-items:baseline;gap:10px"><b style="font-size:22px;color:#8fd9c4">¥999</b><s style="font-size:14px;color:#6b7d77">¥399</s></div>',
 'l-default':'<div style="width:46px;height:24px;border-radius:12px;background:#8fd9c4;position:relative"><i style="position:absolute;right:3px;top:3px;width:18px;height:18px;border-radius:50%;background:#0d1512"></i></div>',
 'l-loss':'<div style="display:flex;gap:18px;font-size:14px"><span style="color:#8fd9c4">+100 收益</span><span style="color:#c97070">−100 损失</span></div>',
 'l-endowment':'<div style="padding:8px 14px;border:1px solid #8fd9c4;border-radius:20px;color:#8fd9c4;font-size:11px">✓ 我的 · 已拥有</div>',
 'l-effort':'<div style="display:flex;align-items:center;gap:8px;font-size:12px;color:#9fb0aa"><span>A</span><span style="color:#8fd9c4">━━━━━ 最短</span><span>B</span></div>',
 'l-story':'<div style="display:flex;gap:10px;align-items:center;font-size:11px;color:#9fb0aa"><span style="color:#8fd9c4">起</span>—<span>承</span>—<span>转</span>—<span style="color:#8fd9c4">合</span></div>',
 'l-peak':'<div style="display:flex;gap:5px;align-items:flex-end;height:30px"><i style="width:8px;height:8px;background:#3c7d70;border-radius:2px"></i><i style="width:8px;height:26px;background:#8fd9c4;border-radius:2px"></i><i style="width:8px;height:10px;background:#3c7d70;border-radius:2px"></i></div>',
 'l-aesthetic2':'<div style="display:flex;gap:14px"><div style="width:56px;height:36px;background:#151917;border:1px solid #444;border-radius:2px;display:grid;place-items:center;font-size:9px;color:#888">粗糙</div><div style="width:56px;height:36px;background:#182622;border:1px solid rgba(143,217,196,.4);border-radius:9px;display:grid;place-items:center;font-size:9px;color:#8fd9c4;box-shadow:0 6px 16px rgba(0,0,0,.4)">精致</div></div>',
 'g-continuation':'<svg width="130" height="60"><path d="M10 45 Q65 5 120 45" stroke="#8fd9c4" stroke-width="2" fill="none" stroke-dasharray="4 3"/></svg>',
 'g-closure2':'<svg width="90" height="60"><circle cx="45" cy="30" r="22" stroke="#8fd9c4" stroke-width="3" fill="none" stroke-dasharray="90 20"/></svg>',
 'g-proximity2':'<div style="display:flex;gap:22px"><div style="display:flex;gap:3px"><i style="width:10px;height:10px;background:#8fd9c4;border-radius:50%"></i><i style="width:10px;height:10px;background:#8fd9c4;border-radius:50%"></i><i style="width:10px;height:10px;background:#8fd9c4;border-radius:50%"></i></div><div style="display:flex;gap:3px"><i style="width:10px;height:10px;background:#3c7d70;border-radius:50%"></i><i style="width:10px;height:10px;background:#3c7d70;border-radius:50%"></i><i style="width:10px;height:10px;background:#3c7d70;border-radius:50%"></i></div></div>',
 'g-similarity2':'<div style="display:flex;gap:6px"><i style="width:14px;height:14px;background:#8fd9c4;border-radius:50%"></i><i style="width:14px;height:14px;background:#8fd9c4;border-radius:50%"></i><i style="width:14px;height:14px;background:#3c7d70;border-radius:3px"></i><i style="width:14px;height:14px;background:#3c7d70;border-radius:3px"></i></div>',
 't-measure':'<div style="font-size:11px;color:#9fb0aa;max-width:150px;line-height:1.8;letter-spacing:.5px">舒适的阅读行宽约 45–75 字符，过长会让视线难以回行。</div>',
 't-counter':'<div style="font-size:40px;color:#8fd9c4;font-family:Georgia,serif;letter-spacing:6px">o e O</div>',
 't-terminal':'<div style="font-size:38px;color:#8fd9c4;font-family:Georgia,serif;letter-spacing:6px">a n r</div>',
 't-optical':'<div style="display:flex;align-items:baseline;gap:12px"><span style="font-size:14px;color:#6b7d77;font-family:Georgia,serif">Aa</span><span style="font-size:44px;color:#8fd9c4;font-family:Georgia,serif">Aa</span></div>',
 't-hinting':'<div style="font-size:11px;color:#8fd9c4;font-family:monospace;letter-spacing:2px">ill 111 III</div>',
 'c-value':'<div style="display:flex;border-radius:6px;overflow:hidden;width:160px"><i style="flex:1;height:34px;background:#f2f4f3"></i><i style="flex:1;height:34px;background:#a8b0ad"></i><i style="flex:1;height:34px;background:#6b7572"></i><i style="flex:1;height:34px;background:#1a2421"></i></div>',
 'c-chroma':'<div style="display:flex;border-radius:6px;overflow:hidden;width:160px"><i style="flex:1;height:34px;background:#8a9a94"></i><i style="flex:1;height:34px;background:#5fb8a3"></i><i style="flex:1;height:34px;background:#2fd6a0"></i></div>',
 'c-bezold':'<div style="display:flex;gap:6px"><div style="width:60px;height:44px;background:#f2f4f3;display:grid;place-items:center"><i style="width:26px;height:26px;background:#8a9a94"></i></div><div style="width:60px;height:44px;background:#0d1512;display:grid;place-items:center"><i style="width:26px;height:26px;background:#8a9a94"></i></div></div>',
 'l-hierarchy2':'<div style="display:flex;flex-direction:column;gap:5px;width:150px"><div style="height:16px;background:#8fd9c4;border-radius:3px;width:100%"></div><div style="height:9px;background:#3c7d70;border-radius:2px;width:70%"></div><div style="height:6px;background:#2a3a34;border-radius:2px;width:50%"></div></div>',
 'l-whitespace2':'<div style="width:160px;height:46px;border:1px dashed #3c7d70;border-radius:6px;display:grid;place-items:center"><div style="width:60px;height:22px;background:#8fd9c4;border-radius:4px"></div></div>',
 'm-timing':'<div style="display:flex;flex-direction:column;gap:6px;width:150px"><div style="height:6px;background:#3c7d70;border-radius:3px;width:40%"></div><div style="height:6px;background:#5fb8a3;border-radius:3px;width:70%"></div><div style="height:6px;background:#8fd9c4;border-radius:3px;width:100%"></div></div>',
 'a-contrast2':'<div style="display:flex;flex-direction:column;gap:4px;font-size:11px"><span style="color:#e8efec;background:#0d1512;padding:3px 8px;border-radius:3px">✓ 达标 7:1</span><span style="color:#6b7d77;background:#18181b;padding:3px 8px;border-radius:3px">✕ 不足 2:1</span></div>',
 'a-keyboard2':'<div style="display:flex;gap:6px;align-items:center"><kbd style="padding:6px 14px;background:#1b2622;border:1px solid #8fd9c4;border-radius:5px;color:#8fd9c4;font-size:11px;box-shadow:0 3px 0 #3c7d70">Tab</kbd><span style="color:#9fb0aa;font-size:11px">→ 切换焦点</span></div>',
 'd-component':'<div style="font-family:monospace;font-size:10px;color:#8fd9c4;border:1px solid rgba(143,217,196,.3);border-radius:6px;padding:8px 12px">Button { size, variant, disabled }</div>'
};
var covered={};
EX.forEach(function(d){(d.kbs||[]).forEach(function(id){covered[id]=1;});});
KX.forEach(function(k){
  if(covered[k.id]) return;
  // 没有专属可视化的词条（如各类定律）只留空，不生成三圆点占位示例——避免无用功
  if(!vizMap[k.id]) return;
  var viz=vizMap[k.id];
  var cid=k.id.replace(/[^a-z0-9]/gi,'-');
  EX.push({
    id:'auto-'+k.id, cat:kb2demo[k.cat]||'rules', name:k.term, en:k.en, label:'概念',
    tags:(k.tags||[]).slice(0,3).concat(['概念']), kbs:[k.id],
    desc:k.def, principle:(k.detail||k.def||'').slice(0,70),
    html:'<div class="ac-'+cid+'"><div class="ac-tag">DESIGN CONCEPT</div><div class="ac-en">'+k.en+'</div><div class="ac-term">'+k.term+'</div><div class="ac-viz">'+viz+'</div></div>',
    css:'.ac-'+cid+'{width:88%;max-width:250px;background:#1a1a1d;border:1px solid rgba(255,255,255,.55);border-radius:10px;padding:14px 16px;box-shadow:0 8px 24px rgba(0,0,0,.3)}'+
        '.ac-'+cid+' .ac-tag{font:8px monospace;letter-spacing:2px;color:#8a8a90}'+
        '.ac-'+cid+' .ac-en{font:italic 14px Georgia,serif;color:#f0f0ee;margin:6px 0 2px}'+
        '.ac-'+cid+' .ac-term{font-size:11px;color:#b8b8bd;margin-bottom:10px}'+
        '.ac-'+cid+' .ac-viz{display:flex;align-items:center;justify-content:center;min-height:44px}'
  });
});
