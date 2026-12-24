/* 紫微斗数页面：iztro 2.5.0 完整星盘 + 十二宫方格渲染
   数据：庙旺利陷、十四主星、辅星、杂曜、长生/博士/将前/岁前十二神、
         生年四化、大限、小限、命主/身主、当前运限；点击宫位看详情与三方四正。 */
(function (global) {
  'use strict';

  function _zwEsc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];
    });
  }

  // 十二宫在 4×4 方格里的位置：寅在左下角，按地支顺时针排布
  var _ZW_POS = {
    '巳':[1,1], '午':[1,2], '未':[1,3], '申':[1,4],
    '辰':[2,1], '酉':[2,4],
    '卯':[3,1], '戌':[3,4],
    '寅':[4,1], '丑':[4,2], '子':[4,3], '亥':[4,4]
  };
  var _ZW_HUA_ORDER = {'禄':0,'权':1,'科':2,'忌':3};

  function _zwStar(s) {
    var bright = s.brightness ? '<span class="zw-bright">' + _zwEsc(s.brightness) + '</span>' : '';
    var hua = '';
    if (s.mutagen) {
      var cls = {'禄':'lu','权':'quan','科':'ke','忌':'ji'}[s.mutagen] || '';
      hua = '<span class="zw-hua zw-hua-' + cls + '">' + _zwEsc(s.mutagen) + '</span>';
    }
    return '<span class="zw-star">' + _zwEsc(s.name) + bright + hua + '</span>';
  }

  function _zwShowEmpty(html) {
    var content = document.getElementById('ziwei-content');
    var empty = document.getElementById('ziwei-empty');
    if (empty) { empty.innerHTML = html; empty.style.display = 'block'; }
    if (content) content.style.display = 'none';
  }

  function _zwFindByBranch(a, branch) {
    if (!a || !a.palaces) return null;
    for (var i = 0; i < a.palaces.length; i++) {
      if (a.palaces[i].earthlyBranch === branch) return a.palaces[i];
    }
    return null;
  }

  function _zwSihuaText(a) {
    var out = [];
    if (!a || !a.palaces) return '';
    for (var i = 0; i < a.palaces.length; i++) {
      var p = a.palaces[i];
      var buckets = [p.majorStars || [], p.minorStars || []];
      for (var b = 0; b < buckets.length; b++) {
        for (var j = 0; j < buckets[b].length; j++) {
          var s = buckets[b][j];
          if (s.mutagen) out.push({ star: s.name, hua: s.mutagen });
        }
      }
    }
    out.sort(function (x, y) {
      var d = (_ZW_HUA_ORDER[x.hua] || 9) - (_ZW_HUA_ORDER[y.hua] || 9);
      return d !== 0 ? d : 0;
    });
    var arr = [];
    for (var k = 0; k < out.length; k++) arr.push(_zwEsc(out[k].star) + '化' + _zwEsc(out[k].hua));
    return arr.join(' · ');
  }

  function _zwSelectPalace(idx) {
    var a = global.__zwChart;
    var detail = document.getElementById('ziwei-detail');
    if (!a || !detail || !a.palaces || !a.palaces[idx]) return;
    var p = a.palaces[idx];
    var related = [];
    var opposite = null, trines = [];
    try {
      var sp = a.surroundedPalaces(idx);
      if (sp.opposite) {
        opposite = { name: sp.opposite.name, branch: sp.opposite.earthlyBranch };
        related.push(opposite);
      }
      var rel = [sp.wealth, sp.career];
      for (var r = 0; r < rel.length; r++) {
        if (rel[r]) {
          var tr = { name: rel[r].name, branch: rel[r].earthlyBranch };
          trines.push(tr);
          related.push(tr);
        }
      }
    } catch (e) {}

    var grid = document.getElementById('ziwei-grid');
    if (grid && grid.querySelectorAll) {
      try {
        var old = grid.querySelectorAll('.zw-palace.zw-selected,.zw-palace.zw-opposite,.zw-palace.zw-trine');
        for (var i = 0; i < old.length; i++) { old[i].classList.remove('zw-selected', 'zw-opposite', 'zw-trine'); }
        var sel = grid.querySelector('.zw-palace[data-idx="' + idx + '"]');
        if (sel) sel.classList.add('zw-selected');
        if (opposite) {
          var oppEl = grid.querySelector('.zw-palace[data-branch="' + opposite.branch + '"]');
          if (oppEl) oppEl.classList.add('zw-opposite');
        }
        for (var j = 0; j < trines.length; j++) {
          var relEl = grid.querySelector('.zw-palace[data-branch="' + trines[j].branch + '"]');
          if (relEl) relEl.classList.add('zw-trine');
        }
      } catch (e2) {}
    }

    global.__zwSelectedIdx = idx;
    try { _zwDrawLines(idx); } catch (e3) {}

    var h = '<div class="zw-detail-title">' + _zwEsc(p.name)
      + '<span class="zw-detail-gz">' + _zwEsc(p.heavenlyStem + p.earthlyBranch) + '</span>'
      + (p.isBodyPalace ? ' <span class="zw-detail-tag">身宫</span>' : '')
      + (p.isOriginalPalace ? ' <span class="zw-detail-tag zw-detail-origin">来因宫</span>' : '')
      + '</div>';
    h += '<div class="zw-detail-row"><b>主星</b>' + ((p.majorStars && p.majorStars.length) ? p.majorStars.map(_zwStar).join('') : '<span class="zw-detail-empty">空宫</span>') + '</div>';
    h += '<div class="zw-detail-row"><b>辅星</b>' + ((p.minorStars && p.minorStars.length) ? p.minorStars.map(_zwStar).join('') : '<span class="zw-detail-empty">—</span>') + '</div>';
    var adjNames = [];
    if (p.adjectiveStars) for (var q = 0; q < p.adjectiveStars.length; q++) adjNames.push(_zwEsc(p.adjectiveStars[q].name));
    h += '<div class="zw-detail-row"><b>杂曜</b>' + (adjNames.length ? adjNames.join(' · ') : '<span class="zw-detail-empty">—</span>') + '</div>';
    h += '<div class="zw-detail-row"><b>十二神</b>长生 ' + _zwEsc(p.changsheng12) + ' · 博士 ' + _zwEsc(p.boshi12) + ' · 将前 ' + _zwEsc(p.jiangqian12) + ' · 岁前 ' + _zwEsc(p.suiqian12) + '</div>';
    var dec = p.decadal || {};
    var range = dec.range || [];
    h += '<div class="zw-detail-row"><b>大限</b>' + (range.length ? _zwEsc(range[0] + '–' + range[1]) + '岁 · ' + _zwEsc((dec.heavenlyStem || '') + (dec.earthlyBranch || '')) : '—') + '　<b>小限</b>' + ((p.ages && p.ages.length) ? _zwEsc(p.ages.join('、')) : '—') + '</div>';
    if (related.length) {
      var rn = [];
      for (var z = 0; z < related.length; z++) rn.push(_zwEsc(related[z].name + '（' + related[z].branch + '）'));
      h += '<div class="zw-detail-row"><b>三方四正</b>' + rn.join(' · ') + '</div>';
    }
    detail.innerHTML = h;
  }

  // 在宫格上方画 当前宫 → 对宫（朱砂虚线）与 当前宫 → 两个三合宫（青绿实线）
  function _zwDrawLines(idx) {
    var grid = document.getElementById('ziwei-grid');
    var svg = document.getElementById('ziwei-lines');
    if (!grid || !svg || !svg.setAttribute || !grid.getBoundingClientRect || !grid.querySelector) return;
    var gr = grid.getBoundingClientRect();
    if (!gr || !gr.width || !gr.height) return;
    var sel = grid.querySelector('.zw-palace[data-idx="' + idx + '"]');
    if (!sel) return;
    function center(el) {
      var r = el.getBoundingClientRect();
      return { x: r.left + r.width / 2 - gr.left, y: r.top + r.height / 2 - gr.top };
    }
    var a = center(sel);
    var out = '';
    function lineTo(el, color, width, dash, opacity) {
      if (!el) return;
      var b = center(el);
      out += '<line x1="' + a.x.toFixed(1) + '" y1="' + a.y.toFixed(1)
        + '" x2="' + b.x.toFixed(1) + '" y2="' + b.y.toFixed(1) + '" stroke="' + color
        + '" stroke-width="' + width + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '')
        + ' stroke-linecap="round" opacity="' + opacity + '"/>';
      return b;
    }
    lineTo(grid.querySelector('.zw-palace.zw-opposite'), '#D06B59', 2.4, '7 5', 0.78);
    var trEls = grid.querySelectorAll('.zw-palace.zw-trine');
    var trPts = [];
    for (var i = 0; i < trEls.length; i++) {
      var pt = lineTo(trEls[i], '#4C8B66', 2.2, '', 0.68);
      if (pt) trPts.push(pt);
    }
    // 三合两宫之间也连一条更淡的线，形成三合三角
    if (trPts.length === 2) {
      out += '<line x1="' + trPts[0].x.toFixed(1) + '" y1="' + trPts[0].y.toFixed(1)
        + '" x2="' + trPts[1].x.toFixed(1) + '" y2="' + trPts[1].y.toFixed(1)
        + '" stroke="#4C8B66" stroke-width="1.4" stroke-dasharray="4 4" opacity="0.35" stroke-linecap="round"/>';
    }
    svg.setAttribute('viewBox', '0 0 ' + gr.width + ' ' + gr.height);
    svg.setAttribute('width', gr.width);
    svg.setAttribute('height', gr.height);
    svg.innerHTML = out;
  }

  function syncZiweiFromArchive() {
    var content = document.getElementById('ziwei-content');
    var empty = document.getElementById('ziwei-empty');
    if (!content || !empty) return;
    var p = window.ARCH ? ARCH.current() : null;
    if (!p) {
      _zwShowEmpty('<div>还没有档案。请先在「👤 当前档案」里新建或选择一个人。</div><div class="zw-actions"><button type="button" class="zw-act" onclick="openPersonPicker()">👤 打开当前档案</button></div>');
      return;
    }
    var b = p.birth;
    if (!b || !b.y || !b.m || !b.d) {
      _zwShowEmpty('<div><b>' + _zwEsc(p.name) + '</b> 还没有出生时间（阳历）。<br>请打开当前档案，点名字旁的 ✎ 补上出生年/月/日/时后，再回到紫微页。</div><div class="zw-actions"><button type="button" class="zw-act" onclick="openPersonPicker()">⚙ 打开档案管理</button></div>');
      return;
    }
    if (typeof iztro === 'undefined' || !iztro.astro || !iztro.astro.bySolar) {
      _zwShowEmpty('<div>紫微排盘引擎尚未加载，请按 Ctrl+Shift+R 强制刷新。</div>');
      return;
    }
    var hour = (b.h == null ? 12 : +b.h);
    var minute = (b.mi == null ? 0 : +b.mi);
    var gender = (p.gender === '女') ? '女' : '男';
    // iztro 时辰序号：0 早子、1 丑 ... 11 亥、12 晚子
    var timeIndex = (hour === 23) ? 12 : Math.floor((hour + 1) / 2) % 12;
    try {
      var a = iztro.astro.bySolar(+b.y + '-' + +b.m + '-' + +b.d, timeIndex, gender, true, 'zh-CN');
      renderZiweiChart(p, a);
    } catch (err) {
      _zwShowEmpty('<div>紫微排盘失败：' + _zwEsc(err && err.message ? err.message : err) + '</div>');
    }
  }

  function renderZiweiChart(p, a) {
    var content = document.getElementById('ziwei-content');
    var empty = document.getElementById('ziwei-empty');
    var grid = document.getElementById('ziwei-grid');
    var meta = document.getElementById('ziwei-meta');
    var yun = document.getElementById('ziwei-yun');
    if (!content || !empty || !grid) return;

    var yearStem = String(a.chineseDate || '').split(' ')[0].charAt(0);
    var yinYang = (['甲','丙','戊','庚','壬'].indexOf(yearStem) >= 0 ? '阳' : '阴') + a.gender;
    var genderWarn = (p.gender !== '男' && p.gender !== '女') ? ' <span style="color:#c62828">（性别未填，暂按男命）</span>' : '';

    if (meta) {
      meta.innerHTML = '<div>当前档案：<strong>' + _zwEsc(p.name) + '</strong> · ' + _zwEsc(yinYang) + ' · ' + _zwEsc(a.fiveElementsClass) + genderWarn + '</div>'
        + '<div>阳历 ' + _zwEsc(a.solarDate) + ' ' + _zwEsc(a.time) + '（' + _zwEsc(a.timeRange) + '）</div>';
    }

    if (yun) {
      try {
        var hh = a.horoscope ? a.horoscope() : null;
        if (hh) {
          var dg = hh.decadal || {}, yg = hh.yearly || {}, mg = hh.monthly || {}, rg = hh.daily || {};
          yun.innerHTML = '<span>当前运限</span><span>大限 ' + _zwEsc((dg.heavenlyStem||'') + (dg.earthlyBranch||'')) + '</span>'
            + '<span>流年 ' + _zwEsc((yg.heavenlyStem||'') + (yg.earthlyBranch||'')) + '</span>'
            + '<span>流月 ' + _zwEsc((mg.heavenlyStem||'') + (mg.earthlyBranch||'')) + '</span>'
            + '<span>流日 ' + _zwEsc((rg.heavenlyStem||'') + (rg.earthlyBranch||'')) + '</span>'
            + '<span>虚岁 ' + _zwEsc(hh.age ? hh.age.nominalAge : '') + '</span>';
        } else if (yun) { yun.innerHTML = ''; }
      } catch (e) {}
    }

    var soulP = _zwFindByBranch(a, a.earthlyBranchOfSoulPalace);
    var bodyP = _zwFindByBranch(a, a.earthlyBranchOfBodyPalace);
    var soulIdx = 0;
    for (var si = 0; si < a.palaces.length; si++) if (a.palaces[si].name === '命宫') { soulIdx = si; break; }

    var html = '';
    for (var i = 0; i < a.palaces.length; i++) {
      var pl = a.palaces[i];
      var pos = _ZW_POS[pl.earthlyBranch] || [1, 1];
      var cls = 'zw-palace' + (pl.name === '命宫' ? ' zw-soul' : '') + (pl.isBodyPalace ? ' zw-body' : '');
      html += '<div class="' + cls + '" data-idx="' + i + '" data-branch="' + _zwEsc(pl.earthlyBranch) + '" style="grid-row:' + pos[0] + ';grid-column:' + pos[1] + '" onclick="zwSelectPalace(' + i + ')">';
      html += '<div class="zw-pal-head"><span class="zw-pal-name">' + _zwEsc(pl.name) + (pl.isOriginalPalace ? ' <span class="zw-origin-tag">来因</span>' : '') + '</span><span class="zw-pal-gz">' + _zwEsc(pl.heavenlyStem + pl.earthlyBranch) + '</span></div>';
      html += '<div class="zw-cs">长生 ' + _zwEsc(pl.changsheng12 || '') + '</div>';
      html += '<div class="zw-major">' + ((pl.majorStars && pl.majorStars.length) ? pl.majorStars.map(_zwStar).join('') : '<span class="zw-major-empty">空宫</span>') + '</div>';
      if (pl.minorStars && pl.minorStars.length) html += '<div class="zw-minor">' + pl.minorStars.map(_zwStar).join('') + '</div>';
      if (pl.adjectiveStars && pl.adjectiveStars.length) {
        html += '<div class="zw-adj">';
        for (var a1 = 0; a1 < pl.adjectiveStars.length; a1++) html += '<span>' + _zwEsc(pl.adjectiveStars[a1].name) + '</span>';
        html += '</div>';
      }
      if (pl.ages && pl.ages.length) html += '<div class="zw-ages">小限 ' + _zwEsc(pl.ages.join(' ')) + '</div>';
      html += '<div class="zw-gods">' + _zwEsc(pl.boshi12 || '') + ' · ' + _zwEsc(pl.jiangqian12 || '') + ' · ' + _zwEsc(pl.suiqian12 || '') + '</div>';
      var dr = (pl.decadal && pl.decadal.range) || [];
      html += '<div class="zw-pal-foot"><span>' + _zwEsc((pl.decadal && (pl.decadal.heavenlyStem + pl.decadal.earthlyBranch)) || '') + '</span><span>' + (dr.length ? _zwEsc(dr[0] + '–' + dr[1]) + '岁' : '') + '</span></div>';
      html += '</div>';
    }

    var sihuaText = _zwSihuaText(a);
    html += '<div class="zw-center">'
      + '<div class="zw-center-title">紫微斗数</div>'
      + '<div class="zw-center-name">' + _zwEsc(p.name) + ' · ' + _zwEsc(yinYang) + '</div>'
      + '<div class="zw-center-meta">阳历 ' + _zwEsc(a.solarDate) + ' ' + _zwEsc(a.time) + '<br>农历 ' + _zwEsc(a.lunarDate) + '<br>四柱 ' + _zwEsc(a.chineseDate) + '</div>'
      + '<div class="zw-center-badges">'
      + (soulP ? '<span class="zw-badge">命宫 ' + _zwEsc(soulP.heavenlyStem + soulP.earthlyBranch) + '</span>' : '')
      + (bodyP ? '<span class="zw-badge">身宫 ' + _zwEsc(bodyP.name) + '</span>' : '')
      + '<span class="zw-badge">' + _zwEsc(a.fiveElementsClass) + '</span>'
      + '<span class="zw-badge">命主 ' + _zwEsc(a.soul) + '</span>'
      + '<span class="zw-badge">身主 ' + _zwEsc(a.body) + '</span>'
      + '</div>'
      + (sihuaText ? '<div class="zw-center-sihua">生年四化：' + sihuaText + '</div>' : '')
      + '</div>';

    grid.innerHTML = html;
    global.__zwChart = a;
    content.style.display = 'block';
    empty.style.display = 'none';
    _zwSelectPalace(soulIdx);
  }

  global.syncZiweiFromArchive = syncZiweiFromArchive;
  global.renderZiweiChart = renderZiweiChart;
  global.zwSelectPalace = _zwSelectPalace;
  if (global.addEventListener) {
    var _zwResizeTimer = null;
    global.addEventListener('resize', function () {
      if (typeof global.__zwSelectedIdx !== 'number') return;
      if (_zwResizeTimer) clearTimeout(_zwResizeTimer);
      _zwResizeTimer = setTimeout(function () { try { _zwDrawLines(global.__zwSelectedIdx); } catch (e) {} }, 80);
    });
  }
})(window);
