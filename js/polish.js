/* ============================================================
   polish.js — 示例精修与分类扩充
   A) 重写视觉粗糙 / 信息密度失衡的示例（保留 id/cat/文案/关联）
   B) 为示例偏少的分类补充新示例，统一深色舞台 + 主题色变量体系
   加载顺序：enhance.js 之后、dedupe.js / theme-demos.js 之前。
   所有 CSS 一律使用 var(--c1/c2/c3)、var(--dui-*) 与 rgba 白，
   保证跟随主题色调节、明暗主题切换（缩略/预览恒深色）。
   ============================================================ */
(function(){
  'use strict';
  var D=window.DEMOS||[];
  var byId={}; D.forEach(function(d){ byId[d.id]=d; });

  /* ---------------- A) 精修覆盖 ---------------- */
  var FIX={};

  /* b-spotlight —— 聚光追踪：原版光晕/文字 alpha 过低，初始几乎全黑不可读 */
  FIX['b-spotlight']={
    html:'<div class="d-spot"><span>MOVE CURSOR</span></div>',
    css:'.d-spot{position:relative;width:100%;height:150px;border-radius:14px;overflow:hidden;border:1px solid rgba(255,255,255,.09);'+
        'background:#12121b;'+
        'background-image:radial-gradient(250px circle at var(--mx,50%) var(--my,50%),color-mix(in srgb,var(--c1) 44%,transparent),transparent 68%),'+
        'radial-gradient(420px circle at var(--mx,50%) var(--my,50%),color-mix(in srgb,var(--c2) 18%,transparent),transparent 74%);'+
        'display:grid;place-items:center;transition:background-image .12s linear}\n'+
        '.d-spot span{font:700 11px monospace;letter-spacing:4px;color:#fff;pointer-events:none;'+
        'padding:10px 18px;border-radius:999px;background:rgba(0,0,0,.42);border:1px solid rgba(255,255,255,.22);'+
        'text-shadow:0 2px 12px rgba(0,0,0,.9),0 0 18px var(--c1);box-shadow:0 6px 22px rgba(0,0,0,.45)}'
  };

  /* r-shadow —— 阴影层级：白卡片站在深色底上，投影层次清晰可见 */
  FIX['r-shadow']={
    html:'<div class="pz-elev"><div class="pz-elev-row"><i style="--sh:0 1px 2px rgba(0,0,0,.45)">L1</i><i style="--sh:0 3px 8px rgba(0,0,0,.5)">L2</i><i style="--sh:0 8px 18px rgba(0,0,0,.55)">L3</i><i style="--sh:0 14px 30px rgba(0,0,0,.6)">L4</i><i style="--sh:0 22px 44px rgba(0,0,0,.66)">L5</i></div><div class="pz-elev-cap"><span>浅</span><span>投影递进 / Elevation</span><span>深</span></div></div>',
    css:'.pz-elev{width:88%;padding:18px 16px 12px;border-radius:16px;background:linear-gradient(180deg,rgba(255,255,255,.055),rgba(255,255,255,.012));border:1px solid rgba(255,255,255,.08)}\n'+
        '.pz-elev-row{display:flex;gap:13px;align-items:flex-end;justify-content:center}\n'+
        '.pz-elev-row i{width:54px;height:46px;border-radius:11px;box-shadow:var(--sh);background:linear-gradient(150deg,#fbfbfd,#dcdce2);color:#26262e;font:700 11px system-ui;font-style:normal;display:grid;place-items:center;transition:transform .25s}\n'+
        '.pz-elev-row i:hover{transform:translateY(-4px)}\n'+
        '.pz-elev-cap{display:flex;justify-content:space-between;margin-top:16px;font-size:9px;letter-spacing:.5px;color:var(--dui-mute)}\n'+
        '.pz-elev-cap span:nth-child(2){color:var(--c3)}'
  };

  /* v-line —— 折线绘制：网格 + 面积填充 + 描边动画 + 数据点 */
  FIX['v-line']={
    html:'<div class="pz-vline"><div class="pz-vl-head"><b>趋势</b><span>TREND · 7 DAYS</span></div><svg viewBox="0 0 280 120" preserveAspectRatio="none"><defs><linearGradient id="pzvl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--c1)" stop-opacity=".42"/><stop offset="1" stop-color="var(--c1)" stop-opacity="0"/></linearGradient></defs><path class="g" d="M0 24H280M0 58H280M0 92H280" stroke="rgba(255,255,255,.07)"/><path class="area" d="M8 96 L52 70 L96 80 L140 38 L184 54 L228 26 L272 40 L272 112 L8 112Z" fill="url(#pzvl)"/><path class="ln" d="M8 96 L52 70 L96 80 L140 38 L184 54 L228 26 L272 40" fill="none" stroke="var(--c1)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><g class="dots"><circle cx="8" cy="96" r="3.2"/><circle cx="52" cy="70" r="3.2"/><circle cx="96" cy="80" r="3.2"/><circle cx="140" cy="38" r="3.2"/><circle cx="184" cy="54" r="3.2"/><circle cx="228" cy="26" r="3.2"/><circle cx="272" cy="40" r="3.8"/></g></svg><div class="pz-vl-axis"><span>MON</span><span>TUE</span><span>WED</span><span>THU</span><span>FRI</span><span>SAT</span><span>SUN</span></div></div>',
    css:'.pz-vline{width:86%;padding:14px 16px 12px;border-radius:15px;background:rgba(255,255,255,.035);border:1px solid rgba(255,255,255,.07)}\n'+
        '.pz-vl-head{display:flex;align-items:baseline;justify-content:space-between;margin-bottom:8px}\n'+
        '.pz-vl-head b{font-size:13px;color:var(--dui-fg)}.pz-vl-head span{font:8px monospace;letter-spacing:1.2px;color:var(--dui-mute)}\n'+
        '.pz-vline svg{width:100%;height:110px;overflow:visible}\n'+
        '.pz-vline .ln{stroke-dasharray:520;stroke-dashoffset:520;animation:pzvldraw 2.4s cubic-bezier(.22,1,.3,1) forwards}\n'+
        '.pz-vline .area{opacity:0;animation:pzvlarea 1.2s .5s ease forwards}\n'+
        '.pz-vline .dots circle{fill:var(--dui-surface);stroke:var(--c2);stroke-width:2;opacity:0;animation:pzvldot .4s forwards}\n'+
        '.pz-vline .dots circle:nth-child(1){animation-delay:.3s}.pz-vline .dots circle:nth-child(2){animation-delay:.6s}.pz-vline .dots circle:nth-child(3){animation-delay:.9s}.pz-vline .dots circle:nth-child(4){animation-delay:1.2s}.pz-vline .dots circle:nth-child(5){animation-delay:1.5s}.pz-vline .dots circle:nth-child(6){animation-delay:1.8s}.pz-vline .dots circle:nth-child(7){animation-delay:2.1s;fill:var(--c1)}\n'+
        '.pz-vl-axis{display:flex;justify-content:space-between;margin-top:6px;font:8px monospace;letter-spacing:.4px;color:var(--dui-mute)}\n'+
        '@keyframes pzvldraw{to{stroke-dashoffset:0}}@keyframes pzvlarea{to{opacity:1}}@keyframes pzvldot{to{opacity:1}}'
  };

  /* x-double —— 双钻模型：完整四阶段 + 发散/收敛箭头 */
  FIX['x-double']={
    html:'<div class="pz-dd"><div class="pz-dd-lbl l">问题空间</div><div class="pz-dd-lbl r">方案空间</div><svg viewBox="0 0 300 130"><defs><linearGradient id="pzdd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="var(--c2)"/><stop offset="1" stop-color="var(--c1)"/></linearGradient></defs><path d="M12 18 L150 65 L12 112 Z" fill="var(--c1)" opacity=".1" stroke="url(#pzdd)" stroke-width="2" stroke-linejoin="round"/><path d="M288 18 L150 65 L288 112 Z" fill="var(--c2)" opacity=".1" stroke="url(#pzdd)" stroke-width="2" stroke-linejoin="round"/><path d="M150 65 L150 65" stroke="var(--c3)" stroke-width="3"/><circle cx="12" cy="18" r="3" fill="var(--c1)"/><circle cx="12" cy="112" r="3" fill="var(--c1)"/><circle cx="150" cy="65" r="4" fill="var(--c3)"/><circle cx="288" cy="18" r="3" fill="var(--c2)"/><circle cx="288" cy="112" r="3" fill="var(--c2)"/></svg><div class="pz-dd-ph"><span>① 探索</span><span>② 定义</span><span>③ 开发</span><span>④ 交付</span></div><div class="pz-dd-flow"><i>发散</i><b>← 聚焦 →</b><i>收敛</i></div></div>',
    css:'.pz-dd{width:88%;position:relative;padding:6px 0 0}\n'+
        '.pz-dd svg{width:100%;height:104px;overflow:visible}\n'+
        '.pz-dd-lbl{position:absolute;top:2px;font-size:9px;letter-spacing:1.5px;color:var(--dui-mute)}\n'+
        '.pz-dd-lbl.l{left:6%}.pz-dd-lbl.r{right:6%}\n'+
        '.pz-dd-ph{display:flex;justify-content:space-around;margin-top:-2px;font-size:9px;color:var(--dui-fg)}\n'+
        '.pz-dd-ph span{padding:3px 7px;border-radius:20px;background:var(--c1)14;border:1px solid var(--c1)33}\n'+
        '.pz-dd-flow{display:flex;justify-content:center;align-items:center;gap:10px;margin-top:10px;font-size:9px;color:var(--dui-mute)}\n'+
        '.pz-dd-flow b{color:var(--c3);font-weight:600;letter-spacing:1px}'
  };

  /* fb-empty —— 空状态：CSS 绘制收件盒插画 + 胶囊按钮 */
  FIX['fb-empty']={
    html:'<div class="pz-empty"><div class="pz-empty-art"><div class="pz-box"><div class="pz-lid"></div><div class="pz-mail"></div></div><i class="pz-sp s1"></i><i class="pz-sp s2"></i></div><h4>收件箱是空的</h4><p>新消息会在这里出现，先写第一封吧。</p><button>写消息 <span>→</span></button></div>',
    css:'.pz-empty{text-align:center}\n'+
        '.pz-empty-art{width:96px;height:74px;margin:0 auto 10px;position:relative}\n'+
        '.pz-box{position:absolute;left:14px;bottom:0;width:68px;height:44px;border-radius:8px 8px 12px 12px;background:linear-gradient(160deg,var(--c1)30,var(--c1)12);border:1px solid var(--c1)55;overflow:hidden}\n'+
        '.pz-lid{position:absolute;top:0;left:0;right:0;height:20px;background:var(--c1)22;border-bottom:1px solid var(--c1)44;transform:rotate(-6deg) translateY(-4px);transform-origin:left;transition:transform .5s cubic-bezier(.22,1,.3,1)}\n'+
        '.pz-mail{position:absolute;left:20px;top:14px;width:28px;height:18px;border-radius:3px;background:var(--dui-surface);border:1px solid var(--c2);opacity:.85}\n'+
        '.pz-empty:hover .pz-lid{transform:rotate(-22deg) translateY(-9px)}\n'+
        '.pz-sp{position:absolute;width:5px;height:5px;border-radius:50%;background:var(--c3);opacity:.6;animation:pzsp 2.6s ease-in-out infinite}\n'+
        '.pz-sp.s1{left:4px;top:16px}.pz-sp.s2{right:2px;top:8px;animation-delay:.8s}\n'+
        '.pz-empty h4{font-size:13px;color:var(--dui-fg);margin:0 0 5px;font-weight:650}\n'+
        '.pz-empty p{font-size:10px;color:var(--dui-mute);margin:0 0 14px;line-height:1.5}\n'+
        '.pz-empty button{border:0;cursor:pointer;padding:8px 18px;border-radius:30px;background:var(--c1);color:var(--on-accent);font-size:10.5px;font-weight:700;display:inline-flex;align-items:center;gap:8px;transition:transform .22s,box-shadow .22s;box-shadow:0 6px 18px var(--c1)33}\n'+
        '.pz-empty button:hover{transform:translateY(-2px);box-shadow:0 10px 26px var(--c1)55}\n'+
        '@keyframes pzsp{0%,100%{transform:translateY(0);opacity:.25}50%{transform:translateY(-7px);opacity:.85}}'
  };

  /* n-breadcrumb —— 面包屑：玻璃胶囊 + 箭头分隔 */
  FIX['n-breadcrumb']={
    html:'<nav class="pz-crumb"><a class="hc" title="首页"><svg viewBox="0 0 16 16" width="12" height="12"><path d="M2 7 8 2l6 5v6a1 1 0 0 1-1 1H9v-4H7v4H3a1 1 0 0 1-1-1Z" fill="currentColor"/></svg></a><span class="pz-sep">›</span><a>产品</a><span class="pz-sep">›</span><a>配件</a><span class="pz-sep">›</span><b>耳机</b></nav>',
    css:'.pz-crumb{display:inline-flex;align-items:center;gap:3px;padding:7px 9px;border-radius:30px;background:rgba(255,255,255,.045);border:1px solid rgba(255,255,255,.08);font-size:10.5px}\n'+
        '.pz-crumb a,.pz-crumb b{padding:4px 9px;border-radius:20px;white-space:nowrap;transition:all .2s}\n'+
        '.pz-crumb a{color:var(--dui-mute);text-decoration:none;cursor:pointer}\n'+
        '.pz-crumb a:hover{color:var(--dui-fg);background:rgba(255,255,255,.07)}\n'+
        '.pz-crumb a.hc{display:grid;place-items:center;padding:4px 7px}\n'+
        '.pz-crumb b{color:var(--on-accent);background:var(--c1);font-weight:650}\n'+
        '.pz-sep{color:var(--dui-mute);opacity:.5;font-size:13px}'
  };

  /* s2-r-radius —— 圆角层级：带数值与用途标注的样本卡 */
  FIX['s2-r-radius']={
    html:'<div class="pz-rad"><div class="pz-rad-i" style="--r:3px"><i></i><b>3</b><span>sm</span></div><div class="pz-rad-i" style="--r:8px"><i></i><b>8</b><span>md</span></div><div class="pz-rad-i" style="--r:14px"><i></i><b>14</b><span>lg</span></div><div class="pz-rad-i" style="--r:24px"><i></i><b>24</b><span>xl</span></div><div class="pz-rad-i" style="--r:50%"><i></i><b>∞</b><span>full</span></div></div>',
    css:'.pz-rad{display:flex;gap:10px}\n'+
        '.pz-rad-i{display:flex;flex-direction:column;align-items:center;gap:5px;width:50px}\n'+
        '.pz-rad-i i{width:46px;height:46px;border-radius:var(--r);background:linear-gradient(145deg,var(--c1),var(--c2));box-shadow:0 6px 16px var(--c1)22;transition:transform .25s}\n'+
        '.pz-rad-i:hover i{transform:translateY(-3px)}\n'+
        '.pz-rad-i b{font-size:10px;color:var(--c3);font-family:monospace}\n'+
        '.pz-rad-i span{font-size:8px;color:var(--dui-mute);letter-spacing:.5px}'
  };
  /* r-radius —— 同概念主条目，同步精修（不同配色表现同一标尺） */
  FIX['r-radius']={
    html:'<div class="pz-rad"><div class="pz-rad-i" style="--r:3px"><i></i><b>3</b><span>sm</span></div><div class="pz-rad-i" style="--r:8px"><i></i><b>8</b><span>md</span></div><div class="pz-rad-i" style="--r:14px"><i></i><b>14</b><span>lg</span></div><div class="pz-rad-i" style="--r:24px"><i></i><b>24</b><span>xl</span></div><div class="pz-rad-i" style="--r:50%"><i></i><b>∞</b><span>full</span></div></div>',
    css:FIX['s2-r-radius'].css
  };

  /* s2-r-spacing —— 间距节奏：标尺刻度 + 比例色块 */
  FIX['s2-r-spacing']={
    html:'<div class="pz-spc"><div class="pz-spc-t">SPACING SCALE <span>基于 4pt</span></div><div class="pz-spc-r"><span>4</span><i style="--w:4px"></i></div><div class="pz-spc-r"><span>8</span><i style="--w:8px"></i></div><div class="pz-spc-r"><span>16</span><i style="--w:16px"></i></div><div class="pz-spc-r"><span>24</span><i style="--w:24px"></i></div><div class="pz-spc-r"><span>32</span><i style="--w:32px"></i></div><div class="pz-spc-r"><span>48</span><i style="--w:48px"></i></div></div>',
    css:'.pz-spc{width:88%}\n'+
        '.pz-spc-t{display:flex;justify-content:space-between;font:8px monospace;letter-spacing:1.2px;color:var(--dui-mute);margin-bottom:10px}\n'+
        '.pz-spc-t span{letter-spacing:0}\n'+
        '.pz-spc-r{display:flex;align-items:center;gap:12px;margin-bottom:7px}\n'+
        '.pz-spc-r>span{width:20px;text-align:right;font:9px monospace;color:var(--c3)}\n'+
        '.pz-spc-r i{height:9px;width:var(--w);min-width:4px;border-radius:3px;background:linear-gradient(90deg,var(--c2),var(--c1));transition:filter .2s}\n'+
        '.pz-spc-r:hover i{filter:brightness(1.25)}'
  };

  /* r-type-token —— 字号令牌：真实字号样本代替纯数字 */
  FIX['r-type-token']={
    html:'<div class="pz-tt"><div style="--s:11px"><code>xs</code><span>Aa 设计</span><em>11</em></div><div style="--s:13px"><code>sm</code><span>Aa 设计</span><em>13</em></div><div style="--s:16px"><code>base</code><span>Aa 设计</span><em>16</em></div><div style="--s:20px"><code>lg</code><span>Aa 设计</span><em>20</em></div><div style="--s:26px"><code>xl</code><span>Aa 设计</span><em>26</em></div><div style="--s:34px"><code>3xl</code><span>Aa 设计</span><em>34</em></div></div>',
    css:'.pz-tt{width:90%;display:grid;gap:2px}\n'+
        '.pz-tt>div{display:grid;grid-template-columns:34px 1fr 22px;align-items:baseline;gap:10px;padding:3px 0;border-bottom:1px solid rgba(255,255,255,.055)}\n'+
        '.pz-tt code{font:9px monospace;color:var(--c3);letter-spacing:.3px}\n'+
        '.pz-tt span{font-size:var(--s);color:var(--dui-fg);line-height:1.2;font-weight:600;white-space:nowrap}\n'+
        '.pz-tt em{font:9px monospace;color:var(--dui-mute);font-style:normal;text-align:right}'
  };

  /* dv-heatmap —— 热力图：确定性数据 + 周/月轴 + 图例 */
  FIX['dv-heatmap']={
    html:'<div class="pz-hm"><div class="pz-hm-t"><b>活跃度</b><span>近 12 周</span></div><div class="pz-hm-grid" id="pzHM"></div><div class="pz-hm-lg"><span>少</span><i style="--a:.08"></i><i style="--a:.24"></i><i style="--a:.44"></i><i style="--a:.68"></i><i style="--a:.95"></i><span>多</span></div></div>',
    css:'.pz-hm{width:88%}\n'+
        '.pz-hm-t{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:9px;font-size:11px;color:var(--dui-fg)}\n'+
        '.pz-hm-t span{font:8px monospace;letter-spacing:1px;color:var(--dui-mute)}\n'+
        '.pz-hm-grid{display:grid;grid-template-columns:repeat(12,1fr);gap:5px}\n'+
        '.pz-hm-grid i{aspect-ratio:1;border-radius:3px;background:var(--c1);opacity:var(--o);transition:transform .2s,opacity .2s}\n'+
        '.pz-hm-grid i:hover{transform:scale(1.25);opacity:1}\n'+
        '.pz-hm-lg{display:flex;align-items:center;justify-content:flex-end;gap:4px;margin-top:10px;font-size:8px;color:var(--dui-mute)}\n'+
        '.pz-hm-lg i{width:11px;height:11px;border-radius:2px;background:var(--c1);opacity:var(--a)}',
    js:'var g=el.querySelector("#pzHM");if(g){for(var k=0;k<84;k++){var c=document.createElement("i");var v=(Math.sin(k*1.7)+Math.cos(k*.53)+2)/4;v=Math.max(.06,Math.min(1,v));c.style.setProperty("--o",(.12+v*.88).toFixed(2));c.title="Lv "+Math.round(v*4);g.appendChild(c);}}'
  };

  /* x-postel —— 宽容输入：卡片化布局 + 实时规范化结果 */
  FIX['x-postel']={
    html:'<div class="pz-post"><label>电话号码 <small>支持空格 / 连字符 / 括号</small></label><input class="pz-pi" placeholder="138 0013 8000" value="138-0013-8000"><div class="pz-po"><span>规范化结果</span><b>—</b></div><div class="pz-ph">波特曼法则：系统应宽容用户输入的各种格式。</div></div>',
    css:'.pz-post{width:min(300px,90%)}\n'+
        '.pz-post label{display:flex;justify-content:space-between;align-items:baseline;font-size:10px;color:var(--dui-fg);margin-bottom:7px}\n'+
        '.pz-post label small{font-size:8px;color:var(--dui-mute)}\n'+
        '.pz-pi{width:100%;padding:10px 13px;border-radius:9px;background:var(--dui-surface);border:1px solid rgba(255,255,255,.12);color:var(--c3);font-size:13px;letter-spacing:.5px;outline:none;transition:border-color .2s,box-shadow .2s}\n'+
        '.pz-pi:focus{border-color:var(--c1);box-shadow:0 0 0 3px var(--c1)22}\n'+
        '.pz-po{display:flex;justify-content:space-between;align-items:center;margin-top:10px;padding:8px 11px;border-radius:8px;background:var(--c1)0e;border:1px solid var(--c1)22;font-size:9px;color:var(--dui-mute)}\n'+
        '.pz-po b{font:600 11px monospace;color:var(--c1)}\n'+
        '.pz-ph{margin-top:9px;font-size:8.5px;color:var(--dui-mute);line-height:1.5}',
    js:'var i=el.querySelector(".pz-pi"),o=el.querySelector(".pz-po b");function f(){var d=(i.value||"").replace(/\\D/g,"").slice(0,11);o.textContent=d.replace(/(\\d{3})(\\d{4})(\\d{4})/,"$1 $2 $3")||"—";}if(i){i.addEventListener("input",f);f();}'
  };

  /* 应用覆盖：只替换展示层，保留 id / 分类 / 文案 / 关联 */
  /* ---- 视觉可达性修复：低 alpha / 低亮度导致几乎不可见 ---- */
  FIX['b-radial']={
    html:'<div class="d-radial"><i class="dr-a"></i><i class="dr-b"></i></div>',
    css:'.d-radial{position:relative;width:100%;height:130px;border-radius:12px;overflow:hidden;background:#0e0e16}\n'+
        '.d-radial i{position:absolute;width:190px;height:190px;border-radius:50%;filter:blur(12px)}\n'+
        '.dr-a{left:2%;top:-34%;background:radial-gradient(circle,color-mix(in srgb,var(--c1) 64%,transparent),transparent 68%);animation:drA 7s ease-in-out infinite}\n'+
        '.dr-b{right:0%;bottom:-48%;background:radial-gradient(circle,color-mix(in srgb,var(--c2) 54%,transparent),transparent 68%);animation:drB 7s ease-in-out infinite}\n'+
        '@keyframes drA{0%,100%{transform:translate(0,0)}50%{transform:translate(70px,46px)}}\n'+
        '@keyframes drB{0%,100%{transform:translate(0,0)}50%{transform:translate(-64px,-40px)}}'
  };
  FIX['b-beams']={
    html:'<div class="d-beams"><i></i><i></i><i></i><i></i></div>',
    css:'.d-beams{position:relative;width:100%;height:140px;border-radius:14px;overflow:hidden;background:#0d0d16}\n'+
        '.d-beams i{position:absolute;top:-60%;left:-30%;width:160%;height:220%;transform-origin:50% 50%;filter:blur(22px);opacity:.72;'+
        'background:linear-gradient(180deg,transparent,color-mix(in srgb,var(--c1) 64%,transparent),transparent);animation:bm 7s cubic-bezier(.22,1,.3,1) infinite alternate}\n'+
        '.d-beams i:nth-child(1){transform:rotate(18deg);animation-delay:0s}\n'+
        '.d-beams i:nth-child(2){transform:rotate(34deg);animation-delay:-1.7s;opacity:.58}\n'+
        '.d-beams i:nth-child(3){transform:rotate(-22deg);animation-delay:-3.4s;opacity:.62}\n'+
        '.d-beams i:nth-child(4){transform:rotate(-40deg);animation-delay:-5s;opacity:.5}\n'+
        '@keyframes bm{from{translate:0 -8%}to{translate:0 8%}}'
  };
  FIX['b-noisebg']={
    css:'.d-noisebg{position:relative;width:100%;height:150px;border-radius:14px;overflow:hidden;background:#101014;'+
        'background:radial-gradient(ellipse at 50% 40%,color-mix(in srgb,var(--c1) 12%,transparent),#101014 70%)}\n'+
        '.d-noisebg canvas{position:absolute;inset:0;width:100%;height:100%;display:block}\n'+
        '.d-noisebg .nb-hint{position:absolute;inset:0;display:grid;place-items:center;font:700 10px monospace;letter-spacing:3px;'+
        'color:#fff;pointer-events:none;text-shadow:0 2px 10px #000,0 0 16px var(--c1)}'
  };
  FIX['fx-frost']={
    css:'.d-fx-frost{width:100%;height:100%;position:relative;overflow:hidden;cursor:crosshair}\n'+
        '.d-fx-frost .base{position:absolute;inset:0;display:grid;place-items:center;background:linear-gradient(135deg,var(--c1),var(--c3),var(--c2));'+
        'font-size:12px;font-weight:750;color:#0d1512;text-shadow:0 1px 0 rgba(255,255,255,.4)}\n'+
        '.d-fx-frost .ice{position:absolute;inset:0;background:color-mix(in srgb,var(--c3) 42%,transparent);backdrop-filter:blur(8px);'+
        '-webkit-mask-image:radial-gradient(circle 70px at var(--mx,50%) var(--my,50%),transparent 0,#000 100%);'+
        'mask-image:radial-gradient(circle 70px at var(--mx,50%) var(--my,50%),transparent 0,#000 100%)}'
  };
  FIX['p-liquid-cursor']={
    css:'.plq{display:flex;justify-content:center}\n'+
        '.plq-box{position:relative;width:min(280px,88%);height:140px;border-radius:10px;overflow:hidden;background:#121b18;'+
        'border:1px solid color-mix(in srgb,var(--c3) 30%,transparent);cursor:none}\n'+
        '#plqCv{width:100%;height:100%;display:block}\n'+
        '.plq-hint{position:absolute;bottom:8px;left:0;right:0;text-align:center;font-size:9px;color:#c9d8d1;pointer-events:none;text-shadow:0 1px 6px #000}'
  };
  FIX['p-glass']={
    css:'.pgl{display:flex;justify-content:center}\n'+
        '.pgl-scene{position:relative;width:280px;max-width:100%;flex:none;height:140px;border-radius:10px;overflow:hidden;cursor:none;'+
        'background:repeating-linear-gradient(45deg,#283a32 0 12px,#30463b 12px 24px);border:1px solid color-mix(in srgb,var(--c3) 38%,transparent)}\n'+
        '.pgl-pattern{position:absolute;inset:0;background:radial-gradient(circle at 25% 30%,color-mix(in srgb,var(--c3) 76%,transparent),transparent 42%),'+
        'radial-gradient(circle at 75% 70%,color-mix(in srgb,var(--c1) 72%,transparent),transparent 44%)}\n'+
        '.pgl-lens{position:absolute;width:86px;height:86px;border-radius:50%;left:60px;top:30px;pointer-events:none;'+
        'backdrop-filter:blur(1px) saturate(1.6);-webkit-backdrop-filter:blur(1px) saturate(1.6);'+
        'border:2px solid color-mix(in srgb,var(--c3) 80%,transparent);transform:translate(-50%,-50%);'+
        'box-shadow:inset 0 0 24px color-mix(in srgb,var(--c3) 34%,transparent),inset -6px -6px 14px rgba(0,0,0,.3),0 10px 30px rgba(0,0,0,.4)}\n'+
        '.pgl-lens::before{content:"";position:absolute;top:8px;left:12px;width:26px;height:16px;border-radius:50%;'+
        'background:linear-gradient(120deg,rgba(255,255,255,.8),transparent);filter:blur(2px)}'
  };
  FIX['b-grid']={
    css:'.d-b-grid{width:94%;height:150px;border-radius:14px;background-color:#0d0d18;'+
        'background-image:linear-gradient(color-mix(in srgb,var(--c2) 36%,transparent) 1px,transparent 1px),'+
        'linear-gradient(90deg,color-mix(in srgb,var(--c2) 36%,transparent) 1px,transparent 1px);background-size:26px 26px;'+
        'mask-image:radial-gradient(ellipse at center,#000 40%,transparent 88%);'+
        '-webkit-mask-image:radial-gradient(ellipse at center,#000 40%,transparent 88%);animation:bgrid 5s linear infinite}\n'+
        '@keyframes bgrid{to{background-position:26px 26px}}'
  };
  FIX['b-dots']={
    css:'.d-b-dots{width:94%;height:150px;border-radius:14px;background-color:#0d0d16;'+
        'background-image:radial-gradient(circle,color-mix(in srgb,var(--c2) 60%,transparent) 2px,transparent 2px);background-size:18px 18px}'
  };
  FIX['c-oklch']={
    html:'<div class="d-c-oklch"><div class="bar"><i style="background:oklch(95% .08 300)"></i><i style="background:oklch(85% .12 300)"></i><i style="background:oklch(75% .16 300)"></i><i style="background:oklch(65% .19 300)"></i><i style="background:oklch(55% .21 300)"></i><i style="background:oklch(45% .19 300)"></i></div><code>oklch(65% .19 300)</code></div>',
    css:'.d-c-oklch{width:90%;display:flex;flex-direction:column;gap:10px}\n'+
        '.d-c-oklch .bar{display:flex;gap:5px}\n'+
        '.d-c-oklch i{flex:1;height:56px;border-radius:7px}\n'+
        '.d-c-oklch code{font-family:monospace;font-size:10px;color:var(--c3);display:block;text-align:center}'
  };
  FIX['c-mix']={
    css:'.d-c-mix{width:88%}.d-c-mix .bar{display:flex;gap:4px}.d-c-mix .bar span{flex:1;height:64px;border-radius:6px}\n'+
        '.d-c-mix code{display:block;text-align:center;font-family:monospace;font-size:10px;color:var(--c3);margin-top:10px}'
  };

  /* fx-ascii：Canvas fillStyle 不支持 CSS 变量，'var(--c1)' 是无效值，
     导致字符用透明背景色绘制、整块空白。改用 __accentRGB() 并加尺寸兜底。 */
  FIX['fx-ascii']={
    js:'var cv=el.querySelector(".ac"),ctx=cv.getContext("2d"),chars="01アイウエオカキクケコ#$%&",W,H,cols,drops=[];'+
       'function ac(){return __accentRGB?__accentRGB():"232,152,90"}'+
       'function resize(){var r=cv.getBoundingClientRect();W=Math.max(1,r.width||el.clientWidth);H=Math.max(1,r.height||el.clientHeight);'+
       'var d=window.devicePixelRatio||1;cv.width=Math.round(W*d);cv.height=Math.round(H*d);ctx.setTransform(d,0,0,d,0,0);'+
       'cols=Math.max(1,Math.floor(W/14));drops=Array(cols).fill(0).map(function(){return Math.random()*-40})}'+
       'resize();ctx.fillStyle="#0d0d16";ctx.fillRect(0,0,W,H);'+
       '(function draw(){ctx.fillStyle="rgba(13,13,22,.10)";ctx.fillRect(0,0,W,H);ctx.font="bold 14px monospace";'+
       'drops.forEach(function(y,i){for(var k=0;k<3;k++){var yy=y*14-k*16;if(yy<0||yy>H)continue;'+
       'ctx.fillStyle=k===0?(Math.random()>.9?"#fff":"rgb("+ac()+")"):"rgba("+ac()+","+(0.62-k*0.2).toFixed(2)+")";'+
       'ctx.fillText(chars[Math.floor(Math.random()*chars.length)],i*15,yy);}'+
       'if(y*14>H&&Math.random()>.975)drops[i]=0;else drops[i]+=.6});requestAnimationFrame(draw)})();'+
       'if(window.ResizeObserver)new ResizeObserver(resize).observe(el);'
  };

  /* s2-c-contrast：反面教材也要能看清标签，否则失去教学意义 */
  FIX['s2-c-contrast']={
    css:'.d-contrast{display:flex;gap:10px;width:100%}\n'+
        '.d-contrast>div{flex:1;padding:18px 10px;border-radius:10px;font-size:12px;font-weight:700;text-align:center}\n'+
        '.d-contrast .cc-good{background:var(--c1);color:#0b0b0c}\n'+
        '.d-contrast .cc-bad{background:color-mix(in srgb,var(--c1) 20%,#12121a);color:var(--c3)}\n'+
        '.d-contrast span{display:block;font-size:9px;font-weight:500;margin-top:6px;opacity:.85}'
  };

  /* t3-tilt：卡片原本只有 20% 透明度、静态几乎不可见，且倾斜靠交互才出现。
     改为初始就带 3D 倾角的实体玻璃卡，含图标/高光/投影，光标移动实时增强。 */
  FIX['t3-tilt']={
    html:'<div class="d-tilt"><div class="tilt-wrap"><div class="tilt-card"><div class="tilt-glow"></div>'+
         '<div class="tilt-ico">◆</div><b>TILT ME</b><small>移动光标试试</small></div></div>'+
         '<span class="tilt-hint">跟随指针 · 3D 倾斜</span></div>',
    css:'.d-tilt{display:flex;flex-direction:column;align-items:center;gap:12px;perspective:700px}\n'+
        '.tilt-wrap{perspective:inherit}\n'+
        '.tilt-card{position:relative;width:214px;height:130px;border-radius:16px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;'+
        'background:linear-gradient(135deg,color-mix(in srgb,var(--c1) 30%,#1a1a24),#14141e 58%,color-mix(in srgb,var(--c2) 18%,#12121b));'+
        'border:1px solid color-mix(in srgb,var(--c1) 58%,transparent);'+
        'box-shadow:0 18px 40px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.16),0 0 30px color-mix(in srgb,var(--c1) 16%,transparent);'+
        'transform:rotateX(var(--rx,10deg)) rotateY(var(--ry,-16deg));transform-style:preserve-3d;'+
        'transition:transform .18s ease,box-shadow .2s ease;overflow:hidden}\n'+
        '.tilt-glow{position:absolute;inset:0;background:radial-gradient(circle 92px at var(--mx,32%) var(--my,26%),rgba(255,255,255,.26),transparent 70%);pointer-events:none}\n'+
        '.tilt-ico{font-size:27px;color:var(--c3);text-shadow:0 0 18px color-mix(in srgb,var(--c1) 70%,transparent);transform:translateZ(26px)}\n'+
        '.tilt-card b{font-size:13px;font-weight:800;letter-spacing:3px;color:#fff;transform:translateZ(18px)}\n'+
        '.tilt-card small{font-size:9px;letter-spacing:1px;color:var(--c3);opacity:.92;transform:translateZ(14px)}\n'+
        '.tilt-hint{font-size:9px;letter-spacing:1.5px;color:var(--dui-mute,#9a9aa5)}',
    js:'var c=el.querySelector(".tilt-card"),w=el.querySelector(".d-tilt");'+
       'function set(rx,ry,mx,my){c.style.setProperty("--rx",rx);c.style.setProperty("--ry",ry);c.style.setProperty("--mx",mx);c.style.setProperty("--my",my)}'+
       'w.addEventListener("pointermove",function(e){var r=c.getBoundingClientRect();var x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;'+
       'set((.5-y)*20+"deg",(x-.5)*26+"deg",(x*100)+"%",(y*100)+"%")});'+
       'w.addEventListener("pointerleave",function(){set("10deg","-16deg","32%","26%")});'
  };

  /* b-cross：斜线原本仅 7% 透明度，深色底上几乎不可见。提亮交织线并加中心光晕。 */
  FIX['b-cross']={
    css:'.d-cross{position:relative;width:94%;height:150px;border-radius:14px;display:grid;place-items:center;overflow:hidden;'+
        'background:repeating-linear-gradient(45deg,color-mix(in srgb,var(--c2) 36%,transparent) 0 1.5px,transparent 1.5px 13px),'+
        'repeating-linear-gradient(-45deg,color-mix(in srgb,var(--c1) 32%,transparent) 0 1.5px,transparent 1.5px 13px),#0e0e18}\n'+
        '.d-cross::before{content:"";position:absolute;inset:0;background:radial-gradient(circle at 50% 50%,color-mix(in srgb,var(--c1) 24%,transparent),transparent 62%)}\n'+
        '.d-cross span{position:relative;font-size:14px;font-weight:800;letter-spacing:6px;color:#fff;'+
        'text-shadow:0 2px 12px #000,0 0 18px color-mix(in srgb,var(--c1) 60%,transparent)}'
  };

  /* === 全量视觉巡检修复（真实变量复核后的 6 个真问题） === */

  /* tx-emboss：基色 #1a1a26 在深色舞台几乎不可见，提亮为浅灰浮雕并加强双向高光 */
  FIX['tx-emboss']={
    css:'.d-tx-emboss{font-size:52px;font-weight:850;letter-spacing:4px;color:#5c5c70;'+
        'text-shadow:-1px -1px 2px rgba(255,255,255,.38),2px 2px 3px rgba(0,0,0,.95),0 0 26px color-mix(in srgb,var(--c1) 28%,transparent)}'
  };

  /* e-velocity：单条残影在动画 0%/100% 时 opacity=0，静态常看到空白。改为 4 条常驻拖影 */
  FIX['e-velocity']={
    html:'<div class="d-e-velocity"><i></i><i></i><i></i><i></i><b>MOTION</b></div>',
    css:'.d-e-velocity{width:94%;height:100px;position:relative;overflow:hidden;border-radius:10px;'+
        'background:linear-gradient(90deg,#0d0d16,#151520 60%,#0d0d16)}\n'+
        '.d-e-velocity i{position:absolute;top:42px;left:0;width:56px;height:12px;border-radius:6px;'+
        'background:linear-gradient(90deg,transparent,var(--c1),var(--c3));filter:blur(2px);'+
        'animation:vel 2.2s cubic-bezier(.5,0,.5,1) infinite}\n'+
        '.d-e-velocity i:nth-child(1){opacity:.95}\n'+
        '.d-e-velocity i:nth-child(2){opacity:.55;animation-delay:-.12s}\n'+
        '.d-e-velocity i:nth-child(3){opacity:.34;animation-delay:-.24s}\n'+
        '.d-e-velocity i:nth-child(4){opacity:.2;animation-delay:-.36s}\n'+
        '.d-e-velocity b{position:absolute;right:12px;bottom:8px;font:9px monospace;letter-spacing:2px;color:var(--c3);opacity:.85}\n'+
        '@keyframes vel{0%{transform:translateX(-70px) skewX(-35deg)}100%{transform:translateX(580px) skewX(-20deg)}}'
  };

  /* t3-depth：三层文字重叠居中且远景仅 20% 透明度+blur，整体近全黑。改为纵向错层并提亮 */
  FIX['t3-depth']={
    html:'<div class="d-t3-depth"><div class="depth"><span class="far">FAR</span><span class="mid">MID</span><span class="near">NEAR</span></div></div>',
    css:'.d-t3-depth .depth{width:300px;max-width:100%;flex:none;height:190px;position:relative;overflow:hidden;'+
        'background:radial-gradient(circle at 50% 45%,#181822,#0b0b12 72%)}\n'+
        '.d-t3-depth span{position:absolute;left:50%;font-weight:850;letter-spacing:3px;white-space:nowrap;transform:translateX(-50%)}\n'+
        '.d-t3-depth .far{top:20%;font-size:54px;color:color-mix(in srgb,var(--c2) 46%,transparent);filter:blur(3px)}\n'+
        '.d-t3-depth .mid{top:44%;font-size:36px;color:color-mix(in srgb,var(--c2) 78%,transparent);filter:blur(1px)}\n'+
        '.d-t3-depth .near{top:70%;font-size:20px;color:#fff;background:var(--c1);padding:8px 20px;border-radius:8px;'+
        'box-shadow:0 8px 30px color-mix(in srgb,var(--c1) 48%,transparent)}'
  };

  /* n-drawer：面板原动画大部分时间收起、文字 9~10px 且极暗。改为常驻展开、提亮文字与选中态 */
  FIX['n-drawer']={
    html:'<div class="d-drawer"><div class="dw-panel"><div class="dw-hd">MENU</div><a class="on">Overview</a><a>Analytics</a><a>Settings</a></div><div class="dw-mask"></div></div>',
    css:'.d-drawer{width:178px;height:142px;position:relative;overflow:hidden;border:1px solid rgba(255,255,255,.14);'+
        'border-radius:12px;background:#0e0e16}\n'+
        '.d-drawer .dw-panel{position:absolute;top:0;left:0;bottom:0;width:124px;display:flex;flex-direction:column;gap:6px;'+
        'background:linear-gradient(180deg,#24242e,#181820);border-right:1px solid color-mix(in srgb,var(--c1) 45%,transparent);'+
        'padding:14px 11px;box-sizing:border-box;animation:dwin 3.6s cubic-bezier(.22,1,.3,1) infinite}\n'+
        '.d-drawer .dw-hd{font-size:10px;font-weight:800;color:var(--c1);letter-spacing:2px;margin-bottom:4px}\n'+
        '.d-drawer a{display:block;font-size:11px;color:#cccdd6;padding:5px 8px;border-radius:6px}\n'+
        '.d-drawer a.on{color:#fff;background:color-mix(in srgb,var(--c1) 32%,transparent)}\n'+
        '.d-drawer .dw-mask{position:absolute;inset:0 0 0 124px;background:rgba(0,0,0,.5)}\n'+
        '@keyframes dwin{0%,100%{transform:translateX(0)}50%{transform:translateX(-9px)}}'
  };

  /* b-beams：4 层 160% 宽的大模糊渐变叠成一整块橙棕矩形，看不出光束。改为窄光束条+明确倾角 */
  FIX['b-beams']={
    html:'<div class="d-beams"><i></i><i></i><i></i><i></i></div>',
    css:'.d-beams{position:relative;width:100%;height:150px;border-radius:14px;overflow:hidden;'+
        'background:radial-gradient(ellipse at 50% 0%,#1a1218,#0d0d16 72%)}\n'+
        '.d-beams i{position:absolute;top:-20%;height:145%;width:28px;transform-origin:50% 0;filter:blur(6px);'+
        'background:linear-gradient(180deg,color-mix(in srgb,var(--c1) 80%,transparent),'+
        'color-mix(in srgb,var(--c2) 32%,transparent) 55%,transparent);'+
        'animation:bm 4.5s ease-in-out infinite alternate}\n'+
        '.d-beams i:nth-child(1){left:22%;--r:-18deg;animation-delay:0s}\n'+
        '.d-beams i:nth-child(2){left:42%;--r:-6deg;animation-delay:-1.1s;'+
        'background:linear-gradient(180deg,color-mix(in srgb,var(--c3) 76%,transparent),transparent)}\n'+
        '.d-beams i:nth-child(3){left:60%;--r:10deg;animation-delay:-2.2s}\n'+
        '.d-beams i:nth-child(4){left:78%;--r:22deg;animation-delay:-3.3s;opacity:.7}\n'+
        '@keyframes bm{from{transform:rotate(var(--r)) scaleY(.88)}to{transform:rotate(var(--r)) scaleY(1.14)}}'
  };

  /* fx-ascii：初始 drops 为 -40 行，字符需 900+ 帧才落入画面，静态永远空白。改为初始即铺满画面 */
  FIX['fx-ascii']={
    js:'var cv=el.querySelector(".ac"),ctx=cv.getContext("2d"),W,H,cols,drops=[],chars="01アイウエオカキクケコ#$%&";'+
       'function ac(){return __accentRGB?__accentRGB():"232,152,90"}'+
       'function resize(){var r=cv.getBoundingClientRect();W=Math.max(1,r.width||el.clientWidth);H=Math.max(1,r.height||el.clientHeight);'+
       'var d=window.devicePixelRatio||1;cv.width=Math.round(W*d);cv.height=Math.round(H*d);ctx.setTransform(d,0,0,d,0,0);'+
       'cols=Math.max(1,Math.floor(W/15));drops=Array(cols).fill(0).map(function(){return Math.random()*(H/15)})}'+
       'resize();ctx.fillStyle="#0d0d16";ctx.fillRect(0,0,W,H);'+
       '(function draw(){ctx.fillStyle="rgba(13,13,22,.08)";ctx.fillRect(0,0,W,H);ctx.font="bold 14px monospace";'+
       'for(var i=0;i<cols;i++){var y=drops[i]*15;'+
       'ctx.fillStyle="rgb("+ac()+")";ctx.fillText(chars[Math.floor(Math.random()*chars.length)],i*15,y);'+
       'ctx.fillStyle="rgba("+ac()+",.38)";ctx.fillText(chars[Math.floor(Math.random()*chars.length)],i*15,y-15);'+
       'if(y>H&&Math.random()>.97)drops[i]=0;else drops[i]+=.35}'+
       'requestAnimationFrame(draw)})();'+
       'if(window.ResizeObserver)new ResizeObserver(resize).observe(el);'
  };

  /* fx-frost：提示文字在 base 层被半透明霜冻层覆盖发灰。提到顶层并加高对比胶囊 */
  FIX['fx-frost']={
    html:'<div class="d-fx-frost" id="frostArea"><div class="base"></div><div class="ice"></div>'+
         '<span class="frost-tip">Move cursor to melt</span></div>',
    css:'.d-fx-frost{width:100%;height:100%;position:relative;overflow:hidden;cursor:crosshair;'+
        'border-radius:12px;background:linear-gradient(135deg,var(--c1),var(--c3),var(--c2))}\n'+
        '.d-fx-frost .base{position:absolute;inset:0}\n'+
        '.d-fx-frost .ice{position:absolute;inset:0;background:color-mix(in srgb,#f3e2cf 58%,transparent);'+
        'backdrop-filter:blur(9px);-webkit-backdrop-filter:blur(9px);'+
        '-webkit-mask-image:radial-gradient(circle 74px at var(--mx,50%) var(--my,50%),transparent 0,#000 100%);'+
        'mask-image:radial-gradient(circle 74px at var(--mx,50%) var(--my,50%),transparent 0,#000 100%)}\n'+
        '.d-fx-frost .frost-tip{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:3;'+
        'padding:9px 16px;border-radius:999px;font-size:12px;font-weight:800;white-space:nowrap;'+
        'color:#fff;background:rgba(12,14,18,.72);box-shadow:0 4px 18px rgba(0,0,0,.28);pointer-events:none}'
  };

  /* p-liquid-cursor：液态拖尾静止时聚成一点几乎空白，提示文字过暗。提亮提示并加静态引导点 */
  FIX['p-liquid-cursor']={
    html:'<div class="plq"><div class="plq-box" id="plqBox"><canvas id="plqCv" width="280" height="140"></canvas>'+
         '<span class="plq-hint">↗ 在此移动光标</span></div></div>',
    css:'.plq{display:flex;justify-content:center}\n'+
        '.plq-box{position:relative;width:min(280px,88%);height:140px;border-radius:10px;overflow:hidden;'+
        'background:radial-gradient(circle at 50% 45%,#1a2622,#101614 72%);'+
        'border:1px solid color-mix(in srgb,var(--c3) 40%,transparent);cursor:none}\n'+
        '#plqCv{width:100%;height:100%;display:block}\n'+
        '.plq-hint{position:absolute;bottom:9px;left:0;right:0;text-align:center;font-size:10px;font-weight:700;'+
        'letter-spacing:.5px;color:#fff;pointer-events:none;text-shadow:0 1px 8px #000,0 0 12px var(--c1)}'
  };

  /* fb-modal —— 原遮罩只包裹按钮（内容高 74px），弹窗底部溢出舞台。改为固定尺寸舞台 + 限高弹窗。 */
  FIX['fb-modal']={
    html:'<div class="d-fb-modal"><button class="mo-open">Open dialog</button><div class="mo-mask"><div class="mo-box"><div class="mo-icon">!</div><h4>Confirm action</h4><p>Are you sure you want to continue? This cannot be undone.</p><div class="mo-act"><button class="cancel">Cancel</button><button class="confirm">Confirm</button></div></div></div></div>',
    css:'.d-fb-modal{position:relative;width:100%;height:200px;display:grid;place-items:center;overflow:hidden;border-radius:14px;'+
        'border:1px solid rgba(255,255,255,.09);background:radial-gradient(circle at 50% 0,color-mix(in srgb,var(--c1) 10%,transparent),transparent 70%),#12161a}\n'+
        '.d-fb-modal .mo-open{padding:10px 20px;border:1px solid color-mix(in srgb,var(--c1) 52%,transparent);border-radius:999px;'+
        'background:color-mix(in srgb,var(--c1) 16%,transparent);color:var(--c3);font-size:11px;font-weight:700;transition:transform .25s,box-shadow .25s}\n'+
        '.d-fb-modal .mo-open:hover{transform:translateY(-2px);box-shadow:0 8px 22px color-mix(in srgb,var(--c1) 24%,transparent)}\n'+
        '.d-fb-modal .mo-mask{position:absolute;inset:0;padding:12px;display:grid;place-items:center;background:rgba(4,6,10,.76);'+
        'backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);opacity:0;pointer-events:none;transition:opacity .35s;z-index:20}\n'+
        '.d-fb-modal .mo-mask.open{opacity:1;pointer-events:auto}\n'+
        '.d-fb-modal .mo-box{width:min(320px,94%);max-height:calc(100% - 4px);overflow:auto;padding:16px 18px;border-radius:15px;'+
        'background:#191a20;border:1px solid rgba(255,255,255,.16);box-shadow:0 18px 44px rgba(0,0,0,.46);'+
        'transform:scale(.92) translateY(8px);transition:transform .35s var(--ease)}\n'+
        '.d-fb-modal .mo-mask.open .mo-box{transform:none}\n'+
        '.d-fb-modal .mo-icon{width:24px;height:24px;border-radius:50%;display:grid;place-items:center;margin-bottom:8px;'+
        'background:color-mix(in srgb,var(--c1) 22%,transparent);color:var(--c3);font-size:13px;font-weight:800}\n'+
        '.d-fb-modal .mo-box h4{margin:0 0 6px;font-size:14px;color:var(--dui-fg)}\n'+
        '.d-fb-modal .mo-box p{margin:0;font-size:10px;line-height:1.55;color:var(--dui-mute)}\n'+
        '.d-fb-modal .mo-act{display:flex;justify-content:flex-end;gap:8px;margin-top:12px}\n'+
        '.d-fb-modal .mo-act button{padding:7px 14px;border-radius:999px;font-size:10px;font-weight:700;border:1px solid rgba(255,255,255,.2);'+
        'background:transparent;color:var(--dui-mute)}\n'+
        '.d-fb-modal .mo-act .confirm{border-color:var(--c1);background:var(--c1);color:#0d1512}',
    js:'var m=el.querySelector(".mo-mask");el.querySelector(".mo-open").onclick=function(){m.classList.add("open")};'+
       'el.querySelector(".cancel").onclick=function(){m.classList.remove("open")};'+
       'el.querySelector(".confirm").onclick=function(){m.classList.remove("open")};'+
       'm.onclick=function(e){if(e.target===m)m.classList.remove("open")};'
  };

  /* m-cursor —— 原 JS 把坐标写在舞台 el 上，光晕容器有内边距，导致光斑与光标错位。改为绑定容器自身坐标。 */
  FIX['m-cursor']={
    html:'<div class="d-m-cursor"><span class="mc-hint">Move cursor around</span><span class="mc-dot"></span></div>',
    css:'.d-m-cursor{position:relative;width:100%;height:180px;border-radius:14px;overflow:hidden;cursor:crosshair;'+
        'display:grid;place-items:center;border:1px solid rgba(255,255,255,.08);'+
        'background:radial-gradient(180px circle at var(--mx,50%) var(--my,50%),color-mix(in srgb,var(--c1) 62%,transparent),transparent 70%),'+
        'radial-gradient(280px circle at var(--mx,50%) var(--my,50%),color-mix(in srgb,var(--c2) 22%,transparent),transparent 74%),#12161a}\n'+
        '.d-m-cursor .mc-hint{position:relative;z-index:2;padding:9px 16px;border-radius:999px;background:rgba(0,0,0,.46);'+
        'border:1px solid rgba(255,255,255,.18);color:var(--dui-fg);font-size:11px;font-weight:700;letter-spacing:.4px;'+
        'text-shadow:0 0 12px var(--c1);pointer-events:none}\n'+
        '.d-m-cursor .mc-dot{position:absolute;left:var(--mx,50%);top:var(--my,50%);z-index:3;width:10px;height:10px;'+
        'border-radius:50%;background:#fff;transform:translate(-50%,-50%);'+
        'box-shadow:0 0 0 5px color-mix(in srgb,var(--c1) 42%,transparent),0 0 22px var(--c1);pointer-events:none}',
    js:'var t=el.querySelector(".d-m-cursor")||el;function upd(e){var r=t.getBoundingClientRect();'+
       't.style.setProperty("--mx",(e.clientX-r.left)+"px");t.style.setProperty("--my",(e.clientY-r.top)+"px");}'+
       't.addEventListener("mousemove",upd);t.addEventListener("mouseenter",upd);'
  };

  /* s2-m-ripple —— var(--c1)66 属于无效颜色拼接，涟漪实际透明。改用 color-mix 并补状态反馈。 */
  FIX['s2-m-ripple']={
    html:'<div class="d-ripple"><button class="rp">Click me</button><span class="rp-tip">点击按钮任意位置</span></div>',
    css:'.d-ripple{display:flex;flex-direction:column;align-items:center;gap:14px}\n'+
        '.d-ripple .rp{position:relative;overflow:hidden;padding:12px 28px;border-radius:999px;'+
        'border:1px solid color-mix(in srgb,var(--c1) 58%,transparent);'+
        'background:color-mix(in srgb,var(--c1) 18%,transparent);color:var(--c3);font-size:12px;font-weight:750;'+
        'cursor:pointer;box-shadow:0 8px 24px color-mix(in srgb,var(--c1) 16%,transparent);transition:box-shadow .22s}\n'+
        '.d-ripple .rp.active{box-shadow:0 0 0 9px color-mix(in srgb,var(--c1) 28%,transparent),0 8px 30px color-mix(in srgb,var(--c1) 34%,transparent)}\n'+
        '.d-ripple .rp i{position:absolute;border-radius:50%;pointer-events:none;'+
        'background:color-mix(in srgb,var(--c1) 48%,transparent);'+
        'border:1px solid color-mix(in srgb,var(--c3) 72%,transparent);'+
        'transform:translate(-50%,-50%) scale(.05);animation:rp .9s cubic-bezier(.22,.7,.3,1) forwards}\n'+
        '@keyframes rp{0%{opacity:.95;transform:translate(-50%,-50%) scale(.05)}100%{opacity:0;transform:translate(-50%,-50%) scale(1)}}\n'+
        '.d-ripple .rp-tip{font-size:10px;color:var(--dui-mute);transition:color .25s}\n'+
        '.d-ripple .rp-tip.done{color:var(--c3)}',
    js:'var b=el.querySelector(".rp"),tip=el.querySelector(".rp-tip"),timer=0;'+
       'b.addEventListener("click",function(e){var r=b.getBoundingClientRect(),i=document.createElement("i");'+
       'var d=Math.max(r.width,r.height)*2.4,iw=i.style.width=i.style.height=d+"px";'+
       'var x=e.clientX?(e.clientX-r.left):r.width/2,y=e.clientY?(e.clientY-r.top):r.height/2;'+
       'i.style.left=x+"px";i.style.top=y+"px";b.appendChild(i);setTimeout(function(){i.remove()},940);'+
       'b.classList.add("active");setTimeout(function(){b.classList.remove("active")},520);'+
       'tip.textContent="Ripple triggered ✓";tip.classList.add("done");clearTimeout(timer);'+
       'timer=setTimeout(function(){tip.textContent="点击按钮任意位置";tip.classList.remove("done")},1400);});'
  };

  /* s2-cd-bento —— 原 grid 自动排布把第 4 格挤到第三行 16px 高。改为显式 grid-area 的 2×2+通栏结构。 */
  FIX['s2-cd-bento']={
    html:'<div class="d-bento"><div class="bc hero"><span class="bt-eyebrow">FEATURED</span><b>Hero</b><small>2 × 2 Focus</small></div>'+
         '<div class="bc b"><span>02</span><b>Fast</b></div><div class="bc c"><span>03</span><b>Simple</b></div>'+
         '<div class="bc d"><span>04</span><b>Scale</b><small>Responsive grid</small></div></div>',
    css:'.d-bento{width:92%;height:180px;display:grid;grid-template-columns:1.6fr 1fr;'+
        'grid-template-rows:1fr 1fr .72fr;grid-template-areas:"hero b" "hero c" "d d";gap:8px}\n'+
        '.d-bento .bc{position:relative;overflow:hidden;padding:12px 14px;border-radius:13px;'+
        'border:1px solid rgba(255,255,255,.13);background:linear-gradient(145deg,rgba(255,255,255,.075),rgba(255,255,255,.02));'+
        'display:flex;flex-direction:column;justify-content:space-between;color:var(--dui-fg);transition:transform .25s,border-color .25s}\n'+
        '.d-bento .bc:hover{transform:translateY(-2px);border-color:color-mix(in srgb,var(--c1) 55%,transparent)}\n'+
        '.d-bento .bc::after{content:"";position:absolute;inset:0;pointer-events:none;'+
        'background:radial-gradient(180px circle at 85% 0,color-mix(in srgb,var(--c1) 16%,transparent),transparent 70%)}\n'+
        '.d-bento .bc>*{position:relative;z-index:1}\n'+
        '.d-bento .hero{grid-area:hero;background:linear-gradient(150deg,color-mix(in srgb,var(--c1) 42%,#1b1c22),#1b1c22 72%);'+
        'border-color:color-mix(in srgb,var(--c1) 46%,transparent)}\n'+
        '.d-bento .b{grid-area:b}.d-bento .c{grid-area:c}.d-bento .d{grid-area:d;flex-direction:row;align-items:center}\n'+
        '.d-bento .bt-eyebrow,.d-bento small{font-size:8px;letter-spacing:1px;color:var(--dui-mute)}\n'+
        '.d-bento b{font-size:12px;font-weight:750;color:var(--dui-fg)}\n'+
        '.d-bento .hero b{font-size:20px}\n'+
        '.d-bento .bc>span:not(.bt-eyebrow){font:700 10px var(--mono,monospace);color:var(--c3)}'
  };

  Object.keys(FIX).forEach(function(id){
    var d=byId[id]; if(!d) return;
    var f=FIX[id];
    if(f.html!==undefined) d.html=f.html;
    if(f.css!==undefined) d.css=f.css;
    if(f.js!==undefined) d.js=f.js;
  });

  /* ---------------- B) 分类扩充：为偏少分类补充新示例 ---------------- */
  function mk(o){ D.push(o); }
  var W={};

  /* --- 3D 与空间 --- */
  W['t3-orbit-ring']={id:'t3-orbit-ring',cat:'3d',name:'轨道环',en:'Orbital Rings',label:'CSS',tags:['3D','轨道','perspective'],
    desc:'三层椭圆轨道以不同倾角与速度自转，制造深空仪表的空间感。',
    principle:'父级 preserve-3d，每层 rotateX 固定倾角后由 rotateZ 动画驱动。',
    prompt:'用 CSS 3D 绘制三层不同倾角的旋转轨道环，中心一颗发光核心，深色舞台，主题色点缀，带景深。',
    kbs:[],
    html:'<div class="w-orbit"><div class="w-orbit-c"></div><div class="w-orbit-r r1"></div><div class="w-orbit-r r2"></div><div class="w-orbit-r r3"></div></div>',
    css:'.w-orbit{width:190px;height:190px;position:relative;transform-style:preserve-3d;transform:rotateX(60deg)}\n'+
        '.w-orbit-r{position:absolute;border-radius:50%;border:2px solid var(--c1);opacity:.8;animation:wspin 9s linear infinite;box-shadow:0 0 12px var(--c1)33,inset 0 0 12px var(--c1)22}\n'+
        '.w-orbit-r.r1{inset:0;animation-duration:7s;transform:rotateX(16deg);border-color:var(--c2)}\n'+
        '.w-orbit-r.r2{inset:30px;animation-duration:10s;transform:rotateX(-14deg)}\n'+
        '.w-orbit-r.r3{inset:60px;animation-duration:5s;transform:rotateX(26deg);border-color:var(--c3)}\n'+
        '.w-orbit-c{position:absolute;left:50%;top:50%;width:20px;height:20px;margin:-10px;border-radius:50%;background:var(--c1);box-shadow:0 0 30px 10px var(--c1)77;z-index:2}\n'+
        '@keyframes wspin{to{transform:rotateZ(360deg)}}'};

  W['t3-horizon']={id:'t3-horizon',cat:'3d',name:'透视地平线',en:'Perspective Horizon',label:'CSS',tags:['3D','网格','地平线'],
    desc:'透视网格向地平线收束，配合渐变天空与发光日轮，营造纵深空间。',
    principle:'用两组 repeating-linear-gradient 配合 perspective 与 rotateX 生成地平面。',
    prompt:'创建一个赛博朋克风格的透视网格地平线，远处有发光日轮和渐变天空，深色背景，主题色点缀。',
    kbs:[],
    html:'<div class="w-horizon"><svg viewBox="0 0 400 200" preserveAspectRatio="none"><defs><linearGradient id="wHg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--c1)" stop-opacity=".05"/><stop offset="1" stop-color="var(--c1)" stop-opacity=".7"/></linearGradient></defs><g stroke="url(#wHg)" stroke-width="1.4" fill="none"><path d="M200 100 L-140 200 M200 100 L-40 200 M200 100 L70 200 M200 100 L150 200 M200 100 L200 200 M200 100 L250 200 M200 100 L330 200 M200 100 L440 200 M200 100 L540 200"/><path d="M0 112 H400 M0 126 H400 M0 144 H400 M0 166 H400 M0 194 H400"/></g></svg><div class="w-sunglow"></div><div class="w-sun"></div><div class="w-haze"></div></div>',
    css:'.w-horizon{position:relative;width:100%;height:200px;overflow:hidden;background:linear-gradient(180deg,#0b0b12,#141018 62%,#0b0b12)}\n'+
        '.w-horizon svg{position:absolute;inset:0;width:100%;height:100%}\n'+
        '.w-sunglow{position:absolute;left:50%;top:56px;width:260px;height:150px;transform:translateX(-50%);background:radial-gradient(ellipse,var(--c1)30,transparent 68%);pointer-events:none}\n'+
        '.w-sun{position:absolute;left:50%;top:52px;width:74px;height:74px;transform:translateX(-50%);border-radius:50%;background:linear-gradient(180deg,var(--c3),var(--c1));box-shadow:0 0 40px 10px var(--c1)44}\n'+
        '.w-haze{position:absolute;left:0;right:0;top:0;height:52%;background:linear-gradient(180deg,#0b0b12 2%,transparent);pointer-events:none}'};

  /* --- 滚动动效 --- */
  W['s-reveal-lines']={id:'s-reveal-lines',cat:'scroll',name:'逐行揭示',en:'Line Reveal',label:'JS',tags:['滚动','文字','揭示'],
    desc:'文本逐行从遮罩下方滑入，配合轻微位移与视差错峰，制造阅读节奏。',
    principle:'每行包裹 overflow:hidden，内层 translateY(100%)→0，用 delay 递进。',
    prompt:'实现一段标题文字逐行揭示的动效，每行从遮罩下方滑入，带错峰延迟和渐显，深色背景，主题色高亮。',
    kbs:[],
    html:'<div class="w-lines"><div><span>好的设计</span></div><div><span>不是加法，</span></div><div><span>而是<em>克制</em>。</span></div></div>',
    css:'.w-lines{font-size:26px;font-weight:750;line-height:1.35;color:var(--dui-fg);letter-spacing:-.02em}\n'+
        '.w-lines>div{overflow:hidden}\n'+
        '.w-lines span{display:block;transform:translateY(110%);animation:wline .8s cubic-bezier(.22,1,.3,1) forwards}\n'+
        '.w-lines>div:nth-child(2) span{animation-delay:.16s}.w-lines>div:nth-child(3) span{animation-delay:.32s}\n'+
        '.w-lines em{font-style:normal;color:var(--c1)}\n'+
        '@keyframes wline{to{transform:translateY(0)}}'};

  W['s-rail']={id:'s-rail',cat:'scroll',name:'横向叙事轨道',en:'Horizontal Story Rail',label:'CSS',tags:['滚动','横向','卡片'],
    desc:'卡片沿横向轨道循环流动，模拟横向滚动叙事的时间轴。',
    principle:'flex 轨道配合 translateX 无限滚动动画，两端用遮罩柔化。',
    prompt:'实现一条横向滚动的叙事卡片轨道，卡片匀速循环流动，两端渐隐，卡片含序号与标题，深色玻璃质感，主题色点缀。',
    kbs:[],
    html:'<div class="w-rail"><div class="w-rail-t">SCROLL STORY →</div><div class="w-rail-v"><div class="w-rail-i"><b>01</b><span>洞察</span></div><div class="w-rail-i"><b>02</b><span>定义</span></div><div class="w-rail-i"><b>03</b><span>原型</span></div><div class="w-rail-i"><b>04</b><span>验证</span></div><div class="w-rail-i"><b>05</b><span>交付</span></div><div class="w-rail-i"><b>06</b><span>复盘</span></div></div></div>',
    css:'.w-rail{width:92%;overflow:hidden}\n'+
        '.w-rail-t{font:8px monospace;letter-spacing:1.6px;color:var(--dui-mute);margin-bottom:10px}\n'+
        '.w-rail-v{display:flex;gap:12px;width:max-content;animation:wrail 12s linear infinite;mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)}\n'+
        '.w-rail-v:hover{animation-play-state:paused}\n'+
        '.w-rail-i{width:100px;height:64px;border-radius:11px;padding:12px;box-sizing:border-box;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);display:flex;flex-direction:column;justify-content:space-between}\n'+
        '.w-rail-i b{font:700 15px monospace;color:var(--c1)}\n'+
        '.w-rail-i span{font-size:10px;color:var(--dui-fg)}\n'+
        '@keyframes wrail{to{transform:translateX(-50%)}}'};

  /* --- 图标装饰 --- */
  W['i-state']={id:'i-state',cat:'icon',name:'图标按钮状态',en:'Icon Button States',label:'CSS',tags:['图标','按钮','状态'],
    desc:'同一图标按钮的默认、悬停、按下、禁用与选中五态对照，体现微交互反馈。',
    principle:'用同一尺寸热区配合色彩、位移、环光圈表达不同交互状态。',
    prompt:'设计一个图标按钮的五种交互状态展示：默认、悬停、按下、禁用、选中，深色界面，主题色点缀，统一圆角热区。',
    kbs:[],
    html:'<div class="w-ist"><div class="w-is" data-s="默认"><svg viewBox="0 0 20 20"><path d="M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm0 3v4l3 2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></div><div class="w-is hv" data-s="悬停"><svg viewBox="0 0 20 20"><path d="M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm0 3v4l3 2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></div><div class="w-is pr" data-s="按下"><svg viewBox="0 0 20 20"><path d="M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm0 3v4l3 2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></div><div class="w-is ds" data-s="禁用"><svg viewBox="0 0 20 20"><path d="M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm0 3v4l3 2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></div><div class="w-is on" data-s="选中"><svg viewBox="0 0 20 20"><path d="M10 3a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm0 3v4l3 2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg></div></div>',
    css:'.w-ist{display:flex;gap:14px}\n'+
        '.w-is{width:44px;display:flex;flex-direction:column;align-items:center;gap:6px;position:relative}\n'+
        '.w-is svg{width:38px;height:38px;padding:9px;box-sizing:border-box;border-radius:11px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);color:var(--dui-fg)}\n'+
        '.w-is::after{content:attr(data-s);font-size:8px;color:var(--dui-mute)}\n'+
        '.w-is.hv svg{color:var(--c1);border-color:var(--c1);background:var(--c1)14;transform:translateY(-2px);box-shadow:0 6px 16px var(--c1)22}\n'+
        '.w-is.pr svg{color:var(--c1);background:var(--c1)28;transform:scale(.92)}\n'+
        '.w-is.ds svg{opacity:.3}\n'+
        '.w-is.on svg{color:var(--on-accent);background:var(--c1);border-color:var(--c1)}'};

  W['i-stroke']={id:'i-stroke',cat:'icon',name:'描边绘制图标',en:'Stroke Draw Icons',label:'CSS',tags:['图标','描边','动画'],
    desc:'图标以 stroke-dasharray 从无到有逐笔画出，带来书写般的生成感。',
    principle:'设置足够大的 dasharray/dashoffset，用动画把 offset 归零。',
    prompt:'实现三个线性图标（播放、下载、设置）用描边动画逐笔画出，深色背景，主题色线条，循环播放。',
    kbs:[],
    html:'<div class="w-sd"><svg viewBox="0 0 36 36"><path class="a" d="M12 8 27 18 12 28Z"/><path class="b" d="M18 6v16m-6-6 6 6 6-6"/></svg><svg viewBox="0 0 36 36"><path class="c" d="M18 5v18m-7-7 7 7 7-7M7 29h22"/></svg><svg viewBox="0 0 36 36"><circle class="d" cx="18" cy="18" r="6"/><path class="e" d="M18 4v5m0 18v5M4 18h5m18 0h5M8 8l4 4m12 12 4 4M28 8l-4 4M12 24l-4 4"/></svg></div>',
    css:'.w-sd{display:flex;gap:18px}\n'+
        '.w-sd svg{width:56px;height:56px;fill:none;stroke:var(--c1);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}\n'+
        '.w-sd path,.w-sd circle{stroke-dasharray:120;stroke-dashoffset:120;animation:wsddraw 2.2s cubic-bezier(.4,0,.2,1) infinite}\n'+
        '.w-sd .b,.w-sd .c,.w-sd .e{animation-delay:.3s}\n'+
        '.w-sd .d{stroke-dasharray:40;stroke-dashoffset:40;animation-delay:.5s}\n'+
        '@keyframes wsddraw{0%{stroke-dashoffset:120}55%,90%{stroke-dashoffset:0}100%{stroke-dashoffset:120}}'};

  /* --- 数据可视化 --- */
  W['dv-stackbar']={id:'dv-stackbar',cat:'dataviz',name:'堆叠柱状图',en:'Stacked Bars',label:'CSS',tags:['图表','堆叠','对比'],
    desc:'每根柱由多段构成，既看总量又看构成，颜色由主题色阶派生。',
    principle:'flex 纵向堆叠，各段高度按数据占比，配合圆角端点与网格基线。',
    prompt:'绘制一组堆叠柱状图，每根柱由三段构成展示总量与占比，深色背景，主题色阶配色，带数值标签和网格线。',
    kbs:[],
    html:'<div class="w-sb"><div class="w-sb-g"></div><div class="w-sb-b"><i style="--h:38%;--c:var(--c2)"></i><i style="--h:26%;--c:var(--c1)"></i><i style="--h:14%;--c:var(--c3)"></i></div><div class="w-sb-b"><i style="--h:24%;--c:var(--c2)"></i><i style="--h:36%;--c:var(--c1)"></i><i style="--h:20%;--c:var(--c3)"></i></div><div class="w-sb-b"><i style="--h:46%;--c:var(--c2)"></i><i style="--h:18%;--c:var(--c1)"></i><i style="--h:28%;--c:var(--c3)"></i></div><div class="w-sb-b"><i style="--h:30%;--c:var(--c2)"></i><i style="--h:30%;--c:var(--c1)"></i><i style="--h:22%;--c:var(--c3)"></i></div><div class="w-sb-b"><i style="--h:20%;--c:var(--c2)"></i><i style="--h:44%;--c:var(--c1)"></i><i style="--h:16%;--c:var(--c3)"></i></div></div>',
    css:'.w-sb{position:relative;width:86%;height:150px;display:flex;align-items:flex-end;justify-content:space-around;padding-bottom:2px}\n'+
        '.w-sb-g{position:absolute;inset:0 0 2px;background:repeating-linear-gradient(180deg,rgba(255,255,255,.06) 0 1px,transparent 1px 30px);pointer-events:none}\n'+
        '.w-sb-b{position:relative;width:30px;height:100%;display:flex;flex-direction:column-reverse;justify-content:flex-start;gap:2px}\n'+
        '.w-sb-b i{display:block;width:100%;height:var(--h);background:var(--c);border-radius:2px;transform-origin:bottom;animation:wbgrow .9s cubic-bezier(.22,1,.3,1) backwards}\n'+
        '.w-sb-b i:nth-child(3){border-radius:5px 5px 2px 2px}\n'+
        '.w-sb-b:nth-child(2) i:nth-child(1){animation-delay:.08s}.w-sb-b:nth-child(3) i:nth-child(1){animation-delay:.16s}.w-sb-b:nth-child(4) i:nth-child(1){animation-delay:.24s}.w-sb-b:nth-child(5) i:nth-child(1){animation-delay:.32s}\n'+
        '@keyframes wbgrow{from{transform:scaleY(0)}}'};

  W['dv-bullet']={id:'dv-bullet',cat:'dataviz',name:'子弹图',en:'Bullet Chart',label:'CSS',tags:['图表','指标','目标'],
    desc:'在一条轴上同时呈现实际值、目标刻度与定性区间，信息密度高且克制。',
    principle:'背景分段区间 + 中央实际条 + 目标竖线三层叠加。',
    prompt:'实现一个仪表盘子弹图：横向分段背景区间、实际值条、目标刻度竖线，深色背景，主题色点缀，带数值标注。',
    kbs:[],
    html:'<div class="w-bl"><div class="w-bl-h"><b>转化率</b><span>实际 68% · 目标 80%</span></div><div class="w-bl-track"><div class="w-bl-zones"><i></i><i></i><i></i></div><div class="w-bl-bar"></div><div class="w-bl-target"></div></div><div class="w-bl-sc"><span>0</span><span>25</span><span>50</span><span>75</span><span>100</span></div></div>',
    css:'.w-bl{width:88%}\n'+
        '.w-bl-h{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:10px}\n'+
        '.w-bl-h b{font-size:11px;color:var(--dui-fg)}.w-bl-h span{font:9px monospace;color:var(--c3)}\n'+
        '.w-bl-track{position:relative;height:24px;border-radius:6px;overflow:hidden;background:rgba(255,255,255,.03)}\n'+
        '.w-bl-zones{position:absolute;inset:0;display:flex;gap:2px}\n'+
        '.w-bl-zones i{flex:1;background:var(--c1);opacity:.1}.w-bl-zones i:nth-child(2){opacity:.16}.w-bl-zones i:nth-child(3){opacity:.24}\n'+
        '.w-bl-bar{position:absolute;left:0;top:6px;height:12px;width:68%;border-radius:4px;background:linear-gradient(90deg,var(--c2),var(--c1));transform-origin:left;animation:wblgrow 1.1s cubic-bezier(.22,1,.3,1)}\n'+
        '.w-bl-target{position:absolute;left:80%;top:2px;bottom:2px;width:2.5px;background:var(--dui-fg);border-radius:2px}\n'+
        '.w-bl-sc{display:flex;justify-content:space-between;margin-top:6px;font:8px monospace;color:var(--dui-mute)}\n'+
        '@keyframes wblgrow{from{transform:scaleX(0)}}'};

  /* --- 导航组件 --- */
  W['n-mega']={id:'n-mega',cat:'nav',name:'巨型菜单',en:'Mega Menu',label:'CSS',tags:['导航','菜单','分组'],
    desc:'多列分组的下拉面板，把大量入口一次铺开，减少层级跳转。',
    principle:'顶部触发 + 网格分组列 + 分隔与高亮，适合内容丰富的一级导航。',
    prompt:'设计一个桌面端巨型导航菜单：顶部触发按钮，下拉多列分组链接，带图标与描述，深色玻璃质感，主题色高亮。',
    kbs:[],
    html:'<div class="w-mega"><div class="w-mega-top">产品 <span>▾</span></div><div class="w-mega-p"><div><h5>设计</h5><a>组件库</a><a>设计系统</a><a>图标</a></div><div><h5>开发</h5><a>文档</a><a>API</a><a>SDK</a></div><div><h5>资源</h5><a>模板</a><a>教程</a><a>社区</a></div></div></div>',
    css:'.w-mega{width:min(340px,92%)}\n'+
        '.w-mega-top{display:inline-flex;align-items:center;gap:6px;padding:7px 15px;border-radius:9px;background:var(--c1);color:var(--on-accent);font-size:10.5px;font-weight:700}\n'+
        '.w-mega-top span{font-size:9px}\n'+
        '.w-mega-p{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-top:8px;padding:14px;border-radius:12px;background:rgba(255,255,255,.045);border:1px solid rgba(255,255,255,.09);box-shadow:0 14px 32px rgba(0,0,0,.35)}\n'+
        '.w-mega-p h5{margin:0 0 8px;font-size:9px;letter-spacing:1px;color:var(--c3);text-transform:uppercase}\n'+
        '.w-mega-p a{display:block;font-size:9.5px;color:var(--dui-mute);padding:3px 0;cursor:pointer;transition:color .2s,transform .2s}\n'+
        '.w-mega-p a:hover{color:var(--dui-fg);transform:translateX(3px)}'};

  W['n-seg-icon']={id:'n-seg-icon',cat:'nav',name:'图标分段控件',en:'Icon Segmented',label:'CSS',tags:['导航','分段','图标'],
    desc:'带图标的分段切换，滑块在选项间平滑移动，明确当前所处视图。',
    principle:'绝对定位滑块按索引 translateX，内容层叠于滑块之上。',
    prompt:'实现一个带图标的分段控件，三个选项，选中滑块平滑滑动，深色背景，主题色滑块，胶囊圆角。',
    kbs:[],
    html:'<div class="w-seg"><span class="w-seg-s"></span><button class="on"><svg viewBox="0 0 16 16"><rect x="2" y="2" width="5" height="5" fill="currentColor"/><rect x="9" y="2" width="5" height="5" fill="currentColor"/><rect x="2" y="9" width="5" height="5" fill="currentColor"/><rect x="9" y="9" width="5" height="5" fill="currentColor"/></svg>网格</button><button><svg viewBox="0 0 16 16"><path d="M2 3h12v10H2zM2 6h12M2 9h12" stroke="currentColor" stroke-width="1.4" fill="none"/></svg>列表</button><button><svg viewBox="0 0 16 16"><path d="M3 4h10M3 8h7M3 12h10" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>紧凑</button></div>',
    css:'.w-seg{position:relative;display:flex;padding:4px;border-radius:12px;background:rgba(255,255,255,.045);border:1px solid rgba(255,255,255,.08)}\n'+
        '.w-seg button{position:relative;z-index:1;width:76px;height:34px;border:0;background:none;color:var(--dui-mute);font-size:9.5px;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:5px;border-radius:9px;transition:color .25s}\n'+
        '.w-seg button svg{width:13px;height:13px}\n'+
        '.w-seg button.on{color:var(--on-accent)}\n'+
        '.w-seg-s{position:absolute;left:4px;top:4px;width:76px;height:34px;border-radius:9px;background:var(--c1);box-shadow:0 4px 12px var(--c1)33;transition:transform .35s cubic-bezier(.34,1.4,.64,1)}',
    js:'var b=el.querySelectorAll(".w-seg button"),s=el.querySelector(".w-seg-s");b.forEach(function(x,i){x.addEventListener("click",function(){b.forEach(function(y){y.classList.remove("on")});x.classList.add("on");s.style.transform="translateX("+(i*76)+"px)";});});'};

  /* --- 表单控件 --- */
  W['f-dualrange']={id:'f-dualrange',cat:'form',name:'双端滑块',en:'Dual Range',label:'JS',tags:['表单','滑块','区间'],
    desc:'两个手柄共同框定一个区间，用于筛选价格、时间等范围值。',
    principle:'两条 range 叠加，动态计算填充条 left/width，处理手柄交叉约束。',
    prompt:'实现一个双端区间滑块，两个手柄可拖动，中间填充区随区间变化，深色背景，主题色填充，带数值显示。',
    kbs:[],
    html:'<div class="w-dr"><div class="w-dr-h"><span>价格区间</span><b id="wDrV">¥200 – ¥800</b></div><div class="w-dr-t"><div class="w-dr-f" id="wDrF"></div><input type="range" id="wDrA" min="0" max="1000" value="200"><input type="range" id="wDrB" min="0" max="1000" value="800"></div></div>',
    css:'.w-dr{width:min(280px,90%)}\n'+
        '.w-dr-h{display:flex;justify-content:space-between;align-items:baseline;margin-bottom:14px}\n'+
        '.w-dr-h span{font-size:10px;color:var(--dui-fg)}.w-dr-h b{font:600 10px monospace;color:var(--c3)}\n'+
        '.w-dr-t{position:relative;height:22px}\n'+
        '.w-dr-t::before{content:"";position:absolute;left:0;right:0;top:10px;height:4px;border-radius:4px;background:rgba(255,255,255,.12)}\n'+
        '.w-dr-f{position:absolute;top:10px;height:4px;border-radius:4px;background:linear-gradient(90deg,var(--c2),var(--c1))}\n'+
        '.w-dr-t input{position:absolute;left:0;top:0;width:100%;height:22px;margin:0;background:none;pointer-events:none;-webkit-appearance:none;appearance:none}\n'+
        '.w-dr-t input::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:16px;height:16px;border-radius:50%;background:var(--c1);border:3px solid var(--dui-surface);box-shadow:0 0 0 1px var(--c1),0 2px 8px var(--c1)55;pointer-events:auto;cursor:grab}\n'+
        '.w-dr-t input::-moz-range-thumb{width:16px;height:16px;border-radius:50%;background:var(--c1);border:3px solid var(--dui-surface);pointer-events:auto;cursor:grab}',
    js:'var a=el.querySelector("#wDrA"),b=el.querySelector("#wDrB"),f=el.querySelector("#wDrF"),v=el.querySelector("#wDrV");function u(){var x=+a.value,y=+b.value;if(x>y-20){if(a===document.activeElement){x=y-20;a.value=x;}else{y=x+20;b.value=y;}}f.style.left=x/10+"%";f.style.width=(y-x)/10+"%";v.textContent="¥"+x+" – ¥"+y;}a.addEventListener("input",u);b.addEventListener("input",u);u();'};

  W['f-taginput']={id:'f-taginput',cat:'form',name:'标签输入',en:'Tag Input',label:'JS',tags:['表单','标签','输入'],
    desc:'回车把文本转成可删除的标签胶囊，适合兴趣、技能等多值录入。',
    principle:'维护标签数组重绘胶囊，输入框置于末位，Backspace 删除末项。',
    prompt:'实现一个标签输入框，输入内容回车生成可删除的标签胶囊，支持 Backspace 删除，深色背景，主题色胶囊，圆角。',
    kbs:[],
    html:'<div class="w-tags"><label>技能标签</label><div class="w-tags-b" id="wTagsB"><input id="wTagsI" placeholder="输入后回车…"></div><div class="w-tags-h">按 Enter 添加标签</div></div>',
    css:'.w-tags{width:min(280px,92%)}\n'+
        '.w-tags label{display:block;font-size:10px;color:var(--dui-fg);margin-bottom:8px}\n'+
        '.w-tags-b{display:flex;flex-wrap:wrap;gap:6px;padding:8px;border-radius:10px;background:var(--dui-surface);border:1px solid rgba(255,255,255,.12);min-height:44px;align-items:center}\n'+
        '.w-tags-b:focus-within{border-color:var(--c1);box-shadow:0 0 0 3px var(--c1)1f}\n'+
        '.w-tag{display:inline-flex;align-items:center;gap:5px;padding:4px 9px;border-radius:20px;background:var(--c1)1f;border:1px solid var(--c1)44;color:var(--c3);font-size:9.5px;animation:wtagin .25s cubic-bezier(.34,1.4,.64,1)}\n'+
        '.w-tag i{cursor:pointer;font-style:normal;color:var(--dui-mute);font-size:11px;line-height:1}\n'+
        '.w-tag i:hover{color:var(--c1)}\n'+
        '#wTagsI{flex:1;min-width:90px;border:0;background:none;outline:none;color:var(--dui-fg);font-size:10px;padding:3px}\n'+
        '#wTagsI::placeholder{color:var(--dui-mute)}\n'+
        '.w-tags-h{margin-top:7px;font-size:8px;color:var(--dui-mute)}\n'+
        '@keyframes wtagin{from{transform:scale(.7);opacity:0}}',
    js:'var box=el.querySelector("#wTagsB"),inp=el.querySelector("#wTagsI"),list=["设计","排版"];function draw(){box.querySelectorAll(".w-tag").forEach(function(n){n.remove()});list.forEach(function(t,i){var s=document.createElement("span");s.className="w-tag";s.innerHTML=t+" <i>×</i>";s.querySelector("i").onclick=function(){list.splice(i,1);draw();};box.insertBefore(s,inp);});}inp.addEventListener("keydown",function(e){if(e.key==="Enter"&&inp.value.trim()){list.push(inp.value.trim());inp.value="";draw();}else if(e.key==="Backspace"&&!inp.value&&list.length){list.pop();draw();}});draw();'};

  /* ---------- 第二批补充：薄弱分类的原创示例 ---------- */
  function helixDots(){
    var s='';
    for(var i=0;i<16;i++) s+='<i style="--a:'+(i*23)+'deg;--y:'+(i*5-38)+'px;--o:'+(0.5+i/16*0.5).toFixed(2)+'"></i>';
    return s;
  }
  function orbitDots(){
    var s='';
    for(var i=0;i<8;i++) s+='<i style="--a:'+(i*45)+'deg;--d:'+(i*0.11).toFixed(2)+'s"></i>';
    return s;
  }
  var W2 = {
    't3-helix':{id:'t3-helix',cat:'3d',name:'螺旋阶梯',en:'Helix Spiral',label:'CSS',tags:['3D','螺旋','粒子'],
      desc:'发光圆点沿螺旋线逐层抬升，父容器匀速自转形成有纵深的立体轨迹。',
      principle:'每个点按序号递增 rotateY 角度、translateZ 外推、translateY 抬升，父容器持续 self-rotation 即产生螺旋运动。',
      prompt:'实现 3D 螺旋粒子示例，发光圆点沿螺旋线上升并缓慢自转，深色背景，主题色点缀，居中完整。',
      kbs:[],
      html:'<div class="t3-helix"><div class="t3-hx">'+helixDots()+'</div></div>',
      css:'.t3-helix{width:100%;height:190px;display:grid;place-items:center;perspective:800px}\n'+
          '.t3-hx{position:relative;width:120px;height:120px;transform-style:preserve-3d;animation:t3hx 14s linear infinite}\n'+
          '.t3-hx i{position:absolute;left:50%;top:50%;width:15px;height:15px;margin:-7.5px;border-radius:50%;background:var(--c1);box-shadow:0 0 17px 3px var(--c1)99;transform:rotateY(var(--a)) translateZ(68px) translateY(var(--y));opacity:var(--o)}\n'+
          '.t3-hx i:nth-child(3n){background:var(--c2);box-shadow:0 0 15px 2px var(--c2)88}\n'+
          '@keyframes t3hx{to{transform:rotateY(360deg)}}'},

    't3-glass':{id:'t3-glass',cat:'3d',name:'玻璃折射卡',en:'3D Glass Card',label:'CSS',tags:['3D','玻璃','折射'],
      desc:'倾斜的玻璃卡片带高光扫过与彩色折射边缘，呈现通透的层次。',
      principle:'半透明渐变加 backdrop-filter 做玻璃底，伪元素绘制斜向高光与色散描边，perspective 提供倾斜视角。',
      prompt:'实现 3D 玻璃折射卡片，半透明磨砂、斜向高光扫动、主题色折射边缘，深色背景，居中。',
      kbs:[],
      html:'<div class="t3-glass"><div class="t3-gcard"><span>GLASS</span><i class="t3-gr"></i><i class="t3-gb"></i></div></div>',
      css:'.t3-glass{width:100%;height:190px;display:grid;place-items:center;perspective:800px}\n'+
          '.t3-gcard{position:relative;width:200px;height:126px;border-radius:18px;overflow:hidden;transform:rotateX(14deg) rotateY(-16deg);background:linear-gradient(135deg,var(--c1)26,var(--c2)16 55%,var(--c3)22);border:1px solid rgba(255,255,255,.3);box-shadow:0 24px 48px rgba(0,0,0,.5),inset 0 1px 0 rgba(255,255,255,.42);display:grid;place-items:center}\n'+
          '.t3-gcard span{font-size:23px;font-weight:850;letter-spacing:5px;color:#fff;text-shadow:0 2px 12px rgba(0,0,0,.35)}\n'+
          '.t3-gr{position:absolute;left:-60%;top:-20%;width:42%;height:150%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.72),transparent);transform:rotate(22deg);animation:t3gr 4s ease-in-out infinite}\n'+
          '.t3-gb{position:absolute;inset:-1px;border-radius:18px;border:1px solid transparent;background:linear-gradient(135deg,var(--c1),transparent 40%,var(--c3)) border-box;-webkit-mask:linear-gradient(#000 0 0) padding-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;opacity:.75}\n'+
          '@keyframes t3gr{0%,15%{left:-60%}55%,100%{left:130%}}'},

    't3-float':{id:'t3-float',cat:'3d',name:'浮空投影',en:'Floating Shadow',label:'CSS',tags:['3D','阴影','悬浮'],
      desc:'卡片轻微上下浮动，底部投影同步缩放与虚化，强化离地感。',
      principle:'卡片与阴影各自独立动画：卡片上移时阴影缩小变淡，形成光源恒定的空间错觉。',
      prompt:'实现浮空卡片与同步投影动画，卡片上下浮动、阴影随高度缩放淡出，深色背景，主题色点缀。',
      kbs:[],
      html:'<div class="t3-float"><div class="t3-fshadow"></div><div class="t3-fcard"><b>ELEVATE</b><span>0 4 12 24</span></div></div>',
      css:'.t3-float{width:100%;height:190px;display:grid;place-items:center;position:relative}\n'+
          '.t3-fcard{position:relative;z-index:2;width:180px;height:104px;border-radius:15px;background:linear-gradient(145deg,var(--c1)30,var(--dui-surface));border:1px solid rgba(255,255,255,.16);box-shadow:0 14px 30px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.2);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;animation:t3fc 3.2s ease-in-out infinite}\n'+
          '.t3-fcard b{font-size:17px;letter-spacing:3px;color:var(--c3)}\n'+
          '.t3-fcard span{font:9px monospace;letter-spacing:2px;color:var(--dui-mute)}\n'+
          '.t3-fshadow{position:absolute;top:122px;width:130px;height:16px;border-radius:50%;background:var(--c1);filter:blur(9px);opacity:.4;animation:t3fs 3.2s ease-in-out infinite}\n'+
          '@keyframes t3fc{0%,100%{transform:translateY(8px)}50%{transform:translateY(-16px)}}\n'+
          '@keyframes t3fs{0%,100%{transform:scale(1);opacity:.42}50%{transform:scale(.68);opacity:.2}}'},

    's-zoom':{id:'s-zoom',cat:'scroll',name:'滚动缩放',en:'Scroll Zoom',label:'JS',tags:['滚动','缩放','视差'],
      desc:'拖动滑块模拟滚动，卡片按进度平滑缩放、上移并增强对比，模拟 scroll-driven 动效。',
      principle:'把滚动进度映射为 0–1 的变量，统一驱动 scale、translateY 与 opacity，避免多时钟不同步。',
      prompt:'实现滚动驱动的缩放示例，拖动滑块控制卡片平滑放大上移、对比增强，深色背景，主题色。',
      kbs:[],
      html:'<div class="s-zoom"><div class="szv"><div class="sz-card"><b>FOCUS</b><small>拖动滑块模拟滚动</small></div></div><input class="sz-range" type="range" min="0" max="100" value="62" aria-label="滚动进度"></div>',
      css:'.s-zoom{width:92%;display:flex;flex-direction:column;align-items:center;gap:14px}\n'+
          '.szv{height:132px;width:100%;display:grid;place-items:center;overflow:hidden}\n'+
          '.sz-card{width:200px;height:118px;border-radius:14px;background:linear-gradient(135deg,var(--c1)32,var(--c2)18);border:1px solid var(--c1)44;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;will-change:transform,opacity}\n'+
          '.sz-card b{font-size:21px;letter-spacing:4px;color:var(--c3)}\n'+
          '.sz-card small{font-size:9px;color:var(--dui-mute)}\n'+
          '.sz-range{width:80%;height:4px;border-radius:4px;appearance:none;background:rgba(255,255,255,.14);outline:none}\n'+
          '.sz-range::-webkit-slider-thumb{appearance:none;width:15px;height:15px;border-radius:50%;background:var(--c1);box-shadow:0 0 0 3px var(--c1)33;cursor:pointer}\n'+
          '.sz-range::-moz-range-thumb{width:15px;height:15px;border:0;border-radius:50%;background:var(--c1);cursor:pointer}',
      js:'var r=el.querySelector(".sz-range"),c=el.querySelector(".sz-card");function u(){var v=+r.value/100;c.style.transform="scale("+(0.74+v*0.32).toFixed(3)+") translateY("+((1-v)*18).toFixed(1)+"px)";c.style.opacity=(0.45+v*0.55).toFixed(2);}r.addEventListener("input",u);u();'},

    'i-morph':{id:'i-morph',cat:'icon',name:'图标形变',en:'Icon Morph',label:'JS',tags:['图标','形变','微动效'],
      desc:'搜索与关闭图标定时交替，缩放淡入淡出形成干净的形变切换。',
      principle:'两个 path 共用 viewBox，通过 class 控制透明度与缩放，任何时刻只显示一个图标，避免叠影。',
      prompt:'实现搜索与关闭图标的交替形变动画，缩放淡入淡出、主题色描边，深色背景，居中。',
      kbs:[],
      html:'<div class="i-morph"><svg viewBox="0 0 48 48" width="90" height="90"><path class="im-s on" d="M20 9a11 11 0 1 0 0 22 11 11 0 0 0 0-22M28 28l11 11"/><path class="im-c" d="M13 13L35 35M35 13L13 35"/></svg><span>SEARCH ⇄ CLOSE</span></div>',
      css:'.i-morph{display:flex;flex-direction:column;align-items:center;gap:10px}\n'+
          '.i-morph svg path{fill:none;stroke:var(--c1);stroke-width:3.4;stroke-linecap:round;stroke-linejoin:round;transform-origin:24px 24px;opacity:0;transform:scale(.5) rotate(-30deg);transition:opacity .34s cubic-bezier(.22,1,.3,1),transform .34s cubic-bezier(.22,1,.3,1)}\n'+
          '.i-morph svg path.on{opacity:1;transform:scale(1) rotate(0)}\n'+
          '.im-c{stroke:var(--c3)}\n'+
          '.i-morph span{font:9px monospace;letter-spacing:2px;color:var(--dui-mute)}',
      js:'var s=el.querySelector(".im-s"),c=el.querySelector(".im-c"),f=true;setInterval(function(){f=!f;s.classList.toggle("on",f);c.classList.toggle("on",!f);},1500);'},

    'i-iso':{id:'i-iso',cat:'icon',name:'等距图标',en:'Isometric Icon',label:'CSS',tags:['图标','等距','立体'],
      desc:'用三个菱形面拼出等距立方体，无需图片即可构建立体图标。',
      principle:'把立方体顶/左/右三面用 transform 倾斜成菱形，分别赋明度差异形成体积感。',
      prompt:'实现纯 CSS 等距立方体图标，顶左右三个菱形面、主题色明暗分层，深色背景，居中。',
      kbs:[],
      html:'<div class="i-iso"><div class="ii-box"><i class="ii-top"></i><i class="ii-left"></i><i class="ii-right"></i></div><span>ISOMETRIC</span></div>',
      css:'.i-iso{display:flex;flex-direction:column;align-items:center;gap:16px}\n'+
          '.ii-box{position:relative;width:100px;height:100px;transform:rotateX(54deg) rotateZ(45deg);transform-style:preserve-3d;animation:iiSpin 8s ease-in-out infinite}\n'+
          '.ii-box i{position:absolute;left:18px;top:18px;width:64px;height:64px;border-radius:5px}\n'+
          '.ii-top{background:linear-gradient(135deg,var(--c3),var(--c1));box-shadow:0 0 24px var(--c1)44;transform:translateZ(32px)}\n'+
          '.ii-left{background:var(--c1);filter:brightness(.62);transform:rotateX(-90deg) translateZ(32px);transform-origin:bottom}\n'+
          '.ii-right{background:var(--c2);filter:brightness(.72);transform:rotateY(90deg) translateZ(32px);transform-origin:right}\n'+
          '.i-iso span{font:9px monospace;letter-spacing:2px;color:var(--dui-mute)}\n'+
          '@keyframes iiSpin{0%,100%{transform:rotateX(54deg) rotateZ(45deg)}50%{transform:rotateX(54deg) rotateZ(135deg)}}'},

    'dv-treemap':{id:'dv-treemap',cat:'dataviz',name:'矩形树图',en:'Treemap',label:'CSS',tags:['数据','树图','占比'],
      desc:'用面积大小表达占比的矩形树图，颜色按层级递进，鼠标悬停高亮。',
      principle:'以 flex 比例分配面积，嵌套容器表达层级，主题色明度区分权重。',
      prompt:'实现矩形树图数据可视化，矩形面积表示占比、主题色分层、hover 高亮，深色背景，居中完整。',
      kbs:[],
      html:'<div class="dv-treemap"><div class="tm-l"><div class="tm-big"><b>52</b><span>Core</span></div><div class="tm-mid"><b>28</b><span>UI</span></div></div><div class="tm-r"><div class="tm-b"><b>12</b><span>Motion</span></div><div class="tm-b"><b>8</b><span>Other</span></div></div></div>',
      css:'.dv-treemap{display:flex;gap:5px;width:min(280px,94%);height:150px}\n'+
          '.tm-l,.tm-r{display:flex;flex-direction:column;gap:5px}\n'+
          '.tm-l{flex:2}.tm-r{flex:1}\n'+
          '.tm-big{flex:2}.tm-mid{flex:1}.tm-b{flex:1}\n'+
          '.dv-treemap>div>div{border-radius:8px;padding:10px;display:flex;flex-direction:column;justify-content:flex-end;transition:transform .25s,filter .25s;cursor:pointer}\n'+
          '.dv-treemap>div>div:hover{transform:scale(1.02);filter:brightness(1.2)}\n'+
          '.tm-big{background:linear-gradient(140deg,var(--c1),var(--c2));color:#0d1512}\n'+
          '.tm-mid{background:var(--c2);color:#0d1512}\n'+
          '.tm-b:first-child{background:var(--c1);color:#0d1512}\n'+
          '.tm-b:last-child{background:var(--c3);color:#0d1512}\n'+
          '.dv-treemap b{font-size:19px;font-weight:800}\n'+
          '.dv-treemap span{font-size:9px;opacity:.8}'},

    'dv-gantt':{id:'dv-gantt',cat:'dataviz',name:'甘特图',en:'Gantt Chart',label:'CSS',tags:['数据','进度','时间轴'],
      desc:'横向时间轴上的任务条，用长度与位置表达起止与工期，当前进度高亮。',
      principle:'网格背景做时间刻度，任务条用 grid-column 或百分比定位，主题色区分状态。',
      prompt:'实现甘特图示例，横向时间刻度、多条任务条表达起止与进度，主题色高亮当前，深色背景。',
      kbs:[],
      html:'<div class="dv-gantt"><div class="gt-row"><span>规划</span><i class="g1"></i></div><div class="gt-row"><span>设计</span><i class="g2"></i></div><div class="gt-row"><span>开发</span><i class="g3"></i></div><div class="gt-row"><span>测试</span><i class="g4"></i></div></div>',
      css:'.dv-gantt{width:min(280px,94%);display:flex;flex-direction:column;gap:9px;background-image:linear-gradient(90deg,rgba(255,255,255,.07) 1px,transparent 1px);background-size:25% 100%;padding:8px 0}\n'+
          '.gt-row{display:flex;align-items:center;gap:8px;height:20px}\n'+
          '.gt-row span{width:32px;font-size:9px;color:var(--dui-mute);text-align:right;flex:none}\n'+
          '.gt-row i{height:12px;border-radius:6px;position:relative;display:block}\n'+
          '.gt-row i::after{content:"";position:absolute;left:0;top:0;bottom:0;width:var(--p,60%);border-radius:6px;background:rgba(255,255,255,.28)}\n'+
          '.g1{width:38%;background:var(--c1);--p:100%}\n'+
          '.g2{width:52%;margin-left:12%;background:var(--c2);--p:70%}\n'+
          '.g3{width:44%;margin-left:30%;background:var(--c3);--p:35%}\n'+
          '.g4{width:26%;margin-left:62%;background:var(--c1);--p:10%}'},

    'n-context':{id:'n-context',cat:'nav',name:'上下文菜单',en:'Context Menu',label:'CSS',tags:['导航','菜单','右键'],
      desc:'带图标、快捷键与分组线的上下文菜单，选中项以主题色高亮。',
      principle:'固定宽度面板 + 分组分隔，图标对齐成列，快捷键右对齐形成阅读动线。',
      prompt:'实现上下文菜单 UI，图标快捷键分组线、主题色选中态、圆角与柔和阴影，深色背景。',
      kbs:[],
      html:'<div class="n-context"><div class="nc-head">操作</div><div class="nc-item on"><span>✎</span>编辑<kbd>⌘ E</kbd></div><div class="nc-item"><span>⧉</span>复制<kbd>⌘ C</kbd></div><div class="nc-item"><span>↗</span>分享<kbd>⌘ S</kbd></div><div class="nc-sep"></div><div class="nc-item danger"><span>⌫</span>删除<kbd>⌫</kbd></div></div>',
      css:'.n-context{width:200px;padding:7px;border-radius:12px;background:var(--dui-surface);border:1px solid rgba(255,255,255,.14);box-shadow:0 18px 40px rgba(0,0,0,.45)}\n'+
          '.nc-head{padding:5px 9px 7px;font:8px monospace;letter-spacing:2px;color:var(--dui-mute);text-transform:uppercase}\n'+
          '.nc-item{display:flex;align-items:center;gap:9px;padding:7px 9px;border-radius:7px;font-size:10px;color:var(--dui-fg);cursor:pointer}\n'+
          '.nc-item>span{width:13px;text-align:center;color:var(--dui-mute)}\n'+
          '.nc-item kbd{margin-left:auto;font:8px monospace;color:var(--dui-mute)}\n'+
          '.nc-item.on{background:var(--c1)22;color:var(--c3)}\n'+
          '.nc-item.on>span{color:var(--c1)}\n'+
          '.nc-item.danger{color:#ff8080}\n'+
          '.nc-sep{height:1px;background:rgba(255,255,255,.1);margin:5px 4px}'},

    'n-sheet':{id:'n-sheet',cat:'nav',name:'底部动作面板',en:'Bottom Sheet',label:'CSS',tags:['导航','移动端','面板'],
      desc:'移动端底部弹出的动作面板，带拖拽把手与胶囊操作项。',
      principle:'圆角上沿 + 中央把手提示可拖拽，操作项用胶囊与图标构建清晰的点击区域。',
      prompt:'实现移动端底部动作面板，顶部把手、胶囊操作项、主题色主操作，深色背景，居中。',
      kbs:[],
      html:'<div class="n-sheet"><div class="ns-handle"></div><div class="ns-title">选择操作</div><div class="ns-grid"><div class="ns-a"><i>↗</i>分享</div><div class="ns-a"><i>☆</i>收藏</div><div class="ns-a"><i>⧉</i>复制</div><div class="ns-a"><i>⋯</i>更多</div></div><div class="ns-cancel">取消</div></div>',
      css:'.n-sheet{width:min(280px,94%);padding:10px 14px 14px;border-radius:20px 20px 0 0;background:var(--dui-surface);border:1px solid rgba(255,255,255,.14);border-bottom:0;box-shadow:0 -14px 40px rgba(0,0,0,.4)}\n'+
          '.ns-handle{width:34px;height:4px;border-radius:4px;background:rgba(255,255,255,.25);margin:0 auto 10px}\n'+
          '.ns-title{text-align:center;font-size:10px;color:var(--dui-mute);margin-bottom:12px}\n'+
          '.ns-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}\n'+
          '.ns-a{display:flex;flex-direction:column;align-items:center;gap:5px;padding:10px 3px;border-radius:10px;background:rgba(255,255,255,.05);font-size:8px;color:var(--dui-fg);cursor:pointer;transition:background .2s}\n'+
          '.ns-a:hover{background:var(--c1)22}\n'+
          '.ns-a i{width:26px;height:26px;border-radius:50%;display:grid;place-items:center;background:var(--c1)22;color:var(--c3);font-style:normal;font-size:12px}\n'+
          '.ns-cancel{margin-top:10px;text-align:center;padding:8px;border-radius:999px;background:var(--c1);color:#0d1512;font-size:9px;font-weight:700;cursor:pointer}'},

    'l-shimmer':{id:'l-shimmer',cat:'loading',name:'骨架屏',en:'Skeleton Shimmer',label:'CSS',tags:['加载','骨架屏','微光'],
      desc:'内容加载前的占位骨架，一道高光从左向右扫过暗示正在加载。',
      principle:'灰色圆角块模拟文本与头像结构，伪元素渐变高光横向位移形成 shimmer。',
      prompt:'实现骨架屏加载占位，头像与文本条结构、高光扫动动画，深色背景，主题色微光。',
      kbs:[],
      html:'<div class="l-shimmer"><div class="sk-avatar"></div><div class="sk-lines"><i class="sk-l1"></i><i class="sk-l2"></i><i class="sk-l3"></i></div></div>',
      css:'.l-shimmer{display:flex;align-items:center;gap:14px;width:min(260px,92%)}\n'+
          '.sk-avatar{width:48px;height:48px;border-radius:50%;flex:none}\n'+
          '.sk-lines{flex:1;display:flex;flex-direction:column;gap:8px}\n'+
          '.sk-lines i,.sk-avatar{background:linear-gradient(100deg,rgba(255,255,255,.11) 20%,color-mix(in srgb,var(--c1) 32%,transparent) 45%,rgba(255,255,255,.11) 70%);background-size:250% 100%;animation:skSh 1.6s linear infinite}\n'+
          '.sk-l1{height:11px;border-radius:6px;width:85%}\n'+
          '.sk-l2{height:9px;border-radius:5px;width:100%;animation-delay:.12s}\n'+
          '.sk-l3{height:9px;border-radius:5px;width:60%;animation-delay:.24s}\n'+
          '@keyframes skSh{to{background-position-x:-250%}}'},

    'l-orbit':{id:'l-orbit',cat:'loading',name:'轨道点云',en:'Orbit Dots',label:'CSS',tags:['加载','轨道','粒子'],
      desc:'八个圆点沿轨道环绕中心旋转，各自带延迟形成波浪式节奏。',
      principle:'所有点共用父容器旋转，再用 animation-delay 做相位差，避免为每个点单独写动画。',
      prompt:'实现轨道点云加载动画，八个主题色圆点绕中心旋转并带相位延迟，深色背景，居中。',
      kbs:[],
      html:'<div class="l-orbit"><div class="lo-c">'+orbitDots()+'</div><b>LOADING</b></div>',
      css:'.l-orbit{display:flex;flex-direction:column;align-items:center;gap:18px}\n'+
          '.lo-c{position:relative;width:100px;height:100px;animation:loSpin 2.4s linear infinite}\n'+
          '.lo-c i{position:absolute;left:50%;top:50%;width:12px;height:12px;margin:-6px;border-radius:50%;background:var(--c1);transform:rotate(var(--a)) translateY(-40px);animation:loPulse 1.2s ease-in-out infinite;animation-delay:var(--d);box-shadow:0 0 12px var(--c1)77}\n'+
          '.l-orbit b{font:9px monospace;letter-spacing:3px;color:var(--dui-mute)}\n'+
          '@keyframes loSpin{to{transform:rotate(360deg)}}\n'+
          '@keyframes loPulse{0%,100%{opacity:.25;transform:rotate(var(--a)) translateY(-40px) scale(.7)}50%{opacity:1;transform:rotate(var(--a)) translateY(-40px) scale(1.15)}}'},

    'cd-profile':{id:'cd-profile',cat:'card',name:'用户资料卡',en:'Profile Card',label:'CSS',tags:['卡片','资料','社交'],
      desc:'头像、身份、标签与关注按钮组合的资料卡，层次清晰可直接使用。',
      principle:'头像与名称建立身份锚点，标签胶囊分层，主按钮用主题色填充形成唯一焦点。',
      prompt:'实现用户资料卡，头像、名称简介、主题色标签胶囊与关注按钮，深色玻璃质感，居中。',
      kbs:[],
      html:'<div class="cd-profile"><div class="cp-top"><div class="cp-av">A</div><div class="cp-id"><b>Awen</b><span>Product Designer</span></div></div><p>把复杂的设计规则，做成看得见的例子。</p><div class="cp-tags"><span>Design</span><span>Typography</span><span>Systems</span></div><div class="cp-foot"><div><b>2.4k</b><span>关注者</span></div><div><b>186</b><span>作品</span></div><button>＋ 关注</button></div></div>',
      css:'.cd-profile{width:min(260px,94%);padding:16px;border-radius:16px;background:var(--dui-surface);border:1px solid rgba(255,255,255,.14);box-shadow:0 14px 34px rgba(0,0,0,.35)}\n'+
          '.cp-top{display:flex;align-items:center;gap:11px}\n'+
          '.cp-av{width:44px;height:44px;border-radius:14px;display:grid;place-items:center;background:linear-gradient(140deg,var(--c1),var(--c3));color:#0d1512;font-size:19px;font-weight:850;flex:none}\n'+
          '.cp-id{display:flex;flex-direction:column;gap:2px}\n'+
          '.cp-id b{font-size:14px;color:var(--dui-fg)}\n'+
          '.cp-id span{font-size:9px;color:var(--dui-mute)}\n'+
          '.cd-profile p{font-size:10px;line-height:1.6;color:var(--dui-fg);opacity:.8;margin:12px 0}\n'+
          '.cp-tags{display:flex;gap:5px;flex-wrap:wrap}\n'+
          '.cp-tags span{padding:3px 9px;border-radius:999px;font-size:8px;background:var(--c1)1c;border:1px solid var(--c1)40;color:var(--c3)}\n'+
          '.cp-foot{display:flex;align-items:center;gap:14px;margin-top:13px;padding-top:12px;border-top:1px solid rgba(255,255,255,.1)}\n'+
          '.cp-foot>div{display:flex;flex-direction:column}\n'+
          '.cp-foot b{font-size:12px;color:var(--dui-fg)}\n'+
          '.cp-foot span{font-size:8px;color:var(--dui-mute)}\n'+
          '.cp-foot button{margin-left:auto;padding:7px 14px;border:0;border-radius:999px;background:var(--c1);color:#0d1512;font-size:9px;font-weight:750;cursor:pointer}'},

    'cd-quote':{id:'cd-quote',cat:'card',name:'引言卡片',en:'Quote Card',label:'CSS',tags:['卡片','引言','排版'],
      desc:'大号引号、衬线体引言与署名构成的编辑式卡片，留白充足。',
      principle:'引号做视觉锚点，引言用衬线体与充足行高，署名放在右下形成稳定的对角动线。',
      prompt:'实现编辑式引言卡片，大号装饰引号、衬线体引言与右下署名，深色玻璃背景，主题色点缀。',
      kbs:[],
      html:'<div class="cd-quote"><div class="cq-mark">“</div><blockquote>Design is intelligence made visible.</blockquote><div class="cq-by">— Alina Chavez<span>Design Lead</span></div></div>',
      css:'.cd-quote{position:relative;width:min(270px,94%);padding:18px 20px;border-radius:16px;background:linear-gradient(145deg,var(--c1)14,var(--dui-surface));border:1px solid rgba(255,255,255,.14);box-shadow:0 14px 34px rgba(0,0,0,.3)}\n'+
          '.cq-mark{position:absolute;top:2px;left:14px;font:64px Georgia,serif;color:var(--c1);opacity:.4;line-height:1}\n'+
          '.cd-quote blockquote{position:relative;margin:22px 0 16px;font:italic 15px/1.6 Georgia,serif;color:var(--dui-fg)}\n'+
          '.cq-by{display:flex;flex-direction:column;align-items:flex-end;gap:2px;font-size:10px;color:var(--c3)}\n'+
          '.cq-by span{font-size:8px;color:var(--dui-mute)}'}
  };
  /* 撞车 id 直接精修覆盖已有示例，不再重复新增 */
  ['l-shimmer','l-orbit','cd-profile'].forEach(function(id){
    if(!byId[id] || !W2[id]) return;
    byId[id].html = W2[id].html;
    byId[id].css  = W2[id].css;
    if(W2[id].js) byId[id].js = W2[id].js;
    delete W2[id];
  });
  Object.keys(W2).forEach(function(id){ W[id]=W2[id]; });

  /* 追加新示例（去重：若 id 已存在则跳过） */
  Object.keys(W).forEach(function(id){
    if(byId[id]) return;
    mk(W[id]);
  });

  /* 放大预览会把 .zoom-inner 整体 transform:scale(k)，而多数指针示例直接用
     getBoundingClientRect 的屏幕像素写 CSS 坐标，导致光斑/触点按 k 倍偏移。
    这里统一给含指针坐标的 demo JS 注入实时缩放系数，并把屏幕像素换算回
    内容自身的逻辑像素；缩略图/重播时的 k 均为 1，行为保持不变。 */
  D.forEach(function(d){
    if(!d.js || !/client[XY]/.test(d.js)) return;
    var j=d.js;
    var scaleHelper='var __zscale=function(){var i=(el.querySelector&&el.querySelector(".zoom-inner"))||'+
      '(el.closest&&el.closest(".zoom-inner"));'+
      'if(!i)return 1;var m=/matrix\\(([^,]+)/.exec(getComputedStyle(i).transform);'+
      'var k=m?parseFloat(m[1]):1;return k>0?k:1;};';
    j=j.replace(/\(e\.clientX-([A-Za-z_$][\w$]*)\.left-([A-Za-z_$][\w$]*)\.width\/2\)/g,
      '((e.clientX-$1.left-$2.width/2)/__zscale())');
    j=j.replace(/\(e\.clientY-([A-Za-z_$][\w$]*)\.top-([A-Za-z_$][\w$]*)\.height\/2\)/g,
      '((e.clientY-$1.top-$2.height/2)/__zscale())');
    j=j.replace(/\(e\.clientX-([A-Za-z_$][\w$]*)\.left\)/g,'((e.clientX-$1.left)/__zscale())');
    j=j.replace(/\(e\.clientY-([A-Za-z_$][\w$]*)\.top\)/g,'((e.clientY-$1.top)/__zscale())');
    d.js=scaleHelper+j;
  });

  window.__polishStats={fixed:Object.keys(FIX).length,added:Object.keys(W).filter(function(id){return !byId[id];}).length};
})();
