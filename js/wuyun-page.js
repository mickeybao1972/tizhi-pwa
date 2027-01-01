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
  var lastDate = '';
  var drag = null;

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

  function renderReadout(year, date, ctx) {
    var w = window.Wuyun.info(year), step = ctx.step;
    var zhu = w.zhu[step], ke = w.ke[step];
    var zhuOrg = window.Wuyun.organs[zhu], keOrg = window.Wuyun.organs[ke];
    var rel = relationOf(ke, zhu);
    var half = step < 3 ? '上半年 · 司天' : '下半年 · 在泉';
    var termFrom = window.Wuyun.terms[ctx.term], termTo = window.Wuyun.terms[(ctx.term + 1) % 24];
    var weekday = ['日', '一', '二', '三', '四', '五', '六'][date.getDay()];
    var text = '此日落在<b>' + window.Wuyun.steps[step] + '</b>（' + window.Wuyun.periods[step] + '；' + half + '）：主气<b>' + zhu + '</b>，客气<b>' + ke + '</b>，' + rel +
      ' 客气对应<b>' + keOrg + '</b>，主气对应<b>' + zhuOrg + '</b>。全年岁运为<b>' + w.el + '运' + w.yun + '（' + w.tone + '）</b>，岁运应脏<b>' + window.Wuyun.yunOrgan[w.el] + '</b>；司天<b>' + w.sit + '</b>，在泉<b>' + w.zai + '</b>。';
    read.innerHTML = '<div class="wy-readout-top"><div><span class="wy-readout-k">指针所指</span><b class="wy-readout-date">' + fmtDate(date) + '</b><em>周' + weekday + ' · 北京时间</em></div>' +
      '<div class="wy-readout-stepbox"><span class="wy-readout-k">所在六步</span><b>' + window.Wuyun.steps[step] + '</b><span>主气 ' + zhu + ' / 客气 ' + ke + '</span></div></div>' +
      '<div class="wy-readout-facts"><span>运气年 <b>' + w.year + ' ' + w.gz.text + '</b></span><span>岁运 <b>' + w.el + '运' + w.yun + '（' + w.tone + '）</b></span><span>司天 <b>' + w.sit + '</b></span><span>在泉 <b>' + w.zai + '</b></span><span>位置 <b>' + termFrom + '→' + termTo + '</b></span></div>' +
      '<p class="wy-readout-text"><b>指针解读：</b>' + text + '</p>' +
      '<div class="wy-readout-foot">六气配脏腑与岁运应脏是传统时令—人体象意，只作文化参考，不是个人疾病预测或诊断。</div>';
  }

  function addPointer(ctx) {
    var svg = box.querySelector('.js-lq-svg');
    if (!svg) return;
    var NS = 'http://www.w3.org/2000/svg';
    var g = document.createElementNS(NS, 'g');
    g.setAttribute('class', 'js-lq-pointer');
    g.setAttribute('transform', 'rotate(' + ctx.angle.toFixed(2) + ' 410 410)');
    g.innerHTML = '<line class="js-lq-hand-halo" x1="270" y1="410" x2="78" y2="410"></line><line class="js-lq-hand" x1="272" y1="410" x2="80" y2="410"></line><polygon class="js-lq-handhead" points="64,410 86,401 86,419"></polygon><circle class="js-lq-pivot" cx="270" cy="410" r="5"></circle>';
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

  init();
})();
