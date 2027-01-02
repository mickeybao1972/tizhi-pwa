(function () {
  var box = document.getElementById('wy-content');
  var sel = document.getElementById('wy-year');
  var dateEl = document.getElementById('wy-date');
  var read = document.getElementById('wy-readout');
  var note = document.getElementById('wy-current-note');
  if (!box || !sel || !dateEl || !read) return;

  var MIN = 2024, MAX = 2039, DAY = 86400000;
  var SHENG = { 木: '火', 火: '土', 土: '金', 金: '水', 水: '木' };
  var KE = { 木: '土', 土: '水', 水: '火', 火: '金', 金: '木' };
  var ELEMENTS = ['木', '火', '土', '金', '水'];
  var EL_CLASS = { 木: 'mu', 火: 'huo', 土: 'tu', 金: 'jin', 水: 'shui' };
  var EL_ORGANS = { 木: '肝、胆', 火: '心、小肠', 土: '脾、胃', 金: '肺、大肠', 水: '肾、膀胱' };
  var EL_TONE = { 木: '角（jué）', 火: '徵（zhǐ）', 土: '宫（gōng）', 金: '商（shāng）', 水: '羽（yǔ）' };
  var EL_TASTE = { 木: '酸', 火: '苦', 土: '甘', 金: '辛', 水: '咸' };
  var EL_HERB = {
    木: ['乌梅', '白芍', '山茱萸', '酸枣仁', '柴胡', '枸杞子'],
    火: ['黄连', '栀子', '莲子心', '丹参', '淡竹叶', '柏子仁'],
    土: ['甘草', '白术', '茯苓', '山药', '党参', '大枣'],
    金: ['生姜', '紫苏叶', '陈皮', '桔梗', '百合', '川贝母', '麦冬', '五味子（肺、心、肾）'],
    水: ['牡蛎', '海藻', '肉苁蓉', '昆布', '熟地黄', '杜仲', '附子（心、肾、脾；有毒，须炮制）']
  };
  var EL_COLOR = { 木: '青', 火: '赤', 土: '黄', 金: '白', 水: '黑' };
  var EL_COLOR_HEX = { 木: '#4C9B68', 火: '#D4553C', 土: '#C79A32', 金: '#F5F0E4', 水: '#3D6B89' };
  var EL_PATENT = { 木: '小柴胡颗粒', 火: '炙甘草合剂（心，兼中焦）', 土: '理中丸、小建中丸、平胃丸（《局方》，非经方）', 金: '小青龙颗粒、麻杏石甘口服液', 水: '五苓胶囊' };
  var EL_FOOD = {
    木: ['山楂', '青梅', '菠菜', '芹菜'],
    火: ['苦瓜', '绿豆', '莲子', '西瓜'],
    土: ['薏米', '芡实', '山药', '小米', '南瓜'],
    金: ['白萝卜', '百合', '银耳', '梨'],
    水: ['黑豆', '黑芝麻', '核桃', '海带']
  };
  var QI_CLIMATE = {
    厥阴风木: '风气偏动、气温渐升，常联想到多风与生发',
    少阴君火: '温热偏显，常联想到温暖、阳气升发',
    太阴湿土: '湿气偏重，常联想到闷湿、多云雨',
    少阳相火: '暑热偏盛，常联想到炎热、热势偏急',
    阳明燥金: '凉燥偏重，常联想到干爽、收敛与干燥',
    太阳寒水: '寒气偏盛，常联想到寒冷、水湿凝结'
  };
  var QI_CARE = {
    厥阴风木: '肝胆、筋、目与情绪疏泄',
    少阴君火: '心、小肠、血脉与睡眠神志',
    太阴湿土: '脾、胃、消化与四肢困重',
    少阳相火: '心包、三焦、暑热与烦躁',
    阳明燥金: '肺、大肠、皮毛与口鼻干燥',
    太阳寒水: '肾、膀胱、腰膝与寒湿水液'
  };
  var lastDate = '';
  var drag = null;
  var activeShi = Math.floor(((new Date().getHours() + 1) % 24) / 2);

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function isoDate(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function parseDate(v) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || '');
    if (!m) return null;
    var d = new Date(+m[1], +m[2] - 1, +m[3], 12, 0, 0);
    if (d.getFullYear() !== +m[1] || d.getMonth() !== +m[2] - 1 || d.getDate() !== +m[3]) return null;
    return d;
  }
  function fmtDate(d) { return d.getFullYear() + '年' + (d.getMonth() + 1) + '月' + d.getDate() + '日'; }
  function fmtTime(ms) {
    if (!ms) return '—';
    var d = new Date(ms);
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }
  function currentLuckYear() {
    try { return window.Wuyun.luckYearOfDate(new Date()); }
    catch (e) { return new Date().getFullYear(); }
  }

  function relationOf(ke, zhu) {
    var a = ke.slice(-1), b = zhu.slice(-1);
    if (a === b) return '主客同气，同为' + a + '，这一时段的气偏集中、特点更明显。';
    if (SHENG[a] === b) return '客气生主气（' + a + '生' + b + '），两气以相生相接。';
    if (SHENG[b] === a) return '主气生客气（' + b + '生' + a + '）。';
    if (KE[a] === b) return '客气克主气（' + a + '克' + b + '），传统会留意偏气。';
    if (KE[b] === a) return '主气克客气（' + b + '克' + a + '）。';
    return '主客异气，需合看岁运与司天在泉。';
  }

  function energyFor(w, step) {
    var halfName = step < 3 ? '司天' : '在泉';
    var halfQi = step < 3 ? w.sit : w.zai;
    var yunMul = w.yun === '太过' ? 1.2 : (w.yun === '不及' ? 0.6 : 1.0);
    var parts = [
      { source: '岁运', el: w.el, score: 40 * yunMul, detail: w.el + '运' + w.yun + '（' + w.tone + '）×' + yunMul },
      { source: halfName, el: halfQi.slice(-1), score: 25, detail: halfQi },
      { source: '客气', el: w.ke[step].slice(-1), score: 20, detail: w.ke[step] },
      { source: '主气', el: w.zhu[step].slice(-1), score: 15, detail: w.zhu[step] }
    ];
    var totals = { 木: 0, 火: 0, 土: 0, 金: 0, 水: 0 }, total = 0;
    parts.forEach(function (p) { totals[p.el] += p.score; total += p.score; });
    var raw = ELEMENTS.map(function (el) { return total ? totals[el] / total * 100 : 0; });
    var pct = raw.map(Math.floor), rem = 100 - pct.reduce(function (a, b) { return a + b; }, 0);
    var order = raw.map(function (v, i) { return i; }).sort(function (a, b) { return (raw[b] - pct[b]) - (raw[a] - pct[a]); });
    for (var i = 0; i < rem; i++) pct[order[i % 5]]++;
    return { parts: parts, total: total, pct: pct, raw: raw, totals: totals };
  }

  function barRows(vals) {
    var bars = '';
    ELEMENTS.forEach(function (el, i) {
      bars += '<div class="wy-en-row" title="' + el + '：' + EL_ORGANS[el] + ' · 五色 ' + EL_COLOR[el] + ' · 五音 ' + EL_TONE[el] + ' · 五味 ' + EL_TASTE[el] + ' · 药材举例 ' + EL_HERB[el].join('、') + ' · 食物举例 ' + EL_FOOD[el].join('、') + '"><span class="wy-en-el el-' + EL_CLASS[el] + '">' + el + '<small>' + EL_ORGANS[el] + '</small></span><div class="wy-en-track"><i class="el-' + EL_CLASS[el] + '" style="width:' + vals[i] + '%"></i></div><b class="wy-en-value">' + vals[i] + '</b></div>';
    });
    return bars;
  }

  function elementKeyHtml() {
    var rows = '';
    ELEMENTS.forEach(function (el) {
      rows += '<div class="wy-elkey-row"><b class="wy-elkey-el el-' + EL_CLASS[el] + '">' + el + '</b><span class="wy-elkey-organ">' + EL_ORGANS[el] + '</span><span class="wy-elkey-color"><i style="background:' + EL_COLOR_HEX[el] + '"></i>' + EL_COLOR[el] + '</span><span class="wy-elkey-tone">' + EL_TONE[el] + '</span><span class="wy-elkey-taste">' + EL_TASTE[el] + '</span><span class="wy-elkey-herb">' + EL_HERB[el].join('、') + '</span><span class="wy-elkey-food">' + EL_FOOD[el].join('、') + '</span><span class="wy-elkey-patent">' + EL_PATENT[el] + '</span></div>';
    });
    return '<div class="wy-elkey"><div class="wy-elkey-head"><b>五行藏象速查</b><span>五色 · 五音 · 五味 · 药材 · 食物 · 经方/经典方中成药</span></div><div class="wy-elkey-row wy-elkey-cols"><span>五行</span><span>脏腑</span><span>五色</span><span>五音</span><span>五味</span><span>药材举例</span><span>食物举例</span><span>经方/经典方中成药</span></div>' + rows + '<div class="wy-elkey-note">五音、五味、五色为传统五行配属；药材与食物为传统性味归经/食养举例，不是处方。经方/经典方中成药仅列常见市售方名，不含品牌；厂家、地区与OTC/处方身份不同，须经中医师辨证，勿据表自行购药。炙甘草合剂以炙甘草汤（《伤寒论》）为底，经典主治为心动悸、脉结代，心为主、兼调中焦；平胃丸出自《太平惠民和剂局方》，属经典方而非张仲景经方。药材归经常有交叉（如麦冬归心、肺、胃经；五味子归肺、心、肾经；附子归心、肾、脾经），本表按常用主象意归行，一行只是示意归类，并非唯一属性。附子有毒，须依法炮制并在医师指导下使用，不可自行服用含附子的药材或中成药。‘同气相求’是传统解释，不是现代药理的同频共振；含麻黄、细辛、附子等成分的制剂及海藻、昆布含碘较高者，孕期、慢病、正在用药或甲状腺疾病人群请先咨询医师或药师。</div></div>';
  }

  function energyHtml(w, step) {
    var en = energyFor(w, step), bars = barRows(en.pct), parts = '';
    en.parts.forEach(function (p) {
      parts += '<span class="wy-en-part"><b>' + p.source + '</b>' + p.detail + ' → <em>' + (Math.round(p.score * 10) / 10) + '</em></span>';
    });
    var label = ELEMENTS.map(function (el, i) { return el + en.pct[i] + '（' + EL_ORGANS[el] + '）'; }).join(' ');
    return '<div class="wy-energy" role="group" aria-label="五行能量示意：' + label + '"><div class="wy-energy-head"><b>五行能量示意（0–100）</b><span>四因素加权 · 合计100</span></div>' + bars +
      '<div class="wy-energy-parts">' + parts + '</div>' +
      '<div class="wy-en-note">自定义示意权重：岁运40%（太过×1.2；不及×0.6）· 当前半年司天/在泉25% · 客气20% · 主气15%；归一化为0–100。它不是实测能量，也不是健康或命运分数。</div></div>';
  }

  var SHI_NAMES = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
  var SHI_RANGES = ['23–01', '01–03', '03–05', '05–07', '07–09', '09–11', '11–13', '13–15', '15–17', '17–19', '19–21', '21–23'];
  var SHI_FALLBACK = [
    ['足少阳胆经', '胆', '木'], ['足厥阴肝经', '肝', '木'], ['手太阴肺经', '肺', '金'], ['手阳明大肠经', '大肠', '金'],
    ['足阳明胃经', '胃', '土'], ['足太阴脾经', '脾', '土'], ['手少阴心经', '心', '火'], ['手太阳小肠经', '小肠', '火'],
    ['足太阳膀胱经', '膀胱', '水'], ['足少阴肾经', '肾', '水'], ['手厥阴心包经', '心包', '火'], ['手少阳三焦经', '三焦', '火']
  ];
  function shiTables() {
    var byZhi = {};
    try {
      if (typeof JL_MERIDIANS !== 'undefined') JL_MERIDIANS.forEach(function (m) { byZhi[m.hour.charAt(0)] = m; });
    } catch (e) {}
    return SHI_NAMES.map(function (z, i) {
      var m = byZhi[z];
      var organ = m ? (m.yang ? m.fu : m.zang) : SHI_FALLBACK[i][1];
      return { zhi: z, name: z + '时', range: SHI_RANGES[i], jing: m ? m.jing : SHI_FALLBACK[i][0], organ: organ, el: m ? ELEMENTS[m.wx] : SHI_FALLBACK[i][2] };
    });
  }
  function hourlyMix(basePct, el) {
    var raw = ELEMENTS.map(function (e, i) { return basePct[i] * 0.70 + (e === el ? 30 : 0); });
    var pct = raw.map(Math.floor), rem = 100 - pct.reduce(function (a, b) { return a + b; }, 0);
    var order = raw.map(function (v, i) { return i; }).sort(function (a, b) { return (raw[b] - pct[b]) - (raw[a] - pct[a]); });
    for (var i = 0; i < rem; i++) pct[order[i % 5]]++;
    return pct;
  }
  var JL_ATLAS_MER = { '手太阴肺经': 'LU', '手阳明大肠经': 'LI', '足阳明胃经': 'ST', '足太阴脾经': 'SP', '手少阴心经': 'HT', '手太阳小肠经': 'SI', '足太阳膀胱经': 'BL', '足少阴肾经': 'KI', '手厥阴心包经': 'PC', '手少阳三焦经': 'TE', '足少阳胆经': 'GB', '足厥阴肝经': 'LR' };
  var JL_ATLAS_POINT = { '太冲': 'LR3', '期门': 'LR14', '行间': 'LR2', '大敦': 'LR1', '章门': 'LR13', '曲泉': 'LR8', '风池': 'GB20', '阳陵泉': 'GB34', '环跳': 'GB30', '足临泣': 'GB41', '丘墟': 'GB40', '足窍阴': 'GB44', '悬钟(绝骨)': 'GB39', '神门': 'HT7', '少海': 'HT3', '通里': 'HT5', '阴郄': 'HT6', '少冲': 'HT9', '后溪': 'SI3', '听宫': 'SI19', '腕骨': 'SI4', '养老': 'SI6', '少泽': 'SI1', '内关': 'PC6', '劳宫': 'PC8', '中冲': 'PC9', '大陵': 'PC7', '间使': 'PC5', '外关': 'TE5', '支沟': 'TE6', '翳风': 'TE17', '阳池': 'TE4', '丝竹空': 'TE23', '三阴交': 'SP6', '阴陵泉': 'SP9', '血海': 'SP10', '公孙': 'SP4', '太白': 'SP3', '隐白': 'SP1', '足三里': 'ST36', '天枢': 'ST25', '丰隆': 'ST40', '内庭': 'ST44', '厉兑': 'ST45', '颊车': 'ST6', '尺泽': 'LU5', '列缺': 'LU7', '太渊': 'LU9', '鱼际': 'LU10', '少商': 'LU11', '合谷': 'LI4', '曲池': 'LI11', '迎香': 'LI20', '偏历': 'LI6', '阳溪': 'LI5', '商阳': 'LI1', '太溪': 'KI3', '涌泉': 'KI1', '照海': 'KI6', '复溜': 'KI7', '肾俞': 'BL23', '委中': 'BL40', '昆仑': 'BL60', '至阴': 'BL67', '睛明': 'BL1', '肺俞': 'BL13', '承山': 'BL57' };

  function meridianHtml(a) {
    var m = null;
    if (typeof JL_MERIDIANS !== 'undefined') {
      for (var k = 0; k < JL_MERIDIANS.length; k++) {
        if (String(JL_MERIDIANS[k].hour || '').charAt(0) === a.zhi) { m = JL_MERIDIANS[k]; break; }
      }
    }
    if (!m) return '';
    var pts = m.keyPoints || [], cards = '';
    var merCode = JL_ATLAS_MER[m.jing] || '';
    var firstCode = pts.length ? (JL_ATLAS_POINT[pts[0].n] || '') : '';
    var firstFoc = firstCode.replace(/\d+$/, '') || merCode;
    pts.forEach(function (p) {
      var fxClean = String(p.fx || '').replace(/[（(].*$/, '');
      var code = JL_ATLAS_POINT[p.n] || '';
      var pName = code ? '<button type="button" class="wy-jl-point-name wy-jl-point-link" onclick="wyJLPoint(\'' + code + '\')" title="在下方图谱中选中' + p.n + '">' + p.n + '</button>' : '<b class="wy-jl-point-name">' + p.n + '</b>';
      cards += '<div class="wy-jl-point">' + pName + '<p class="wy-jl-loc">' + p.loc + '</p><p class="wy-jl-fx">传统用于：' + fxClean + '</p></div>';
    });
    var allPts = (m.points || []).join('、');
    var embedSrc = merCode ? 'acupoints/index.html?embed=1&focus=' + firstFoc + (firstCode ? '&select=' + firstCode : '') + '&labels=1&zoom=1.15' : '';
    var embed = embedSrc ? '<div class="wy-jl-embed"><iframe id="wy-jl-frame" class="wy-jl-frame" loading="lazy" src="' + embedSrc + '" title="经络腧穴图谱（示意定位）：' + m.jing + (pts[0] ? ' · ' + pts[0].n : '') + '"></iframe><div class="wy-jl-embedcap">可直接在图中拖拽平移、滚轮／双指缩放、点击穴位查看；点上方穴名也会切换图中选中的穴位。</div></div>' : '';
    var merHref = merCode ? 'acupoints/index.html?focus=' + merCode + '&labels=1&zoom=1.15' : '';
    var mapLinks = (merHref ? '<a class="wy-jl-map" href="' + merHref + '" target="_blank" rel="noopener">新窗口看大图 ↗</a>' : '') +
      '<a class="wy-jl-3d" href="https://elwyn921.github.io/Acu361/zh/" target="_blank" rel="noopener">Acu361 · 3D穴位图（外链）↗</a>';
    var atlasCredit = '图谱：liunian1888/jingluo-tupu（MIT，示意性坐标） · 3D：Acu361（Purdue University / Zenodo；数据 CC BY-SA 4.0）';
    return '<div class="wy-jl"><div class="wy-jl-head"><b>子午流注 · 当令经络与常用穴位</b><span>传统时辰配经参考</span></div>' +
      '<div class="wy-jl-now"><b>' + a.name + ' ' + a.range + '</b><span>' + m.jing + '</span><em>' + EL_ORGANS[a.el] + ' · ' + a.el + '当令</em></div>' +
      '<p class="wy-jl-lead">按传统子午流注，这个时辰由<b>' + m.jing + '</b>当令。下方已嵌入经络图谱，默认聚焦本经常用代表穴；点上面的穴名会切换图中该穴。子午流注是后世针灸时辰配经理论，与五运六气不是同一套推算，本页并列展示，不把两者说成同一种东西。</p>' +
      embed +
      '<div class="wy-jl-links">' + mapLinks + '</div>' +
      '<div class="wy-jl-points">' + cards + '</div>' +
      '<details class="wy-jl-more"><summary>展开：循行路线 · 本经全部 ' + (m.points || []).length + ' 个穴名</summary><div class="wy-jl-route"><b>循行路线</b><p>' + (m.route || '') + '</p></div><div class="wy-jl-allpts"><b>本经穴名</b><p>' + allPts + '</p></div></details>' +
      '<div class="wy-jl-warn"><b>安全边界：</b>这里是传统时辰—经络对应与穴位资料的科普，不是针灸、艾灸、推拿的操作处方。图上穴位为示意性位置，不能作临床定位依据。取穴、手法、时长、频次与禁忌须由注册中医师／针灸师等专业人员辨证决定；孕期、儿童、皮肤破损或感染、感觉障碍、凝血异常、发热、心脏起搏器等情况先告知医生。不要自行针刺、放血或照表艾灸，不适请及时就医。</div><div class="wy-jl-credit">' + atlasCredit + '</div></div>';
  }

  window.wyJLPoint = function (code) {
    var fr = document.getElementById('wy-jl-frame');
    if (!fr || !code) return;
    var foc = code.replace(/\d+$/, '');
    fr.src = 'acupoints/index.html?embed=1&focus=' + foc + '&select=' + code + '&labels=1&zoom=1.15';
    fr.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  function hoursHtml(en) {
    var shi = shiTables(), tiles = '';
    shi.forEach(function (s, i) {
      var mix = hourlyMix(en.pct, s.el), value = mix[ELEMENTS.indexOf(s.el)], on = i === activeShi;
      tiles += '<button type="button" class="wy-shi' + (on ? ' active' : '') + '" aria-pressed="' + on + '" onclick="wySetShi(' + i + ')"><span class="wy-shi-top"><b>' + s.name + '</b><em>' + s.range + '</em></span><span class="wy-shi-jing">' + s.jing + '</span><span class="wy-shi-meta"><i class="el-' + EL_CLASS[s.el] + '">' + s.el + '</i><small>' + EL_ORGANS[s.el] + '</small> · 当令合参 <b>' + value + '</b></span></button>';
    });
    var a = shi[activeShi], mix = hourlyMix(en.pct, a.el);
    var mixText = ELEMENTS.map(function (el, i) { return el + ' ' + mix[i] + '（' + EL_ORGANS[el] + '）'; }).join(' ');
    var mixBars = barRows(mix);
    return '<div class="wy-hours"><div class="wy-hours-head"><b>十二时辰合参 · 子午流注</b><span>日级运气五行70% + 当令经络五行30% · 点时辰切换</span></div><div class="wy-shi-grid">' + tiles + '</div>' +
      '<div class="wy-shi-detail"><b>' + a.name + ' ' + a.range + ' · ' + a.jing + '（' + a.organ + '，' + a.el + '）当令</b><span>日级五行70% + 当令经络五行30%</span></div>' +
      '<div class="wy-energy wy-energy-hour" role="img" aria-label="' + a.name + '时辰合参五行（0–100）：' + mixText + '"><div class="wy-energy-head"><b>时辰合参五行（0–100）</b><span>' + a.name + ' · ' + a.el + '当令 · 合计100</span></div>' + mixBars +
      '<div class="wy-en-note">已把日级运气五行与该时辰当令经络的五行按七三开合成，再归一化为0–100的相对示意值；不是实测能量。</div></div>' +
      meridianHtml(a) +
      elementKeyHtml() +
      '<div class="wy-hours-foot">“当令合参”= 当天日级五行分数×70% + 当令经络所属五行×30%，归一化成合计100的示意值。子午流注按设备当前时辰先选，点其他时辰可切换；不是实时气血监测，也不是器官“苏醒”或疾病诊断，更不能单凭这个值决定治疗时机。</div></div>';
  }

  function miniCardHtml(title, sub, vals, aria) {
    var rows = '';
    ELEMENTS.forEach(function (el, i) {
      var v = vals[i], missing = (v === null || v === undefined), shown = missing ? '—' : v;
      rows += '<div class="wy-mini-row" title="' + el + '：' + EL_ORGANS[el] + ' · ' + (missing ? '暂无数据' : shown) + '"><span class="wy-mini-el el-' + EL_CLASS[el] + '">' + el + '</span><div class="wy-mini-track"><i class="el-' + EL_CLASS[el] + '" style="width:' + (missing ? 0 : v) + '%"></i></div><b class="wy-mini-val">' + shown + '</b></div>';
    });
    return '<div class="wy-wheel-mini" role="img" aria-label="' + aria + '"><div class="wy-mini-head"><b>' + title + '</b><span>' + sub + '</span></div>' + rows + '</div>';
  }

  function normMiniWuxing(raw) {
    var total = 0;
    ELEMENTS.forEach(function (el) { total += (+raw[el] || 0); });
    if (!(total > 0)) return null;
    var exact = ELEMENTS.map(function (el) { return raw[el] * 100 / total; });
    var out = exact.map(Math.floor), rem = 100 - out.reduce(function (a, b) { return a + b; }, 0);
    var order = exact.map(function (v, i) { return { i: i, f: v - out[i] }; }).sort(function (a, b) { return b.f - a.f; });
    for (var j = 0; j < rem; j++) out[order[j % 5].i]++;
    return out;
  }

  function readBaziWuxing() {
    var prof = archiveCurrent(), b = prof && prof.bazi;
    if (!b) return null;
    var r = b.result || {}, pillars = r.pillars || null;
    if ((!pillars || pillars.length < 4) && typeof b.eightchar === 'string') {
      var parts = b.eightchar.split(/[，,、\s]+/).filter(Boolean);
      if (parts.length >= 4) pillars = parts.slice(0, 4).map(function (x) { return [x.charAt(0), x.charAt(1)]; });
    }
    if (!pillars || pillars.length < 4 || typeof calculateWuXingForPillars !== 'function') return null;
    var raw;
    try { raw = calculateWuXingForPillars(pillars); } catch (e) { return null; }
    var vals = normMiniWuxing(raw);
    if (!vals) return null;
    return { values: vals, raw: raw, name: prof.name };
  }

  // 四源五行综合参考：权重由用户设定（住宅15% / 子午15% / 运气35% / 命理35%）
  var WY_COMPOSITE_WEIGHTS = [
    { key: 'house', label: '住宅', weight: 15 },
    { key: 'ziwu', label: '子午', weight: 15 },
    { key: 'yunqi', label: '运气', weight: 35 },
    { key: 'bazi', label: '命理', weight: 35 }
  ];

  function miniShares(raw) {
    if (!raw) return null;
    var vals = [];
    for (var i = 0; i < ELEMENTS.length; i++) {
      var x = Array.isArray(raw) ? parseFloat(raw[i]) : parseFloat(raw[ELEMENTS[i]]);
      vals.push(isFinite(x) && x > 0 ? x : 0);
    }
    var total = vals.reduce(function (a, b) { return a + b; }, 0);
    if (!(total > 0)) return null;
    return vals.map(function (v) { return v * 100 / total; });
  }

  function wheelComposite(rawParts) {
    rawParts = rawParts || {};
    var acc = [0, 0, 0, 0, 0], used = 0, missing = [];
    WY_COMPOSITE_WEIGHTS.forEach(function (c) {
      var sh = miniShares(rawParts[c.key]);
      if (!sh) { missing.push(c.label); return; }
      used += c.weight;
      for (var i = 0; i < ELEMENTS.length; i++) acc[i] += sh[i] * c.weight;
    });
    if (!(used > 0)) return null;
    var exact = acc.map(function (v) { return v / used; });
    var raw = {};
    ELEMENTS.forEach(function (el, i) { raw[el] = exact[i]; });
    var rounded = normMiniWuxing(raw);
    if (!rounded) return null;
    return { values: rounded, exact: exact, missing: missing, usedWeight: used, complete: missing.length === 0 };
  }

  function compositeHtml(c) {
    var chips = WY_COMPOSITE_WEIGHTS.map(function (w) {
      var miss = c && c.missing.indexOf(w.label) >= 0;
      return '<span class="wy-comp-chip' + (miss ? ' is-missing' : '') + '">' + w.label + ' <b>' + w.weight + '%</b>' + (miss ? ' · 未计' : '') + '</span>';
    }).join('');
    if (!c) {
      return '<div class="wy-composite" data-complete="0" data-used-weight="0"><div class="wy-comp-head"><div class="wy-comp-title"><b>综合五行参考</b><span>四源加权汇总</span></div><em class="wy-comp-state is-partial">暂不可算</em></div><div class="wy-comp-chips">' + chips + '</div><div class="wy-comp-empty">还没有足够的量化数据。请先完成住宅盘与命理排盘，再回到本页查看综合参考。</div><div class="wy-comp-note">方法：四源各自先归一成五项占比，再按上述权重加权；不是实测能量，也不是健康、命运或决策结论。</div></div>';
    }
    var rows = '', max = -Infinity, min = Infinity;
    ELEMENTS.forEach(function (el, i) {
      var v = c.values[i];
      if (v > max) max = v;
      if (v < min) min = v;
      rows += '<div class="wy-comp-row" title="' + el + '：综合加权参考 ' + v + '"><span class="wy-mini-el wy-comp-el el-' + EL_CLASS[el] + '">' + el + '</span><div class="wy-mini-track wy-comp-track"><i class="el-' + EL_CLASS[el] + '" style="width:' + v + '%"></i></div><b class="wy-comp-val">' + v + '</b></div>';
    });
    var hi = [], lo = [];
    ELEMENTS.forEach(function (el, i) { if (c.values[i] === max) hi.push(el); if (c.values[i] === min) lo.push(el); });
    var state = c.complete ? '四项完整' : '部分参考 · 缺 ' + c.missing.length + ' 项';
    var missingNote = c.complete ? '' : '<div class="wy-comp-missing"><b>当前未计入：</b>' + c.missing.join('、') + '。已计入权重 ' + c.usedWeight + '%，并按已计入部分重新归一为100；这只是部分参考，不能当作完整四项综合。</div>';
    return '<div class="wy-composite" data-complete="' + (c.complete ? '1' : '0') + '" data-used-weight="' + c.usedWeight + '" data-values="' + c.values.join(',') + '">' +
      '<div class="wy-comp-head"><div class="wy-comp-title"><b>综合五行参考</b><span>四源加权 · 合计100 · 传统示意</span></div><em class="wy-comp-state ' + (c.complete ? 'is-full' : 'is-partial') + '">' + state + '</em></div>' +
      '<div class="wy-comp-chips">' + chips + '</div>' +
      '<div class="wy-comp-bars" role="img" aria-label="综合五行参考：' + ELEMENTS.map(function (el, i) { return el + c.values[i]; }).join('、') + '">' + rows + '</div>' +
      '<div class="wy-comp-summary"><b>综合后相对：</b>较高 ' + hi.join('、') + '（' + max + '）；较低 ' + lo.join('、') + '（' + min + '）。这只是加权后的相对占比，不是“缺什么补什么”的处方。</div>' +
      missingNote +
      '<div class="wy-comp-dynamic-note"><b>未计入岁运动态：</b>这里的“命理35%”只取八字原局五行配比，不含大运、流年的刑冲合害、合会与强弱变化。原局若有亥、卯，遇未年可触发亥卯未三合木势（如原局已有寅午遇戌、申子遇辰等同理），但是否成局、能否合化仍须看月令当令、是否透干及全局配置；冲、刑、害也可能解开原来的合。动态岁运不能机械按固定比例加减分，因此本综合卡不是大运流年推演。</div>' +
      '<div class="wy-comp-note">算法：四源各自先归一为五项占比，再按 <b>住宅15% · 子午15% · 运气35% · 命理35%</b> 加权平均，合计取整为100。住宅小卡原显示“合局率”（不是总和100），这里只按其五项合计换算成占比；未齐时只把已填来源按权重重新归一。五运六气、子午、住宅金锁与八字原局是四套不同的传统模型，本指标是自定义的加权汇总，不是实测能量，不作健康、命运或投资结论。</div></div>';
  }

  function renderWheelMinis(w, step) {
    var host = box.querySelector('.js-wuyun');
    if (!host) return;
    var svg = host.querySelector('.js-lq-svg');
    if (!svg) return;
    var old = host.querySelector('.wy-wheel-minis');
    if (old) old.parentNode.removeChild(old);
    var en = energyFor(w, step);
    var a = shiTables()[activeShi];
    var mix = hourlyMix(en.pct, a.el);
    var dayLabel = ELEMENTS.map(function (el, i) { return el + ' ' + en.pct[i]; }).join(' · ');
    var hourLabel = ELEMENTS.map(function (el, i) { return el + ' ' + mix[i]; }).join(' · ');
    var hd = null;
    if (window.JinsuoWuXing && typeof window.JinsuoWuXing.data === 'function') { try { hd = window.JinsuoWuXing.data(); } catch (e) {} }
    var hvals = hd ? hd.values : [null, null, null, null, null];
    var hLabel = ELEMENTS.map(function (el, i) { return el + ' ' + (hvals[i] === null ? '未判' : hvals[i]); }).join(' · ');
    var bz = readBaziWuxing();
    var bvals = bz ? bz.values : [null, null, null, null, null];
    var bLabel = ELEMENTS.map(function (el, i) { return el + ' ' + (bvals[i] === null ? '未排盘' : bvals[i]); }).join(' · ');
    var wrap = document.createElement('div');
    wrap.className = 'wy-wheel-minis';
    wrap.innerHTML = miniCardHtml('运气五行量化', '四项', en.pct, '运气五行量化：' + dayLabel) +
      miniCardHtml('子午合参五行', a.name, mix, a.name + '子午合参五行：' + hourLabel) +
      miniCardHtml('住宅五行', hd && hd.judged ? '合局率' : '未填盘', hvals, '住宅五行（住宅合局率）：' + hLabel) +
      miniCardHtml('命理五行', bz ? '八字原局' : '未排盘', bvals, '命理五行（八字原局归一化）：' + bLabel);
    host.insertBefore(wrap, svg);
    var oldComp = box.querySelector('.wy-composite');
    if (oldComp) oldComp.parentNode.removeChild(oldComp);
    var comp = wheelComposite({ yunqi: en.pct, ziwu: mix, house: hd && hd.judged ? hvals : null, bazi: bz ? bvals : null });
    var compEl = document.createElement('div');
    compEl.className = 'wy-composite-host';
    compEl.innerHTML = compositeHtml(comp);
    host.parentNode.insertBefore(compEl, host.nextSibling);
  }

  function contextFor(year, date) {
    var m = window.Wuyun.moments(year), next = window.Wuyun.moments(year + 1);
    if (!m || m.length !== 24 || !next || !next[0]) return null;
    var all = m.concat([next[0]]);
    var ms = date.getTime();
    if (ms < all[0]) ms = all[0];
    if (ms >= all[24]) ms = all[24] - 1;
    var j = 0;
    while (j < 23 && ms >= all[j + 1]) j++;
    var frac = 0;
    if (all[j + 1] > all[j]) frac = (ms - all[j]) / (all[j + 1] - all[j]);
    if (frac < 0) frac = 0;
    if (frac > 1) frac = 1;
    var deg = j * 15 + frac * 15;
    return { angle: deg, step: Math.min(5, Math.floor(deg / 60)), term: j };
  }

  function pointerDeg(svg, ev) {
    var pt = svg.createSVGPoint();
    pt.x = ev.clientX; pt.y = ev.clientY;
    var m = svg.getScreenCTM();
    if (!m) return null;
    var p = pt.matrixTransform(m.inverse());
    var dx = p.x - 410, dy = p.y - 410;
    if (Math.abs(dx) + Math.abs(dy) < 0.01) return null;
    return (Math.atan2(dy, dx) * 180 / Math.PI + 180 + 360) % 360;
  }

  function dateForDeg(year, deg) {
    var m = window.Wuyun.moments(year), next = window.Wuyun.moments(year + 1);
    if (!m || m.length !== 24 || !next || !next[0]) return null;
    var all = m.concat([next[0]]);
    var dg = ((deg % 360) + 360) % 360;
    var j = Math.min(23, Math.floor(dg / 15));
    var frac = (dg - j * 15) / 15;
    var ms = all[j] + (all[j + 1] - all[j]) * frac;
    var ds = isoDate(new Date(ms));
    var d = parseDate(ds);
    if (window.Wuyun.luckYearOfDate(d) !== year) {
      var dNext = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1, 12);
      var dPrev = new Date(d.getFullYear(), d.getMonth(), d.getDate() - 1, 12);
      if (window.Wuyun.luckYearOfDate(dNext) === year) ds = isoDate(dNext);
      else if (window.Wuyun.luckYearOfDate(dPrev) === year) ds = isoDate(dPrev);
      else return null;
    }
    return ds;
  }

  function dragUpdate(ev) {
    if (!drag || ev.pointerId !== drag.pointerId) return;
    var svg = box.querySelector('.js-lq-svg');
    if (!svg) return;
    var deg = pointerDeg(svg, ev);
    if (deg === null) return;
    var ds = dateForDeg(drag.year, deg);
    if (ds && ds !== lastDate) renderFor(ds);
  }

  function endDrag(ev) {
    if (!drag || ev.pointerId !== drag.pointerId) return;
    drag = null;
    document.documentElement.classList.remove('wy-dragging');
  }

  var GUA_ELEMENT = { 1: '水', 2: '土', 3: '木', 4: '木', 6: '金', 7: '金', 8: '土', 9: '火' };

  function archiveCurrent() {
    try { return window.ARCH && typeof window.ARCH.current === 'function' ? window.ARCH.current() : null; } catch (e) { return null; }
  }

  function readHouseData() {
    if (window.JinsuoWuXing && typeof window.JinsuoWuXing.data === 'function') {
      try { var d = window.JinsuoWuXing.data(); if (d && d.stats) return d; } catch (e) {}
    }
    var stats = {};
    ELEMENTS.forEach(function (el) { stats[el] = { m: 0, b: 0, f: 0 }; });
    return { house: '阳宅', stats: stats, judged: 0, match: 0, brk: 0, flat: 0, count: 24, values: [null, null, null, null, null] };
  }

  function houseHtml() {
    var h = readHouseData(), bars = '', who = (archiveCurrent() || {}).name || '未建档';
    ELEMENTS.forEach(function (el) {
      var c = h.stats[el], den = c.m + c.b, pct = den ? Math.round(c.m * 100 / den) : null;
      bars += '<div class="wy-en-row" title="' + el + ' ' + EL_ORGANS[el] + '：合局 ' + c.m + ' · 破局 ' + c.b + ' · 平/未判 ' + c.f + '"><span class="wy-en-el el-' + EL_CLASS[el] + '">' + el + '<small>' + EL_ORGANS[el] + '</small></span><div class="wy-en-track"><i class="el-' + EL_CLASS[el] + '" style="width:' + (pct === null ? 0 : pct) + '%"></i></div><b class="wy-en-value">' + (pct === null ? '—' : pct) + '</b></div>';
    });
    var empty = h.judged === 0 ? '<p class="wy-house-empty">还没有住宅环境记录。请到金锁页把八方的砂、水、平填好保存，再回来查看地利五行。</p>' : '';
    return '<div class="wy-house"><div class="wy-house-head"><b>地利 · 住宅环境五行</b><span>来自金锁 · 当前档案</span></div>' + bars + empty +
      '<div class="wy-house-meta">' + who + ' · ' + h.house + ' · 已判 ' + h.judged + ' / 24 山 · 合局 ' + h.match + ' · 破局 ' + h.brk + ' · 平/未判 ' + h.flat + '</div>' +
      '<div class="wy-house-note">地利五行 = 各五行对应宫位的合局山数 ÷（合局＋破局）×100；平／未填不计。读取当前档案的金锁记录（与金锁页同源），只代表传统环境象意，不是实测能量或房屋安全鉴定。</div>' +
      '<button type="button" class="wy-house-link" onclick="showModule(\'jinsuo\')">去金锁查看／修改住宅数据 →</button></div>';
  }

  var SANYAO_KEY = 'wuyun_sanyao_v1';
  var SANYAO_DIR = { 坎: '正北', 艮: '东北', 震: '正东', 巽: '东南', 离: '正南', 坤: '西南', 兑: '正西', 乾: '西北' };
  var SANYAO_EL = { 坎: '水', 艮: '土', 震: '木', 巽: '木', 离: '火', 坤: '土', 兑: '金', 乾: '金' };
  var SANYAO_GUA = ['坎', '艮', '震', '巽', '离', '坤', '兑', '乾'];

  function readSanyao() {
    var prof = archiveCurrent(), o = null;
    if (prof) {
      if (prof.sanyao && typeof prof.sanyao === 'object') o = prof.sanyao;
      else if (localStorage.getItem('wuyun_sanyao_migrated_v1') !== '1') {
        try { o = JSON.parse(localStorage.getItem(SANYAO_KEY) || 'null'); } catch (e) {}
        if (o) { prof.sanyao = o; try { window.ARCH.save(prof); } catch (e) {} }
        try { localStorage.setItem('wuyun_sanyao_migrated_v1', '1'); } catch (e) {}
      }
    } else {
      try { o = JSON.parse(localStorage.getItem(SANYAO_KEY) || 'null'); } catch (e) {}
    }
    o = o || {};
    return { door: o.door && SANYAO_EL[o.door] ? o.door : '', master: o.master && SANYAO_EL[o.master] ? o.master : '', kitchen: o.kitchen && SANYAO_EL[o.kitchen] ? o.kitchen : '' };
  }

  function sanyaoRel(nameA, ga, nameB, gb) {
    if (!ga || !gb) return { text: '', kind: 'none' };
    var a = SANYAO_EL[ga], b = SANYAO_EL[gb], rel;
    if (a === b) rel = '比和（同属' + a + '）';
    else if (SHENG[a] === b) rel = a + '生' + b + '（相生）';
    else if (SHENG[b] === a) rel = b + '生' + a + '（相生）';
    else if (KE[a] === b) rel = a + '克' + b + '（相克）';
    else if (KE[b] === a) rel = b + '克' + a + '（相克）';
    else rel = '关系未明';
    return { text: nameA + '（' + a + '）与' + nameB + '（' + b + '）：' + rel, kind: rel.indexOf('相克') >= 0 ? 'ke' : (rel.indexOf('相生') >= 0 ? 'sheng' : 'same') };
  }

  function sanyaoHtml() {
    var st = readSanyao();
    var fields = [['door', '大门', '门'], ['master', '主卧', '主'], ['kitchen', '厨房', '灶']];
    var selectHtml = '';
    fields.forEach(function (f) {
      var opts = '<option value="">请选择</option>';
      SANYAO_GUA.forEach(function (g) { opts += '<option value="' + g + '"' + (st[f[0]] === g ? ' selected' : '') + '>' + SANYAO_DIR[g] + ' · ' + g + '（' + SANYAO_EL[g] + '）</option>'; });
      selectHtml += '<label>' + f[2] + '·' + f[1] + '<select onchange="wySetSanyao(\'' + f[0] + '\', this.value)">' + opts + '</select></label>';
    });
    var filled = st.door && st.master && st.kitchen;
    var pairHtml = '', anyKe = false;
    if (filled) {
      var pairs = [['门', st.door, '主', st.master], ['主', st.master, '灶', st.kitchen], ['门', st.door, '灶', st.kitchen]];
      pairs.forEach(function (p) { var r = sanyaoRel(p[0], p[1], p[2], p[3]); if (r.kind === 'ke') anyKe = true; pairHtml += '<div class="wy-sanyao-rel ' + r.kind + '">' + r.text + '</div>'; });
    }
    var verdict = !filled ? '请选择大门、主卧、厨房的方位，查看三者五行是比和、相生还是相克。' : (anyKe ? '三者中出现相克：传统三要重门、主、灶相生比和；出现相克只作复核提示，不能仅凭此项断吉凶。' : '三者均相比和或相生：符合《阳宅三要》重视门、主、灶相生比和的原则；仅作关系速查。');
    return '<div class="wy-sanyao"><div class="wy-sanyao-head"><b>阳宅三要 · 门／主／灶</b><span>传统关系速查 · 不并入地利合局率</span></div><p class="wy-sanyao-lead">门＝住宅主出入口；主＝主卧／主屋；灶＝厨房灶位所在方位。按三者所落后天八卦的五行，看比和、相生、相克。</p><div class="wy-sanyao-fields">' + selectHtml + '</div>' + pairHtml + '<div class="wy-sanyao-verdict' + (anyKe ? ' ke' : '') + '">' + verdict + '</div><div class="wy-sanyao-note">这只是门、主、灶三者的五行关系速查，不是完整八宅游年、命卦、灶口朝向等论断；采光、通风、动线、燃气与消防安全更重要。</div></div>';
  }

  function renderReadout(year, date, ctx) {
    var w = window.Wuyun.info(year), step = ctx.step;
    var zhu = w.zhu[step], ke = w.ke[step];
    var zhuOrg = window.Wuyun.organs[zhu], keOrg = window.Wuyun.organs[ke];
    var rel = relationOf(ke, zhu);
    var half = step < 3 ? '上半年 · 司天' : '下半年 · 在泉';
    var halfQ = step < 3 ? w.sit : w.zai;
    var termFrom = window.Wuyun.terms[ctx.term], termTo = window.Wuyun.terms[(ctx.term + 1) % 24];
    var weekday = ['日', '一', '二', '三', '四', '五', '六'][date.getDay()];
    renderWheelMinis(w, step);
    var climate = '主气' + zhu + '（' + QI_CLIMATE[zhu] + '）是这个时段的常令底色；客气' + ke + '（' + QI_CLIMATE[ke] + '）是今年加临的气。' +
      (ke === zhu ? '主客同气，两个描述叠加，时令象意更集中。' : '主客不同，传统要把两者叠加看。') +
      ' 再看半年层：' + (step < 3 ? w.sit + '司天主上半年' : w.zai + '在泉主下半年') + '；全年岁运为' + w.el + '运' + w.yun + '（' + w.tone + '）。';
    var health = '传统把客气' + ke + '配' + keOrg + '，主气' + zhu + '配' + zhuOrg + '（客气偏' + QI_CARE[ke] + '；主气偏' + QI_CARE[zhu] + '）；岁运' + w.el + w.yun + '应脏' + window.Wuyun.yunOrgan[w.el] + '。' +
      (ke === zhu ? '本步主客同气，脏腑侧重都落在' + keOrg + '，同类象意叠加。' : '主客脏腑侧重不同，传统主张按“客气为加临、主气为常令、岁运为底色”合看。') +
      ' 主客相生可看作两气相接，相克则提示偏气；要结合胜复与整体，不宜只凭一项下结论。';
    read.innerHTML = '<div class="wy-readout-top"><div><span class="wy-readout-k">指针所指</span><b class="wy-readout-date">' + fmtDate(date) + '</b><em>周' + weekday + ' · 北京时间 · 位置 ' + termFrom + '→' + termTo + '</em></div>' +
      '<div class="wy-readout-stepbox"><span class="wy-readout-k">所在六步</span><b>' + window.Wuyun.steps[step] + '</b><span>' + window.Wuyun.periods[step] + ' · ' + half + '</span></div></div>' +
      '<div class="wy-overview-title">当前运气概况</div>' +
      '<div class="wy-overview-grid">' +
        '<div class="wy-ov"><span>岁运 · 全年（' + w.year + ' ' + w.gz.text + '）</span><b>' + w.el + '运' + w.yun + '（' + w.tone + '）</b><em>应脏 ' + window.Wuyun.yunOrgan[w.el] + '</em></div>' +
        '<div class="wy-ov"><span>主气 · 常令</span><b>' + zhu + '</b><em>' + zhuOrg + '</em></div>' +
        '<div class="wy-ov"><span>客气 · 今年加临</span><b>' + ke + '</b><em>' + keOrg + '</em></div>' +
        '<div class="wy-ov"><span>司天 / 在泉 · 半年</span><b>' + w.sit + ' / ' + w.zai + '</b><em>' + halfQ + '主令（' + (step < 3 ? '上半年 · 司天' : '下半年 · 在泉') + '）</em></div>' +
      '</div>' +
      energyHtml(w, step) +
      houseHtml() +
      sanyaoHtml() +
      hoursHtml(energyFor(w, step)) +
      '<p class="wy-readout-text"><b>合参：</b>当前是' + half + '，由' + halfQ + (step < 3 ? '司天' : '在泉') + '主令；主气' + zhu + '，客气' + ke + '，' + rel + '</p>' +
      '<div class="wy-impact-grid">' +
        '<section class="wy-impact"><h4>气候影响（传统）</h4><p>' + climate + '</p></section>' +
        '<section class="wy-impact"><h4>脏腑与健康关注（传统）</h4><p>' + health + '</p></section>' +
      '</div>' +
      '<div class="wy-readout-foot">五行能量是本页按上述规则算出的相对示意值；气候、脏腑与健康文字都是传统时令—人体象意，只作文化参考，不是天气预报、个人疾病预测或诊断。五行分值高低或缺哪一行，都不能据此认定某脏器虚、有病或解释久咳等具体症状；不要按数值自行用药。体质测评、脉象、五运六气都不能单独替代望闻问切四诊合参，身体不适请到正规医疗就诊。</div>';
  }

  function addPointer(ctx) {
    var svg = box.querySelector('.js-lq-svg');
    if (!svg) return;
    var NS = 'http://www.w3.org/2000/svg';
    var g = document.createElementNS(NS, 'g');
    g.setAttribute('class', 'js-lq-pointer');
    g.setAttribute('transform', 'rotate(' + ctx.angle.toFixed(2) + ' 410 410)');
    g.innerHTML = '<g class="js-lq-hand-art">' +
      '<path class="js-lq-hand-tail" d="M278 406 L290 410 L278 414 L281 410 Z"></path>' +
      '<path class="js-lq-hand-stem" d="M270 405.5 L127 404.5 Q117 405.5 114 410 Q117 414.5 127 415.5 L270 414.5 Z"></path>' +
      '<path class="js-lq-hand-gold" d="M264 410 L128 410" fill="none"></path>' +
      '<circle class="js-lq-hand-ring" cx="110" cy="410" r="10"></circle>' +
      '<circle class="js-lq-hand-ringhole" cx="110" cy="410" r="4.3"></circle>' +
      '<path class="js-lq-hand-tip" d="M110 403.5 L62 410 L110 416.5 Q117 410 110 403.5 Z"></path>' +
      '<circle class="js-lq-hand-boss" cx="270" cy="410" r="8.2"></circle>' +
      '<circle class="js-lq-hand-bossdot" cx="270" cy="410" r="3.2"></circle>' +
      '</g>';
    svg.appendChild(g);
    var mains = svg.querySelectorAll('.js-lq-main'), guests = svg.querySelectorAll('.js-lq-guest');
    if (mains[ctx.step]) mains[ctx.step].classList.add('js-lq-now');
    if (guests[ctx.step]) guests[ctx.step].classList.add('js-lq-now');
  }

  function renderFor(v) {
    var d = parseDate(v);
    if (!d) return false;
    var y = window.Wuyun.luckYearOfDate(d);
    if (y < MIN || y > MAX) {
      if (note) note.textContent = '可选范围：' + MIN + '–' + MAX + ' 运气年';
      return false;
    }
    lastDate = v;
    if (dateEl.value !== v) dateEl.value = v;
    sel.value = String(y);
    box.innerHTML = window.Wuyun.block(y);
    var ctx = contextFor(y, d);
    if (ctx) { addPointer(ctx); renderReadout(y, d, ctx); }
    var cur = currentLuckYear();
    if (note) note.textContent = (v === isoDate(new Date()) ? '默认今天 · ' : '') + (y === cur ? '当前运气年' : '当前运气年是 ' + cur);
    return true;
  }

  function init() {
    if (!window.Wuyun) {
      box.innerHTML = '<div class="js-noresult">历法数据尚未加载，请按 Ctrl+Shift+R 重刷。</div>';
      return;
    }
    var h = '';
    for (var y = MIN; y <= MAX; y++) h += '<option value="' + y + '">' + y + ' ' + window.Wuyun.info(y).gz.text + '</option>';
    sel.innerHTML = h;
    var today = new Date(), todayStr = isoDate(today);
    var startMs = window.Wuyun.moments(MIN)[0], endMs = window.Wuyun.moments(MAX + 1)[0];
    if (startMs) dateEl.min = isoDate(new Date(startMs + DAY));
    if (endMs) dateEl.max = isoDate(new Date(endMs - DAY));
    dateEl.value = todayStr;
    if (!renderFor(todayStr)) {
      var fallback = MIN + '-06-21';
      dateEl.value = fallback;
      renderFor(fallback);
    }
  }

  window.wySetYear = function (y) {
    y = +y;
    if (!(y >= MIN && y <= MAX)) return;
    var d = parseDate(dateEl.value);
    if (!d || window.Wuyun.luckYearOfDate(d) !== y) d = parseDate(y + '-06-21');
    if (d) renderFor(isoDate(d));
  };

  window.wyRefreshFromStore = function () { var d = parseDate(dateEl.value); if (d) renderFor(isoDate(d)); };

  window.wySetSanyao = function (key, val) {
    if (key !== 'door' && key !== 'master' && key !== 'kitchen') return;
    var o = readSanyao(); o[key] = SANYAO_EL[val] ? val : '';
    var prof = archiveCurrent();
    if (prof) { prof.sanyao = o; try { window.ARCH.save(prof); } catch (e) {} }
    else { try { localStorage.setItem(SANYAO_KEY, JSON.stringify(o)); } catch (e) {} }
    var d = parseDate(dateEl.value), y = +sel.value;
    var ctx = contextFor(y, d); if (ctx) renderReadout(y, d, ctx);
  };

  window.wySetShi = function (i) {
    i = +i; if (!(i >= 0 && i < 12)) return;
    activeShi = i;
    var d = parseDate(dateEl.value), y = +sel.value;
    var ctx = contextFor(y, d); if (ctx) renderReadout(y, d, ctx);
  };

  window.wySetDate = function (v) {
    if (!renderFor(v)) dateEl.value = lastDate || isoDate(new Date());
  };

  box.addEventListener('pointerdown', function (ev) {
    if (!ev.target || !ev.target.closest || !ev.target.closest('.js-lq-svg')) return;
    if (ev.pointerType === 'mouse' && ev.button !== 0) return;
    ev.preventDefault();
    drag = { pointerId: ev.pointerId, year: +sel.value };
    document.documentElement.classList.add('wy-dragging');
    dragUpdate(ev);
  });
  window.addEventListener('pointermove', dragUpdate);
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);

  window.addEventListener('arch:current-changed', function () {
    var pg = document.getElementById('p-wuyun');
    if (pg && pg.classList.contains('active') && typeof window.wyRefreshFromStore === 'function') window.wyRefreshFromStore();
  });

  init();
})();
