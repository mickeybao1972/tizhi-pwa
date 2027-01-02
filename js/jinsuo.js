/* 金锁玉关 · 九宫砂水自检盘（试用版）
 * 规则：常见通行总纲“一二三四要砂，六七八九要水”；八九宫按后天八卦与二十四山分组。
 * 参考：寰宇周天金锁玉关教程（字段与流程参考）、殆知阁《金锁玉关》与 FateBridge（规则核对）。
 * 本页只作传统文化自检，不是科学测量，也不构成置业、医疗、法律或投资建议。
 */
(function () {
  'use strict';
  var LABEL = { 1: '一白', 2: '二黑', 3: '三碧', 4: '四绿', 6: '六白', 7: '七赤', 8: '八白', 9: '九紫' };
  var PALACES = [
    { num: 1, gua: '坎', dir: '正北', short: '北', pref: 'sand', mountains: ['壬', '子', '癸'], hint: '传统以坎宫宜砂：主根基、男丁与文武；若见水，称“破局”，主耗散、孤寒。' },
    { num: 2, gua: '坤', dir: '西南', short: '西南', pref: 'sand', mountains: ['未', '坤', '申'], hint: '传统以坤宫宜砂：主田产、持家与财物；若见水，称“破局”，主妻财、腹部不宁。' },
    { num: 3, gua: '震', dir: '正东', short: '东', pref: 'sand', mountains: ['甲', '卯', '乙'], hint: '传统以震宫宜砂：主长房、名声、文武；若见水，称“破局”，主财散、长子不兴。' },
    { num: 4, gua: '巽', dir: '东南', short: '东南', pref: 'sand', mountains: ['辰', '巽', '巳'], hint: '传统以巽宫宜砂：主文教、名望、长女；若见水，称“破局”，主财来财去、风疾。' },
    { num: 6, gua: '乾', dir: '西北', short: '西北', pref: 'water', mountains: ['戌', '乾', '亥'], hint: '传统以乾宫宜水：主老父、寿元、官贵；若见砂，称“破局”，主长辈、官非、头面。' },
    { num: 7, gua: '兑', dir: '正西', short: '西', pref: 'water', mountains: ['庚', '酉', '辛'], hint: '传统以兑宫宜水：主财源、少女；若见砂，称“破局”，主口舌、官非、肺疾。' },
    { num: 8, gua: '艮', dir: '东北', short: '东北', pref: 'water', mountains: ['丑', '艮', '寅'], hint: '传统以艮宫宜水：主少男、田庄、子孙；若见砂，称“破局”，主胎产、少男、家宅不和。' },
    { num: 9, gua: '离', dir: '正南', short: '南', pref: 'water', mountains: ['丙', '午', '丁'], hint: '传统以离宫宜水：主名声、中女、财；若见砂，称“破局”，主目疾、心血、官非火患。' }
  ];
  var KEY = 'jinsuo_inputs_v1';
  var DEG = { 子: 0, 癸: 15, 丑: 30, 艮: 45, 寅: 60, 甲: 75, 卯: 90, 乙: 105, 辰: 120, 巽: 135, 巳: 150, 丙: 165, 午: 180, 丁: 195, 未: 210, 坤: 225, 申: 240, 庚: 255, 酉: 270, 辛: 285, 戌: 300, 乾: 315, 亥: 330, 壬: 345 };
  var PEOPLE = { 1: '中男', 2: '老母（女主人）', 3: '长男', 4: '长女', 6: '老父（男主人）', 7: '少女（三女）', 8: '少男', 9: '中女（次女）' };
  var QUOTES = {
    1: '壬砂发武贵，秀峰高大位；子砂定发富，家有金钱库；癸砂女当家，发在上元花。',
    2: '坤砂叠叠起，真是上元花；申砂女儿美，圆面与长腿。',
    3: '卯砂能致富，血财发无涯；乙砂发文章，几个读书郎。',
    4: '辰砂虽发富，匪人其家住；巽砂女主家，村邻赞许她；巳砂文书发，中子称美豪。',
    6: '乾水长，最为良，老父兴家寿而康；单戌水，土豪家；亥水塘，方团汪。',
    7: '单庚水，武爵封，庚子庚孙在其中；酉水来，一线收；辛水秀，文人夸，澄清形正美女娃。',
    8: '丑水好，发田庄；艮水高，儿郎多，身骑竹马弟与哥；单寅水，心巧玲。',
    9: '丙水汪，上中良，无论宽大发儿郎；午水来，光不开；丁水流，有良田。'
  };
  var ORGANS = { 1: '肾、膀胱', 2: '脾、胃', 3: '肝、胆', 4: '肝、胆', 6: '肺、大肠', 7: '肺、大肠', 8: '脾、胃', 9: '心、小肠' };
  var BODY = { 1: '耳、腰、泌尿生殖', 2: '腹、肌肉', 3: '足、筋、目', 4: '股、风、神经', 6: '头、骨、皮毛', 7: '口、齿、舌', 8: '手、鼻、背', 9: '心、血、神、目' };
  var STEMS = '甲乙丙丁戊己庚辛壬癸'.split('');
  var BRANCHES = '子丑寅卯辰巳午未申酉戌亥'.split('');
  var CLASH = { 子: '午', 丑: '未', 寅: '申', 卯: '酉', 辰: '戌', 巳: '亥', 午: '子', 未: '丑', 申: '寅', 酉: '卯', 戌: '辰', 亥: '巳' };
  var YUN_STEM = { 甲: '土', 己: '土', 乙: '金', 庚: '金', 丙: '水', 辛: '水', 壬: '木', 丁: '木', 戊: '火', 癸: '火' };
  var YUN_TONE = { 木: '角', 火: '徵', 土: '宫', 金: '商', 水: '羽' };
  var YANG_STEMS = '甲丙戊庚壬';
  var QI_ORDER = ['厥阴风木', '少阴君火', '太阴湿土', '少阳相火', '阳明燥金', '太阳寒水'];
  var QI_STEPS = ['初之气', '二之气', '三之气', '四之气', '五之气', '终之气'];
  var QI_PERIODS = ['大寒—春分', '春分—小满', '小满—大暑', '大暑—秋分', '秋分—小雪', '小雪—大寒'];
  var QI_ZHU = ['厥阴风木', '少阴君火', '少阳相火', '太阴湿土', '阳明燥金', '太阳寒水'];
  var SITIAN = { 子午: ['少阴君火', '阳明燥金'], 丑未: ['太阴湿土', '太阳寒水'], 寅申: ['少阳相火', '厥阴风木'], 卯酉: ['阳明燥金', '少阴君火'], 辰戌: ['太阳寒水', '太阴湿土'], 巳亥: ['厥阴风木', '少阳相火'] };
  var state = { house: '阳宅', brush: 'sand', year: new Date().getFullYear(), picks: {} };
  PALACES.forEach(function (p) { p.mountains.forEach(function (m) { state.picks[m] = 'flat'; }); });

  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function pByNum(num) { for (var i = 0; i < PALACES.length; i++) if (PALACES[i].num === num) return PALACES[i]; return null; }
  function prefLabel(p) { return p.pref === 'sand' ? '宜砂' : '宜水'; }
  function opposite(p) { return p.pref === 'sand' ? '水' : '砂'; }
  function stateLabel(v) { return ({ sand: '砂', water: '水', flat: '平' })[v] || '平'; }
  function resultOf(v, p) { if (v === 'flat') return 'flat'; return v === p.pref ? 'match' : 'break'; }
  function resultLabel(r) { return ({ match: '合局', break: '破局', flat: '平' })[r] || '平'; }

  function yearGZ(y) { var i = ((y - 4) % 10 + 10) % 10, j = ((y - 4) % 12 + 12) % 12; return { text: STEMS[i] + BRANCHES[j], branch: BRANCHES[j], stem: STEMS[i] }; }
  function palaceOfBranch(b) { for (var i = 0; i < PALACES.length; i++) if (PALACES[i].mountains.indexOf(b) >= 0) return PALACES[i]; return null; }
  function yearBranches(p) { return p.mountains.filter(function (m) { return BRANCHES.indexOf(m) >= 0; }).join('、'); }
  function getPer(res, num) { for (var i = 0; i < res.per.length; i++) if (res.per[i].p.num === num) return res.per[i]; return null; }
  var JIEQI = ['大寒', '立春', '雨水', '惊蛰', '春分', '清明', '谷雨', '立夏', '小满', '芒种', '夏至', '小暑', '大暑', '立秋', '处暑', '白露', '秋分', '寒露', '霜降', '立冬', '小雪', '大雪', '冬至', '小寒'];
  var LQ_FILL = { 厥阴风木: '#E1F2D9', 少阴君火: '#F8DCD8', 太阴湿土: '#F3E4B3', 少阳相火: '#F8D9B3', 阳明燥金: '#ECE3CE', 太阳寒水: '#D5E7F3' };
  var QI_ORGANS = { 厥阴风木: '肝、胆', 少阴君火: '心、小肠', 太阴湿土: '脾、胃', 少阳相火: '心包、三焦', 阳明燥金: '肺、大肠', 太阳寒水: '肾、膀胱' };
  var YUN_ORGAN = { 木: '肝（胆为表里）', 火: '心（小肠为表里）', 土: '脾（胃为表里）', 金: '肺（大肠为表里）', 水: '肾（膀胱为表里）' };
  function lqPolar(r, deg) { var a = (deg - 180) * Math.PI / 180; return [410 + r * Math.cos(a), 410 + r * Math.sin(a)]; }
  function lqSector(ri, ro, a0, a1) {
    var p0 = lqPolar(ro, a0), p1 = lqPolar(ro, a1), p2 = lqPolar(ri, a1), p3 = lqPolar(ri, a0);
    return 'M' + p0[0].toFixed(1) + ' ' + p0[1].toFixed(1) + ' A ' + ro + ' ' + ro + ' 0 0 1 ' + p1[0].toFixed(1) + ' ' + p1[1].toFixed(1) + ' L ' + p2[0].toFixed(1) + ' ' + p2[1].toFixed(1) + ' A ' + ri + ' ' + ri + ' 0 0 0 ' + p3[0].toFixed(1) + ' ' + p3[1].toFixed(1) + ' Z';
  }
  function jieqiSolarList(year) {
    var out = [];
    try {
      var table = Lunar.fromYmd(year, 1, 1).getJieQiTable();
      for (var i = 0; i < JIEQI.length; i++) {
        var name = JIEQI[i], solar = null;
        if (name === '冬至') solar = table.DONG_ZHI || table[name];
        else if (name === '小寒') solar = table.XIAO_HAN || table[name];
        else solar = table[name];
        out.push(solar || null);
      }
    } catch (e) { return []; }
    return out;
  }
  function jieqiDateMap(year) {
    var arr = jieqiSolarList(year), out = {};
    for (var i = 0; i < JIEQI.length; i++) if (arr[i]) {
      var solar = arr[i];
      out[JIEQI[i]] = (solar.getYear() !== year ? '次年' : '') + solar.getMonth() + '月' + solar.getDay() + '日';
    }
    return out;
  }
  function solarMs(solar) {
    if (!solar) return null;
    var p = solar.toYmdHms().split(/[- :]/).map(Number);
    return new Date(p[0], p[1] - 1, p[2], p[3], p[4], p[5]).getTime();
  }
  function jieqiMoments(year) { return jieqiSolarList(year).map(solarMs); }
  function fmtMoment(ms) {
    if (!ms) return '—';
    var d = new Date(ms), p = function (n) { return (n < 10 ? '0' : '') + n; };
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
  }
  function wuyunWheel(year) {
    var w = wuyunInfo(year), s = '<svg class="js-lq-svg" viewBox="0 -36 820 892" role="img" aria-label="' + w.year + ' ' + w.gz.text + ' 五运六气节气图"><title>' + w.year + ' ' + w.gz.text + ' 五运六气：岁运' + w.el + '运' + w.yun + '，' + w.sit + '司天，' + w.zai + '在泉</title>';
    s += '<circle class="js-lq-bg" cx="410" cy="410" r="399"></circle>';
    for (var i = 0; i < 6; i++) {
      var a0 = i * 60, mid = a0 + 30;
      s += '<path class="js-lq-sector js-lq-main" d="' + lqSector(225, 335, a0, a0 + 60) + '" fill="' + LQ_FILL[w.zhu[i]] + '"></path>';
      var p1 = lqPolar(280, mid);
      s += '<text class="js-lq-step" x="' + p1[0].toFixed(1) + '" y="' + (p1[1] - 14).toFixed(1) + '">主气 · ' + QI_STEPS[i] + '</text><text class="js-lq-qi" x="' + p1[0].toFixed(1) + '" y="' + (p1[1] + 5).toFixed(1) + '">' + w.zhu[i] + '</text><text class="js-lq-organ" x="' + p1[0].toFixed(1) + '" y="' + (p1[1] + 24).toFixed(1) + '">' + QI_ORGANS[w.zhu[i]] + '</text>';
      s += '<path class="js-lq-sector js-lq-guest" d="' + lqSector(136, 217, a0, a0 + 60) + '" fill="' + LQ_FILL[w.ke[i]] + '"></path>';
      var p3 = lqPolar(176, mid);
      s += '<text class="js-lq-step" x="' + p3[0].toFixed(1) + '" y="' + (p3[1] - 13).toFixed(1) + '">客气 · ' + QI_STEPS[i] + '</text><text class="js-lq-qi js-lq-qi-guest" x="' + p3[0].toFixed(1) + '" y="' + (p3[1] + 5).toFixed(1) + '">' + w.ke[i] + '</text><text class="js-lq-organ js-lq-organ-guest" x="' + p3[0].toFixed(1) + '" y="' + (p3[1] + 21).toFixed(1) + '">' + QI_ORGANS[w.ke[i]] + '</text>';
    }
    var dates = jieqiDateMap(year);
    for (var j = 0; j < 24; j++) { var q = lqPolar(365, j * 15); s += '<text class="js-lq-term" x="' + q[0].toFixed(1) + '" y="' + (q[1] - 6).toFixed(1) + '">' + JIEQI[j] + '</text><text class="js-lq-date" x="' + q[0].toFixed(1) + '" y="' + (q[1] + 11).toFixed(1) + '">' + (dates[JIEQI[j]] || '') + '</text>'; }
    for (var k = 0; k < 6; k++) { var l0 = lqPolar(335, k * 60), l1 = lqPolar(399, k * 60); s += '<line class="js-lq-div" x1="' + l0[0].toFixed(1) + '" y1="' + l0[1].toFixed(1) + '" x2="' + l1[0].toFixed(1) + '" y2="' + l1[1].toFixed(1) + '"></line>'; }
    s += '<circle class="js-lq-line" cx="410" cy="410" r="135"></circle><circle class="js-lq-line" cx="410" cy="410" r="225"></circle><circle class="js-lq-line" cx="410" cy="410" r="335"></circle>';
    s += '<line class="js-lq-halfsplit" x1="75" y1="410" x2="275" y2="410"></line><line class="js-lq-halfsplit" x1="545" y1="410" x2="745" y2="410"></line>';
    s += '<text class="js-lq-half js-lq-half-top" x="410" y="-8">上半年 · ' + w.sit + '司天</text><text class="js-lq-half js-lq-half-bottom" x="410" y="835">下半年 · ' + w.zai + '在泉</text>';
    s += '<text class="js-lq-year" x="410" y="361">' + w.year + ' ' + w.gz.text + '</text><text class="js-lq-csmall" x="410" y="389">岁运</text><text class="js-lq-cmain" x="410" y="415">' + w.el + '运' + w.yun + ' · ' + w.tone + '</text><text class="js-lq-csmall" x="410" y="442">' + w.sit + '司天</text><text class="js-lq-csmall" x="410" y="464">' + w.zai + '在泉</text><text class="js-lq-csmall js-lq-yorgan" x="410" y="487">岁运应脏：' + YUN_ORGAN[w.el] + '</text>';
    return s + '</svg><div class="js-lq-caption">24节气从左侧大寒起，顺时针；日期按所选年份（北京时间）　中环：主气六步　内环：客气六步　上半圈=上半年（司天）· 下半圈=下半年（在泉）</div>';
  }
  function wuyunInfo(year) {
    var gz = yearGZ(year), el = YUN_STEM[gz.stem], yang = YANG_STEMS.indexOf(gz.stem) >= 0;
    var pair = null; for (var k in SITIAN) if (k.indexOf(gz.branch) >= 0) pair = SITIAN[k];
    var si = QI_ORDER.indexOf(pair[0]), start = (si - 2 + 6) % 6, ke = [];
    for (var i = 0; i < 6; i++) ke.push(QI_ORDER[(start + i) % 6]);
    return { year: year, gz: gz, el: el, yun: yang ? '太过' : '不及', tone: (yang ? '太' : '少') + YUN_TONE[el], sit: pair[0], zai: pair[1], ke: ke, zhu: QI_ZHU };
  }
  function updateWuyunMini() {
    var box = $('js-wuyun-mini'); if (!box) return;
    var w = wuyunInfo(state.year);
    box.innerHTML = '<b>' + w.year + ' ' + w.gz.text + '</b><span>岁运：' + w.el + '运' + w.yun + '（' + w.tone + '）</span><span>' + w.sit + '司天</span><span>' + w.zai + '在泉</span>';
  }
  function wuyunBlock(year) {
    var w = wuyunInfo(year);
    var elcare = ({ '木': '肝胆、筋、目、情志疏泄', '火': '心、小肠、血脉与神志', '土': '脾、胃、肌肉与运化', '金': '肺、大肠、皮毛与呼吸', '水': '肾、膀胱、腰骨与水液' })[w.el];
    var quote = w.el === '木' && w.yun === '不及' ? '《素问·气交变大论》有“岁木不及，燥乃大行”。' : '';
    return '<div class="js-wuyun"><div class="js-wuyun-head"><b>五运六气 · ' + w.year + ' ' + w.gz.text + '</b><span>岁运 ' + w.el + '运' + w.yun + '（' + w.tone + '） · ' + w.sit + '司天 · ' + w.zai + '在泉</span></div>' +
      '<p class="js-wuyun-startnote"><b>运气年：</b>' + w.year + ' 年大寒起 → ' + (w.year + 1) + ' 年大寒止。本盘是“' + w.year + ' 运气年”，不是公历 ' + w.year + ' 年1月1日起；盘末的“小寒（次年1月）”仍属本盘终之气。</p>' +
      wuyunWheel(year) +
      '<p><b>岁运：</b>' + w.el + '运' + w.yun + '（' + w.tone + '），岁运应脏为' + YUN_ORGAN[w.el] + '。' + quote + '传统会关注' + elcare + '；这是时令—脏腑象意，不能把“' + w.el + '运' + w.yun + '”直接等同于某脏器虚或病。</p></div>';
  }

  function populateYears() {
    var sel = $('js-year'); if (!sel) return;
    var max = new Date().getFullYear() + 12, min = Math.min(2024, max - 12);
    var h = ''; for (var y = min; y <= max; y++) { var gz = yearGZ(y); h += '<option value="' + y + '">' + y + ' ' + gz.text + '</option>'; }
    sel.innerHTML = h; if (state.year < min || state.year > max) state.year = new Date().getFullYear(); sel.value = String(state.year);
  }
  var JINSUO_MIGRATED_KEY = 'jinsuo_person_migrated_v1';
  var JINSUO_WX = ['木', '火', '土', '金', '水'];
  var JINSUO_GUA_EL = { 1: '水', 2: '土', 3: '木', 4: '木', 6: '金', 7: '金', 8: '土', 9: '火' };

  function currentPerson() {
    try { return window.ARCH && typeof window.ARCH.current === 'function' ? window.ARCH.current() : null; } catch (e) { return null; }
  }

  function resetFormState() {
    state.house = '阳宅'; state.brush = 'sand'; state.year = new Date().getFullYear();
    PALACES.forEach(function (p) { p.mountains.forEach(function (m) { state.picks[m] = 'flat'; }); });
  }

  function applySavedState(o) {
    if (!o || !o.picks) return;
    if (o.house === '阴宅' || o.house === '阳宅') state.house = o.house;
    if (o.brush === 'sand' || o.brush === 'water' || o.brush === 'flat') state.brush = o.brush;
    if (typeof o.year === 'number' && o.year >= 1900 && o.year <= 2100) state.year = o.year;
    PALACES.forEach(function (p) { p.mountains.forEach(function (m) { var v = o.picks[m]; state.picks[m] = (v === 'sand' || v === 'water' || v === 'flat') ? v : 'flat'; }); });
  }

  function readLegacyJinsuo() {
    try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; }
  }

  function migrateLegacyJinsuo() {
    try {
      if (localStorage.getItem(JINSUO_MIGRATED_KEY) === '1') return;
      var p = currentPerson(); if (!p) return;
      var legacy = readLegacyJinsuo();
      if (legacy && !p.jinsuo) {
        var hasMark = false;
        PALACES.forEach(function (pl) { pl.mountains.forEach(function (m) { if (legacy.picks && (legacy.picks[m] === 'sand' || legacy.picks[m] === 'water')) hasMark = true; }); });
        if (hasMark) {
          p.jinsuo = JSON.parse(JSON.stringify(legacy));
          p.jinsuo.migrated_at = new Date().toISOString();
          try { window.ARCH.save(p); } catch (e) {}
        }
      }
      localStorage.setItem(JINSUO_MIGRATED_KEY, '1');
    } catch (e) {}
  }

  function loadState() {
    resetFormState();
    var p = currentPerson();
    if (p) migrateLegacyJinsuo();
    p = currentPerson();
    var src = p ? p.jinsuo : readLegacyJinsuo();
    if (src) applySavedState(src);
  }

  function saveState() {
    var p = currentPerson();
    if (p) {
      var rec = { house: state.house, brush: state.brush, year: state.year, picks: {} };
      PALACES.forEach(function (pl) { pl.mountains.forEach(function (m) { rec.picks[m] = state.picks[m] || 'flat'; }); });
      rec.updated_at = new Date().toISOString();
      rec.created_at = (p.jinsuo && p.jinsuo.created_at) || rec.updated_at;
      if (p.jinsuo && p.jinsuo.migrated_at) rec.migrated_at = p.jinsuo.migrated_at;
      p.jinsuo = rec;
      try { window.ARCH.save(p); } catch (e) {}
    } else {
      try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
    }
  }

  function elementEnergyData() {
    var stats = {};
    JINSUO_WX.forEach(function (el) { stats[el] = { m: 0, b: 0, f: 0 }; });
    var res = evaluate();
    res.per.forEach(function (it) {
      var el = JINSUO_GUA_EL[it.p.num]; if (!el || !stats[el]) return;
      stats[el].m += it.c.match; stats[el].b += it.c.break; stats[el].f += it.c.flat;
    });
    var judged = 0, match = 0, brk = 0, flat = 0;
    JINSUO_WX.forEach(function (el) { var c = stats[el]; judged += c.m + c.b; match += c.m; brk += c.b; flat += c.f; });
    return { house: state.house, stats: stats, judged: judged, match: match, brk: brk, flat: flat, count: PALACES.length, values: JINSUO_WX.map(function (el) { var c = stats[el], den = c.m + c.b; return den ? Math.round(c.m * 100 / den) : null; }) };
  }

  function renderJinsuoWuXing() {
    var host = $('js-wuxing'); if (!host) return;
    var d = elementEnergyData(), p = currentPerson(), pname = p && p.name ? p.name : '未建档';
    var rows = '';
    JINSUO_WX.forEach(function (el) {
      var c = d.stats[el], den = c.m + c.b, pct = den ? Math.round(c.m * 100 / den) : null;
      rows += '<div class="wy-en-row" title="' + el + '：合局 ' + c.m + ' · 破局 ' + c.b + ' · 平 ' + c.f + '"><span class="wy-en-el el-' + ({木:'mu',火:'huo',土:'tu',金:'jin',水:'shui'})[el] + '">' + el + '<small>' + ({木:'肝、胆',火:'心、小肠',土:'脾、胃',金:'肺、大肠',水:'肾、膀胱'})[el] + '</small></span><div class="wy-en-track"><i class="el-' + ({木:'mu',火:'huo',土:'tu',金:'jin',水:'shui'})[el] + '" style="width:' + (pct === null ? 0 : pct) + '%"></i></div><b class="wy-en-value">' + (pct === null ? '—' : pct) + '</b></div>';
    });
    host.innerHTML = '<div class="js-wxcard"><div class="js-wxhead"><b>金锁五行能量量化</b><span>24山合局率 · 0–100</span></div>' + rows +
      (d.judged ? '' : '<p class="js-wxempty">当前档案还没有已判砂水，下面点山位设置砂 / 水 / 平，五行会同步更新。</p>') +
      '<div class="js-wxmeta">当前档案：' + esc(pname) + ' · ' + esc(d.house) + ' · 已判 ' + d.judged + ' / 24 山 · 合局 ' + d.match + ' · 破局 ' + d.brk + ' · 平 ' + d.flat + '</div>' +
      '<div class="js-wxnote">各五行宫位的合局率 = 合局山数 ÷（合局＋破局）×100；平／未填不计。与运气页左下角“金锁五行”同源，只作传统环境象意，不是实测能量。</div>' +
      '<button type="button" class="js-wxarch" onclick="openPersonPicker()">切换／新建档案 →</button></div>';
  }

  window.jsReloadCurrentPerson = function () { loadState(); hideResult(); renderForm(); };
  window.addEventListener('arch:current-changed', function () {
    loadState();
    var pg = $('p-jinsuo');
    if (pg && pg.classList.contains('active')) { hideResult(); renderForm(); }
  });

  function polar(r, deg) { var a = (deg - 90) * Math.PI / 180; return [360 + r * Math.cos(a), 360 + r * Math.sin(a)]; }
  function sectorPath(ri, ro, a0, a1) {
    var p0 = polar(ro, a0), p1 = polar(ro, a1), p2 = polar(ri, a1), p3 = polar(ri, a0);
    return 'M' + p0[0].toFixed(2) + ' ' + p0[1].toFixed(2) + ' A ' + ro + ' ' + ro + ' 0 0 1 ' + p1[0].toFixed(2) + ' ' + p1[1].toFixed(2) + ' L ' + p2[0].toFixed(2) + ' ' + p2[1].toFixed(2) + ' A ' + ri + ' ' + ri + ' 0 0 0 ' + p3[0].toFixed(2) + ' ' + p3[1].toFixed(2) + ' Z';
  }
  function updateBrushUI() {
    document.querySelectorAll('#js-brushes .js-brush').forEach(function (b) {
      var on = b.getAttribute('data-brush') === state.brush;
      b.classList.toggle('active', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }
  function selectedCount() { var n = 0; PALACES.forEach(function (p) { p.mountains.forEach(function (m) { if (state.picks[m] !== 'flat') n++; }); }); return n; }
  function renderDial() {
    var box = $('js-dial'); if (!box) return;
    var out = '<svg class="js-dial-svg" viewBox="0 0 720 720" role="group" aria-label="二十四山分度盘，点击山位设置砂水">';
    out += '<circle class="js-dial-bg" cx="360" cy="360" r="300"></circle>';
    PALACES.forEach(function (p) {
      p.mountains.forEach(function (m) {
        var std = DEG[m], vis = (std - 180 + 360) % 360, v = state.picks[m] || 'flat';
        var xy = polar(218, vis), pth = sectorPath(140, 292, vis - 7.5, vis + 7.5);
        out += '<g class="js-wedge state-' + v + '" role="button" tabindex="0" aria-label="' + m + '山，目前' + stateLabel(v) + '，点击设为' + stateLabel(state.brush) + '" onclick="jsWheelPick(\'' + m + '\')" onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();jsWheelPick(\'' + m + '\')}"><title>' + m + '山：' + stateLabel(v) + '（' + std + '°）</title><path d="' + pth + '"></path><text class="js-wedge-name" x="' + xy[0].toFixed(1) + '" y="' + xy[1].toFixed(1) + '">' + m + '</text><text class="js-wedge-sub" x="' + xy[0].toFixed(1) + '" y="' + (xy[1] + 15).toFixed(1) + '">' + stateLabel(v) + ' · ' + std + '°</text></g>';
      });
    });
    var order = [9, 2, 7, 6, 1, 8, 3, 4];
    order.forEach(function (num) {
      var p = pByNum(num), vis = (DEG[p.mountains[1]] - 180 + 360) % 360, q = polar(310, vis);
      out += '<text class="js-palace-label" text-anchor="middle" x="' + q[0].toFixed(1) + '" y="' + q[1].toFixed(1) + '"><tspan x="' + q[0].toFixed(1) + '" dy="0">' + LABEL[num] + p.gua + '·' + p.short + '</tspan><tspan x="' + q[0].toFixed(1) + '" dy="15" class="js-palace-pref ' + p.pref + '">' + prefLabel(p) + '</tspan></text>';
    });
    out += '<text class="js-dial-c1" x="360" y="338" text-anchor="middle">金锁玉关</text><text class="js-dial-c2" x="360" y="366" text-anchor="middle">二十四山</text><text class="js-dial-c3" x="360" y="389" text-anchor="middle">上南 · 下北</text>';
    box.innerHTML = out + '</svg>';
  }
  function renderBoard() {
    var box = $('js-board-grid'); if (!box) return;
    var res = evaluate(), by = {}, html = '';
    res.per.forEach(function (it) { by[it.p.num] = it; });
    [4, 9, 2, 3, 0, 7, 8, 1, 6].forEach(function (n) {
      if (!n) { html += '<div class="js-compass-center"><b>五黄</b><span>中宫</span><small>不列入二十四山<br>本试作不计分</small></div>'; return; }
      html += mapCell(by[n].p, by[n].c, true);
    });
    box.innerHTML = html;
  }
  function renderForm() {
    loadHouseUI(); populateYears(); updateWuyunMini();
    renderJinsuoWuXing();
    updateBrushUI();
    renderDial();
    renderBoard();
    var sel = selectedCount();
    $('js-sel-count').textContent = sel ? ('已设 ' + sel + ' / 24 山') : '24 山皆平 · 选画笔后点山位';
  }
  function loadHouseUI() {
    var h = $('js-house'); if (h) h.value = state.house;
  }

  window.jsSetBrush = function (v) {
    if (v !== 'sand' && v !== 'water' && v !== 'flat') return;
    state.brush = v; saveState(); updateBrushUI();
  };
  window.jsWheelPick = function (m) {
    if (!Object.prototype.hasOwnProperty.call(state.picks, m)) return;
    window.jsSetMountain(m, state.brush);
  };
  window.jsCycleMountain = function (m) {
    if (!Object.prototype.hasOwnProperty.call(state.picks, m)) return;
    state.picks[m] = nextState(state.picks[m] || 'flat');
    saveState(); hideResult(); renderForm();
  };
  window.jsSetHouse = function (v) { state.house = v === '阴宅' ? '阴宅' : '阳宅'; saveState(); hideResult(); renderForm(); };
  window.jsSetMountain = function (m, v) {
    if (!('sand' === v || 'water' === v || 'flat' === v)) return;
    state.picks[m] = v; saveState(); hideResult(); renderForm();
  };
  function hideResult() { var el = $('js-result'); if (el) { el.hidden = true; el.innerHTML = ''; } }

  window.jsResetAll = function () {
    PALACES.forEach(function (p) { p.mountains.forEach(function (m) { state.picks[m] = 'flat'; }); });
    saveState(); hideResult(); renderForm();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  function evaluate() {
    var counts = { match: 0, break: 0, flat: 0 };
    var per = [];
    PALACES.forEach(function (p) {
      var c = { match: 0, break: 0, flat: 0 };
      p.mountains.forEach(function (m) {
        var v = state.picks[m] || 'flat', r = resultOf(v, p);
        c[r]++; counts[r]++;
      });
      per.push({ p: p, c: c });
    });
    return { counts: counts, per: per };
  }

  function nextState(v) { return v === 'flat' ? 'sand' : (v === 'sand' ? 'water' : 'flat'); }
  function mapCell(p, c, interactive) {
    var chips = '';
    p.mountains.forEach(function (m) {
      var v = state.picks[m] || 'flat', r = resultOf(v, p);
      var title = m + '山：' + stateLabel(v) + ' · ' + resultLabel(r);
      if (interactive) { var nv = nextState(v); chips += '<button type="button" class="js-chip ' + v + ' ' + r + '" onclick="jsCycleMountain(\'' + m + '\')" aria-label="' + m + '山，目前' + stateLabel(v) + '，点击轮换为' + stateLabel(nv) + '" title="' + m + '山：' + stateLabel(v) + ' → ' + stateLabel(nv) + '（点一下轮换）">' + m + '<small>' + stateLabel(v) + '</small></button>'; }
      else chips += '<span class="js-chip ' + v + ' ' + r + '" title="' + title + '">' + m + '<small>' + stateLabel(v) + '</small></span>';
    });
    var cls = c.flat === 3 ? 'flat' : (c.break === 0 ? 'match' : (c.match === 0 ? 'break' : 'mixed'));
    var yb = yearGZ(state.year).branch, cb = CLASH[yb];
    var hit = p.mountains.indexOf(yb) >= 0 ? '值' : (p.mountains.indexOf(cb) >= 0 ? '冲' : '');
    var yearBadge = '<div class="js-map-year"><b>流年应期</b>' + yearBranches(p) + '年' + (hit ? '<em>' + state.year + '·' + hit + '</em>' : '') + '</div>';
    return '<div class="js-map-cell ' + cls + '"><div class="js-map-head"><b>' + LABEL[p.num] + ' · ' + p.gua + p.num + '</b><span>' + p.dir + ' · ' + prefLabel(p) + '</span></div>' + yearBadge + '<div class="js-map-mounts">' + chips + '</div><div class="js-map-count">合 ' + c.match + ' · 破 ' + c.break + ' · 平 ' + c.flat + '</div></div>';
  }
  function readingCard(item) {
    var p = item.p, c = item.c, op = pByNum(10 - p.num);
    var rows = '';
    p.mountains.forEach(function (m) {
      var v = state.picks[m] || 'flat', r = resultOf(v, p);
      rows += '<div class="js-rrow ' + r + '"><span class="js-rname">' + m + '山</span><span class="js-rstate">' + stateLabel(v) + '</span><span class="js-rout">' + resultLabel(r) + '</span><span class="js-rdef">' + (r === 'match' ? (p.pref === 'sand' ? '宜砂得砂' : '宜水得水') : (r === 'break' ? (p.pref === 'sand' ? '宜砂见水' : '宜水见砂') : '不作合破论')) + '</span></div>';
    });
    return '<div class="js-reading-card"><div class="js-rhead"><b>' + LABEL[p.num] + ' · ' + p.gua + '宫</b><span>' + p.dir + ' · ' + prefLabel(p) + '不宜' + opposite(p) + '</span></div>' +
      '<div class="js-koujue-line"><b>口诀</b>' + (p.pref === 'sand' ? '一二三四要砂' : '六七八九要水') + ' · ' + LABEL[p.num] + p.gua + '宫' + prefLabel(p) + '</div>' +
      '<div class="js-rperiod"><span><b>对应人</b>' + PEOPLE[p.num] + '</span><span><b>对宫</b>' + op.gua + '宫（' + PEOPLE[op.num] + '）</span><span><b>流年应期</b>' + yearBranches(p) + '年</span></div>' +
      '<div class="js-organ-line"><b>脏腑配属</b>' + ORGANS[p.num] + '<i>｜</i><b>身体象</b>' + BODY[p.num] + '<small>传统配属，非诊断</small></div>' +
      '<div class="js-rrows">' + rows + '</div>' +
      '<div class="js-yuanwen"><b>经文摘句</b>“' + esc(QUOTES[p.num] || '') + '”</div>' +
      '<p class="js-rhint"><b>断语摘要：</b>' + p.hint + ' 若本宫破局，传统认为所主之人与对应脏腑更易受牵动；合局则称为得力；这只是传统象意，不是医学诊断。</p></div>';
  }
  function pairCards(res) {
    var pairs = [[1, 9], [2, 8], [3, 7], [4, 6]], out = '';
    pairs.forEach(function (pr) {
      var a = getPer(res, pr[0]), b = getPer(res, pr[1]);
      var sm = a.c.match + b.c.match, sb = a.c.break + b.c.break, sf = a.c.flat + b.c.flat, label, cls, text;
      if (!sm && !sb) { label = '两宫皆平'; cls = 'flat'; text = '还没有可对读的砂水判定。'; }
      else if (sf) { label = '尚未判完'; cls = 'mixed'; text = '已判：合 ' + sm + '、破 ' + sb + '、平 ' + sf + '。先把“平”的宫看清楚，再作对宫比较。'; }
      else if (!sb) { label = '对宫双合'; cls = 'match'; text = '两宫都得位，传统称这条对宫轴线互相呼应、较顺。'; }
      else if (!sm) { label = '对宫俱破'; cls = 'break'; text = '两宫都失位；传统认为这条轴线宜先复核实际砂水。'; }
      else { label = '一合一破'; cls = 'mixed'; text = '一边得位、一边失位；要分宫看，也要看流年临哪一边。'; }
      out += '<div class="js-pair ' + cls + '"><div class="js-pair-head"><b>' + LABEL[a.p.num] + a.p.gua + ' ⇄ ' + LABEL[b.p.num] + b.p.gua + '</b><span>' + label + '</span></div><div class="js-pair-people">' + a.p.gua + '：' + PEOPLE[a.p.num] + ' ⇄ ' + b.p.gua + '：' + PEOPLE[b.p.num] + '</div><p>' + text + '</p></div>';
    });
    return out;
  }
  function flowBlock(res) {
    var y = state.year, gz = yearGZ(y), b = gz.branch, cb = CLASH[b];
    var d = palaceOfBranch(b), o = palaceOfBranch(cb);
    var di = getPer(res, d.num), oi = getPer(res, o.num);
    var brk = di.c.break + oi.c.break, match = di.c.match + oi.c.match, flat = di.c.flat + oi.c.flat, tail;
    if (!match && !brk) tail = '这两宫目前没有已判砂水，应期信息不足，请先完成实际观察。';
    else if (brk) tail = '这两宫合计有 ' + brk + ' 处破局。按传统应期观，逢此年支，先看这些破局与所主之人；对应脏腑配属为' + ORGANS[d.num] + '／' + ORGANS[o.num] + '（只作传统提醒，不是诊断）。平山未判，不能当作吉断。';
    else if (flat) tail = '两宫仍有平未判；若已判均为合局，传统上多作平顺看。';
    else tail = '两宫均已判为合局，未见破局；传统上多作平顺看，但这不是保证。';
    return '<div class="js-flow"><div class="js-flow-title"><b>流年应期 · ' + y + ' ' + gz.text + '</b><span>年支“' + b + '”</span></div><p><b>值宫：</b>' + b + '年临' + d.gua + '宫（' + PEOPLE[d.num] + '，' + d.dir + '）。 <b>六冲：</b>' + cb + '冲' + o.gua + '宫（' + PEOPLE[o.num] + '，' + o.dir + '）。</p><p>' + tail + '</p><div class="js-flow-ref">传统应期先看“年支值宫”与“对宫六冲”；本工具只作提醒，流月、择日、元运等不展开。</div></div>';
  }

  function healthBlock(res) {
    var bad = [];
    res.per.forEach(function (it) { if (it.c.break > 0) bad.push(it.p.gua + '宫（' + PEOPLE[it.p.num] + '；' + ORGANS[it.p.num] + '）'); });
    var s = '<div class="js-health"><b>健康配属提示（传统）</b><p>' + (bad.length ? '破局涉及的宫位与脏腑：' + esc(bad.join('、')) + '。传统会把这些宫看作所主之人与相应脏腑的提醒点，但这不是“有病”的判定，更不能用来代替体检、诊断或治疗。' : '当前没有破局宫；这并不说明身体健康，也不能用风水判断健康。') + '</p><small>五脏六腑的八卦配属有不同流派；本页用常见五行配属，另有心包、三焦等配属异说未展开。若有不适、慢病或急症，请找正规医疗。</small></div>';
    return s;
  }

  window.jsEvaluate = function () {
    var res = evaluate(), c = res.counts;
    var denom = c.match + c.break;
    var box = $('js-result'); if (!box) return;
    if (!denom) {
      box.innerHTML = '<div class="js-noresult">二十四山都还是“平”，没有可判断的砂水。请先按实际环境把至少一个山设为“砂”或“水”。</div>';
      box.hidden = false; return;
    }
    var ratio = Math.floor(c.match * 100 / denom);
    var level, advice;
    if (c.match > c.break) { level = '偏合局'; advice = '合局多于破局：按传统总则，主体可取；破局之宫宜先复核，再谈调整。'; }
    else if (c.match < c.break) { level = '偏破局'; advice = '破局多于合局：先不要急着“化煞”，先复核立极点、朝向、实际高低和内外局是否看反。'; }
    else { level = '合破相当'; advice = '合局与破局相当：不要只看总分，逐宫看哪一宫与你的实际情况最相关。'; }
    var sorted = PALACES.slice().sort(function (a, b) { return a.num - b.num; });
    var mapHtml = '';
    var positions = [4, 9, 2, 3, 0, 7, 8, 1, 6];
    positions.forEach(function (n) {
      if (!n) { mapHtml += '<div class="js-compass-center"><b>五黄</b><span>中宫</span><small>不列入二十四山<br>本试作不计分</small></div>'; return; }
      var item = null; for (var k = 0; k < res.per.length; k++) if (res.per[k].p.num === n) item = res.per[k];
      mapHtml += mapCell(item.p, item.c);
    });
    var breakNames = [], breakPalaces = [];
    res.per.forEach(function (it) { it.p.mountains.forEach(function (m) { if (resultOf(state.picks[m] || 'flat', it.p) === 'break') breakNames.push(LABEL[it.p.num].substr(0, 1) + it.p.gua + '·' + m); }); if (it.c.break > 0) breakPalaces.push(it.p.gua + '宫（' + PEOPLE[it.p.num] + '）'); });
    var readHtml = '';
    sorted.forEach(function (p) { var it = null; for (var k = 0; k < res.per.length; k++) if (res.per[k].p.num === p.num) it = res.per[k]; readHtml += readingCard(it); });
    var flatNote = c.flat ? '仍有 ' + c.flat + ' 山为“平”，没有计入合破；先把它们观察清楚，再谈比例。' : '二十四山均已判定为砂或水。';
    box.innerHTML = '<div class="js-result-head"><div><div class="js-kick">本次自检 · ' + esc(state.house) + '</div><h2>' + level + '</h2></div><div class="js-score"><b>' + ratio + '<small>%</small></b><span>合局比 · 合局 ÷（合局＋破局）</span></div></div>' +
      '<p class="js-advice">' + advice + '</p>' +
      '<div class="js-counts"><span class="match">合局 <b>' + c.match + '</b></span><span class="break">破局 <b>' + c.break + '</b></span><span class="flat">平 <b>' + c.flat + '</b></span></div>' +
      '<h3 class="js-subhead js-subhead-tight">对宫互参</h3><div class="js-pairs">' + pairCards(res) + '</div>' + flowBlock(res) +
      '<div class="js-compass-label">九宫罗盘 · 上南下北 · 左东右西</div><div class="js-compass-grid">' + mapHtml + '</div>' +
      '<div class="js-legend"><span><i class="js-leg-dot sand"></i>砂</span><span><i class="js-leg-dot water"></i>水</span><span><i class="js-leg-dot flat"></i>平</span><span>宫位底色：全合绿 · 全破红 · 全平黄 · 斜纹混合</span></div>' +
      '<div class="js-result-note">' + flatNote + ' 本比例只是按已判山数作的规则统计，不是“能量值”，也不代表现实吉凶必然如此。</div>' +
      '<h3 class="js-subhead">逐宫口诀 · 断语与合破</h3><div class="js-readings">' + readHtml + '</div>' +
      (breakNames.length ? '<div class="js-priority"><b>可先复核的破局山：</b>' + esc(breakNames.join('、')) + '。涉及宫位与所主：' + esc(breakPalaces.join('、')) + '。先看这些方位的实际环境，再考虑调整；不要用摆件代替消防、采光、通风和结构安全。</div>' : '<div class="js-priority"><b>没有破局山。</b>仍要记住：这只是按一套传统规则做的文化练习，不是对现实的保证。</div>') +
      healthBlock(res) +
      '<div class="js-result-actions"><button type="button" class="js-btn" onclick="jsEvaluate()">重新断验</button><button type="button" class="js-btn ghost" onclick="jsOpenWuyun()">看五运六气 →</button><button type="button" class="js-btn ghost" onclick="jsBackDao()">返回道教·相宅</button><button type="button" class="js-btn ghost" onclick="jsResetAll()">全部归平</button></div>';
    box.hidden = false;
    setTimeout(function () { box.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 80);
  };

  window.jsSetYear = function (y) {
    y = +y; if (!(y >= 1900 && y <= 2100)) return;
    state.year = y; saveState(); updateWuyunMini(); renderBoard();
    var box = $('js-result'); if (box && !box.hidden) jsEvaluate();
  };
  window.jsBackDao = function () {
    showModule('jy');
    if (typeof window.jyShowPalace === 'function') setTimeout(function () { window.jyShowPalace('jy-north'); }, 50);
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  window.jsState = function () { return JSON.parse(JSON.stringify(state)); };
  window.jsOpenWuyun = function () { showModule('wuyun'); if (typeof window.wySetYear === 'function') window.wySetYear(state.year); };
  function luckYearOfDate(d) {
    var y = d.getFullYear();
    try {
      var t = Lunar.fromYmd(y, 1, 1).getJieQiTable(); var big = t['大寒'];
      if (big) {
        var parts = big.toYmdHms().split(/[- :]/);
        var boundary = new Date(+parts[0], +parts[1] - 1, +parts[2], +parts[3], +parts[4], +parts[5]);
        return d.getTime() >= boundary.getTime() ? y : y - 1;
      }
    } catch (e) {}
    return y;
  }
  window.Wuyun = { info: wuyunInfo, wheel: wuyunWheel, block: wuyunBlock, yearGZ: yearGZ, luckYearOfDate: luckYearOfDate, moments: jieqiMoments, dateMap: jieqiDateMap, terms: JIEQI, periods: QI_PERIODS, steps: QI_STEPS, organs: QI_ORGANS, yunOrgan: YUN_ORGAN };
  window.JINSUO_PALACES = PALACES;
  window.JinsuoWuXing = { data: elementEnergyData };

  function init() {
    if (!$('p-jinsuo')) return;
    loadState(); populateYears(); renderForm();
  }
  // p-jinsuo 在本脚本前的 DOM 中已存在：立即载入，让后加载的运气页能拿到已迁移/已归档的住宅数据
  if ($('p-jinsuo')) init(); else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
})();
