/* 紫微斗数安星引擎（JS）——移植自 D:\deepseek夹\deepseek夹\mingli_engine\engine\ziwei.py
   历法使用本站 lunar.js；含命宫/身宫、十二宫、五行局、十四主星、
   辅星、桃花星、生年四化、大限。 */
(function (global) {
  'use strict';
  var HEAVENLY_STEMS = ['甲','乙','丙','丁','戊','己','庚','辛','壬','癸'];
  var EARTHLY_BRANCHES = ['子','丑','寅','卯','辰','巳','午','未','申','酉','戌','亥'];
  var ZW_PALACES = ['命宫','父母','福德','田宅','官禄','仆役','迁移','疾厄','财帛','子女','夫妻','兄弟'];
  var FIVE_ELEMENTS_CLASS = {'水二局':2,'木三局':3,'金四局':4,'土五局':5,'火六局':6};
  var SIHUA = {
    '甲':['廉贞','破军','武曲','太阳'], '乙':['天机','天梁','紫微','太阴'],
    '丙':['天同','天机','文昌','廉贞'], '丁':['太阴','天同','天机','巨门'],
    '戊':['贪狼','太阴','右弼','天机'], '己':['武曲','贪狼','天梁','文曲'],
    '庚':['太阳','武曲','太阴','天同'], '辛':['巨门','太阳','文曲','文昌'],
    '壬':['天梁','紫微','左辅','武曲'], '癸':['破军','巨门','太阴','贪狼']
  };
  var TIGER_RULE = {'甲':'丙','乙':'戊','丙':'庚','丁':'壬','戊':'甲','己':'丙','庚':'戊','辛':'庚','壬':'壬','癸':'甲'};
  var ZW_MAJOR_GROUP = ['紫微','天机','','太阳','武曲','天同','','','廉贞'];
  var ZW_MAJOR_GROUP_TF = ['天府','太阴','贪狼','巨门','天相','天梁','七杀','','','','破军'];

  function fixIndex(index, maxVal) {
    maxVal = maxVal || 12;
    return ((index % maxVal) + maxVal) % maxVal;
  }
  function branchToYinIndex(branch) {
    return fixIndex(EARTHLY_BRANCHES.indexOf(branch) - EARTHLY_BRANCHES.indexOf('寅'));
  }
  function pad2(n) { n = Number(n) || 0; return (n < 10 ? '0' : '') + n; }

  function timeIndex(hour) {
    if (hour === 23) return 0; // 晚子时按子时
    return fixIndex(Math.floor((hour + 1) / 2), 12);
  }
  function lunarMonthIndex(lunar) {
    // lunar.js 的闰月返回负数；紫微传统「闰月作下月」
    var month = lunar.getMonth();
    if (month < 0) month = Math.abs(month) + 1;
    return fixIndex(month + 1 - 2);
  }
  function fiveElementsClass(soulStem, soulBranch) {
    var table = ['木三局','金四局','水二局','火六局','土五局'];
    var stemIdx = HEAVENLY_STEMS.indexOf(soulStem);
    var branchIdx = EARTHLY_BRANCHES.indexOf(soulBranch);
    var stemNum = Math.floor(stemIdx / 2) + 1;
    var branchNum = Math.floor(fixIndex(branchIdx, 6) / 2) + 1;
    var total = stemNum + branchNum;
    while (total > 5) total -= 5;
    return table[total - 1];
  }
  function ziweiIndex(fiveElements, day) {
    var fec = FIVE_ELEMENTS_CLASS[fiveElements];
    var offset = 0;
    while ((day + offset) % fec !== 0) offset++;
    var quotient = Math.floor((day + offset) / fec) % 12;
    var idx = quotient - 1;
    if (offset % 2 === 0) idx += offset; else idx -= offset;
    return fixIndex(idx);
  }
  function addStar(chart, idx, name, type) {
    chart.palaces[idx].stars.push({ name: name, star_type: type, brightness: '', mutagen: '' });
  }
  function placeMajorStars(chart) {
    var zIdx = ziweiIndex(chart.five_elements, chart.day);
    var tIdx = fixIndex(12 - zIdx);
    for (var i = 0; i < ZW_MAJOR_GROUP.length; i++) {
      if (ZW_MAJOR_GROUP[i]) addStar(chart, fixIndex(zIdx - i), ZW_MAJOR_GROUP[i], 'major');
    }
    for (var j = 0; j < ZW_MAJOR_GROUP_TF.length; j++) {
      if (ZW_MAJOR_GROUP_TF[j]) addStar(chart, fixIndex(tIdx + j), ZW_MAJOR_GROUP_TF[j], 'major');
    }
  }
  function placeMinorStars(chart) {
    var yearGan = chart.year_gan, yearZhi = chart.year_zhi, timeIdx = chart._timeIdx;
    var luMap = {'甲':'寅','乙':'卯','丙':'巳','戊':'巳','丁':'午','己':'午','庚':'申','辛':'酉','壬':'亥','癸':'子'};
    var luIdx = branchToYinIndex(luMap[yearGan]);
    addStar(chart, luIdx, '禄存', 'minor');
    addStar(chart, fixIndex(luIdx + 1), '擎羊', 'minor');
    addStar(chart, fixIndex(luIdx - 1), '陀罗', 'minor');
    var maMap = {'寅':'申','午':'申','戌':'申','申':'寅','子':'寅','辰':'寅','巳':'亥','酉':'亥','丑':'亥','亥':'巳','卯':'巳','未':'巳'};
    addStar(chart, branchToYinIndex(maMap[yearZhi]), '天马', 'minor');
    var kyMap = {'甲':['丑','未'],'戊':['丑','未'],'庚':['丑','未'],'乙':['子','申'],'己':['子','申'],'辛':['午','寅'],'丙':['亥','酉'],'丁':['亥','酉'],'壬':['卯','巳'],'癸':['卯','巳']};
    addStar(chart, branchToYinIndex(kyMap[yearGan][0]), '天魁', 'minor');
    addStar(chart, branchToYinIndex(kyMap[yearGan][1]), '天钺', 'minor');
    var m = chart.month;
    addStar(chart, fixIndex(branchToYinIndex('辰') + (m - 1)), '左辅', 'minor');
    addStar(chart, fixIndex(branchToYinIndex('戌') - (m - 1)), '右弼', 'minor');
    addStar(chart, fixIndex(branchToYinIndex('戌') - timeIdx), '文昌', 'minor');
    addStar(chart, fixIndex(branchToYinIndex('辰') + timeIdx), '文曲', 'minor');
    var haiIdx = branchToYinIndex('亥');
    addStar(chart, fixIndex(haiIdx - timeIdx), '地空', 'minor');
    addStar(chart, fixIndex(haiIdx + timeIdx), '地劫', 'minor');
    var huoMap = {'寅':'丑','午':'丑','戌':'丑','申':'寅','子':'寅','辰':'寅','巳':'卯','酉':'卯','丑':'卯','亥':'酉','卯':'酉','未':'酉'};
    var lingMap = {'寅':'卯','午':'卯','戌':'卯','申':'戌','子':'戌','辰':'戌','巳':'戌','酉':'戌','丑':'戌','亥':'戌','卯':'戌','未':'戌'};
    addStar(chart, fixIndex(branchToYinIndex(huoMap[yearZhi]) + timeIdx), '火星', 'minor');
    addStar(chart, fixIndex(branchToYinIndex(lingMap[yearZhi]) + timeIdx), '铃星', 'minor');
  }
  function placeLuanxi(chart) {
    var luanMap = {'子':'卯','丑':'寅','寅':'丑','卯':'子','辰':'亥','巳':'戌','午':'酉','未':'申','申':'未','酉':'午','戌':'巳','亥':'辰'};
    var luan = branchToYinIndex(luanMap[chart.year_zhi]);
    addStar(chart, luan, '红鸾', 'adjective');
    addStar(chart, fixIndex(luan + 6), '天喜', 'adjective');
    var yao = fixIndex(branchToYinIndex('丑') + chart._monthIdx);
    addStar(chart, yao, '天姚', 'adjective');
    var xcMap = {'寅':'卯','午':'卯','戌':'卯','申':'酉','子':'酉','辰':'酉','巳':'午','酉':'午','丑':'午','亥':'子','卯':'子','未':'子'};
    addStar(chart, branchToYinIndex(xcMap[chart.year_zhi]), '咸池', 'adjective');
  }

  function paiPanZiwei(year, month, day, hour, minute, gender) {
    if (typeof Solar === 'undefined' || typeof Lunar === 'undefined') {
      throw new Error('历法库尚未加载');
    }
    minute = Number(minute) || 0;
    hour = Number(hour) || 0;
    gender = gender === '女' ? '女' : '男';
    var solar = Solar.fromYmdHms(year, month, day, hour, minute, 0);
    var lunar = solar.getLunar();
    var eight = lunar.getEightChar();
    var yearGan = eight.getYearGan(), yearZhi = eight.getYearZhi();
    var lm = lunar.getMonth(), ld = lunar.getDay();
    var tIdx = timeIndex(solar.getHour());
    var mIdx = lunarMonthIndex(lunar);
    var soulIdx = fixIndex(mIdx - tIdx);
    var bodyIdx = fixIndex(mIdx + tIdx);
    var tiger = TIGER_RULE[yearGan];
    var tIdxStart = HEAVENLY_STEMS.indexOf(tiger);
    var soulStem = HEAVENLY_STEMS[fixIndex(tIdxStart + soulIdx, 10)];
    var soulBranch = EARTHLY_BRANCHES[fixIndex(soulIdx + 2)];
    var fiveEls = fiveElementsClass(soulStem, soulBranch);
    var chart = {
      solar: solar.getYear() + '-' + solar.getMonth() + '-' + solar.getDay() + ' ' + solar.getHour() + ':' + pad2(solar.getMinute()),
      gender: gender,
      lunar: lunar.toString(),
      year_gan: yearGan, year_zhi: yearZhi,
      month: lm, day: ld,
      time_branch: EARTHLY_BRANCHES[tIdx],
      soul_index: soulIdx, body_index: bodyIdx,
      soul_stem: soulStem, soul_branch: soulBranch,
      five_elements: fiveEls,
      palaces: [], sihua: {}, sihua_list: [],
      _timeIdx: tIdx, _monthIdx: mIdx,
      lunarMonthChinese: lunar.getMonthInChinese()
    };
    for (var i = 0; i < 12; i++) {
      var stem = HEAVENLY_STEMS[fixIndex(tIdxStart + i, 10)];
      chart.palaces.push({
        name: ZW_PALACES[fixIndex(i - soulIdx)],
        branch: EARTHLY_BRANCHES[fixIndex(i + 2)],
        stem: stem,
        stars: [], da_xian: '', da_xian_age: ''
      });
    }
    placeMajorStars(chart);
    placeMinorStars(chart);
    placeLuanxi(chart);
    var sh = SIHUA[yearGan] || [];
    var huaNames = ['禄','权','科','忌'];
    for (var s = 0; s < sh.length; s++) {
      chart.sihua[sh[s]] = huaNames[s];
      chart.sihua_list.push({ star: sh[s], hua: huaNames[s] });
    }
    // 大限：阳男阴女顺行，阴男阳女逆行
    var startAge = FIVE_ELEMENTS_CLASS[fiveEls];
    var yearYang = ['子','寅','辰','午','申','戌'].indexOf(yearZhi) >= 0;
    var forward = ((gender === '男') === yearYang);
    for (var k = 0; k < 12; k++) {
      var idx = forward ? fixIndex(soulIdx + k) : fixIndex(soulIdx - k);
      var ageStart = startAge + 10 * k;
      chart.palaces[idx].da_xian = HEAVENLY_STEMS[fixIndex(tIdxStart + idx, 10)] + EARTHLY_BRANCHES[fixIndex(2 + idx)];
      chart.palaces[idx].da_xian_age = ageStart + '-' + (ageStart + 9);
    }
    // 给星曜带上生年四化标记，方便渲染
    for (var pi = 0; pi < chart.palaces.length; pi++) {
      var stars = chart.palaces[pi].stars;
      for (var si = 0; si < stars.length; si++) {
        if (chart.sihua[stars[si].name]) stars[si].mutagen = chart.sihua[stars[si].name];
      }
    }
    return chart;
  }

  function liunianGanzhi(year) {
    var s = Solar.fromYmdHms(year, 6, 15, 12, 0, 0);
    var e = s.getLunar().getEightChar();
    return e.getYearGan() + e.getYearZhi();
  }

  global.ZiWei = {
    paiPanZiwei: paiPanZiwei,
    liunianGanzhi: liunianGanzhi,
    HEAVENLY_STEMS: HEAVENLY_STEMS, EARTHLY_BRANCHES: EARTHLY_BRANCHES,
    ZW_PALACES: ZW_PALACES, FIVE_ELEMENTS_CLASS: FIVE_ELEMENTS_CLASS, SIHUA: SIHUA
  };
})(window);
