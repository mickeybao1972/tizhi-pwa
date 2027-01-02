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

  var _ZW_PALACE_MEANING = {
    '命宫':'个性、天赋与人生主轴',
    '兄弟':'兄弟姐妹、同辈合作与现金周转',
    '夫妻':'伴侣关系、婚姻与亲密互动',
    '子女':'子女晚辈、作品创造力与合伙',
    '财帛':'求财方式、现金流与价值感',
    '疾厄':'健康体质、压力反应与身心状态',
    '迁移':'外出际遇、社会适应与环境变化',
    '仆役':'朋友、同事、下属与人脉协作',
    '官禄':'事业学业、职业成就与社会角色',
    '田宅':'家庭环境、不动产与资源库藏',
    '福德':'精神享受、内心感受与福分',
    '父母':'父母长辈、上司、文书与教养'
  };
  var _ZW_STAR_MEANING = {
    '紫微':'尊贵、领导与统筹，重自尊与格局',
    '天机':'机敏、思辨与变化，善谋划与技术',
    '太阳':'博爱、外向与付出，主名声与男性长辈',
    '武曲':'刚毅、执行与理财，主决断与财帛',
    '天同':'温和、随和与福气，重享受与人缘',
    '廉贞':'原则、约束与情感张力，重操守与政治',
    '天府':'稳重、包容与库藏，善资源管理',
    '太阴':'细腻、内敛与柔韧，重情感与财务',
    '贪狼':'欲望、社交与才艺，主交际与桃花',
    '巨门':'口才、思辨与是非，主表达与探究',
    '天相':'辅佐、公正与协调，重合作与形象',
    '天梁':'庇荫、正直与年长，主贵人解厄',
    '七杀':'独立、冲劲与挑战，主开创与变革',
    '破军':'破旧立新、变动与开创，行动力强'
  };
  var _ZW_MINOR_MEANING = {
    '文昌':'文采、学业与文书', '文曲':'才艺、口才与感性',
    '左辅':'助力、团队与贵人', '右弼':'助力、协调与人缘',
    '天魁':'阳贵人、提携与机会', '天钺':'阴贵人、扶持与助力',
    '禄存':'财禄、稳定与资源', '天马':'奔波、变动与外地机缘',
    '擎羊':'冲劲、竞争与刚烈', '陀罗':'拖延、纠缠与磨炼',
    '火星':'急躁、爆发与冲劲', '铃星':'急躁、变化与警觉',
    '地空':'空想、起伏与精神性', '地劫':'破耗、变动与意外',
    '红鸾':'喜庆、人缘与婚恋机会', '天喜':'喜庆、桃花与好心情',
    '天姚':'魅力、桃花与应酬', '咸池':'桃花、吸引力与情感风波'
  };
  var _ZW_HUA_MEANING = {
    '禄':'资源、人缘与机会', '权':'掌控、责任与主动',
    '科':'名声、学业与贵人', '忌':'执着、压力与阻力'
  };

  // 杂曜 / 小星：比起主星更细的性格、经历与事件色彩
  var _ZW_ADJ_MEANING = {
    '三台':'地位与名望，主荣誉、晋升与平台',
    '八座':'地位名分、座次与荣耀，辅佐增光',
    '凤阁':'文采、审美与仪态，主才名',
    '华盖':'才华、艺术、玄学与独处，喜静',
    '台辅':'贵人辅佐、荣誉与头衔',
    '天伤':'情绪伤痛、身体小伤或损耗',
    '天使':'病伤、官非或事与愿违，宜留意健康与文书',
    '天刑':'纪律、自律、法则；可为军警法医技术，也防刑伤口舌',
    '天厨':'口福、厨艺与饮食品味',
    '天哭':'多愁善感、悲忧，情绪敏感',
    '天官':'官贵、职位与升迁',
    '天寿':'长寿、稳健与福寿（辅助）',
    '天巫':'玄学、医药、宗教缘、直觉与升迁',
    '天德':'福荫贵人、慈善解厄',
    '天才':'聪明、直觉与钻研才华，学东西快，适合专精技术',
    '天月':'小病、疲惫或慢性小恙，宜休息',
    '天福':'福分、福禄与生活安顺',
    '天空':'空想、灵性、灵感，也主事易落空',
    '天虚':'虚耗、空忙、思虑多，做事易力不从心',
    '天贵':'贵气、荣誉、头衔与贵人提拔',
    '孤辰':'独立独处、亲缘稍淡，擅独自作战',
    '寡宿':'寡言独立、自制力强，亲缘或情感偏淡',
    '封诰':'封赏、头衔、证书与荣誉',
    '年解':'化解流年小厄，遇难有人帮',
    '恩光':'受恩、赏识、荣誉、奖励与头衔',
    '截路':'中途阻隔、截断或转向',
    '旬空':'空亡、不落实、虚想，宜落地',
    '月德':'人缘、贵人、阴德与化解',
    '破碎':'零散耗损、断续、破耗',
    '空亡':'事多空落、减力，宜务实',
    '蜚廉':'流言、口舌与孤僻',
    '解神':'化险为夷、解除困难',
    '阴煞':'暗中小人、猜疑或隐私困扰',
    '龙池':'才艺、审美、清贵与机灵'
  };

  // 长生十二神
  var _ZW_CHANGSHENG_MEANING = {
    '长生':'新起点、生长与学习吸收，事情有生机',
    '沐浴':'变化、审美与桃花，也主环境洗礼',
    '冠带':'成长加冠、形象与进取，渐入佳境',
    '临官':'独立担当、事业心与执行力',
    '帝旺':'盛旺成熟、自信强势，盛极防过刚',
    '衰':'收势沉稳，靠经验守成',
    '病':'体能偏弱或思虑多，宜保养节奏',
    '死':'旧阶段结束、安静专注，适合研究专精',
    '墓':'收藏、储蓄、内敛与库藏',
    '绝':'旧路走到尽头，绝处转化、变动',
    '胎':'新计划孕育、希望与想象',
    '养':'休养蓄力、渐成与积累'
  };

  // 博士十二神（力量、行动与贵人）
  var _ZW_BOSHI_MEANING = {
    '博士':'聪明好学、反应快，有书卷气与专业缘',
    '力士':'体力大、执行力与掌控欲强，容易成为孩子王；敢带头、能扛事，也宜学会收力',
    '青龙':'喜气、贵人、晋升与财禄',
    '小耗':'零碎花销、人情往来，注意小钱',
    '将军':'权威、决断与领导力，气场强',
    '奏书':'考试考核、文书、表达与升迁',
    '飞廉':'口舌流言、奔波孤军，宜谨慎言辞',
    '喜神':'喜事、人缘与乐观，心情轻快',
    '病符':'劳累、旧疾或小病，提醒规律作息',
    '大耗':'较大支出或破耗，投资需预算',
    '伏兵':'暗阻、受压或背后变数，宜留一手',
    '官府':'公事、制度与文书压力，宜守规矩'
  };

  // 将前十二神（领导、行动与外缘）
  var _ZW_JIANGQIAN_MEANING = {
    '将星':'领导气场、威严与号召力，容易成为领头人或孩子王',
    '攀鞍':'贵人提携、上升跳板与外出得助',
    '岁驿':'驿马奔波、出差、迁移与换环境',
    '息神':'停歇休整、安静，也可能消沉或懒散',
    '华盖':'才华、艺术、玄学与独处，喜静',
    '劫煞':'突发破耗、被夺或阻碍，宜防意外',
    '灾煞':'小灾小病、阻碍或突发波折，宜谨慎',
    '天煞':'冲撞、压力或与长辈缘分薄，宜收敛锋芒',
    '指背':'背后议论、口舌是非，少管闲事',
    '咸池':'桃花、异性缘与情感诱惑',
    '月煞':'琐碎是非、情绪起伏与内分泌/妇科留意',
    '亡神':'耗神、焦虑、丢三落四，文书合约需谨慎'
  };

  // 岁前十二神（流年节奏、大小耗与贵人）
  var _ZW_SUIQIAN_MEANING = {
    '岁建':'当年主事、事务繁忙、主动开创',
    '晦气':'心情低落、办事阻滞、阴晦消耗',
    '丧门':'失落悲伤、长辈健康或丧吊事，宜多关心',
    '贯索':'束缚纠缠、合同官非或情债',
    '官符':'公事官非、文书口舌，按规矩留证据',
    '小耗':'零碎破财、小额支出',
    '大耗':'较大破耗或支出，保守理财',
    '龙德':'贵人解厄、吉庆与逢凶化吉',
    '白虎':'血光、伤病、争执或刚烈之象，稳字当头',
    '天德':'福荫贵人、慈善解厄',
    '吊客':'吊丧探病、远亲消息或伤感',
    '病符':'小病疲劳、旧疾提醒，注意作息'
  };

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

  function _zwDescStars(stars) {
    var arr = [];
    if (!stars) return '';
    for (var i = 0; i < stars.length; i++) {
      var s = stars[i];
      var m = _ZW_STAR_MEANING[s.name] || _ZW_MINOR_MEANING[s.name] || '';
      if (!m) continue;
      arr.push(_zwEsc(s.name) + (s.brightness ? '（' + _zwEsc(s.brightness) + '）' : '') + '：' + _zwEsc(m));
    }
    return arr.join('；');
  }

  function _zwMajorBrief(palace) {
    if (!palace || !palace.majorStars || !palace.majorStars.length) return '无主星（空宫）';
    return '主星 ' + _zwDescStars(palace.majorStars);
  }

  function _zwHuaDesc(palace) {
    var arr = [];
    var buckets = [palace.majorStars || [], palace.minorStars || []];
    for (var b = 0; b < buckets.length; b++) {
      for (var i = 0; i < buckets[b].length; i++) {
        var s = buckets[b][i];
        if (s.mutagen) {
          arr.push(_zwEsc(s.name) + '化' + _zwEsc(s.mutagen) + '（' + _zwEsc(_ZW_HUA_MEANING[s.mutagen] || '') + '）');
        }
      }
    }
    return arr.join('；');
  }

  // 每个宫位的命理解说（点击宫位时显示在详情下方）
  function _zwPalaceNarration(a, p, idx, hh) {
    var h = '<div class="zw-interp-box"><div class="zw-interp-title" style="font-size:13px;margin-bottom:5px">⭐ 宫位星象解说</div>';
    var majors = p.majorStars || [];
    if (majors.length) {
      h += '<p><b>主星：</b>' + _zwDescStars(majors) + '。</p>';
    } else {
      var opp = null;
      try { opp = a.surroundedPalaces(idx).opposite; } catch (e) {}
      if (opp) {
        h += '<p><b>空宫借星：</b>本宫无主星，借对宫「' + _zwEsc(opp.name) + '」宫的 ' + _zwMajorBrief(opp) + ' 来参看。</p>';
      } else {
        h += '<p><b>空宫：</b>本宫无主星，需借对宫与三方四正同参。</p>';
      }
    }
    var minorDesc = _zwDescStars(p.minorStars || []);
    if (minorDesc) h += '<p><b>辅星：</b>' + minorDesc + '。</p>';
    var adj = p.adjectiveStars || [];
    if (adj.length) {
      var adparts = [];
      for (var ai = 0; ai < adj.length; ai++) {
        var an = adj[ai].name;
        var am = _ZW_ADJ_MEANING[an] || _ZW_MINOR_MEANING[an] || '';
        adparts.push(_zwEsc(an) + (am ? '：' + _zwEsc(am) : ''));
      }
      h += '<p><b>杂曜（小星）：</b>' + adparts.join('；') + '。</p>';
    }
    var godGroups = [
      ['长生十二神', p.changsheng12, _ZW_CHANGSHENG_MEANING],
      ['博士十二神', p.boshi12, _ZW_BOSHI_MEANING],
      ['将前十二神', p.jiangqian12, _ZW_JIANGQIAN_MEANING],
      ['岁前十二神', p.suiqian12, _ZW_SUIQIAN_MEANING]
    ];
    var godParts = [];
    for (var gi = 0; gi < godGroups.length; gi++) {
      var gn = godGroups[gi][1], gm = godGroups[gi][2][gn] || '';
      if (gn) godParts.push(godGroups[gi][0] + '「' + _zwEsc(gn) + '」' + (gm ? '：' + _zwEsc(gm) : ''));
    }
    if (godParts.length) h += '<p><b>十二神（神煞）：</b>' + godParts.join('；') + '。</p>';
    h += '<p><b>本宫主题：</b>「' + _zwEsc(p.name) + '」主' + _zwEsc(_ZW_PALACE_MEANING[p.name] || '本宫所主的事项') + '。</p>';
    var hua = _zwHuaDesc(p);
    if (hua) h += '<p><b>生年四化：</b>' + hua + '。</p>';
    if (majors.length) {
      var brights = [];
      for (var i = 0; i < majors.length; i++) if (majors[i].brightness) brights.push(majors[i].name + majors[i].brightness);
      if (brights.length) h += '<p><b>庙旺：</b>' + _zwEsc(brights.join('、')) + '——庙旺主星力量较足；落陷则需后天历练与调适。</p>';
    }
    if (hh && hh.decadal && hh.yearly) {
      var hits = [];
      if (idx === hh.decadal.index) hits.push('当前大限命宫');
      if (idx === hh.yearly.index) hits.push('当前流年命宫');
      if (hits.length) {
        h += '<p><b>运限提示：</b>此宫是' + hits.join('、') + '，大限/流年行至此宫，本宫主题会被放大，宜重点参照。</p>';
      } else {
        var dn = a.palaces[hh.decadal.index] ? a.palaces[hh.decadal.index].name : '';
        var yn = a.palaces[hh.yearly.index] ? a.palaces[hh.yearly.index].name : '';
        h += '<p><b>运限提示：</b>当前大限命宫在「' + _zwEsc(dn) + '」宫，流年命宫在「' + _zwEsc(yn) + '」宫。</p>';
      }
    }
    h += '</div>';
    return h;
  }

  function _zwSelectPalace(idx) {
    var a = global.__zwChart;
    var detail = document.getElementById('ziwei-detail');
    if (!a || !detail || !a.palaces || !a.palaces[idx]) return;
    var p = a.palaces[idx];
    var hh = null;
    try { if (typeof global.__zwYear === 'number') hh = a.horoscope(global.__zwYear + '-06-15'); } catch (eH) {}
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
    detail.innerHTML = h + _zwPalaceNarration(a, p, idx, hh);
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
    var gcx = gr.left + gr.width / 2, gcy = gr.top + gr.height / 2;
    function centerOf(r) { return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }
    // 四角宫位：锚点放在朝向盘心的那个内角（并略微向宫位内收，贴合圆角边框）。
    // 其余宫位：取从本宫中心指向对方中心这条射线与宫位内边缘的交点。
    function anchorPoint(r, tx, ty) {
      var c = centerOf(r);
      var nearLeft = Math.abs(r.left - gr.left) < 2.5 || Math.abs(r.right - gr.right) < 2.5;
      var nearTop = Math.abs(r.top - gr.top) < 2.5 || Math.abs(r.bottom - gr.bottom) < 2.5;
      if (nearLeft && nearTop) {
        return {
          x: (c.x < gcx) ? r.right - 2.5 : r.left + 2.5,
          y: (c.y < gcy) ? r.bottom - 2.5 : r.top + 2.5
        };
      }
      var dx = tx - c.x, dy = ty - c.y;
      if (dx === 0 && dy === 0) return c;
      var hw = r.width / 2 - 1.5, hh = r.height / 2 - 1.5;
      var t = Math.min(hw / Math.abs(dx), hh / Math.abs(dy));
      return { x: c.x + dx * t, y: c.y + dy * t };
    }
    var out = '';
    function connect(elA, elB, color, width, dash, opacity) {
      if (!elA || !elB) return;
      var ra = elA.getBoundingClientRect(), rb = elB.getBoundingClientRect();
      var ca = centerOf(ra), cb = centerOf(rb);
      var pa = anchorPoint(ra, cb.x, cb.y);
      var pb = anchorPoint(rb, ca.x, ca.y);
      // 锚点用视口坐标计算，但 SVG 的坐标系原点在宫格左上角 → 必须减去宫格偏移
      var x1 = pa.x - gr.left, y1 = pa.y - gr.top;
      var x2 = pb.x - gr.left, y2 = pb.y - gr.top;
      out += '<line x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1)
        + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="' + color
        + '" stroke-width="' + width + '"' + (dash ? ' stroke-dasharray="' + dash + '"' : '')
        + ' stroke-linecap="round" opacity="' + opacity + '"/>';
    }
    connect(sel, grid.querySelector('.zw-palace.zw-opposite'), '#D06B59', 2.4, '7 5', 0.78);
    var trEls = grid.querySelectorAll('.zw-palace.zw-trine');
    for (var i = 0; i < trEls.length; i++) connect(sel, trEls[i], '#4C8B66', 2.2, '', 0.68);
    // 三合两宫之间：改为更轻的细点线，只作三角关系的暗示，不抢主连接线
    if (trEls.length === 2) connect(trEls[0], trEls[1], '#6E9C84', 1.25, '1.5 6', 0.32);
    svg.setAttribute('viewBox', '0 0 ' + gr.width + ' ' + gr.height);
    svg.setAttribute('width', gr.width);
    svg.setAttribute('height', gr.height);
    svg.innerHTML = out;
  }

  // 把当前所选大限命宫、流年命宫在十二宫格上打「限」「年」标记
  function _zwMarkPeriodOnChart(decIdx, yrIdx) {
    var grid = document.getElementById('ziwei-grid');
    if (!grid || !grid.querySelectorAll) return;
    var cells = grid.querySelectorAll('.zw-palace');
    for (var i = 0; i < cells.length; i++) {
      var cell = cells[i];
      cell.classList.remove('zw-daxian-palace', 'zw-liunian-palace');
      var flag = cell.querySelector ? cell.querySelector('.zw-flags') : null;
      if (flag) flag.innerHTML = '';
    }
    function mark(idx, cls, label, flagCls) {
      if (idx < 0) return;
      var el = grid.querySelector('.zw-palace[data-idx="' + idx + '"]');
      if (!el) return;
      el.classList.add(cls);
      var fl = el.querySelector ? el.querySelector('.zw-flags') : null;
      if (fl) fl.innerHTML += '<span class="zw-flag ' + flagCls + '">' + label + '</span>';
    }
    mark(decIdx, 'zw-daxian-palace', '限', 'zw-flag-dx');
    mark(yrIdx, 'zw-liunian-palace', '年', 'zw-flag-ln');
  }

  function _zwFindPalaceIndexByName(a, name) {
    if (!a || !a.palaces) return -1;
    for (var i = 0; i < a.palaces.length; i++) if (a.palaces[i].name === name) return i;
    return -1;
  }

  function _zwMutagenText(arr) {
    var names = ['禄', '权', '科', '忌'];
    var out = [];
    if (!arr) return '';
    for (var i = 0; i < arr.length && i < 4; i++) out.push(_zwEsc(arr[i]) + '化' + names[i]);
    return out.join(' · ');
  }

  // ---------- 生活解盘：财 / 色 / 食 / 名 / 睡 ----------
  function _zwClip(s, n) {
    s = String(s || '');
    return s.length > n ? s.slice(0, n - 1) + '…' : s;
  }

  function _zwLifeLevel(z) {
    if (z >= 0.65) return { label: '偏旺', tone: 'strong' };
    if (z >= 0.15) return { label: '稳中有进', tone: 'up' };
    if (z <= -0.65) return { label: '需留意', tone: 'down' };
    if (z <= -0.15) return { label: '偏弱', tone: 'weak' };
    return { label: '平稳', tone: 'flat' };
  }

  function _zwLifePeriodIndex(a, hh, periodKey, name) {
    if (periodKey === 'natal') return _zwFindPalaceIndexByName(a, name);
    var arr = periodKey === 'dec' ? (hh.decadal && hh.decadal.palaceNames) : (hh.yearly && hh.yearly.palaceNames);
    if (!arr) return -1;
    for (var i = 0; i < arr.length; i++) if (arr[i] === name) return i;
    return -1;
  }

  function _zwLifeMutObjects(arr) {
    var names = ['禄', '权', '科', '忌'];
    var out = [];
    if (!arr) return out;
    for (var i = 0; i < arr.length && i < 4; i++) out.push({ star: arr[i], hua: names[i], huaIndex: i });
    return out;
  }

  function _zwNatalMutObjects(a) {
    var order = { '禄': 0, '权': 1, '科': 2, '忌': 3 };
    var out = [];
    for (var i = 0; i < a.palaces.length; i++) {
      var p = a.palaces[i];
      var buckets = [p.majorStars || [], p.minorStars || []];
      for (var b = 0; b < buckets.length; b++) {
        for (var j = 0; j < buckets[b].length; j++) {
          var s = buckets[b][j];
          if (s.mutagen && order[s.mutagen] != null) out.push({ star: s.name, hua: s.mutagen, huaIndex: order[s.mutagen] });
        }
      }
    }
    return out;
  }

  // 生活领域评分：本命 40% + 大限 35% + 流年 25%；每宫看本宫与三方四正。
  function _zwLifeCalc(a, hh, def, di, starMap, natalMuts) {
    var huaVals = [1.2, 0.8, 0.6, -1.5];
    var periods = [
      { key: 'natal', w: 0.40, label: '本命', muts: natalMuts },
      { key: 'dec', w: 0.35, label: '大限', muts: _zwLifeMutObjects(hh.decadal.mutagen || []) },
      { key: 'year', w: 0.25, label: '流年', muts: _zwLifeMutObjects(hh.yearly.mutagen || []) }
    ];
    var score = 0, hits = [];
    for (var p = 0; p < periods.length; p++) {
      var per = periods[p];
      var wm = {};
      for (var sp = 0; sp < def.palaces.length; sp++) {
        var spec = def.palaces[sp];
        var idx = _zwLifePeriodIndex(a, hh, per.key, spec.name);
        if (idx < 0) continue;
        var surround = null;
        try { surround = a.surroundedPalaces(idx); } catch (e) {}
        if (!surround) continue;
        var members = [surround.target, surround.opposite, surround.wealth, surround.career];
        for (var m = 0; m < members.length; m++) {
          if (!members[m]) continue;
          var mi = _zwFindPalaceIndexByName(a, members[m].name);
          if (mi < 0) continue;
          var w = (mi === idx ? 1 : 0.35) * spec.w;
          if (w > (wm[mi] || 0)) wm[mi] = w;
        }
      }
      for (var key in wm) {
        var pal = a.palaces[key];
        var w2 = wm[key];
        var buckets = [pal.majorStars || [], pal.minorStars || [], pal.adjectiveStars || []];
        for (var b = 0; b < buckets.length; b++) {
          for (var j = 0; j < buckets[b].length; j++) {
            var st = buckets[b][j];
            var rec = global.ZWLifeDB && global.ZWLifeDB.major ? global.ZWLifeDB.major[st.name] : null;
            var sc = rec ? rec.s : (global.ZWLifeDB && global.ZWLifeDB.minor ? global.ZWLifeDB.minor[st.name] : null);
            if (!sc) continue;
            var val = sc[di] || 0;
            if (!val) continue;
            if (rec) {
              var br = st.brightness || '';
              var mult = 1;
              if (br === '庙' || br === '旺') mult = 1.2;
              else if (br === '得' || br === '利') mult = 1.08;
              else if (br === '不' || br === '陷') mult = 0.82;
              val = val * mult;
            }
            score += val * w2 * per.w;
          }
        }
      }
      for (var h = 0; h < per.muts.length; h++) {
        var mut = per.muts[h];
        var loc = starMap[mut.star];
        if (!loc) continue;
        var wh = wm[loc.idx] || 0;
        if (!wh) continue;
        score += huaVals[mut.huaIndex] * wh * per.w;
        var txt = '';
        if (mut.huaIndex === 3) txt = per.label + '化忌 → ' + loc.name + '宫，会照「' + def.short + '」位，留意相关消耗。';
        else if (mut.huaIndex === 0) txt = per.label + '化禄 → ' + loc.name + '宫，照入「' + def.short + '」位，有加分。';
        if (txt && hits.indexOf(txt) < 0) hits.push(txt);
      }
    }
    return { score: score, hits: hits };
  }

  function _zwLifePeriodInfo(a, hh, periodKey, def, di) {
    var idx = _zwLifePeriodIndex(a, hh, periodKey, def.palaces[0].name);
    if (idx < 0) return null;
    var pal = a.palaces[idx];
    var majors = pal.majorStars || [];
    var stars = majors, borrowed = false, oppName = '';
    if (!majors.length) {
      try {
        var opp = a.surroundedPalaces(idx).opposite;
        if (opp) { borrowed = true; oppName = opp.name; stars = opp.majorStars || []; }
      } catch (e) {}
    }
    var names = [], phrases = [], shortPhrase = '';
    for (var i = 0; i < stars.length; i++) {
      var s = stars[i];
      names.push(s.name + (s.brightness ? '（' + s.brightness + '）' : ''));
      var rec = global.ZWLifeDB && global.ZWLifeDB.major ? global.ZWLifeDB.major[s.name] : null;
      if (rec && rec.p && rec.p[di]) {
        phrases.push(s.name + '：' + rec.p[di]);
        if (!shortPhrase) shortPhrase = _zwClip(rec.p[di], 19);
      }
    }
    var minorNames = [];
    if (pal.minorStars) for (var j = 0; j < pal.minorStars.length; j++) minorNames.push(pal.minorStars[j].name);
    return {
      idx: idx, palaceName: pal.name, gz: pal.heavenlyStem + pal.earthlyBranch,
      borrowed: borrowed, oppName: oppName,
      namesHtml: _zwEsc(names.join('、')),
      phraseHtml: _zwEsc(phrases.join('；')),
      shortPhrase: shortPhrase,
      minorHtml: _zwEsc(minorNames.join('、'))
    };
  }

  function renderZiweiLife(a, hh, year) {
    var box = document.getElementById('ziwei-dashboard');
    var detailBox = document.getElementById('ziwei-life-detail');
    var DB = global.ZWLifeDB;
    if (!box || !detailBox || !DB || !DB.domains) return;
    var starMap = _zwStarPalaceMap(a);
    var natalMuts = _zwNatalMutObjects(a);
    var results = [];
    for (var di = 0; di < DB.domains.length; di++) {
      var def = DB.domains[di];
      var calc = _zwLifeCalc(a, hh, def, di, starMap, natalMuts);
      var info = _zwLifePeriodInfo(a, hh, 'natal', def, di);
      results.push({
        def: def, di: di, score: calc.score, level: null, hits: calc.hits,
        short: (info && info.shortPhrase) || def.brief
      });
    }
    // 等级是「同一张盘五个生活领域之间」的相对强弱（z 分数），不是绝对吉凶。
    var mean = 0;
    for (var mi = 0; mi < results.length; mi++) mean += results[mi].score;
    mean /= results.length || 1;
    var variance = 0;
    for (var vi = 0; vi < results.length; vi++) variance += Math.pow(results[vi].score - mean, 2);
    var std = Math.sqrt(variance / (results.length || 1)) || 1;
    for (var zi = 0; zi < results.length; zi++) {
      var z = (results[zi].score - mean) / std;
      results[zi].z = z;
      results[zi].level = _zwLifeLevel(z);
      results[zi].pct = Math.max(6, Math.min(96, Math.round(50 + z * 22)));
    }
    global.__zwLifeData = results;

    var tiles = '<div class="zw-life-head"><span>👀 一眼看懂 · 财色食名睡</span><small>本命底色 × ' + year + '年大限流年</small></div><div class="zw-life-grid">';
    for (var i = 0; i < results.length; i++) {
      var r = results[i], d = r.def;
      tiles += '<div class="zw-life-tile zw-life-tile-' + r.level.tone + '" onclick="zwScrollLifeDetail()" title="点击看通俗解释">'
        + '<div class="zw-life-tile-top"><span class="zw-life-ico">' + d.icon + '</span><span class="zw-life-name">' + _zwEsc(d.short) + '</span></div>'
        + '<div class="zw-life-level">' + r.level.label + '</div>'
        + '<div class="zw-life-key">' + _zwEsc(r.short) + '</div>'
        + '<div class="zw-life-meter"><i style="width:' + r.pct + '%"></i></div>'
        + '</div>';
    }
    tiles += '</div><div class="zw-life-tip">等级是这张盘里五个领域的相对强弱，不是绝对吉凶；点任一领域 → 下面看通俗解释和盘面依据。</div>';
    box.innerHTML = tiles;

    var out = '<div class="zw-life-detail-head">🍀 生活解盘 · 为什么这样说</div>'
      + '<div class="zw-life-detail-sub">本命看底色，大限看十年主题，流年看当年引动。当前选择：' + year + '年。</div>';
    for (var j = 0; j < results.length; j++) {
      var rr = results[j], dd = rr.def;
      out += '<div class="zw-life-section">'
        + '<div class="zw-life-sec-head"><span class="zw-life-sec-title">' + dd.icon + ' ' + _zwEsc(dd.short) + ' · ' + _zwEsc(dd.title) + '</span>'
        + '<span class="zw-life-lvl zw-life-lvl-' + rr.level.tone + '">' + rr.level.label + '</span></div>'
        + '<div class="zw-life-brief">' + _zwEsc(dd.brief) + '</div>';
      var pkeys = ['natal', 'dec', 'year'];
      for (var pk = 0; pk < pkeys.length; pk++) {
        var key = pkeys[pk];
        var inf = _zwLifePeriodInfo(a, hh, key, dd, j);
        if (!inf) continue;
        var lab = key === 'natal' ? '本命' + dd.palaces[0].name : (key === 'dec' ? '大限' : '流年') + dd.palaces[0].name + '位';
        out += '<p><b>' + lab + '：</b>落「' + _zwEsc(inf.palaceName) + '」' + _zwEsc(inf.gz) + '宫。';
        if (inf.borrowed) out += '本宫无主星，借对宫「' + _zwEsc(inf.oppName) + '」的 ' + inf.namesHtml + '。';
        else if (inf.namesHtml) out += '主星 ' + inf.namesHtml + '。';
        else out += '无主星。';
        if (inf.phraseHtml) out += inf.phraseHtml + '。';
        if (inf.minorHtml) out += '辅煞：' + inf.minorHtml + '。';
        out += '</p>';
      }
      out += '<p><b>四化提醒：</b>' + (rr.hits.length ? rr.hits.slice(0, 5).join('') : '这一项没有化忌直接冲照，按本步节奏走即可。') + '</p>';
      out += '<p><b>日常提醒：</b>' + _zwEsc(dd.tip) + '</p></div>';
    }
    var src = [];
    if (DB.sources) for (var s = 0; s < DB.sources.length; s++) {
      src.push('<a href="' + DB.sources[s].url + '" target="_blank" rel="noopener">' + _zwEsc(DB.sources[s].label) + '</a>');
    }
    out += '<div class="zw-life-source"><b>口径与来源：</b>星曜庙旺用 iztro 2.5.0（《斗数全书》口径）；星情参考 ' + src.join('、') + '。'
      + '「财色食名睡」是本站按宫位主题 + 星曜象义 + 四化落宫 + 大限/流年整理成的通俗规则（本命40%、大限35%、流年25%）；等级按本盘五域得分标准化相对比较，不是古籍原文，也不是确定预测；仅供传统文化研究。</div>';
    detailBox.innerHTML = out;
  }

  function zwScrollLifeDetail() {
    var el = document.getElementById('ziwei-life-detail');
    if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function _zwKeyStars(p) {
    if (!p) return '';
    var majors = p.majorStars || [];
    if (!majors.length) {
      var ms = [];
      if (p.minorStars) for (var j = 0; j < p.minorStars.length; j++) ms.push(p.minorStars[j].name);
      return '空宫' + (ms.length ? '（辅星 ' + _zwEsc(ms.join('、')) + '）' : '');
    }
    var arr = [];
    for (var i = 0; i < majors.length; i++) arr.push(_zwEsc(majors[i].name) + (majors[i].brightness ? '（' + _zwEsc(majors[i].brightness) + '）' : ''));
    return arr.join('、');
  }

  function _zwStarPalaceMap(a) {
    var map = {};
    for (var i = 0; i < a.palaces.length; i++) {
      var p = a.palaces[i];
      var buckets = [p.majorStars || [], p.minorStars || [], p.adjectiveStars || []];
      for (var b = 0; b < buckets.length; b++) {
        for (var j = 0; j < buckets[b].length; j++) {
          var s = buckets[b][j];
          map[s.name] = { idx: i, name: p.name, branch: p.earthlyBranch };
        }
      }
    }
    return map;
  }

  function _zwTriadSet(a, idx) {
    var obj = {};
    try {
      var sp = a.surroundedPalaces(idx);
      var arr = [sp.target, sp.opposite, sp.wealth, sp.career];
      for (var i = 0; i < arr.length; i++) if (arr[i]) obj[arr[i].name] = true;
    } catch (e) {
      if (a.palaces[idx]) obj[a.palaces[idx].name] = true;
    }
    return obj;
  }

  // 单个运限（大限或流年）的规则粗断：四化落宫 + 三方四正 + 六煞/吉星
  function _zwScopeJudge(a, hh, kind) {
    var isDec = kind === 'dec';
    var sc = isDec ? hh.decadal : hh.yearly;
    if (!sc || !a.palaces[sc.index]) return null;
    var idx = sc.index;
    var pal = a.palaces[idx];
    var triad = _zwTriadSet(a, idx);
    var starMap = _zwStarPalaceMap(a);
    var huaNames = ['禄', '权', '科', '忌'];
    var entries = [];
    var score = 0;
    var muts = sc.mutagen || [];
    for (var i = 0; i < 4; i++) {
      var sn = muts[i];
      if (!sn) continue;
      var loc = starMap[sn];
      if (!loc) continue;
      var inScope = loc.idx === idx;
      var inTri = !!triad[loc.name];
      var w = 0;
      if (i === 0) w = inScope ? 3 : inTri ? 2 : 0;
      else if (i === 1) w = inScope ? 2 : inTri ? 1.5 : 0;
      else if (i === 2) w = inScope ? 1.5 : inTri ? 1 : 0;
      else w = inScope ? -3 : inTri ? -2 : 0;
      score += w;
      entries.push({ star: sn, hua: huaNames[i], name: loc.name, branch: loc.branch, inScope: inScope, inTri: inTri });
    }
    var shaMap = {'擎羊':1,'陀罗':1,'火星':1,'铃星':1,'地空':1,'地劫':1};
    var luckMap = {'禄存':1,'天魁':1,'天钺':1,'左辅':1,'右弼':1,'文昌':1,'文曲':1};
    var shaIn = [], luckIn = [], shaTri = [], luckTri = [];
    function scanStars(p, sArr, lArr) {
      var buckets = [p.majorStars || [], p.minorStars || []];
      for (var b = 0; b < buckets.length; b++) {
        for (var j = 0; j < buckets[b].length; j++) {
          var nm = buckets[b][j].name;
          if (shaMap[nm]) sArr.push(nm);
          else if (luckMap[nm]) lArr.push(nm);
        }
      }
    }
    scanStars(pal, shaIn, luckIn);
    for (var k = 0; k < a.palaces.length; k++) {
      if (k !== idx && triad[a.palaces[k].name]) scanStars(a.palaces[k], shaTri, luckTri);
    }
    score -= shaIn.length * 0.9 + shaTri.length * 0.3;
    score += luckIn.length * 0.5 + luckTri.length * 0.25;

    var verdict = '平稳', tone = 'flat';
    if (score >= 4) { verdict = '偏旺'; tone = 'strong'; }
    else if (score >= 1.3) { verdict = '稳中有进'; tone = 'up'; }
    else if (score <= -4) { verdict = '波动较大'; tone = 'down'; }
    else if (score <= -1.3) { verdict = '偏弱'; tone = 'weak'; }

    var label = isDec ? '大限' : '流年';
    var gz = (sc.heavenlyStem || '') + (sc.earthlyBranch || '');
    var h = '<div class="zw-judge-block">';
    h += '<div class="zw-verdict"><span>' + label + '断语：</span>' + _zwEsc(pal.name) + '宫 · ' + _zwEsc(gz) + '<span class="zw-verdict-tag zw-tone-' + tone + '">' + verdict + '</span></div>';
    var keyParts = ['本宫「' + _zwEsc(pal.name) + '」' + _zwKeyStars(pal)];
    try {
      var sp = a.surroundedPalaces(idx);
      if (sp.opposite) keyParts.push('对宫「' + _zwEsc(sp.opposite.name) + '」' + _zwKeyStars(sp.opposite));
      if (sp.wealth) keyParts.push('三合「' + _zwEsc(sp.wealth.name) + '」' + _zwKeyStars(sp.wealth));
      if (sp.career) keyParts.push('三合「' + _zwEsc(sp.career.name) + '」' + _zwKeyStars(sp.career));
    } catch (e) {}
    h += '<p><span class="zw-judg-label">重点星象：</span>' + keyParts.join('；') + '。</p>';

    var ent = [];
    for (var e = 0; e < entries.length; e++) {
      var en = entries[e];
      ent.push(_zwEsc(en.star) + '化' + en.hua + ' → ' + _zwEsc(en.name) + '宫' + (en.inScope ? '（入本宫）' : en.inTri ? '（入三方四正）' : ''));
    }
    h += '<p><span class="zw-judg-label">四化引动：</span>' + (ent.length ? ent.join('；') : '—') + '。</p>';

    var notes = [];
    for (var e2 = 0; e2 < entries.length; e2++) {
      var ej = entries[e2];
      if (ej.hua !== '忌') continue;
      if (ej.inScope) notes.push('化忌入本宫「' + _zwEsc(ej.name) + '」，本宫主题易反复、牵挂或压力，行事宜预留余地。');
      else if (ej.inTri) notes.push('化忌入三方四正「' + _zwEsc(ej.name) + '」，相关事项易有阻力或额外消耗，重要决定宜多核实。');
      else notes.push('化忌落「' + _zwEsc(ej.name) + '」，不在本限三方四正之内，影响较间接，仍宜留意该宫主题。');
    }
    if (shaIn.length) notes.push('本宫见' + _zwEsc(shaIn.join('、')) + '，冲劲与起伏并存，避免急躁与冲动决策。');
    if (shaTri.length) notes.push('三方四正见' + _zwEsc(shaTri.join('、')) + '，外缘助力中带阻力，行事宜留余地。');
    if (!pal.majorStars || !pal.majorStars.length) notes.push('本宫为空宫，需借对宫与三方四正同参，主题更依赖环境引动。');
    var weak = [];
    if (pal.majorStars) for (var w2 = 0; w2 < pal.majorStars.length; w2++) {
      var bs = pal.majorStars[w2].brightness;
      if (bs === '陷' || bs === '不') weak.push(pal.majorStars[w2].name + bs);
    }
    if (weak.length) notes.push('主星' + _zwEsc(weak.join('、')) + '，力量偏弱，需后天历练与调适。');
    if (!notes.length) notes.push('四化与煞星未见明显冲击，按部就班、守住节奏即可。');
    h += '<p><span class="zw-judg-label">特别注意：</span>' + notes.join(' ') + '</p>';
    h += '</div>';
    return { score: score, verdict: verdict, tone: tone, html: h };
  }

  function renderZiweiJudgement(a, hh, year) {
    var box = document.getElementById('ziwei-judgement');
    if (!box) return;
    var dj = _zwScopeJudge(a, hh, 'dec');
    var yj = _zwScopeJudge(a, hh, 'year');
    if (!dj && !yj) { box.innerHTML = ''; return; }
    var h = '<div class="zw-judg-title">⚖ 大限 · 流年断语</div>';
    if (dj) h += dj.html;
    if (yj) h += yj.html;
    if (dj && yj) {
      var total = dj.score + yj.score;
      var verdict = '大致平稳', tone = 'flat';
      if (total >= 7) { verdict = '偏旺'; tone = 'strong'; }
      else if (total >= 2.5) { verdict = '稳中有进'; tone = 'up'; }
      else if (total <= -7) { verdict = '波动较大'; tone = 'down'; }
      else if (total <= -2.5) { verdict = '偏弱'; tone = 'weak'; }
      h += '<div class="zw-judge-total"><div class="zw-verdict"><span>综合断语：</span>'
        + '<span class="zw-verdict-tag zw-tone-' + tone + '">' + verdict + '</span></div>'
        + '<p>大限断语为「' + dj.verdict + '」，流年断语为「' + yj.verdict + '」；两者合参，整体倾向「' + verdict + '」。</p>'
        + '<p><span class="zw-judg-label">断语口径：</span>以四化是否落入本宫/三方四正为主，辅以本宫与三方的吉星、六煞及主星庙旺；逢禄权科会照为助力，化忌会照为压力，本宫见六煞则起伏加大。</p></div>';
    }
    h += '<div class="zw-judg-note">※ 断语由命盘星曜、三方四正、四化与煞星按规则自动生成，只作传统命理推演参考，非确定结论。</div>';
    box.innerHTML = h;
  }

  // 基本命盘特征（命宫 + 三方四正 + 身宫 + 四化）
  function renderZiweiOverview(p, a) {
    var box = document.getElementById('ziwei-overview');
    if (!box) return;
    var soulIdx = _zwFindPalaceIndexByName(a, '命宫');
    var soul = soulIdx >= 0 ? a.palaces[soulIdx] : null;
    var body = _zwFindByBranch(a, a.earthlyBranchOfBodyPalace);
    var h = '';
    if (soul) {
      h += '<p><b>命宫：</b>「' + _zwEsc(soul.name) + '」' + _zwEsc(soul.heavenlyStem + soul.earthlyBranch) + '，' + _zwMajorBrief(soul) + '。命宫主' + _zwEsc(_ZW_PALACE_MEANING['命宫']) + '，为全盘核心。</p>';
      try {
        var sp = a.surroundedPalaces(soulIdx);
        var arr = [sp.opposite, sp.wealth, sp.career];
        var pieces = [];
        for (var i = 0; i < arr.length; i++) if (arr[i]) pieces.push('「' + _zwEsc(arr[i].name) + '」' + _zwMajorBrief(arr[i]));
        if (pieces.length) h += '<p><b>命宫三方四正：</b>' + pieces.join('；') + '。三方四正会照，构成命宫的外围助力与制约。</p>';
      } catch (e) {}
    }
    if (body) h += '<p><b>身宫：</b>身在「' + _zwEsc(body.name) + '」宫，' + _zwMajorBrief(body) + '。身宫看后天着力点与人生下半场倾向。</p>';
    var hs = _zwSihuaText(a);
    if (hs) h += '<p><b>生年四化：</b>' + hs + '。</p>';
    if (a.soul || a.body) h += '<p><b>命主 / 身主：</b>' + _zwEsc(a.soul) + ' / ' + _zwEsc(a.body) + '；' + _zwEsc(a.fiveElementsClass) + '。</p>';
    box.innerHTML = h;
  }

  // 当前农历年（正月初一换年）；流年虚岁按农历年，不按公历1月1日提前加一岁
  function _zwCurrentLunarYear() {
    try { if (typeof Lunar !== 'undefined' && Lunar.fromDate) return +Lunar.fromDate(new Date()).getYear(); } catch (e) {}
    return new Date().getFullYear();
  }

  // 虚岁换算公历流年要用农历出生年（年初立春前出生的人，公历年可能比农历年大 1）
  function _zwBirthLunarYear(a) {
    try {
      if (a && a.rawDates && a.rawDates.lunarDate && a.rawDates.lunarDate.lunarYear) return +a.rawDates.lunarDate.lunarYear;
    } catch (e) {}
    return parseInt(String(a && a.solarDate || '').split('-')[0], 10) || new Date().getFullYear();
  }

  // 大限清单 + 当前大限对应的流年清单 + 两者结合解读
  function renderZiweiPeriod(p, a, year) {
    var decBox = document.getElementById('ziwei-daxian');
    var yrBox = document.getElementById('ziwei-liunian');
    var interp = document.getElementById('ziwei-period-interp');
    var decSel = document.getElementById('ziwei-decade-select');
    var yrSel = document.getElementById('ziwei-year-select');
    if (!decBox || !yrBox || !interp) return;
    year = +year;
    global.__zwYear = year;
    var hh = null;
    try { hh = a.horoscope(year + '-06-15'); } catch (e) {}
    if (!hh || !hh.decadal || !hh.yearly) return;
    var decIdx = hh.decadal.index, yrIdx = hh.yearly.index;
    var birthYear = _zwBirthLunarYear(a) || year;

    // 大限 12 步
    var decs = [];
    for (var i = 0; i < a.palaces.length; i++) {
      var d = a.palaces[i].decadal;
      if (d && d.range && d.range.length === 2) decs.push({
        i: i, range: d.range, gz: (d.heavenlyStem || '') + (d.earthlyBranch || ''), name: a.palaces[i].name,
        from: birthYear + d.range[0] - 1, to: birthYear + d.range[1] - 1
      });
    }
    decs.sort(function (x, y) { return x.range[0] - y.range[0]; });
    var dh = '', dopts = '';
    for (var j = 0; j < decs.length; j++) {
      var x = decs[j];
      dh += '<button type="button" class="zw-decade-btn' + (x.i === decIdx ? ' active' : '') + '" onclick="zwSelectDecade(' + x.i + ')">'
        + '<b>' + x.range[0] + '–' + x.range[1] + '岁</b><span class="zw-dec-year">' + x.from + '–' + x.to + '年</span><span class="zw-dec-gz">' + _zwEsc(x.gz) + '</span><span>限命宫 ' + _zwEsc(x.name) + '</span></button>';
      dopts += '<option value="' + x.i + '"' + (x.i === decIdx ? ' selected' : '') + '>' + x.range[0] + '–' + x.range[1] + '岁 · ' + x.from + '–' + x.to + '年 · ' + _zwEsc(x.gz) + ' · 限命宫 ' + _zwEsc(x.name) + '</option>';
    }
    decBox.innerHTML = dh;
    if (decSel) decSel.innerHTML = dopts;

    // 当前所选大限的 10 个流年
    var decP = a.palaces[decIdx] || null;
    var decRange = decP && decP.decadal && decP.decadal.range ? decP.decadal.range : [];
    var yh = '', yopts = '';
    if (decRange.length === 2) {
      var sy = birthYear + decRange[0] - 1, ey = birthYear + decRange[1] - 1;
      for (var y = sy; y <= ey; y++) {
        var hy = null;
        try { hy = a.horoscope(y + '-06-15'); } catch (e2) {}
        var ygz = hy && hy.yearly ? hy.yearly.heavenlyStem + hy.yearly.earthlyBranch : '';
        var yage = hy && hy.age ? hy.age.nominalAge : '';
        var ypi = hy && hy.yearly ? hy.yearly.index : -1;
        var ypn = (ypi >= 0 && a.palaces[ypi]) ? a.palaces[ypi].name : '';
        yh += '<button type="button" class="zw-year-btn' + (y === year ? ' active' : '') + '" onclick="zwSelectYear(' + y + ')">'
          + '<b>' + y + '</b><span class="zw-year-gz">' + _zwEsc(ygz) + ' · ' + _zwEsc(yage) + '岁</span><span>年命 ' + _zwEsc(ypn) + '</span></button>';
        yopts += '<option value="' + y + '"' + (y === year ? ' selected' : '') + '>' + y + '年 · ' + _zwEsc(ygz) + ' · 虚岁' + _zwEsc(yage) + ' · 年命 ' + _zwEsc(ypn) + '</option>';
      }
    }
    yrBox.innerHTML = yh;
    if (yrSel) yrSel.innerHTML = yopts;

    // 顶部运限条跟随所选的年份
    var yun = document.getElementById('ziwei-yun');
    if (yun) {
      yun.innerHTML = '<span>' + year + '年运限 · 农历年</span><span>大限 ' + _zwEsc((hh.decadal.heavenlyStem || '') + (hh.decadal.earthlyBranch || '')) + '</span>'
        + '<span>流年 ' + _zwEsc((hh.yearly.heavenlyStem || '') + (hh.yearly.earthlyBranch || '')) + '</span>'
        + '<span title="虚岁按农历年计算，正月初一才进入下一岁">虚岁 ' + _zwEsc(hh.age ? hh.age.nominalAge : '') + '</span>';
    }

    if (!decP || yrIdx < 0 || !a.palaces[yrIdx]) { interp.innerHTML = ''; return; }
    var yrP = a.palaces[yrIdx];
    var soulIdx = _zwFindPalaceIndexByName(a, '命宫');
    var soulP = soulIdx >= 0 ? a.palaces[soulIdx] : null;
    var decGZ = (hh.decadal.heavenlyStem || '') + (hh.decadal.earthlyBranch || '');
    var ygGZ = (hh.yearly.heavenlyStem || '') + (hh.yearly.earthlyBranch || '');
    var decYearText = (birthYear + decRange[0] - 1) + '–' + (birthYear + decRange[1] - 1) + '年';
    var h = '<div class="zw-interp-title">🧭 大限 · 流年结合解读</div>';
    if (soulP) h += '<p><b>本命底色：</b>命宫在「' + _zwEsc(soulP.name) + '」' + _zwEsc(soulP.heavenlyStem + soulP.earthlyBranch) + '，' + _zwMajorBrief(soulP) + '。命宫主' + _zwEsc(_ZW_PALACE_MEANING['命宫']) + '，是此盘的固定底色。</p>';
    h += '<p><b>大限：</b>虚岁 ' + decRange[0] + '–' + decRange[1] + ' 行 ' + _zwEsc(decGZ) + ' 大限（' + decYearText + '），大限命宫落「' + _zwEsc(decP.name) + '」宫，主题是' + _zwEsc(_ZW_PALACE_MEANING[decP.name] || '') + '。' + _zwMajorBrief(decP) + '。</p>';
    h += '<p><b>流年：</b>' + year + ' 年 ' + _zwEsc(ygGZ) + '，虚岁 ' + (hh.age ? hh.age.nominalAge : '') + '，流年命宫落「' + _zwEsc(yrP.name) + '」宫，主题是' + _zwEsc(_ZW_PALACE_MEANING[yrP.name] || '') + '。' + _zwMajorBrief(yrP) + '。</p>';
    var dm = _zwMutagenText(hh.decadal.mutagen || []), ym = _zwMutagenText(hh.yearly.mutagen || []);
    if (dm || ym) h += '<p><b>四化引动：</b>' + (dm ? '大限 ' + dm : '') + (dm && ym ? '；' : '') + (ym ? '流年 ' + ym : '') + '。</p>';
    var dTheme = _ZW_PALACE_MEANING[decP.name] || '', yTheme = _ZW_PALACE_MEANING[yrP.name] || '';
    var soulMain = soulP && soulP.majorStars && soulP.majorStars.length ? soulP.majorStars[0].name : '空宫';
    var decMain = decP.majorStars && decP.majorStars.length ? '由' + _zwEsc(decP.majorStars[0].name) + '主事' : '为空宫，需借对宫';
    var yrMain = yrP.majorStars && yrP.majorStars.length ? '由' + _zwEsc(yrP.majorStars[0].name) + '引动' : '流年借对宫之力';
    h += '<p><b>结合看：</b>本命底色为命宫' + _zwEsc(soulMain) + '；这十年大限走到「' + _zwEsc(decP.name) + '」宫（' + _zwEsc(dTheme) + '），' + decMain + '；' + year + '年流年命宫落「' + _zwEsc(yrP.name) + '」宫（' + _zwEsc(yTheme) + '），' + yrMain + '。以本命为体、大限为经、流年为应，三者同参。</p>';
    interp.innerHTML = h;
    renderZiweiJudgement(a, hh, year);
    renderZiweiLife(a, hh, year);
    _zwMarkPeriodOnChart(decIdx, yrIdx);
  }

  function zwSelectYear(year) {
    year = +year;
    if (!global.__zwChart || !global.__zwPerson) return;
    renderZiweiPeriod(global.__zwPerson, global.__zwChart, year);
    if (typeof global.__zwSelectedIdx === 'number') _zwSelectPalace(global.__zwSelectedIdx);
  }
  function zwSelectDecade(decIdx) {
    var a = global.__zwChart;
    if (!a || !a.palaces[decIdx]) return;
    var d = a.palaces[decIdx].decadal;
    if (!d || !d.range || !d.range.length) return;
    var by = _zwBirthLunarYear(a);
    zwSelectYear(by + d.range[0] - 1);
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
    var birthYear = _zwBirthLunarYear(a);
    for (var i = 0; i < a.palaces.length; i++) {
      var pl = a.palaces[i];
      var pos = _ZW_POS[pl.earthlyBranch] || [1, 1];
      var cls = 'zw-palace' + (pl.name === '命宫' ? ' zw-soul' : '') + (pl.isBodyPalace ? ' zw-body' : '');
      html += '<div class="' + cls + '" data-idx="' + i + '" data-branch="' + _zwEsc(pl.earthlyBranch) + '" style="grid-row:' + pos[0] + ';grid-column:' + pos[1] + '" onclick="zwSelectPalace(' + i + ')">';
      html += '<div class="zw-pal-head"><span class="zw-pal-name">' + _zwEsc(pl.name) + (pl.isOriginalPalace ? ' <span class="zw-origin-tag">来因</span>' : '') + '</span><span class="zw-pal-gz">' + _zwEsc(pl.heavenlyStem + pl.earthlyBranch) + '</span></div>';
      html += '<div class="zw-flags"></div>';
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
      if (dr.length === 2) html += '<div class="zw-pal-years">' + (birthYear + dr[0] - 1) + '–' + (birthYear + dr[1] - 1) + '年</div>';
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
    global.__zwPerson = p;
    global.__zwYear = _zwCurrentLunarYear();
    content.style.display = 'block';
    empty.style.display = 'none';
    renderZiweiOverview(p, a);
    renderZiweiPeriod(p, a, global.__zwYear);
    _zwSelectPalace(soulIdx);
  }

  global.syncZiweiFromArchive = syncZiweiFromArchive;
  global.renderZiweiChart = renderZiweiChart;
  global.zwSelectPalace = _zwSelectPalace;
  global.zwSelectYear = zwSelectYear;
  global.zwSelectDecade = zwSelectDecade;
  global.zwScrollLifeDetail = zwScrollLifeDetail;
  if (global.addEventListener) {
    var _zwResizeTimer = null;
    global.addEventListener('resize', function () {
      if (typeof global.__zwSelectedIdx !== 'number') return;
      if (_zwResizeTimer) clearTimeout(_zwResizeTimer);
      _zwResizeTimer = setTimeout(function () { try { _zwDrawLines(global.__zwSelectedIdx); } catch (e) {} }, 80);
    });
  }
})(window);

