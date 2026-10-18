/* 子女应期算法 V3（十维度评分）—— 仅 index.html 使用 */
function renderChildrenV3(r, birthYear) {
  var el = document.getElementById('bz-children-v2');
  if (!el || !r || !birthYear) return;
  
  var dayGan = r.dayGan;
  var isFemale = (r.gender === '女');
  var pillars = r.pillars || [];
  var yun = r.yun || {};
  var daYun = yun.daYun || [];
  var tenGods = r.tenGods || {};
  
  // 子女星定义
  var sonStar = isFemale ? '伤官' : '七杀';
  var daughterStar = isFemale ? '食神' : '正官';
  
  // 获取子女星对应的天干
  function getShiShenGan(dg, ss) {
    for (var i = 0; i < BZ_GAN.length; i++) {
      if (bzShiShen(dg, BZ_GAN[i]) === ss) return BZ_GAN[i];
    }
    return '';
  }
  
  var sonGan = getShiShenGan(dayGan, sonStar);
  var daughterGan = getShiShenGan(dayGan, daughterStar);
  
  // 十二长生表
  var CHANG_SHENG = {
    '甲':{'亥':'长生','子':'沐浴','丑':'冠带','寅':'临官','卯':'帝旺','辰':'衰','巳':'病','午':'死','未':'墓','申':'绝','酉':'胎','戌':'养'},
    '乙':{'午':'长生','巳':'沐浴','辰':'冠带','卯':'临官','寅':'帝旺','丑':'衰','子':'病','亥':'死','戌':'墓','酉':'绝','申':'胎','未':'养'},
    '丙':{'寅':'长生','卯':'沐浴','辰':'冠带','巳':'临官','午':'帝旺','未':'衰','申':'病','酉':'死','戌':'墓','亥':'绝','子':'胎','丑':'养'},
    '丁':{'酉':'长生','申':'沐浴','未':'冠带','午':'临官','巳':'帝旺','辰':'衰','卯':'病','寅':'死','丑':'墓','子':'绝','亥':'胎','戌':'养'},
    '戊':{'寅':'长生','卯':'沐浴','辰':'冠带','巳':'临官','午':'帝旺','未':'衰','申':'病','酉':'死','戌':'墓','亥':'绝','子':'胎','丑':'养'},
    '己':{'酉':'长生','申':'沐浴','未':'冠带','午':'临官','巳':'帝旺','辰':'衰','卯':'病','寅':'死','丑':'墓','子':'绝','亥':'胎','戌':'养'},
    '庚':{'巳':'长生','午':'沐浴','未':'冠带','申':'临官','酉':'帝旺','戌':'衰','亥':'病','子':'死','丑':'墓','寅':'绝','卯':'胎','辰':'养'},
    '辛':{'子':'长生','亥':'沐浴','戌':'冠带','酉':'临官','申':'帝旺','未':'衰','午':'病','巳':'死','辰':'墓','卯':'绝','寅':'胎','丑':'养'},
    '壬':{'申':'长生','酉':'沐浴','戌':'冠带','亥':'临官','子':'帝旺','丑':'衰','寅':'病','卯':'死','辰':'墓','巳':'绝','午':'胎','未':'养'},
    '癸':{'卯':'长生','寅':'沐浴','丑':'冠带','子':'临官','亥':'帝旺','戌':'衰','酉':'病','申':'死','未':'墓','午':'绝','巳':'胎','辰':'养'}
  };
  
  // 空亡表
  var XU_WANG = {
    '甲子':'戌亥','乙丑':'戌亥','丙寅':'戌亥','丁卯':'戌亥','戊辰':'戌亥','己巳':'戌亥',
    '庚午':'戌亥','辛未':'戌亥','壬申':'戌亥','癸酉':'戌亥',
    '甲戌':'申酉','乙亥':'申酉','丙子':'申酉','丁丑':'申酉','戊寅':'申酉','己卯':'申酉',
    '庚辰':'申酉','辛巳':'申酉','壬午':'申酉','癸未':'申酉',
    '甲申':'午未','乙酉':'午未','丙戌':'午未','丁亥':'午未','戊子':'午未','己丑':'午未',
    '庚寅':'午未','辛卯':'午未','壬辰':'午未','癸巳':'午未',
    '甲午':'辰巳','乙未':'辰巳','丙申':'辰巳','丁酉':'辰巳','戊戌':'辰巳','己亥':'辰巳',
    '庚子':'辰巳','辛丑':'辰巳','壬寅':'辰巳','癸卯':'辰巳',
    '甲辰':'寅卯','乙巳':'寅卯','丙午':'寅卯','丁未':'寅卯','戊申':'寅卯','己酉':'寅卯',
    '庚戌':'寅卯','辛亥':'寅卯','壬子':'寅卯','癸丑':'寅卯',
    '甲寅':'子丑','乙卯':'子丑','丙辰':'子丑','丁巳':'子丑','戊午':'子丑','己未':'子丑',
    '庚申':'子丑','辛酉':'子丑','壬戌':'子丑','癸亥':'子丑'
  };
  
  // 神煞表（简化版）
  var SHEN_SHA = {
    '天喜': {'子':'酉','丑':'申','寅':'未','卯':'午','辰':'巳','巳':'辰','午':'卯','未':'寅','申':'丑','酉':'子','戌':'亥','亥':'戌'},
    '红鸾': {'子':'卯','丑':'寅','寅':'丑','卯':'子','辰':'亥','巳':'戌','午':'酉','未':'申','申':'未','酉':'午','戌':'巳','亥':'辰'}
  };
  
  // 获取日主强弱
  var bodyStrength = bzBodyStrength({pillars:pillars, dayGan:dayGan, tenGods:tenGods});
  var isStrong = (bodyStrength.level === '强' || bodyStrength.level === '旺');
  
  // 获取喜用神
  var yongShen = getYongShen(dayGan, pillars, bodyStrength);
  
  // 子女宫（时柱）
  var hourPillar = pillars[3] || '';
  var hourGan = hourPillar[0] || '';
  var hourZhi = hourPillar[1] || '';
  
  // 检查子女宫空亡
  var xuWang = '';
  for (var key in XU_WANG) {
    if (key === pillars[0]) {
      xuWang = XU_WANG[key];
      break;
    }
  }
  var isXuWang = xuWang && (xuWang.indexOf(hourZhi) >= 0);
  
  // 生育窗口
  var startAge = isFemale ? 22 : 25;
  var endAge = isFemale ? 40 : 45;
  var startYear = birthYear + startAge;
  var endYear = birthYear + endAge;
  
  // 计算每年分数
  var yearScores = [];
  
  for (var year = startYear; year <= endYear; year++) {
    var age = year - birthYear;
    var tGan = ['甲','乙','丙','丁','戊','己','庚','辛','壬','癸'];
    var tZhi = ['子','丑','寅','卯','辰','巳','午','未','申','酉','戌','亥'];
    var yGan = tGan[(year - 4) % 10];
    var yZhi = tZhi[(year - 4) % 12];
    
    var score = 50;
    var reasons = [];
    var childType = '';
    
    // ===== 维度1: 子女星透出 =====
    var isSonYear = (yGan === sonGan);
    var isDauYear = (yGan === daughterGan);
    
    if (isSonYear) {
      score += 25;
      reasons.push('流年透子女星');
      childType = 'son';
    } else if (isDauYear) {
      score += 25;
      reasons.push('流年透子女星');
      childType = 'daughter';
    }
    
    // ===== 维度2: 地支藏干有子女星 =====
    var yCang = BZ_CANG[yZhi] || [];
    var hasSonInZhi = yCang.indexOf(sonGan) >= 0;
    var hasDauInZhi = yCang.indexOf(daughterGan) >= 0;
    
    if (hasSonInZhi && !childType) {
      score += 15;
      reasons.push('地支藏子女星');
      childType = 'son';
    } else if (hasDauInZhi && !childType) {
      score += 15;
      reasons.push('地支藏子女星');
      childType = 'daughter';
    }
    
    // ===== 维度3: 大运配合 =====
    var dy = null;
    for (var i = 0; i < daYun.length; i++) {
      if (year >= daYun[i].startYear && year < daYun[i].startYear + 10) {
        dy = daYun[i];
        break;
      }
    }
    
    if (dy) {
      var dyGan = dy.ganZhi[0], dyZhi = dy.ganZhi[1];
      
      // 大运透子女星
      if (dyGan === sonGan || dyGan === daughterGan) {
        score += 10;
        reasons.push('大运透子女星');
      }
      
      // 大运流年伏吟
      if (yGan === dyGan && (yGan === sonGan || yGan === daughterGan)) {
        score += 15;
        reasons.push('岁运并临子女星');
      }
      
      // 大运地支藏子女星
      var dyCang = BZ_CANG[dyZhi] || [];
      if (dyCang.indexOf(sonGan) >= 0 || dyCang.indexOf(daughterGan) >= 0) {
        score += 8;
        reasons.push('大运地支藏子女星');
      }
      
      // 大运生扶子女星
      var dyGanWX = GAN_WX[dyGan];
      var sonGanWX = GAN_WX[sonGan];
      var daughterGanWX = GAN_WX[daughterGan];
      
      if (WX_SHENG[dyGanWX] === sonGanWX || WX_SHENG[dyGanWX] === daughterGanWX) {
        score += 8;
        reasons.push('大运生扶子女星');
      }
    }
    
    // ===== 维度4: 子女宫（时柱）互动 =====
    if (hourZhi) {
      // 六冲
      var chong = {'子':'午','午':'子','丑':'未','未':'丑','寅':'申','申':'寅',
                   '卯':'酉','酉':'卯','辰':'戌','戌':'辰','巳':'亥','亥':'巳'};
      if (chong[yZhi] === hourZhi) {
        score -= 10;
        reasons.push('冲子女宫');
      }
      
      // 六合
      var he = {'子':'丑','丑':'子','寅':'亥','亥':'寅','卯':'戌','戌':'卯',
                '辰':'酉','酉':'辰','巳':'申','申':'巳','午':'未','未':'午'};
      if (he[yZhi] === hourZhi) {
        score += 12;
        reasons.push('合子女宫');
      }
      
      // 三合
      var sanHe = {
        '申子辰': ['申','子','辰'],
        '寅午戌': ['寅','午','戌'],
        '巳酉丑': ['巳','酉','丑'],
        '亥卯未': ['亥','卯','未']
      };
      for (var key in sanHe) {
        if (sanHe[key].indexOf(yZhi) >= 0 && sanHe[key].indexOf(hourZhi) >= 0 && yZhi !== hourZhi) {
          score += 10;
          reasons.push('三合子女宫');
          break;
        }
      }
      
      // 刑害
      var xing = {'子':'卯','卯':'子','寅':'巳','巳':'寅','丑':'未','未':'丑','丑':'戌','戌':'丑','未':'戌','戌':'未'};
      if (xing[yZhi] === hourZhi) {
        score -= 8;
        reasons.push('刑子女宫');
      }
    }
    
    // ===== 维度5: 子女宫空亡 =====
    if (isXuWang) {
      score -= 15;
      reasons.push('子女宫空亡');
    }
    
    // ===== 维度6: 十二长生状态 =====
    var csState = CHANG_SHENG[sonGan] ? CHANG_SHENG[sonGan][yZhi] : '';
    if (!csState && CHANG_SHENG[daughterGan]) {
      csState = CHANG_SHENG[daughterGan][yZhi];
    }
    
    if (csState) {
      if (['长生','沐浴','冠带','临官','帝旺'].indexOf(csState) >= 0) {
        score += 10;
        reasons.push('子女星临' + csState);
      } else if (['衰','病','死','墓','绝'].indexOf(csState) >= 0) {
        score -= 10;
        reasons.push('子女星临' + csState);
      } else if (['胎','养'].indexOf(csState) >= 0) {
        score += 5;
        reasons.push('子女星临' + csState);
      }
    }
    
    // ===== 维度7: 神煞 =====
    var nianZhi = pillars[0][1];
    if (SHEN_SHA['天喜'][nianZhi] === yZhi) {
      score += 8;
      reasons.push('流年逢天喜');
    }
    if (SHEN_SHA['红鸾'][nianZhi] === yZhi) {
      score += 8;
      reasons.push('流年逢红鸾');
    }
    
    // ===== 维度8: 五行流通与调候 =====
    var monthZhi = pillars[1][1];
    var isWinter = ['亥','子','丑'].indexOf(monthZhi) >= 0;
    var isSummer = ['巳','午','未'].indexOf(monthZhi) >= 0;
    var sonWX = GAN_WX[sonGan];
    var dauWX = GAN_WX[daughterGan];
    
    if (isWinter && (sonWX === '火' || sonWX === '土' || dauWX === '火' || dauWX === '土')) {
      score += 8;
      reasons.push('冬生喜火土调候');
    }
    if (isSummer && (sonWX === '水' || sonWX === '金' || dauWX === '水' || dauWX === '金')) {
      score += 8;
      reasons.push('夏生喜水金调候');
    }
    
    // ===== 维度9: 日主强弱与子女星关系 =====
    if (isStrong) {
      if (childType && (sonStar === '伤官' || sonStar === '食神')) {
        score += 5;
        reasons.push('身强喜泄秀');
      }
    } else {
      // 身弱不喜再泄
      if (childType && (sonStar === '伤官' || sonStar === '食神')) {
        score -= 5;
        reasons.push('身弱忌泄');
      }
    }
    
    // ===== 维度10: 子女星是否为喜用 =====
    if (yongShen && yongShen.yongShen) {
      var ys = yongShen.yongShen;
      if (ys === sonGan || ys === daughterGan) {
        score += 10;
        reasons.push('子女星为喜用');
      }
    }
    
    // 分数限制
    score = Math.max(0, Math.min(100, score));
    
    // 确定子女性别
    if (!childType) {
      var sonCnt = tenGods[sonStar] || 0;
      var dauCnt = tenGods[daughterStar] || 0;
      if (sonCnt > dauCnt) childType = 'son';
      else if (dauCnt > sonCnt) childType = 'daughter';
    }
    
    if (score >= 35) {
      yearScores.push({
        year: year,
        age: age,
        gz: yGan + yZhi,
        score: score,
        reasons: reasons,
        childType: childType
      });
    }
  }
  
  // 排序并取前5
  yearScores.sort(function(a, b) { return b.score - a.score; });
  var top5 = yearScores.slice(0, 5);
  
  // 生成HTML
  var html = '<div style="font-size:12px;color:#4A7C59;font-weight:600;margin-bottom:8px">🔮 子女缘深度分析 V3（应期推算）</div>';
  
  if (top5.length === 0) {
    html += '<div style="font-size:11px;color:#888;padding:10px;background:#f5f5f5;border-radius:6px">未找到明显子女应期，建议结合大运流年再观察。</div>';
  } else {
    html += '<div style="font-size:10px;color:#666;margin:4px 0;">子女星：儿子=' + sonStar + '·女儿=' + daughterStar + '</div>';
    html += '<div style="margin:8px 0;">';
    
    for (var i = 0; i < top5.length; i++) {
      var y = top5[i];
      var bgColor = y.score >= 80 ? '#C8E6C9' : (y.score >= 60 ? '#FFF9C4' : '#FFECB3');
      var borderColor = y.score >= 80 ? '#4CAF50' : (y.score >= 60 ? '#FBC02D' : '#FFB300');
      var childIcon = y.childType === 'son' ? '👦' : (y.childType === 'daughter' ? '👧' : '👶');
      var childText = y.childType === 'son' ? '儿子' : (y.childType === 'daughter' ? '女儿' : '子女');
      var levelText = y.score >= 80 ? '极佳' : (y.score >= 60 ? '良好' : '一般');
      
      html += '<div style="margin:6px 0;padding:10px;background:' + bgColor + ';border-left:4px solid ' + borderColor + ';border-radius:6px;font-size:11px">';
      html += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">';
      html += '<span style="font-weight:600;color:#333">' + y.year + '年 ' + y.age + '岁·' + y.gz + ' ' + childIcon + ' ' + childText + '</span>';
      html += '<span style="font-size:14px;font-weight:700;color:' + borderColor + '">' + y.score + '分·' + levelText + '</span>';
      html += '</div>';
      html += '<div style="color:#666;font-size:10px;line-height:1.5">' + y.reasons.join(' · ') + '</div>';
      html += '</div>';
    }
    
    html += '</div>';
  }
  
  html += '<div style="font-size:9px;color:#aaa;text-align:center;margin-top:8px">V3算法：综合十维度评分（子女星/宫位/长生/神煞/调候/大运/流年/喜用等）</div>';
  
  el.innerHTML = html;
  el.style.display = 'block';
}
