/* 高岛易断 · 六爻主程序（纯前端，无外部请求）
 * 卦库：freeyeahman-ai/gaodao-iching (MIT)；见 yiduan-data.js 与 yiduan-data-LICENSE.txt。
 * 本程序用卦爻辞/卦象读卦，不做纳甲装卦，不用六亲、六神、世应、用神、八字。
 */
(function () {
  'use strict';
  var DATA = window.YIDUAN_DATA || {};
  var DONG = window.YIDUAN_DONGYAO || {};
  var TRI = window.YIDUAN_TRIGRAMS || [];
  var HISTORY_KEY = 'yiduan_history_v1';
  var POS = ['初', '二', '三', '四', '五', '上'];
  var YAO_NAME = ['初爻', '二爻', '三爻', '四爻', '五爻', '上爻'];
  var MODE_NOTE = {
    takashima: '高岛略筮法 · 三步成卦：取上卦 → 取下卦 → 取动爻。随机数模拟，非真实蓍草；本页这一模式固定得一爻动。想看无动爻或多爻动，请切换「三枚铜钱 · 六爻」。',
    coin: '三枚铜钱 · 六爻：自下而上，从初爻掷到上爻。正=3、背=2；6老阴、7少阳、8少阴、9老阳。6、9为动爻，可能无动爻，也可能多爻动。'
  };

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function randInt(n) {
    if (window.crypto && window.crypto.getRandomValues) {
      var limit = Math.floor(0x100000000 / n) * n, a = new Uint32Array(1), x;
      do { window.crypto.getRandomValues(a); x = a[0]; } while (x >= limit);
      return x % n;
    }
    return Math.floor(Math.random() * n);
  }
  function newState(mode) {
    return { mode: mode || 'takashima', upper: null, lower: null, moving: null, throws: [], lines: [], done: false, copyText: '' };
  }
  var state = newState('takashima');

  function triByBits(bits) {
    for (var i = 0; i < TRI.length; i++) if (TRI[i].bits === bits) return TRI[i];
    return null;
  }
  function splitHex(bits) {
    return { upper: triByBits(bits.slice(3, 6)), lower: triByBits(bits.slice(0, 3)) };
  }
  function bitsOfLines(lines) {
    return lines.map(function (v) { return (v === 7 || v === 9) ? '1' : '0'; }).join('');
  }
  function movedIdx(lines) {
    var out = [];
    for (var i = 0; i < lines.length; i++) if (lines[i] === 6 || lines[i] === 9) out.push(i);
    return out;
  }
  function changedBits(bits, moving) {
    var a = bits.split('');
    for (var i = 0; i < moving.length; i++) a[moving[i]] = a[moving[i]] === '1' ? '0' : '1';
    return a.join('');
  }
  function lineName(value, idx) {
    var yang = value === 7 || value === 9;
    if (idx === 0) return yang ? '初九' : '初六';
    if (idx === 5) return yang ? '上九' : '上六';
    return (yang ? '九' : '六') + POS[idx];
  }
  function lineNameBit(bit, idx) { return lineName(bit === '1' ? 7 : 8, idx); }
  function lineKind(value) {
    return ({ 6: '老阴 · 动', 7: '少阳 · 静', 8: '少阴 · 静', 9: '老阳 · 动' })[value] || '';
  }
  function modeLabel(mode) { return mode === 'coin' ? '三枚铜钱 · 六掷' : '高岛略筮法'; }
  function fmtTime(ts) {
    var d = new Date(ts || Date.now());
    function z(n) { return n < 10 ? '0' + n : '' + n; }
    return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()) + ' ' + z(d.getHours()) + ':' + z(d.getMinutes());
  }
  function readHint(lines) {
    var mi = movedIdx(lines);
    if (mi.length === 0) return '六爻皆静：以本卦卦辞为主，观整体处境。';
    if (mi.length === 1) return '一爻动：以本卦动爻 ' + lineName(lines[mi[0]], mi[0]) + ' 的爻辞为主，参看变卦的方向。';
    if (mi.length === 2) return '二爻动：以本卦两个动爻爻辞参看，传统多以较上的一爻为主。';
    if (mi.length === 3) return '三爻动：参看本卦与变卦的卦辞，本卦为贞，变卦为悔。';
    if (mi.length === 4) return '四爻动：以变卦两个不变爻的爻辞为主，传统以下爻为主。';
    if (mi.length === 5) return '五爻动：以变卦唯一不变爻的爻辞为主。';
    return '六爻皆动：以变卦卦辞为主；乾、坤两卦可参考用九、用六（本程序未收录这两句）。';
  }

  function setMode(mode) {
    if (mode !== 'takashima' && mode !== 'coin') mode = 'takashima';
    if (state.mode === mode && (state.lines.length || state.moving !== null || state.throws.length || state.upper || state.lower)) return;
    state = newState(mode);
    updateModeUI(); renderCast(); hideResult();
  }
  function updateModeUI() {
    document.querySelectorAll('.yd-mode-btn').forEach(function (b) {
      var on = b.getAttribute('data-yd-mode') === state.mode;
      b.classList.toggle('active', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var note = $('yd-mode-note'); if (note) note.textContent = MODE_NOTE[state.mode];
  }
  function getQuestion() {
    var el = $('yd-question'); return el ? el.value.trim() : '';
  }
  function hideResult() {
    var el = $('yd-result'); if (!el) return;
    el.hidden = true; el.innerHTML = ''; state.copyText = '';
  }
  function stepBox(num, title, val, cls) {
    return '<div class="yd-step ' + cls + '"><div class="yd-step-head"><span class="yd-step-num">' + num + '</span>' + title + '</div><div class="yd-step-val">' + val + '</div></div>';
  }
  function triLabel(t) {
    return t ? '<span aria-hidden="true">' + t.symbol + '</span> ' + t.name + '<br><small>' + t.image + ' · ' + t.quality + '</small>' : '<span style="color:#B7A58D;font-weight:400;">待取</span>';
  }
  function renderCast() {
    var prog = $('yd-progress'), act = $('yd-actions'), note = $('yd-mode-note');
    if (!prog || !act) return;
    note.textContent = MODE_NOTE[state.mode];
    updateModeUI();
    if (state.done) {
      var fig = splitHex(bitsOfLines(state.lines));
      prog.innerHTML = '<div class="yd-hint">已成卦：上' + fig.upper.name + ' · 下' + fig.lower.name + '。详见下方结果；这次卦录已存入本地。</div>';
      act.innerHTML = '<button type="button" class="yd-btn primary" onclick="ydReset()">再起一卦</button><span class="yd-finished-note">同一事不必反复占。</span>';
      return;
    }
    var resetBtn = (state.upper || state.lower || state.moving !== null || state.throws.length) ? '<button type="button" class="yd-btn ghost" onclick="ydReset()">清空重来</button>' : '';
    if (state.mode === 'takashima') {
      var c1 = state.upper ? 'done' : 'active', c2 = state.lower ? 'done' : (state.upper ? 'active' : ''), c3 = state.moving !== null ? 'done' : (state.lower ? 'active' : '');
      prog.innerHTML = '<div class="yd-steps">' + stepBox('1', '取上卦', triLabel(state.upper), c1) + stepBox('2', '取下卦', triLabel(state.lower), c2) + stepBox('3', '取动爻', state.moving !== null ? YAO_NAME[state.moving] : '<span style="color:#B7A58D;font-weight:400;">待取</span>', c3) + '</div><p class="yd-hint">' + (state.upper ? (state.lower ? '上下卦已得。静心默念所问，再取动爻。' : '上卦已得。再取下卦。') : '先静心默念所问，再取上卦。') + '</p>';
      var label = !state.upper ? '第一步 · 取上卦' : (!state.lower ? '第二步 · 取下卦' : '第三步 · 取动爻');
      act.innerHTML = '<button type="button" class="yd-btn primary" onclick="ydNextTaka()">' + label + '</button>' + resetBtn;
    } else {
      var rows = '';
      for (var i = 0; i < 6; i++) {
        var ts = state.throws[i], row = '';
        if (ts) row = '<span class="yd-coin-faces">' + ts.faces + '</span><span><span class="yd-coin-sum">' + ts.sum + '</span> ' + lineKind(ts.sum) + '</span>';
        else if (i === state.throws.length) row = '<span class="yd-coin-faces">—</span><span>待掷</span>';
        else row = '<span class="yd-coin-faces">—</span><span>未掷</span>';
        rows += '<div class="yd-coin-row ' + (ts ? 'done' : (i === state.throws.length ? 'next' : '')) + '"><span>' + YAO_NAME[i] + '</span>' + row + '</div>';
      }
      prog.innerHTML = '<div class="yd-coin-list">' + rows + '</div><p class="yd-hint">从下往上：初爻先掷，上爻最后。正=3，背=2；三枚合计 6/7/8/9。</p>';
      var tossLabel = state.throws.length === 0 ? '开始：掷第 1 爻（初爻）' : ('摇三枚铜钱 · 第 ' + (state.throws.length + 1) + ' 爻（' + YAO_NAME[state.throws.length] + '）');
      act.innerHTML = '<button type="button" class="yd-btn primary" onclick="ydTossCoin()">' + tossLabel + '</button><button type="button" class="yd-btn ghost" onclick="ydAutoSix()">一键六掷</button>' + resetBtn;
    }
  }
  function buildTakaLines() {
    var bits = state.lower.bits + state.upper.bits, arr = [];
    for (var i = 0; i < 6; i++) {
      var yang = bits[i] === '1';
      arr.push(i === state.moving ? (yang ? 9 : 6) : (yang ? 7 : 8));
    }
    return arr;
  }
  function nextTaka() {
    if (state.mode !== 'takashima' || state.done) return;
    if (!state.upper) state.upper = TRI[randInt(8)];
    else if (!state.lower) state.lower = TRI[randInt(8)];
    else if (state.moving === null) state.moving = randInt(6);
    if (state.upper && state.lower && state.moving !== null) {
      state.lines = buildTakaLines(); finishCast();
    } else renderCast();
  }
  function addCoinThrow() {
    var faces = [], sum = 0;
    for (var j = 0; j < 3; j++) { var r = randInt(2); faces.push(r ? '正' : '背'); sum += r ? 3 : 2; }
    state.throws.push({ faces: faces.join(''), sum: sum });
  }
  function tossCoin() {
    if (state.mode !== 'coin' || state.done || state.throws.length >= 6) return;
    addCoinThrow(); state.lines = state.throws.map(function (t) { return t.sum; });
    if (state.throws.length === 6) finishCast(); else renderCast();
  }
  function autoSix() {
    if (state.mode !== 'coin' || state.done) return;
    while (state.throws.length < 6) addCoinThrow();
    state.lines = state.throws.map(function (t) { return t.sum; });
    finishCast();
  }
  function finishCast() {
    if (!state.lines || state.lines.length !== 6) return;
    state.done = true;
    var now = Date.now();
    renderCast(); showResult(now); saveRecord(now); renderHistory();
    var res = $('yd-result'); if (res) setTimeout(function () { res.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 80);
  }
  function reset() {
    state = newState(state.mode);
    var q = $('yd-question'); if (q) q.value = '';
    hideResult(); renderCast();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function hexFigure(bits, moving, label, name, meta, extra) {
    var rows = '';
    for (var i = 5; i >= 0; i--) {
      var yang = bits[i] === '1';
      var bar = yang ? '<span class="yd-bar"></span>' : '<span class="yd-bar"></span><span class="yd-bar"></span>';
      rows += '<div class="yd-figure-row ' + (moving.indexOf(i) >= 0 ? 'moving' : '') + '"><span class="yd-figure-name">' + lineNameBit(bits[i], i) + '</span><span class="yd-yao ' + (yang ? 'yang' : 'yin') + '">' + bar + '</span><span class="yd-move-mark">' + (moving.indexOf(i) >= 0 ? '动' : '') + '</span></div>';
    }
    return '<div class="yd-hex-figure"><div class="yd-hex-title"><b>' + label + ' · ' + esc(name) + '</b><span>' + esc(meta || '') + '</span></div>' + (extra ? '<div class="yd-hex-extra">' + extra + '</div>' : '') + '<div class="yd-hex-lines">' + rows + '</div></div>';
  }
  function showResult(ts) {
    if (!state.lines || state.lines.length !== 6) return;
    var lines = state.lines, bits = bitsOfLines(lines), main = DATA[bits];
    if (!main) return;
    var mi = movedIdx(lines), chg = changedBits(bits, mi), changed = DATA[chg] || main;
    var mainTri = splitHex(bits), chgTri = splitHex(chg);
    var q = getQuestion();
    var html = '';
    html += '<div class="yd-result-head"><div><div class="yd-kicker">本次得卦</div><h2>' + esc(main.name) + (mi.length ? ' → ' + esc(changed.name) : ' · 六爻皆静') + '</h2></div><div class="yd-result-meta">' + esc(fmtTime(ts)) + ' · ' + esc(modeLabel(state.mode)) + '</div></div>';
    html += '<div class="yd-question-show"><b>所问</b>' + esc(q || '（未填写所问，可在上面补充）') + '</div>';
    html += '<div class="yd-hex-pair">' + hexFigure(bits, mi, '本卦', main.name, '上' + mainTri.upper.name + ' · 下' + mainTri.lower.name) + '<div class="yd-hex-change"><b>→</b><span>' + (mi.length ? '动爻 ' + mi.map(function (i) { return lineName(lines[i], i); }).join('、') : '无动爻') + '</span></div>' + hexFigure(chg, mi, '变卦', changed.name, mi.length ? ('上' + chgTri.upper.name + ' · 下' + chgTri.lower.name) : '六爻皆静', mi.length ? '' : '') + '</div>';
    html += '<div class="yd-read-hint"><b>高岛式读卦顺序：</b>' + esc(readHint(lines)) + ' 先读本卦看当下，再读动爻看关键变化，最后参变卦看趋势；不要只抓“吉”“凶”一个字。</div>';
    html += '<div class="yd-result-grid">';
    html += '<div class="yd-card"><div class="yd-card-kicker">本卦 · 卦辞</div><p class="yd-classic">' + esc(main.judgment) + '</p><p><span class="yd-meaning-label">卦意参考</span>' + esc(main.explanation) + '</p></div>';
    html += '<div class="yd-card"><div class="yd-card-kicker">' + (mi.length ? '动爻爻辞 · 关键变化' : '六爻皆静') + '</div>';
    if (mi.length) {
      mi.forEach(function (i) { html += '<p><span class="yd-meaning-label">' + lineName(lines[i], i) + '</span><span class="yd-classic">' + esc(main.lines[i]) + '</span></p><p style="font-size:11.5px;color:#7A6852;">' + esc(DONG[String(i + 1)] || '') + '</p>'; });
    } else html += '<p>六爻皆静，以本卦卦辞为主。所问环境尚未出现剧变，可先看清现在的结构与自己的位置。</p>';
    html += '</div>';
    html += '<div class="yd-card wide"><div class="yd-card-kicker">本卦六爻 · 由初至上</div><div class="yd-line-list">';
    for (var i = 0; i < 6; i++) html += '<div class="yd-line-row ' + (mi.indexOf(i) >= 0 ? 'moving' : '') + '"><span class="yd-line-name">' + lineName(lines[i], i) + '</span><span>' + esc(main.lines[i]) + '</span>' + (mi.indexOf(i) >= 0 ? '<span class="yd-line-tag">动</span>' : '') + '</div>';
    html += '</div></div>';
    if (mi.length) html += '<div class="yd-card wide"><div class="yd-card-kicker">变卦 · ' + esc(changed.name) + '</div><p class="yd-classic">' + esc(changed.judgment) + '</p><p><span class="yd-meaning-label">变卦卦意参考</span>' + esc(changed.explanation) + '</p></div>';
    html += '</div>';
    html += '<div class="yd-actions"><button type="button" class="yd-btn primary" onclick="ydReset()">再起一卦</button><button type="button" class="yd-btn ghost" onclick="ydCopyResult()">复制本次结果</button></div>';
    var box = $('yd-result'); box.innerHTML = html; box.hidden = false;
    state.copyText = buildCopyText(q, ts, main, changed, lines, mi);
  }
  function buildCopyText(q, ts, main, changed, lines, mi) {
    var b = '高岛易断 · 六爻\n时间：' + fmtTime(ts) + '\n方法：' + modeLabel(state.mode) + '\n所问：' + (q || '（未填）') + '\n\n本卦：' + main.name + '\n卦辞：' + main.judgment + '\n';
    if (mi.length) b += '\n动爻：\n' + mi.map(function (i) { return lineName(lines[i], i) + '：' + main.lines[i]; }).join('\n') + '\n';
    b += '\n' + readHint(lines) + '\n';
    if (mi.length) b += '\n变卦：' + changed.name + '\n变卦辞：' + changed.judgment + '\n';
    b += '\n（仅供传统文化参考，不作医疗、法律、投资判断）';
    return b;
  }
  function copyResult() {
    if (!state.copyText) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(state.copyText).then(function () { alert('本次卦文已复制'); }, function () { alert('复制失败，请手动选择结果文字。'); });
    } else alert('当前浏览器不能自动复制，请手动选择结果文字。');
  }
  function readHistory() {
    try { var a = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; }
  }
  function writeHistory(a) { try { localStorage.setItem(HISTORY_KEY, JSON.stringify(a.slice(0, 12))); } catch (e) {} }
  function saveRecord(ts) {
    var arr = readHistory();
    arr.unshift({ t: ts, q: getQuestion(), mode: state.mode, lines: state.lines.slice() });
    writeHistory(arr);
  }
  function renderHistory() {
    var box = $('yd-history-list'); if (!box) return;
    var arr = readHistory();
    var count = $('yd-history-count');
    if (!arr.length) { if (count) count.textContent = '只存本机 · 每条可单独删除'; box.innerHTML = '<div class="yd-history-empty">还没有卦录。起一卦后会自动保存在这台设备的浏览器里。</div>'; return; }
    if (count) count.textContent = '共 ' + arr.length + ' 条 · 只存本机';
    var s = '';
    for (var i = 0; i < arr.length; i++) {
      var r = arr[i], lines = r.lines || [], bits = bitsOfLines(lines), nm = (DATA[bits] || {}).name || '未知卦';
      var mi = movedIdx(lines), cg = changedBits(bits, mi), cnm = mi.length && DATA[cg] ? ' → ' + DATA[cg].name : '';
      s += '<div class="yd-history-item"><button type="button" class="yd-history-main" onclick="ydLoadRecord(' + i + ')"><span class="yd-history-q">' + esc(r.q || '（未填写所问）') + '</span><span class="yd-history-meta">' + esc(fmtTime(r.t)) + ' · ' + esc(nm + cnm) + '</span></button><button type="button" class="yd-history-del" onclick="ydDeleteRecord(' + i + ')" aria-label="删除这条卦录" title="删除这条卦录">删除</button></div>';
    }
    box.innerHTML = s;
  }
  function loadRecord(i) {
    var arr = readHistory(), r = arr[i]; if (!r || !r.lines || r.lines.length !== 6) return;
    state = newState(r.mode || 'takashima'); state.lines = r.lines.slice(); state.done = true;
    var mi = movedIdx(state.lines);
    if (mi.length === 1) { state.moving = mi[0]; state.upper = splitHex(bitsOfLines(state.lines)).upper; state.lower = splitHex(bitsOfLines(state.lines)).lower; }
    var q = $('yd-question'); if (q) q.value = r.q || '';
    updateModeUI(); renderCast(); showResult(r.t || Date.now());
    var res = $('yd-result'); if (res) setTimeout(function () { res.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 60);
  }
  function deleteRecord(i) {
    var arr = readHistory(); if (!arr[i]) return;
    if (!window.confirm('删除这条卦录？只删除这一条，其他记录会保留。')) return;
    arr.splice(i, 1); writeHistory(arr); renderHistory();
  }
  window.ydSetMode = setMode;
  window.ydNextTaka = nextTaka;
  window.ydTossCoin = tossCoin;
  window.ydAutoSix = autoSix;
  window.ydReset = reset;
  window.ydCopyResult = copyResult;
  window.ydLoadRecord = loadRecord;
  window.ydDeleteRecord = deleteRecord;
  window.ydState = function () { return state; };
  function init() {
    if (!$('p-yiduan')) return;
    updateModeUI(); renderCast(); renderHistory();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
