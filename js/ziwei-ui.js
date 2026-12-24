/* 紫微斗数页面：按当前档案生辰排盘 + 十二宫方格渲染 */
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

  function _zwStar(s) {
    var hua = '';
    if (s.mutagen) {
      var cls = {'禄':'lu','权':'quan','科':'ke','忌':'ji'}[s.mutagen] || '';
      hua = '<span class="zw-hua zw-hua-' + cls + '">化' + _zwEsc(s.mutagen) + '</span>';
    }
    return '<span class="zw-star">' + _zwEsc(s.name) + hua + '</span>';
  }

  function _zwShowEmpty(html) {
    var content = document.getElementById('ziwei-content');
    var empty = document.getElementById('ziwei-empty');
    if (empty) { empty.innerHTML = html; empty.style.display = 'block'; }
    if (content) content.style.display = 'none';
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
    if (typeof ZiWei === 'undefined' || !ZiWei.paiPanZiwei) {
      _zwShowEmpty('<div>紫微排盘引擎尚未加载，请按 Ctrl+Shift+R 强制刷新。</div>');
      return;
    }
    var hour = (b.h == null ? 12 : +b.h);
    var minute = (b.mi == null ? 0 : +b.mi);
    var gender = (p.gender === '女') ? '女' : '男';
    try {
      var chart = ZiWei.paiPanZiwei(+b.y, +b.m, +b.d, hour, minute, gender);
      renderZiweiChart(p, chart);
    } catch (err) {
      _zwShowEmpty('<div>紫微排盘失败：' + _zwEsc(err && err.message ? err.message : err) + '</div>');
    }
  }

  function renderZiweiChart(p, chart) {
    var content = document.getElementById('ziwei-content');
    var empty = document.getElementById('ziwei-empty');
    var grid = document.getElementById('ziwei-grid');
    var meta = document.getElementById('ziwei-meta');
    if (!content || !empty || !grid) return;

    var genderWarn = (p.gender !== '男' && p.gender !== '女') ? ' <span style="color:#c62828">（性别未填，暂按男命）</span>' : '';
    if (meta) {
      meta.innerHTML = '<div>当前档案：<strong>' + _zwEsc(p.name) + '</strong> · ' + _zwEsc(chart.gender) + genderWarn + '</div>'
        + '<div>阳历 ' + _zwEsc(chart.solar) + '</div>';
    }

    var html = '';
    for (var i = 0; i < chart.palaces.length; i++) {
      var pl = chart.palaces[i];
      var pos = _ZW_POS[pl.branch] || [1, 1];
      var majors = [], minors = [], adjs = [];
      for (var j = 0; j < pl.stars.length; j++) {
        var st = pl.stars[j];
        if (st.star_type === 'major') majors.push(st);
        else if (st.star_type === 'minor') minors.push(st);
        else adjs.push(st);
      }
      var cls = 'zw-palace' + (pl.name === '命宫' ? ' zw-soul' : '') + (i === chart.body_index ? ' zw-body' : '');
      html += '<div class="' + cls + '" style="grid-row:' + pos[0] + ';grid-column:' + pos[1] + '">';
      html += '<div class="zw-pal-head"><span class="zw-pal-name">' + _zwEsc(pl.name) + '</span><span class="zw-pal-gz">' + _zwEsc(pl.stem + pl.branch) + '</span></div>';
      html += '<div class="zw-major">' + (majors.length ? majors.map(_zwStar).join('') : '<span class="zw-major-empty">空宫</span>') + '</div>';
      if (minors.length) html += '<div class="zw-minor">' + minors.map(_zwStar).join('') + '</div>';
      if (adjs.length) {
        html += '<div class="zw-adj">';
        for (var a = 0; a < adjs.length; a++) html += '<span>' + _zwEsc(adjs[a].name) + '</span>';
        html += '</div>';
      }
      html += '<div class="zw-pal-foot"><span>' + _zwEsc(pl.da_xian) + '</span><span>' + _zwEsc(pl.da_xian_age) + '岁</span></div>';
      html += '</div>';
    }

    var bodyPl = chart.palaces[chart.body_index] || null;
    var sihuaText = '';
    if (chart.sihua_list && chart.sihua_list.length) {
      var arr = [];
      for (var k = 0; k < chart.sihua_list.length; k++) {
        arr.push(_zwEsc(chart.sihua_list[k].star) + '化' + _zwEsc(chart.sihua_list[k].hua));
      }
      sihuaText = arr.join(' · ');
    }
    html += '<div class="zw-center">'
      + '<div class="zw-center-title">紫微斗数</div>'
      + '<div class="zw-center-name">' + _zwEsc(p.name) + ' · ' + _zwEsc(chart.gender) + '</div>'
      + '<div class="zw-center-meta">农历 ' + _zwEsc(chart.lunar) + '<br>' + _zwEsc(chart.year_gan + chart.year_zhi) + '年 · ' + _zwEsc(chart.time_branch) + '时</div>'
      + '<div class="zw-center-badges">'
      + '<span class="zw-badge">命宫 ' + _zwEsc(chart.soul_stem + chart.soul_branch) + '</span>'
      + '<span class="zw-badge">' + _zwEsc(chart.five_elements) + '</span>'
      + (bodyPl ? '<span class="zw-badge">身宫 ' + _zwEsc(bodyPl.name) + '</span>' : '')
      + '</div>'
      + (sihuaText ? '<div class="zw-center-sihua">生年四化：' + sihuaText + '</div>' : '')
      + '</div>';

    grid.innerHTML = html;
    content.style.display = 'block';
    empty.style.display = 'none';
  }

  global.syncZiweiFromArchive = syncZiweiFromArchive;
  global.renderZiweiChart = renderZiweiChart;
})(window);
