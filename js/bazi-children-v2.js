/* 子女应期算法 V2 —— 仅 ziyingqi.html 使用 */
function renderChildrenV2(r, birthYear) {
  var el = document.getElementById('bz-children-v2');
  if (!el || !r || !birthYear) return;
  
  var dayGan = r.dayGan;
  var isFemale = (r.gender === '女');
  var pillars = r.pillars || [];
  var yun = r.yun || {};
  var daYun = yun.daYun || [];
  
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
    
    // 1. 天干出现子女星
    if (yGan === sonGan) {
      score += 25;
      reasons.push('喜用到');
      childType = 'son';
    } else if (yGan === daughterGan) {
      score += 25;
      reasons.push('喜用到');
      childType = 'daughter';
    }
    
    // 2. 地支藏干有子女星
    var yCang = BZ_CANG[yZhi] || [];
    var hasSonInZhi = yCang.indexOf(sonGan) >= 0;
    var hasDauInZhi = yCang.indexOf(daughterGan) >= 0;
    
    if (hasSonInZhi && !childType) {
      score += 15;
      reasons.push('藏干有根');
      childType = 'son';
    } else if (hasDauInZhi && !childType) {
      score += 15;
      reasons.push('藏干有根');
      childType = 'daughter';
    }
    
    // 3. 与大运干支关系
    var dy = null;
    for (var i = 0; i < daYun.length; i++) {
      if (year >= daYun[i].startYear && year < daYun[i].startYear + 10) {
        dy = daYun[i];
        break;
      }
    }
    
    if (dy) {
      var dyGan = dy.ganZhi[0], dyZhi = dy.ganZhi[1];
      
      if (dyGan === sonGan || dyGan === daughterGan) {
        score += 10;
        reasons.push('大运透子女星');
      }
      
      if (yGan === dyGan && (yGan === sonGan || yGan === daughterGan)) {
        score += 15;
        reasons.push('大运流年伏吟');
      }
      
      var dyCang = BZ_CANG[dyZhi] || [];
      if ((dyCang.indexOf(sonGan) >= 0 || dyCang.indexOf(daughterGan) >= 0) &&
          (yCang.indexOf(sonGan) >= 0 || yCang.indexOf(daughterGan) >= 0)) {
        score += 8;
        reasons.push('年支和合');
      }
    }
    
    // 4. 与子女宫（时支）关系
    var hourZhi = pillars[3] ? pillars[3][1] : '';
    if (hourZhi) {
      var chong = {'子':'午','午':'子','丑':'未','未':'丑','寅':'申','申':'寅',
                   '卯':'酉','酉':'卯','辰':'戌','戌':'辰','巳':'亥','亥':'巳'};
      if (chong[yZhi] === hourZhi) {
        score -= 10;
        reasons.push('年支刑冲');
      }
      
      var he = {'子':'丑','丑':'子','寅':'亥','亥':'寅','卯':'戌','戌':'卯',
                '辰':'酉','酉':'辰','巳':'申','申':'巳','午':'未','未':'午'};
      if (he[yZhi] === hourZhi) {
        score += 8;
        reasons.push('年支和合');
      }
    }
    
    // 5. 刑害
    var xing = {'子':'卯','卯':'子','寅':'巳','巳':'寅','丑':'未','未':'丑','丑':'戌','戌':'丑','未':'戌','戌':'未'};
    if (xing[yZhi] === hourZhi) {
      score -= 5;
      reasons.push('年支刑冲');
    }
    
    // 6. 日主强弱
    var bodyStrength = bzBodyStrength({pillars:pillars,dayGan:dayGan,tenGods:r.tenGods});
    if (bodyStrength.level === '强' || bodyStrength.level === '旺') {
      if (childType && (sonStar === '伤官' || sonStar === '食神')) {
        score += 5;
        reasons.push('身强喜泄');
      }
    }
    
    score = Math.max(0, Math.min(100, score));
    
    if (!childType) {
      var sonCnt = r.tenGods[sonStar] || 0;
      var dauCnt = r.tenGods[daughterStar] || 0;
      if (sonCnt > dauCnt) childType = 'son';
      else if (dauCnt > sonCnt) childType = 'daughter';
    }
    
    if (score >= 40) {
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
  
  yearScores.sort(function(a, b) { return b.score - a.score; });
  var top5 = yearScores.slice(0, 5);
  
  // 生成HTML - 和原算法格式一致
  var html = '<div style="font-size:12px;color:#4A7C59;font-weight:600;margin-bottom:8px">🔮 子女缘深度分析 V2（应期推算）</div>';
  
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
      
      html += '<div style="margin:6px 0;padding:10px;background:' + bgColor + ';border-left:4px solid ' + borderColor + ';border-radius:6px;font-size:11px">';
      html += '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">';
      html += '<span style="font-weight:600;color:#333">' + y.year + '年 ' + y.age + '岁·' + y.gz + ' ' + childIcon + ' ' + childText + '</span>';
      html += '<span style="font-size:14px;font-weight:700;color:' + borderColor + '">' + y.score + '分</span>';
      html += '</div>';
      html += '<div style="color:#666;font-size:10px;line-height:1.5">' + y.reasons.join(' · ') + '</div>';
      html += '</div>';
    }
    
    html += '</div>';
  }
  
  html += '<div style="font-size:9px;color:#aaa;text-align:center;margin-top:8px">V2算法：综合天干透出、地支藏干、大运配合、宫位合冲等多维度评分</div>';
  
  el.innerHTML = html;
  el.style.display = 'block';
}
