

// 初始化时间维度状态（确保在 renderBaziPan 之前定义）

if(typeof window.BZ_TIME_STATE==='undefined'){window.BZ_TIME_STATE={mode:'natal',selectedDaYunIdx:null,selectedLiuNianYear:null,selectedLiuYue:null,selectedLiuRi:null}}

window.BZ_JIE=['立春','惊蛰','清明','立夏','芒种','小暑','立秋','白露','寒露','立冬','大雪','小寒'];

window.BZ_QI=['雨水','春分','谷雨','小满','夏至','大暑','处暑','秋分','霜降','小雪','冬至','大寒'];

function bzYueLabel(i){if(!i)return '';var ii=Math.floor(i);if(ii<1||ii>12)return '';return window.BZ_JIE[ii-1]+'·'+window.BZ_QI[ii-1];}

function renderChildren(r,birthYear){var monthZhi=r.pillars[1][1];var el=document.getElementById('bz-children');if(!el||!r||!birthYear)return;var dayGan=r.dayGan;var isFemale=(r.gender==='女');var stars=isFemale?{daughter:'伤官',son:'食神'}:{daughter:'正官',son:'七杀'};function gzOf(ss){return BZ_GAN.filter(function(g){return bzShiShen(dayGan,g)===ss;});}function zhiBenOf(ss){var a=[];BZ_ZHI.forEach(function(z){var h=BZ_CANG[z]||[];for(var _i=0;_i<h.length;_i++){if(bzShiShen(dayGan,h[_i])===ss)a.push(h[_i]);}});return a;}var dG=gzOf(stars.daughter),sG=gzOf(stars.son),dZ=zhiBenOf(stars.daughter),sZ=zhiBenOf(stars.son);var natal=false;var sunCnt=(r.tenGods['食神']||0);if((r.tenGods[stars.daughter]||0)>0||(r.tenGods[stars.son]||0)>0)natal=true;if(r.pillars){r.pillars.forEach(function(p){var h=BZ_CANG[p[1]]||[];h.forEach(function(c){var ss=bzShiShen(dayGan,c);if(ss===stars.daughter||ss===stars.son)natal=true;if(ss==='食神')sunCnt++;});});}function detectGeMing(){

  var tgS=0,zhS=0,tgY=0,zhY=0,tgF=0,zhF=0;

  if(r.pillars){r.pillars.forEach(function(p){

    var sg=bzShiShen(dayGan,p[0]);

    if(sg==='伤官')tgS++;if(sg==='枭神')tgY++;if(sg==='食神')tgF++;

    (BZ_CANG[p[1]]||[]).forEach(function(cc){var sz=bzShiShen(dayGan,cc);if(sz==='伤官')zhS++;if(sz==='枭神')zhY++;if(sz==='食神')zhF++;});

  });}

  var mZhi=BZ_WX[monthZhi];

  var isStrongShang=(tgS>=2)||(tgS===1&&zhS>=1)||((mZhi==='火'&&(dayGan==='丙'||dayGan==='丁'))||(mZhi==='木'&&(dayGan==='甲'||dayGan==='乙'))||(mZhi==='土'&&(dayGan==='戊'||dayGan==='己'))||(mZhi==='金'&&(dayGan==='庚'||dayGan==='辛'))||(mZhi==='水'&&(dayGan==='壬'||dayGan==='癸')));

  return{shang:isStrongShang?1:0,yin:(tgY>=2||(tgY===1&&zhY>=1))?1:0,shi:(tgF>=2||(tgF===1&&zhF>=1))?1:0};

}

var geM=detectGeMing();var dauCnt=0,sonCnt=0;if(r.pillars){r.pillars.forEach(function(p){var gss=bzShiShen(dayGan,p[0]);if(gss===stars.daughter)dauCnt++;if(gss===stars.son)sonCnt++;var h=BZ_CANG[p[1]]||[];h.forEach(function(cc){var ss=bzShiShen(dayGan,cc);if(ss===stars.daughter)dauCnt++;if(ss===stars.son)sonCnt++;});});}var st=bzBodyStrength(r);var yong=bzYongShen(r,st);var cs={daughter:dG,son:sG,dZ:dZ,sZ:sZ};var dyHits=[];if(r.yun&&r.yun.daYun){r.yun.daYun.forEach(function(d){var gz=d.ganZhi;var g=gz[0],z=gz[1];var zb=(BZ_CANG[z]||[])[0]||'';var allZhi=(BZ_CANG[z]||[]);var ganHitD=dG.indexOf(g)>=0;var ganHitS=sG.indexOf(g)>=0;var zhiHitD=allZhi.some(function(h){return dZ.indexOf(h)>=0;});var zhiHitS=allZhi.some(function(h){return sZ.indexOf(h)>=0;});var isD=ganHitD||(zhiHitD&&!ganHitS);var isS=ganHitS||(zhiHitS&&!ganHitD);if(isD||isS)dyHits.push({gz:gz,sy:d.startYear,ey:d.startYear+9,age:d.startAge,type:isD?'daughter':'son'});});}var arr=[];var a0=isFemale?22:25,a1=isFemale?40:45;for(var age=a0;age<=a1;age++){var yy=birthYear+age;var gz=bzYearGZ(yy);var c=classifyYear(gz,r,st,yong,cs);if(!c)continue;if(c.cat==='弱')continue;var ganHitD=dG.indexOf(gz[0])>=0;var ganHitS=sG.indexOf(gz[0])>=0;var allZhi2=(BZ_CANG[gz[1]]||[]);var zhiHitD=allZhi2.some(function(h){return dZ.indexOf(h)>=0;});var zhiHitS=allZhi2.some(function(h){return sZ.indexOf(h)>=0;});var isD=ganHitD||(zhiHitD&&!ganHitS);var isS=ganHitS||(zhiHitS&&!ganHitD);var type=isD?'daughter':'son';var gmMod=0;if(isFemale){if(geM.shang&&type==='son')gmMod=12;else if(geM.yin&&type==='daughter')gmMod=-15;else if(geM.shi&&type==='daughter')gmMod=10;}else{if(geM.shang&&type==='daughter')gmMod=12;else if(geM.yin&&type==='son')gmMod=-10;else if(geM.shi&&type==='son')gmMod=10;}var gb=(type==='son'?(sonCnt-1)*5:(dauCnt-1)*5)+(sonCnt>0&&dauCnt>0?3:0);var pb=Math.max(8,Math.min(97,c.prob+gb+gmMod));arr.push({year:yy,age:age,gz:gz,type:type,cat:c.cat,nianRel:c.nianRel,ganRel:c.ganRel,prob:pb,gBias:gb,geom:gmMod});}var html='';html+='<div style="font-size:12px;color:#666;margin-bottom:8px">'+(isFemale?'女命':'男命')+'：日主强弱=<b>'+st.level+'</b>（喜用神：'+yong.xi.join('、')+'）｜女儿星=<b>'+stars.daughter+'</b>，儿子星=<b>'+stars.son+'</b><br>原局子女星：'+(natal?'<b style="color:#2e7d32">有</b>，此生必有子女':'<span style="color:#c62828">弱/无</span>，须借大运流年引动')+(sunCnt>0?'（食神'+sunCnt+'个为孙星，易有孙辈）':'')+'</div>';if(dyHits.length>0){var dyShow=dyHits.filter(function(h){return h.age+9>=a0&&h.age<=a1;});if(dyShow.length>0){html+='<div style="font-size:12px;color:#8B4513;font-weight:600;margin:8px 0 4px">大运应期（'+a0+'–'+a1+'岁窗口）</div>';dyShow.forEach(function(h){var dz=h.gz[1];var oz=[r.pillars[0][1],r.pillars[1][1],r.pillars[2][1],r.pillars[3][1]];var dr=diRelation(dz,oz);var tag=dr>0?'<span style="color:#2e7d32">（地支和合·利）</span>':(dr<0?'<span style="color:#c62828">（地支刑冲·慎）</span>':'');html+='<div style="font-size:11px;color:#666;padding:3px 0;border-bottom:1px solid #f0f0f0">'+h.gz+'大运（'+h.sy+'–'+h.ey+'年，'+h.age+'岁起）：易生'+(h.type==='daughter'?'女儿':'儿子')+tag+'</div>';});}}function renderYearList(arr,title,col,bg,bd){if(!arr.length)return'';var s='<div style="font-size:12px;color:#8B4513;font-weight:600;margin:8px 0 4px">'+title+'</div>';s+='<div style="display:flex;flex-wrap:wrap;gap:4px">';arr.forEach(function(h){var lab=h.type==='daughter'?'女':'子';s+='<div style="background:'+bg+';border:1px solid '+bd+';border-radius:6px;padding:3px 6px;font-size:10px;color:'+col+';text-align:center">'+h.year+'<br>'+h.age+'岁·'+h.gz+'·'+lab+'</div>';});s+='</div>';return s;}if(arr.length>0){html+=renderProbRank(arr,a0,a1,sonCnt>0&&dauCnt>0);}else{html+='<div style="font-size:11px;color:#888;margin-top:8px">'+a0+'–'+a1+'岁窗口内无明确子女星应期（可结合大运或放宽年龄）</div>';}el.innerHTML=html;}

// 人元司令查表
var REN_YUAN_SILING = {
  '寅': [[7, '戊土'], [14, '丙火'], [30, '甲木']],
  '卯': [[10, '甲木'], [30, '乙木']],
  '辰': [[9, '乙木'], [18, '癸水'], [30, '戊土']],
  '巳': [[9, '戊土'], [15, '庚金'], [30, '丙火']],
  '午': [[10, '丙火'], [19, '己土'], [30, '丁火']],
  '未': [[9, '丁火'], [18, '乙木'], [30, '己土']],
  '申': [[7, '己土'], [16, '戊土'], [26, '壬水'], [30, '庚金']],
  '酉': [[10, '庚金'], [30, '辛金']],
  '戌': [[9, '辛金'], [18, '丁火'], [30, '戊土']],
  '亥': [[8, '戊土'], [18, '甲木'], [30, '壬水']],
  '子': [[10, '壬水'], [30, '癸水']],
  '丑': [[9, '癸水'], [18, '辛金'], [30, '己土']],
};

function getRenYuanSiLing(yueZhi, daysAfterJie) {
  var arr = REN_YUAN_SILING[yueZhi] || [];
  for (var i = 0; i < arr.length; i++) {
    if (daysAfterJie <= arr[i][0]) return arr[i][1];
  }
  return arr.length ? arr[arr.length - 1][1] : '';
}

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





function startBazi(){

  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));

  document.getElementById('p-bazi').classList.add('active');

  renderBaziHistory();

}

const BZ_GAN=['甲','乙','丙','丁','戊','己','庚','辛','壬','癸'];

const BZ_ZHI=['子','丑','寅','卯','辰','巳','午','未','申','酉','戌','亥'];

const BZ_WX={甲:'木',乙:'木',丙:'火',丁:'火',戊:'土',己:'土',庚:'金',辛:'金',壬:'水',癸:'水',子:'水',丑:'土',寅:'木',卯:'木',辰:'土',巳:'火',午:'火',未:'土',申:'金',酉:'金',戌:'土',亥:'水'};

const BZ_CANG={子:['癸'],丑:['己','癸','辛'],寅:['甲','丙','戊'],卯:['乙'],辰:['戊','乙','癸'],巳:['丙','庚','戊'],午:['丁','己'],未:['己','丁','乙'],申:['庚','壬','戊'],酉:['辛'],戌:['戊','辛','丁'],亥:['壬','甲']};



var BZ_X_SHENG={木:'火',火:'土',土:'金',金:'水',水:'木'};

var BZ_X_KE={木:'土',土:'水',水:'火',火:'金',金:'木'};

var BZ_X_SHENG_INV={火:'木',土:'火',金:'土',水:'金',木:'水'};

var BZ_X_KE_INV={土:'木',水:'土',火:'水',金:'火',木:'金'};

function bzBodyStrength(r){

  var dg=r.dayGan; var dw=BZ_WX[dg];

  var M=r.pillars[1]; var mz=M[1]; var mw=BZ_WX[mz];

  var ling;

  if(mw===dw) ling=3;

  else if(BZ_X_SHENG_INV[mw]===dw) ling=2;

  else if(BZ_X_SHENG_INV[dw]===mw) ling=0;

  else if(BZ_X_KE[mw]===dw) ling=-1;

  else if(BZ_X_KE[dw]===mw) ling=-1;

  else ling=0;

  var shi=(r.tenGods['比肩']||0)+(r.tenGods['劫财']||0)+(r.tenGods['正印']||0)+(r.tenGods['偏印']||0);

  var di=0;

  r.pillars.forEach(function(p){

    var h=BZ_CANG[p[1]]||[]; var zhiWX=BZ_WX[p[1]]; var yinWX=BZ_X_SHENG_INV[dw];

    if(h[0]&&BZ_WX[h[0]]===dw) di+=1.5;

    if(h[0]&&BZ_WX[h[0]]===yinWX) di+=1;

    if(h[1]&&BZ_WX[h[1]]===dw) di+=0.8;

    if(h[1]&&BZ_WX[h[1]]===yinWX) di+=0.5;

    if(h[2]&&BZ_WX[h[2]]===dw) di+=0.4;

    if(h[2]&&BZ_WX[h[2]]===yinWX) di+=0.2;

    if(zhiWX===dw) di+=0.5;

    if(zhiWX===yinWX) di+=0.3;

  });

  var score=ling+shi+di;

  var level=score>=6?'强':'弱';

  return {level:level,score:Math.round(score*10)/10,ling:ling,shi:shi,di:Math.round(di*10)/10};

}

function bzYongShen(r,st){

  var dg=r.dayGan; var dw=BZ_WX[dg];

  var xi=[],ji=[];

  if(st.level==='强'){

    xi.push(BZ_X_KE[dw]); xi.push(BZ_X_SHENG[dw]); xi.push(BZ_X_KE_INV[dw]);

    ji.push(BZ_X_SHENG_INV[dw]); ji.push(dw);

  } else {

    xi.push(BZ_X_SHENG_INV[dw]); xi.push(dw);

    ji.push(BZ_X_KE[dw]); ji.push(BZ_X_SHENG[dw]); ji.push(BZ_X_KE_INV[dw]);

  }

  return {xi:xi,ji:ji};

}

function yearInfluence(gz,yong){

  var g=gz[0],z=gz[1]; var gw=BZ_WX[g],zw=BZ_WX[z];

  var s=0;

  if(yong.xi.indexOf(gw)>=0)s+=1; if(yong.ji.indexOf(gw)>=0)s-=1;

  if(yong.xi.indexOf(zw)>=0)s+=0.5; if(yong.ji.indexOf(zw)>=0)s-=0.5;

  return s;

}



var LIU_HE={子:'丑',丑:'子',寅:'亥',亥:'寅',卯:'戌',戌:'卯',辰:'酉',酉:'辰',巳:'申',申:'巳',午:'未',未:'午'};

var LIU_CHONG={子:'午',午:'子',丑:'未',未:'丑',寅:'申',申:'寅',卯:'酉',酉:'卯',辰:'戌',戌:'辰',巳:'亥',亥:'巳'};

var LIU_HAI={子:'未',未:'子',丑:'午',午:'丑',寅:'巳',巳:'寅',卯:'辰',辰:'卯',申:'亥',亥:'申',酉:'戌',戌:'酉'};

var SAN_HE=[['申','子','辰'],['亥','卯','未'],['寅','午','戌'],['巳','酉','丑']];

function sameSanHe(a,b){if(a===b)return false;return SAN_HE.some(function(g){return g.indexOf(a)>=0&&g.indexOf(b)>=0;});}

function isXing(a,b){if(a===b)return false;var g=[['寅','巳','申'],['丑','戌','未'],['子','卯']];return g.some(function(x){return x.indexOf(a)>=0&&x.indexOf(b)>=0;});}

function diRelation(z,origZhi){

  var he=false,san=false,chong=false,xing=false,hai=false,ke=false;

  origZhi;origZhi.forEach(function(pz){if(pz===z)return;

    if(LIU_HE[z]===pz) he=true;

    if(sameSanHe(z,pz)) san=true;

    if(LIU_CHONG[z]===pz) chong=true;

    if(isXing(z,pz)) xing=true;

    if(LIU_HAI[z]===pz) hai=true;

    if(BZ_X_KE[BZ_WX[z]]===BZ_WX[pz]||BZ_X_KE[BZ_WX[pz]]===BZ_WX[z]) ke=true;

  });

  var rel=0; if(he||san) rel+=1; if(chong||xing||hai||ke) rel-=1; return rel;

}



var WG={甲:'木',乙:'木',丙:'火',丁:'火',戊:'土',己:'土',庚:'金',辛:'金',壬:'水',癸:'水'};

var HE_GAN={甲:'己',己:'甲',乙:'庚',庚:'乙',丙:'辛',辛:'丙',丁:'壬',壬:'丁',戊:'癸',癸:'戊'};

function shengG(a,b){var m={木:'火',火:'土',土:'金',金:'水',水:'木'};return m[WG[a]]===WG[b];}

function ganRel(g,d){

  if(g===d)return 'neutral';

  if(WG[g]===WG[d])return 'neutral';

  if(HE_GAN[g]===d)return 'he';

  if(shengG(g,d)||shengG(d,g))return 'sheng';

  return 'ke';

}

function renderProbRank(arr,a0,a1,both){

  arr.sort(function(x,y){return y.prob-x.prob;});

  var s='<div style="font-size:12px;color:#8B4513;font-weight:600;margin:8px 0 4px">子女出生概率排行（'+a0+'–'+a1+'岁·指数越高越易）'+(both?' 儿女双全·龙凤呈祥':'')+'</div>';

  s+='<div style="display:flex;flex-direction:column;gap:4px">';

  arr.forEach(function(h){

    var col=h.prob>=75?'#1b5e20':(h.prob>=50?'#ef6c00':'#c62828');

    var bg=h.prob>=75?'#e8f5e9':(h.prob>=50?'#fff3e0':'#fce4ec');

    var bd=h.prob>=75?'#c8e6c9':(h.prob>=50?'#ffe0b2':'#f8bbd0');

    var lab=h.type==='daughter'?'女':'子';

    var tags=[];tags.push(h.cat==='佳'?'喜用到位':'条件一般');if(h.gBias>3)tags.push('原局'+(h.type==='son'?'子':'女')+'星旺');if(h.geom&&h.geom>0)tags.push(h.type==='daughter'?'食神格旺女':'伤官格旺子');else if(h.geom&&h.geom<0)tags.push(h.type==='daughter'?'枭神夺食伤女':'枭神印格伤子');

    if(h.nianRel==='he')tags.push('年支和合');else if(h.nianRel==='chong')tags.push('年支刑冲');

    if(h.ganRel==='he')tags.push('天干五合');else if(h.ganRel==='sheng')tags.push('天干相生');else if(h.ganRel==='ke')tags.push('天干相克');

    s+='<div style="background:'+bg+';border:1px solid '+bd+';border-radius:6px;padding:4px 6px;display:flex;align-items:center;gap:8px">';

    s+='<div style="font-size:13px;font-weight:700;color:'+col+';min-width:30px;text-align:center">'+h.prob+'</div>';

    s+='<div style="flex:1;font-size:11px;color:#333">'+h.year+' '+h.age+'岁·'+h.gz+'·'+lab+' <span style="font-size:10px;color:#888">'+tags.join(' / ')+'</span></div>';

    s+='</div>';

  });

  s+='</div>';

  return s;

}

function classifyYear(gz,r,st,yong,cs){

  var g=gz[0],z=gz[1],zb=(BZ_CANG[z]||[])[0]||'';

  var isD=cs.daughter.indexOf(g)>=0||cs.dZ.indexOf(zb)>=0;

  var isS=cs.son.indexOf(g)>=0||cs.sZ.indexOf(zb)>=0;

  if(!(isD||isS)) return null;

  var infl=yearInfluence(gz,yong);

  var origZhi=[r.pillars[0][1],r.pillars[1][1],r.pillars[2][1],r.pillars[3][1]];

  var diRel=diRelation(z,origZhi);

  var score=1+infl+diRel;

  var cat = score>=1.5?'佳':(score>=0.5?'平':'弱');

  var nz=r.pillars[0][1];

  var nrel='ping';

  if(z!==nz){

    if(LIU_HE[z]===nz||sameSanHe(z,nz)) nrel='he';

    else if(LIU_CHONG[z]===nz||isXing(z,nz)||LIU_HAI[z]===nz||BZ_X_KE[BZ_WX[z]]===BZ_WX[nz]||BZ_X_KE[BZ_WX[nz]]===BZ_WX[z]) nrel='chong';

  }

  var dg=r.dayGan||(r.pillars&&r.pillars[2]&&r.pillars[2][0]);

  var grel=ganRel(g,dg);

  var s=45;

  if(cat==='佳')s+=22; else if(cat==='平')s+=6;

  if(nrel==='he')s+=16; else if(nrel==='chong')s-=16;

  if(grel==='he'||grel==='sheng')s+=11; else if(grel==='ke')s-=11;

  var prob=Math.max(8,Math.min(97,s));

  return {cat:cat,score:Math.round(score*10)/10,nianRel:nrel,ganRel:grel,prob:prob};

}

const BZ_SHENG=['长生','沐浴','冠带','临官','帝旺','衰','病','死','墓','绝','胎','养'];

const BZ_KONG={甲子:'戌亥',甲戌:'申酉',甲申:'午未',甲午:'辰巳',甲辰:'寅卯',甲寅:'子丑'};



function bzYearGZ(y){return BZ_GAN[(y-4)%10<0?(y-4)%10+10:(y-4)%10]+BZ_ZHI[(y-4)%12<0?(y-4)%12+12:(y-4)%12];}

function bzGetKong(riZhu){const g=riZhu[0];const xunShou=BZ_GAN.indexOf(g)%2===0?g+'子':'乙丑';return BZ_KONG[xunShou]||'--';}

function bzSheng12(gan,zhi){var CS={甲:'亥',乙:'午',丙:'寅',丁:'酉',戊:'寅',己:'酉',庚:'巳',辛:'子',壬:'申',癸:'卯'};var cs=CS[gan];if(!cs)return'--';var seq=['亥','子','丑','寅','卯','辰','巳','午','未','申','酉','戌'];var ci=seq.indexOf(cs);var zi=seq.indexOf(zhi);if(ci<0||zi<0)return'--';var yang=['甲','丙','戊','庚','壬'].indexOf(gan)>-1;var pos=yang?(zi-ci+12)%12:(ci-zi+12)%12;return BZ_SHENG[pos];}

function bzZiZuo(z){const m={'子':'子水','丑':'丑土','寅':'寅木','卯':'卯木','辰':'辰土','巳':'巳火','午':'午火','未':'未土','申':'申金','酉':'酉金','戌':'戌土','亥':'亥水'};return m[z]||'—';}

function bzKongWangByRi(rg,rz){const m={'子':'戌亥','丑':'戌亥','寅':'申酉','卯':'申酉','辰':'午未','巳':'午未','午':'辰巳','未':'辰巳','申':'寅卯','酉':'寅卯','戌':'子丑','亥':'子丑'};return m[rz]||'—';}

function bzKongWangByZhu(g,z){const gi=BZ_GAN.indexOf(g),zi=BZ_ZHI.indexOf(z);if(gi<0||zi<0)return'—';const zs=(zi-gi+12)%12;return BZ_ZHI[(zs+10)%12]+BZ_ZHI[(zs+11)%12];}

var BZ_LIUQIN_MODE=0;var BZ_PILLARS=null;var BZ_DY_GZ=null;var BZ_LN_GZ=null;var BZ_RI_GAN='';var BZ_GENDER=1;var BZ_MODE_LABELS=['十神','六亲','脏腑'];function bzToggleLiuQin(){BZ_LIUQIN_MODE=(BZ_LIUQIN_MODE+1)%3;var btn=document.getElementById('bz-liuqin-btn');if(btn)btn.textContent=BZ_MODE_LABELS[BZ_LIUQIN_MODE];runBazi&&runBazi()}function bzLiuQin(gan){var ss=bzShiShen(BZ_RI_GAN,gan);var tbl={1:{比肩:'兄弟',劫财:'姐妹',食神:'孙子',伤官:'孙女',正财:'妻',偏财:'父亲',正官:'女儿',七杀:'儿子',正印:'母亲',偏印:'继母'},0:{比肩:'姐妹',劫财:'兄弟',食神:'女儿',伤官:'儿子',正财:'父亲',偏财:'婆婆',正官:'丈夫',七杀:'情人',正印:'母亲',偏印:'继母'}};var m=tbl[BZ_GENDER]||tbl[1];if(BZ_LIUQIN_MODE===2){var zf={甲:'胆',乙:'肝',丙:'小肠',丁:'心',戊:'胃',己:'脾',庚:'大肠',辛:'肺',壬:'膀胱',癸:'肾'};return zf[gan]||ss}return BZ_LIUQIN_MODE===1?m[ss]||ss:ss}function bzShiShen(riGan,gan){if(riGan===gan)return'比肩';const riWX=BZ_WX[riGan],gWX=BZ_WX[gan];const yang=['甲','丙','戊','庚','壬'];const riYang=yang.includes(riGan),gYang=yang.includes(gan);const same=(riYang===gYang);if(riWX===gWX)return same?'比肩':'劫财';const sheng={木:'火',火:'土',土:'金',金:'水',水:'木'};const ke={木:'土',土:'水',水:'火',火:'金',金:'木'};if(sheng[riWX]===gWX)return same?'食神':'伤官';if(ke[riWX]===gWX)return same?'偏财':'正财';if(ke[gWX]===riWX)return same?'七杀':'正官';if(sheng[gWX]===riWX)return same?'偏印':'正印';return'';}

function bzNayin(gz){const t={'甲子':'海中金','乙丑':'海中金','丙寅':'炉中火','丁卯':'炉中火','戊辰':'大林木','己巳':'大林木','庚午':'路旁土','辛未':'路旁土','壬申':'剑锋金','癸酉':'剑锋金','甲戌':'山头火','乙亥':'山头火','丙子':'涧下水','丁丑':'涧下水','戊寅':'城头土','己卯':'城头土','庚辰':'白蜡金','辛巳':'白蜡金','壬午':'杨柳木','癸未':'杨柳木','甲申':'泉中水','乙酉':'泉中水','丙戌':'屋上土','丁亥':'屋上土','戊子':'霹雳火','己丑':'霹雳火','庚寅':'松柏木','辛卯':'松柏木','壬辰':'长流水','癸巳':'长流水','甲午':'沙中金','乙未':'沙中金','丙申':'山下火','丁酉':'山下火','戊戌':'平地木','己亥':'平地木','庚子':'壁上土','辛丑':'壁上土','壬寅':'金箔金','癸卯':'金箔金','甲辰':'佛灯火','乙巳':'佛灯火','丙午':'天河水','丁未':'天河水','戊申':'大驿土','己酉':'大驿土','庚戌':'钗钏金','辛亥':'钗钏金','壬子':'桑柘木','癸丑':'桑柘木','甲寅':'大溪水','乙卯':'大溪水','丙辰':'沙中土','丁巳':'沙中土','戊午':'天上火','己未':'天上火','庚申':'石榴木','辛酉':'石榴木','壬戌':'大海水','癸亥':'大海水'};return t[gz]||'';}

// 中国主要城市经度（真太阳时校正用），格式: 城市名→经度

const BZ_CITIES={'北京':116.4,'上海':121.5,'天津':117.2,'重庆':106.5,'哈尔滨':126.6,'长春':125.3,'沈阳':123.4,'石家庄':114.5,'太原':112.5,'呼和浩特':111.7,'济南':117.0,'郑州':113.6,'西安':108.9,'兰州':103.8,'西宁':101.8,'乌鲁木齐':87.6,'银川':106.3,'成都':104.1,'昆明':102.7,'贵阳':106.7,'拉萨':91.1,'南宁':108.3,'广州':113.3,'长沙':113.0,'武汉':114.3,'南昌':115.9,'南京':118.8,'杭州':120.2,'福州':119.3,'厦门':118.1,'海口':110.3,'台北':121.5,'香港':114.1,'澳门':113.5,'保定':115.5,'苏州':120.6,'大连':121.6,'青岛':120.4,'宁波':121.5,'深圳':114.1,'佛山':113.1,'沈阳':123.4};

function bzTrueSolarOffset(city){if(!city)return 0;var lon=BZ_CITIES[city];if(!lon)return 0;return Math.round((lon-120)*4);}// 返回分钟（正值=当地比北京慢，需加；负值=比北京快）

function toggleCal(){}

function getBaziDateTime(){var name=document.getElementById('bz-name').value.trim();var h=+document.getElementById('bz-h').value,miv=+document.getElementById('bz-mi').value;if(!(h>=0)){return{err:'请填写时'};}var yv=+document.getElementById('bz-y').value,mv=+document.getElementById('bz-m').value,dv=+document.getElementById('bz-d').value;if(!(yv&&mv&&dv)){return{err:'请把阳历年月日填完整'};}return{dt:new Date(yv,mv-1,dv,h,miv,0),name:name};}

// ========== 档案存储：电脑端走 Flask API，手机端走 localStorage ==========

var BZ_USE_API = (location.hostname === 'localhost' || location.hostname === '127.0.0.1');

var BZ_API_BASE = 'http://localhost:8081/api';

var BZ_LS_KEY = 'bazi_records_v1';



// 内部：读 localStorage 档案列表（带去重+上限10条）

function _lsReadAll(){

  try{ var arr = JSON.parse(localStorage.getItem(BZ_LS_KEY) || '[]'); return Array.isArray(arr)?arr:[]; }

  catch(e){ return []; }

}

function _lsWriteAll(arr){

  try{ localStorage.setItem(BZ_LS_KEY, JSON.stringify(arr)); return true; }

  catch(e){ console.error('[Archive] localStorage write failed:', e); return false; }

}

// 去重：同名+同生辰（年/月/日/时/分/历法/性别）覆盖旧的

function _lsUpsert(rec){

  var arr = _lsReadAll();

  var sig = (rec.name||'')+'|'+(rec.y||'')+'|'+(rec.m||'')+'|'+(rec.d||'')+'|'+(rec.h||'')+'|'+(rec.mi||'')+'|'+(rec.g||'');

  var idx = arr.findIndex(function(r){ return ((r.name||'')+'|'+(r.y||'')+'|'+(r.m||'')+'|'+(r.d||'')+'|'+(r.h||'')+'|'+(r.mi||'')+'|'+(r.g||'')) === sig; });

  rec.id = rec.id || ('ls_'+Date.now()+'_'+Math.random().toString(36).slice(2,7));

  rec.saved_at = rec.saved_at || Date.now();

  if(idx >= 0){ arr[idx] = rec; } else { arr.unshift(rec); }

  if(arr.length > 10){ arr = arr.slice(0,10); }

  _lsWriteAll(arr);

  return rec.id;

}

function _lsDelete(id){

  var arr = _lsReadAll().filter(function(r){ return r.id !== id; });

  _lsWriteAll(arr);

  return true;

}

function _lsGet(id){

  return _lsReadAll().find(function(r){ return r.id === id; }) || null;

}

function _lsClear(){ _lsWriteAll([]); }



function bzStorageMsg(text, color) {

  var el = document.getElementById("bz-storage-msg");

  if (el) { el.textContent = text; el.style.color = color || "#666"; }

}

function bzSaveNow() {

  try {

    if (typeof window.BZ_LAST_RESULT === "undefined" || typeof window.BZ_LAST_EIGHTCHAR === "undefined") {

      bzStorageMsg("请先点“排盘”看一次结果", "#c62828"); return;

    }

    saveBaziRecordAuto();

    bzStorageMsg("✓ 已保存到本地档案", "#2e7d32");

  } catch (ex) {

    bzStorageMsg("✗ 存档失败: " + ex.message, "#c62828");

    console.error("bzSaveNow:", ex);

  }

}

// 导出：电脑端走 API 保存到磁盘；手机端下载 JSON 文件

function bzExportAll() {

  try {

    if(BZ_USE_API){

      fetch(BZ_API_BASE + '/export-all', { method:'POST', headers:{'Content-Type':'application/json'} })

        .then(function(r){return r.json()})

        .then(function(data){

          if(data.success){

            alert("✓ 已导出 " + data.count + " 条档案\n\n文件位置:\n" + data.export_path + "\n\n文件名: " + data.filename);

            bzStorageMsg("✓ 已导出 " + data.count + " 条到: " + data.export_path, "#2e7d32");

          } else {

            bzStorageMsg("✗ 导出失败: " + data.error, "#c62828");

          }

        })

        .catch(function(e){ bzStorageMsg("✗ 导出失败: " + e.message, "#c62828"); });

    } else {

      var arr = _lsReadAll();

      if(arr.length === 0){ bzStorageMsg("⚠ 当前无存档可导出", "#c62828"); return; }

      var json = JSON.stringify({records: arr, exported_at: Date.now()}, null, 2);

      // PWA 内优先弹全屏模态框（可复制/可下载），避免手机 PWA a.download 体验差

      // PWA 全屏模式不支持 window.open，改用 navigator.share（iOS/Android 原生分享面板含"存储到文件"），不支持时弹模态框兜底

      var done = false;

      function _finish(msg, color){

        if(done) return; done = true;

        bzStorageMsg(msg, color || '#2e7d32');

      }

      if(navigator.share && navigator.canShare){

        try{

          var file = new File([json], 'bazi-records.json', {type:'application/json'});

          if(navigator.canShare({files:[file]})){

            navigator.share({

              title: '八字排盘档案',

              text: '档案 JSON 内容（'+arr.length+' 条）',

              files: [file]

            }).then(function(){

              _finish('✓ 已调起原生分享（含微信/邮件/存储到文件）', '#2e7d32');

            }).catch(function(e){

              if(e.name==='AbortError'){ _finish('已取消分享', '#888'); }

              else { fallback(); }

            });

          } else { fallback(); }

        } catch(e){ fallback(); }

      } else { fallback(); }

      function fallback(){

        // 不支持文件分享（桌面浏览器或旧 PWA）：用模态框显示全文，可长按复制

        _showExportModal(json, arr.length);

        _finish('✓ 弹出文本框（可长按复制全部内容）', '#2e7d32');

      }

    }

  } catch (ex) {

    bzStorageMsg("✗ 导出失败: " + ex.message, "#c62828");

  }

}

// 导入：电脑端走 API（覆盖/合并）；手机端走 localStorage

// 从粘贴文本导入 JSON（备用入口，避免 PWA 文件选择器难用）

function bzImportFromText(){

  var raw = window.prompt('请粘贴导出的 JSON 文本（全部内容，从 { 到 }）');

  if(!raw) return;

  try{

    var data = JSON.parse(raw);

    if(!data || !Array.isArray(data.records)){

      bzStorageMsg('✗ 文件格式不对: 缺少 records 数组', '#c62828'); return;

    }

    var mode = window.confirm('要以哪种方式导入?\n\n点确定 = 覆盖现有存档\n点取消 = 合并到现有存档末尾');

    if(BZ_USE_API){

      if(mode){

        fetch(BZ_API_BASE + '/archives').then(function(r){return r.json()}).then(function(d){

          (d.archives||[]).forEach(function(item){ fetch(BZ_API_BASE + '/archive/'+item.id,{method:'DELETE'}); });

          doImportApi(data.records);

        });

      } else { doImportApi(data.records); }

    } else {

      if(mode){ _lsClear(); }

      var imported=0, failed=0;

      data.records.forEach(function(rec){

        try{ _lsUpsert(rec); imported++; } catch(e){ failed++; }

      });

      bzStorageMsg('✓ 导入完成: 成功'+imported+' 条'+(failed>0?'，失败'+failed+'条':''), '#2e7d32');

      renderBaziHistory();

    }

  }catch(ex){

    bzStorageMsg('✗ 解析失败: '+ex.message, '#c62828');

  }

}

function bzImportFromFile(ev) {

  try {

    var file = ev.target.files && ev.target.files[0];

    if (!file) return;

    var reader = new FileReader();

    reader.onload = function() {

      try {

        var data = JSON.parse(reader.result);

        if (!data || !Array.isArray(data.records)) {

          bzStorageMsg("✗ 文件格式不对: 缺少 records 数组", "#c62828"); return;

        }

        var mode = window.confirm("要以哪种方式导入?\n\n点确定 = 覆盖现有存档\n点取消 = 合并到现有存档末尾");

        if(BZ_USE_API){

          if(mode){

            fetch(BZ_API_BASE + '/archives').then(function(r){return r.json()}).then(function(d){

              (d.archives||[]).forEach(function(item){ fetch(BZ_API_BASE + '/archive/'+item.id,{method:'DELETE'}); });

              doImportApi(data.records);

            });

          } else {

            doImportApi(data.records);

          }

        } else {

          if(mode){ _lsClear(); }

          var imported=0, failed=0;

          data.records.forEach(function(rec){

            try{ _lsUpsert(rec); imported++; } catch(e){ failed++; }

          });

          bzStorageMsg("✓ 导入完成: 成功"+imported+" 条"+(failed>0?"，失败"+failed+"条":""), "#2e7d32");

          renderBaziHistory();

        }

      } catch (ex) {

        bzStorageMsg("✗ 解析失败: " + ex.message, "#c62828");

      }

    };

    reader.readAsText(file, "utf-8");

    ev.target.value = "";

  } catch (ex) {

    bzStorageMsg("✗ 读取文件失败: " + ex.message, "#c62828");

  }

}

function doImportApi(records){

  var imported=0, failed=0;

  records.forEach(function(rec){

    fetch(BZ_API_BASE + '/archive',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(rec)})

      .then(function(r){return r.json()})

      .then(function(result){ if(result.success){ imported++; } else { failed++; } finishImport(); })

      .catch(function(){ failed++; finishImport(); });

  });

  function finishImport(){

    if(imported+failed===records.length){

      bzStorageMsg("✓ 导入完成: 成功"+imported+" 条"+(failed>0?"，失败"+failed+"条":""), "#2e7d32");

      renderBaziHistory();

    }

  }

}

function saveBaziRecordAuto(){

  var r=window.BZ_LAST_RESULT;

  var e=window.BZ_LAST_EIGHTCHAR;

  if(!r||!e)return;

  var name=document.getElementById('bz-name').value.trim()||'未命名';

  var loc=document.getElementById('bz-loc').value.trim();


  var y=+document.getElementById('bz-y').value,m=+document.getElementById('bz-m').value,d=+document.getElementById('bz-d').value,h=+document.getElementById('bz-h').value,mi=+document.getElementById('bz-mi').value;

  var rec={

    name:name,y:y,m:m,d:d,h:h,mi:mi,loc:loc,

    g:document.getElementById('bz-g').value,

    birthYear:window.BZ_BIRTH_YEAR,

    dayun:window.BZ_LAST_DAYUN,

    result:r,

    eightchar:(window.BZ_LAST_BAZI||'')

  };

  if(BZ_USE_API){

    fetch(BZ_API_BASE + '/archive',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(rec)})

      .then(function(r){return r.json()})

      .then(function(data){

        if(data.success){ console.log('[Archive] Saved:', data.id); renderBaziHistory(); }

        else { console.error('[Archive] Save failed:', data.error); }

      })

      .catch(function(e){ console.error('[Archive] Save error:', e.message); });

  } else {

    var id = _lsUpsert(rec);

    console.log('[Archive] Saved:', id);

    renderBaziHistory();

  }

  return 1;

}

function deleteBaziRecord(id){

  if(!confirm('确认删除该档案？'))return;

  if(BZ_USE_API){

    fetch(BZ_API_BASE + '/archive/'+id,{method:'DELETE'})

      .then(function(r){return r.json()})

      .then(function(data){ if(data.success){ renderBaziHistory(); } else { alert('删除失败: '+data.error); } })

      .catch(function(e){ alert('删除失败: '+e.message); });

  } else {

    _lsDelete(id);

    renderBaziHistory();

  }

}

function loadBaziRecord(id){

  if(BZ_USE_API){

    fetch(BZ_API_BASE + '/archive/'+id).then(function(r){return r.json()}).then(function(data){

      if(!data.success){ alert('加载失败: '+data.error); return; }

      _fillFormAndRun(data.archive);

    }).catch(function(e){ alert('加载失败: '+e.message); });

  } else {

    var rec = _lsGet(id);

    if(!rec){ alert('档案不存在'); return; }

    _fillFormAndRun(rec);

  }

}

function _fillFormAndRun(rec){

  document.getElementById('bz-name').value=rec.name||'';

  document.getElementById('bz-g').value=rec.g||'男';

  document.getElementById('bz-loc').value=rec.loc||'';

  document.getElementById('bz-y').value=rec.y||1990;

  document.getElementById('bz-m').value=rec.m||1;

  document.getElementById('bz-d').value=rec.d||1;

  document.getElementById('bz-h').value=rec.h||12;

  document.getElementById('bz-mi').value=rec.mi||0;

  runBazi(true,rec);

}

function renderBaziHistory(){

  var el=document.getElementById('bz-history-list');

  var pathEl=document.getElementById('bz-storage-path');

  if(!el)return;

  if(BZ_USE_API){

    fetch(BZ_API_BASE + '/archives').then(function(r){return r.json()}).then(function(data){

      if(pathEl && data.storage_path){ pathEl.textContent='📁 档案位置: '+data.storage_path; }

      _renderHistoryList(el, data.archives||[]);

    }).catch(function(e){

      el.innerHTML='<span style="color:#c62828">加载失败: '+e.message+'</span>';

      if(pathEl) pathEl.textContent='⚠ 无法连接到档案服务 (localhost:8081)';

    });

  } else {

    if(pathEl){ pathEl.textContent='📱 浏览器本地存储（仅本机可见）'; }

    _renderHistoryList(el, _lsReadAll());

  }

}

function _renderHistoryList(el, list){

  if(list.length===0){

    el.innerHTML='<span style="color:#aaa">暂无存档</span>';

    return;

  }

  var html='';

  list.forEach(function(r){

    var dateStr='公历'+r.y+'年'+r.m+'月'+r.d+'日';

    html+='<div style="display:flex;align-items:center;padding:6px 0;border-bottom:1px solid #f0f0f0;gap:8px">';

    html+='<span style="flex:1;font-size:12px">'+(r.name||'未命名')+'</span>';

    html+='<span style="font-size:11px;color:#888">'+dateStr+'</span>';

    html+='<button onclick="loadBaziRecord(\''+r.id+'\')" style="background:#8B4513;color:#fff;border:none;border-radius:6px;padding:3px 10px;font-size:11px;cursor:pointer">查看</button>';

    html+='<button onclick="deleteBaziRecord(\''+r.id+'\')" style="background:#ccc;color:#666;border:none;border-radius:6px;padding:3px 8px;font-size:11px;cursor:pointer">删</button>';

    html+='</div>';

  });

  el.innerHTML=html;

}

// 手机端导出模态框：全屏显示 JSON，可复制/可下载/可分享

function _showExportModal(json, count){

  var old = document.getElementById('bz-export-modal');

  if(old) old.remove();

  var m = document.createElement('div');

  m.id = 'bz-export-modal';

  m.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.55);z-index:9999;display:flex;align-items:center;justify-content:center;padding:14px';

  m.innerHTML =

    '<div style="background:#fff;border-radius:10px;width:100%;max-width:520px;max-height:88vh;display:flex;flex-direction:column;overflow:hidden">' +

      '<div style="padding:12px 14px;border-bottom:1px solid #eee;display:flex;align-items:center;justify-content:space-between">' +

        '<span style="font-weight:bold;font-size:14px;color:#333">📤 导出档案 ('+count+' 条) · 可滚动复制</span>' +

        '<span onclick="document.getElementById(\'bz-export-modal\').remove()" style="font-size:22px;color:#999;cursor:pointer;line-height:1;padding:0 4px">×</span>' +

      '</div>' +

      '<textarea id="bz-export-text" readonly style="flex:1;border:none;padding:12px;font-size:11px;font-family:monospace;background:#f8f9fa;color:#333;width:100%;box-sizing:border-box;outline:none;min-height:280px;resize:none"></textarea>' +

    '</div>';

  document.body.appendChild(m);

  document.getElementById('bz-export-text').value = json;

  m.addEventListener('click', function(ev){

    if(ev.target === m){ m.remove(); }

  });

}





// 五行能量趋势图 - 原局→大运→流年→流月→流日

function renderWuXingTrend() {

  const canvas = document.getElementById('bz-wuxing-trend-canvas');

  if (!canvas) return;

  const ctx = canvas.getContext('2d');

  const dpr = window.devicePixelRatio || 1;

  const w = canvas.clientWidth, h = canvas.clientHeight;

  canvas.width = w * dpr; canvas.height = h * dpr;

  ctx.scale(dpr, dpr);



  if (!BZ_PILLARS) return;

  const colors = {木:'#4caf50', 火:'#f44336', 土:'#ff9800', 金:'#9e9e9e', 水:'#2196f3'};

  const order = ['木','火','土','金','水'];

  const GW = {甲:'木',乙:'木',丙:'火',丁:'火',戊:'土',己:'土',庚:'金',辛:'金',壬:'水',癸:'水'};

  const ZW = {寅:'木',卯:'木',巳:'火',午:'火',辰:'土',戌:'土',丑:'土',未:'土',申:'金',酉:'金',亥:'水',子:'水'};

  const CANG = {

    子:['癸'], 丑:['己','癸','辛'], 寅:['甲','丙','戊'], 卯:['乙'],

    辰:['戊','乙','癸'], 巳:['丙','庚','戊'], 午:['丁','己'],

    未:['己','丁','乙'], 申:['庚','壬','戊'], 酉:['辛'],

    戌:['戊','辛','丁'], 亥:['壬','甲']

  };

  // 单柱（干+支）→ 五行分（按给定权重）

  function gz2w(g, z, w){

    const out = {木:0,火:0,土:0,金:0,水:0};

    if (GW[g]) out[GW[g]] += w;

    if (ZW[z]) out[ZW[z]] += w * 0.8;

    if (CANG[z]) CANG[z].forEach(cg => { if (GW[cg]) out[GW[cg]] += w * 0.5; });

    return out;

  }

  // 本命四柱分（干10、支8、藏干6/3）

  function pillars2w(pillars){

    const out = {木:0,火:0,土:0,金:0,水:0};

    pillars.forEach(p => {

      const g = p[0], z = p[1];

      if (GW[g]) out[GW[g]] += 10;

      if (ZW[z]) out[ZW[z]] += 8;

      if (CANG[z]) CANG[z].forEach((cg, i) => { if (GW[cg]) out[GW[cg]] += (i === 0 ? 6 : 3); });

    });

    return out;

  }

  const natal = pillars2w(BZ_PILLARS);

  const birthYear = BZ_BIRTH_YEAR || (BZ_INPUT_CAL === 'lunar' && BZ_INPUT_LUNAR ? BZ_INPUT_LUNAR.y : new Date().getFullYear());

  // 起运年龄：第一大运的 startAge

  const dyArr = BZ_DA_YUN || [];

  const startAge = dyArr.length > 0 ? (dyArr[0].startAge || 0) : 0;

  // 100 个年龄点

  const points = [];

  for (let age = 0; age <= 100; age++) {

    // 本命

    const wx = {木:natal.木, 火:natal.火, 土:natal.土, 金:natal.金, 水:natal.水};

    // 大运：起运前为 0；起运后找当前大运

    let curDY = null;

    if (age >= startAge) {

      const idx = Math.floor((age - startAge) / 10);

      curDY = dyArr[idx] || dyArr[dyArr.length - 1] || null;

    }

    if (curDY) {

      const g = curDY.ganZhi[0], z = curDY.ganZhi[1];

      const dw = gz2w(g, z, 15);

      ['木','火','土','金','水'].forEach(k => { wx[k] += dw[k]; });

    }

    // 流年：按出生年 + age 算

    let liuGZ = '';

    try {

      const solar = Lunar.fromYmd(birthYear + age, 6, 1);

      liuGZ = solar.getYearInGanZhi();

      if (liuGZ) {

        const lw = gz2w(liuGZ[0], liuGZ[1], 12);

        ['木','火','土','金','水'].forEach(k => { wx[k] += lw[k]; });

      }

    } catch (ex) {}

    points.push({age, gz: liuGZ, dy: curDY ? curDY.ganZhi : '', wx});

  }



  // 归一化

  const allVals = [];

  points.forEach(pt => order.forEach(k => allVals.push(pt.wx[k])));

  var maxVal = Math.max.apply(null, allVals) || 100;

  var minVal = Math.min.apply(null, allVals) || 0;

  var range = maxVal - minVal || 1;



  // 画布

  var pad = {t:20, r:20, b:44, l:50};

  var W = w - pad.l - pad.r, H = h - pad.t - pad.b;

  ctx.clearRect(0, 0, w, h);



  // 网格 + Y 轴数值

  ctx.strokeStyle = '#eee';

  ctx.lineWidth = 0.5;

  for (var i = 0; i <= 4; i++) {

    var y = pad.t + H * i / 4;

    ctx.beginPath();

    ctx.moveTo(pad.l, y); ctx.lineTo(pad.l + W, y); ctx.stroke();

    ctx.fillStyle = '#aaa'; ctx.font = '9px sans-serif'; ctx.textAlign = 'left';

    ctx.fillText(Math.round(maxVal - range * i / 4), 2, y + 3);

  }



  // 标记起运年龄

  if (startAge > 0 && startAge <= 100) {

    const xStart = pad.l + W * startAge / 100;

    ctx.strokeStyle = '#bbb'; ctx.setLineDash([3, 3]); ctx.lineWidth = 0.8;

    ctx.beginPath(); ctx.moveTo(xStart, pad.t); ctx.lineTo(xStart, pad.t + H); ctx.stroke();

    ctx.setLineDash([]);

    ctx.fillStyle = '#888'; ctx.font = '9px sans-serif'; ctx.textAlign = 'left';

    ctx.fillText('起运', xStart + 4, pad.t + 10);

  }



  // X 轴标签（每 10 岁一标）

  ctx.fillStyle = '#666'; ctx.font = '9px sans-serif'; ctx.textAlign = 'center';

  for (var age = 0; age <= 100; age += 10) {

    var x = pad.l + W * age / 100;

    ctx.fillText(age + '岁', x, h - 8);

  }



  // 五行曲线

  for (var vi = 0; vi < order.length; vi++) {

    const wxKey = order[vi];

    ctx.strokeStyle = colors[wxKey];

    ctx.lineWidth = 1.8;

    ctx.beginPath();

    for (var i = 0; i < points.length; i++) {

      const val = points[i].wx[wxKey];

      var x = pad.l + W * i / 100;

      var y = pad.t + H * (1 - (val - minVal) / range);

      if (i === 0) ctx.moveTo(x, y);

      else ctx.lineTo(x, y);

    }

    ctx.stroke();

  }



  // 图例

  ctx.font = '10px sans-serif';

  for (var i = 0; i < order.length; i++) {

    ctx.fillStyle = colors[order[i]];

    ctx.fillRect(pad.l + i * 45, h - pad.b + 14, 10, 3);

    ctx.fillStyle = '#555';

    ctx.fillText(order[i], pad.l + i * 45 + 13, h - pad.b + 18);

  }

}function calculateWuXingTimePoints() {

  if (!BZ_PILLARS || !BZ_DA_YUN) return null;

  

  const riGan = BZ_RI_GAN || BZ_PILLARS[2][0];

  const riWX = BZ_WX[BZ_GAN.indexOf(riGan)];

  

  const points = [];

  

  // 1. 原局

  const yuanJu = calculateWuXingForPillars(BZ_PILLARS);

  points.push({label: '原局', subLabel: '', ...yuanJu});

  

  // 2. 当前大运（如果有）

  if (BZ_DA_YUN && BZ_DA_YUN.length > 0) {

    const dy = BZ_DA_YUN[0];

    const dyPillars = [dy.ganZhi.slice(0,1), dy.ganZhi.slice(1,2)];

    const daYun = calculateWuXingWithLiu(dyPillars, 'dayun');

    points.push({label: '大运', subLabel: dy.ganZhi, ...daYun});

  }

  

  // 3. 当前流年

  const now = new Date();

  const lunar = Lunar.fromDate(now);

  const liuYearGZ = lunar.getYearInGanZhi();

  const liuYear = calculateWuXingWithLiu([liuYearGZ.slice(0,1), liuYearGZ.slice(1,2)], 'liunian');

  points.push({label: '流年', subLabel: liuYearGZ, ...liuYear});

  

  // 4. 当前流月

  const liuMonthGZ = lunar.getMonthInGanZhi();

  const liuMonth = calculateWuXingWithLiu([liuMonthGZ.slice(0,1), liuMonthGZ.slice(1,2)], 'liuyue');

  points.push({label: '流月', subLabel: liuMonthGZ, ...liuMonth});

  

  // 5. 当前流日

  const liuDayGZ = lunar.getDayInGanZhi();

  const liuDay = calculateWuXingWithLiu([liuDayGZ.slice(0,1), liuDayGZ.slice(1,2)], 'liuri');

  points.push({label: '流日', subLabel: liuDayGZ, ...liuDay});

  

  return points;

}



// 十二正经 + 脏腑 + 五行映射（按子午流注时辰 + 阳阴经）

const JL_MERIDIANS = [

  // 木·肝胆

  {wx:0, jing:'足厥阴肝经', zang:'肝', fu:'胆', gan:'乙', zhi:'亥', yang:false, hour:'丑时(1-3)', color:'#4CAF50', tip:'深睡养肝血。宜安眠、忌熬夜；可揉太冲·期门。', route:"起于大指丛毛之际（大敦），上循足跗上廉（行间、太冲），去内踝一寸（中封），上踝八寸（蠡沟、中都、膝关），交出太阴之后，上腘内廉（曲泉），循股阴（阴包、足五里、阴廉），入毛中，环阴器，抵小腹（急脉），挟胃属肝络胆，上贯膈，布胁肋（章门），循喉咙之后，上入颃颡，连目系，上出额，与督脉会于巅。其支者，从目系下颊里，环唇内（期门）。其支者，复从肝别贯膈，上注肺，交于手太阴肺经。", points:["大敦","行间","太冲","中封","蠡沟","中都","膝关","曲泉","阴包","足五里","阴廉","急脉","章门","期门"], keyPoints:[{"n":"太冲","loc":"足背第1、2跖骨结合部前凹陷中","fx":"头痛眩晕、目赤肿痛、胁痛、郁怒、月经不调、崩漏（原穴，输穴，疏肝要穴）"},{"n":"期门","loc":"乳头直下，第6肋间隙","fx":"胸胁胀痛、呕吐、呃逆、乳痈（肝募穴）"},{"n":"行间","loc":"足背第1、2趾间缝纹端","fx":"头痛目眩、目赤肿痛、胁痛、月经过多（荥穴）"},{"n":"大敦","loc":"足大趾外侧趾甲角旁","fx":"疝气、遗尿、崩漏、阴挺（井穴）"},{"n":"章门","loc":"第11肋游离端下方","fx":"腹胀、泄泻、胁痛、痞块（脾募穴，脏会章门）"},{"n":"曲泉","loc":"屈膝，膝内侧横纹头上方凹陷中","fx":"小便不利、遗精、阴痒、膝痛（合穴）"}], symptoms:"过则头晕目眩、目赤肿痛、胁痛易怒、面红口苦、烦躁失眠；不及则抑郁寡欢、肢冷麻木、视物昏花、筋脉拘挛、月经不调。", formulas:[{"n":"逍遥散","c":"柴胡、当归、白芍、白术、茯苓、甘草、薄荷、生姜","fu":"肝郁血虚：两胁作痛、头痛目眩、月经不调、情志抑郁"},{"n":"天麻钩藤饮","c":"天麻、钩藤、石决明、栀子、黄芩、川牛膝、杜仲、益母草、桑寄生、夜交藤、茯神","fu":"肝阳上亢：头痛眩晕、震颤、失眠"},{"n":"四逆散","c":"柴胡、白芍、枳实、甘草","fu":"肝郁气滞：手足不温、胁肋胀闷、脉弦"}]},

  {wx:0, jing:'足少阳胆经', zang:'肝', fu:'胆', gan:'甲', zhi:'子', yang:true,  hour:'子时(23-1)', color:'#66BB6A', tip:'骨髓造血黄金期。须熟睡；可轻叩胆经（今身外侧）助排毒。', route:"起于目锐眦（瞳子髎），上抵头角（听会、上关），下耳后（颔厌、悬颅、悬厘、曲鬓、率谷、天冲、浮白、头窍阴、完骨），循颈（风池）行手少阳之前，至肩上却交出手少阳之后，入缺盆。其支者，从耳后入耳中，出走耳前，至目锐眦后；其支者，别锐眦，下大迎，合于手少阳，抵于䪼下，加颊车，下颈合缺盆，以下胸中，贯膈络肝属胆，循胁里（渊腋、辄筋），出气街（带脉、五枢、维道、居髎），绕毛际，横入髀厌中（环跳）。其直者，从缺盆下腋，循胸过季胁（京门），下合髀厌中，以下循髀阳（风市、中渎），出膝外廉（膝阳关、阳陵泉），下外辅骨之前（阳交、外丘、光明、阳辅、悬钟），直下抵绝骨之端，下出外踝之前（丘墟、足临泣、地五会、侠溪），循足跗上，入小指次指之间（足窍阴）；其支者，别跗上，入大指之间，循大指歧骨内出其端，还贯爪甲，出三毛，交于足厥阴肝经。", points:["瞳子髎","听会","上关","颔厌","悬颅","悬厘","曲鬓","率谷","天冲","浮白","头窍阴","完骨","本神","阳白","头临泣","目窗","正营","承灵","脑空","风池","肩井","渊腋","辄筋","日月","京门","带脉","五枢","维道","居髎","环跳","风市","中渎","膝阳关","阳陵泉","阳交","外丘","光明","阳辅","悬钟","丘墟","足临泣","地五会","侠溪","足窍阴"], keyPoints:[{"n":"风池","loc":"项部枕骨下，胸锁乳突肌与斜方肌上端之间凹陷","fx":"感冒、头痛、颈强、目赤肿痛、鼻渊"},{"n":"阳陵泉","loc":"腓骨小头前下方凹陷中","fx":"肝胆病、口苦、胁痛、下肢痿痹、膝肿痛（筋会阳陵泉，合穴，下合穴）"},{"n":"环跳","loc":"股骨大转子高点与骶管裂孔连线的外1/3与内2/3交点","fx":"腰腿痛、下肢痿痹、半身不遂"},{"n":"足临泣","loc":"第4跖趾关节后方，第4、5跖骨结合部前方凹陷中","fx":"目赤肿痛、胁肋痛、足跗肿痛、月经不调（输穴，八脉交会穴通带脉）"},{"n":"丘墟","loc":"外踝前下方，趾长伸肌腱外侧凹陷中","fx":"胸胁痛、外踝肿痛、下肢痿痹（原穴）"},{"n":"足窍阴","loc":"第4趾外侧趾甲角旁","fx":"头痛、目赤肿痛、咽喉肿痛（井穴）"},{"n":"悬钟(绝骨)","loc":"外踝尖上3寸，腓骨前缘","fx":"颈项强痛、胸胁胀满、下肢痿痹、落枕（髓会绝骨）"}], symptoms:"过则口苦、黄疸、偏头痛、目赤肿痛、胁肋胀痛、烦躁易怒；不及则头晕目眩、胆怯、易惊恐、视物模糊、关节不利。", formulas:[{"n":"小柴胡汤","c":"见三焦经条","fu":"少阳证（胆经主半表半里）"},{"n":"温胆汤","c":"半夏、陈皮、茯苓、竹茹、枳实、甘草、生姜、大枣","fu":"胆郁痰扰：虚烦不眠、惊悸不宁、呕吐呃逆"},{"n":"龙胆泻肝汤","c":"龙胆草、黄芩、栀子、泽泻、木通、车前子、当归、生地、柴胡、甘草","fu":"肝胆湿热：胁痛口苦、目赤肿痛、耳聋耳肿、带下黄臭"}]},

  // 火·心小肠

  {wx:1, jing:'手少阴心经', zang:'心', fu:'小肠', gan:'丁', zhi:'巳', yang:false, hour:'午时(11-13)', color:'#F44336', tip:'心火最旺，小憩 15–30 分钟养心；可按神门·内关。', route:"起于心中，出属心系，下膈络小肠。分支：从心系上挟咽，系目系。外行线：从心系上肺，下出腋下（极泉），循上臂内侧后缘（手厥阴之后），行太阴、心主之后，下肘内（少海），循臂内后廉（灵道、通里、阴郄），抵掌后锐骨之端（神门），入掌内后廉（少府），循小指内侧出其端（少冲），交于手太阳小肠经。", points:["极泉","青灵","少海","灵道","通里","阴郄","神门","少府","少冲"], keyPoints:[{"n":"神门","loc":"腕掌侧横纹尺侧端，尺侧腕屈肌腱桡侧凹陷","fx":"心悸、失眠、健忘、心烦、胸胁痛（原穴，输穴，安神要穴）"},{"n":"少海","loc":"屈肘时肘横纹内侧端，肱骨内上髁前凹陷中","fx":"心痛、肘臂挛痛、头项痛、瘰疬（合穴）"},{"n":"通里","loc":"腕横纹上1寸，尺侧腕屈肌腱桡侧","fx":"心悸、暴喑、舌强不语、腕臂痛（络穴）"},{"n":"阴郄","loc":"腕横纹上0.5寸，尺侧腕屈肌腱桡侧","fx":"心痛、心悸、骨蒸盗汗、吐血衄血（郄穴）"},{"n":"少冲","loc":"小指桡侧指甲角旁","fx":"心悸、心痛、癫狂、昏迷（井穴）"}], symptoms:"过则心烦失眠、口舌生疮、面赤、心胸烦热、舌尖红；不及则心悸怔忡、健忘、面色苍白、精神恍惚、失眠多梦。", formulas:[{"n":"天王补心丹","c":"生地、人参、丹参、玄参、茯苓、五味子、远志、桔梗、当归身、天冬、麦冬、柏子仁、酸枣仁、朱砂（衣）","fu":"心肾阴虚、虚火内扰：失眠健忘、心悸怔忡、口舌生疮"},{"n":"导赤散","c":"生地、木通、生甘草梢、竹叶","fu":"心经热盛或心火下移：小便短赤涩痛、口舌生疮"},{"n":"炙甘草汤","c":"炙甘草、生姜、桂枝、人参、生地、阿胶、麦冬、麻仁、大枣","fu":"心阴阳两虚：脉结代、心悸、虚劳肺痿"}]},

  {wx:1, jing:'手太阳小肠经', zang:'心', fu:'小肠', gan:'丙', zhi:'午', yang:true,  hour:'未时(13-15)', color:'#EF5350', tip:'小肠吸收营养最活跃。宜吃午饭、饮水 500ml；肩颈揉按。', route:"起于小指尺侧端（少泽），循手外侧上腕（后溪、腕骨、阳谷），出踝中，直上循臂骨下廉（养老、支正），出肘内侧两筋之间（小海），上循臑外后廉，出肩解（肩贞），绕肩胛（天宗、秉风、曲垣、肩外俞、肩中俞），交肩上，入缺盆，络心，循咽下膈，抵胃属小肠。分支：从缺盆循颈（天窗、天容）上颊，至目锐眦（颧髎），却入耳中（听宫）；其支者，别颊上䪼抵鼻，至目内眦（睛明），交于足太阳膀胱经。", points:["少泽","前谷","后溪","腕骨","阳谷","养老","支正","小海","肩贞","臑俞","天宗","秉风","曲垣","肩外俞","肩中俞","天窗","天容","颧髎","听宫"], keyPoints:[{"n":"后溪","loc":"第5掌指关节后尺侧，掌指横纹头赤白肉际","fx":"头项强痛、目赤肿痛、耳聋、癫狂、疟疾（输穴，八脉交会穴通督脉）"},{"n":"听宫","loc":"耳屏前，下颌骨髁状突后缘，张口呈凹陷处","fx":"耳聋、耳鸣、聤耳、齿痛"},{"n":"腕骨","loc":"第5掌骨基底与三角骨之间赤白肉际凹陷中","fx":"头项强痛、耳鸣、目翳、指挛（原穴）"},{"n":"养老","loc":"以掌向胸，尺骨小头桡侧缘凹陷中","fx":"目视不明、肩背肘臂痛（郄穴）"},{"n":"少泽","loc":"小指尺侧指甲角旁","fx":"头痛、咽喉肿痛、乳少、昏迷（井穴，乳少特效）"}], symptoms:"过则小便短赤、口疮、耳鸣、咽喉肿痛；不及则腹胀、肠鸣、泄泻、小便清长。", formulas:[{"n":"导赤散","c":"见心经条","fu":"心火下移小肠、口疮尿赤"},{"n":"小蓟饮子","c":"生地、小蓟、滑石、木通、蒲黄、藕节、淡竹叶、当归、山栀、炙甘草","fu":"下焦热结：尿血、血淋、小便频数涩痛"},{"n":"八正散","c":"木通、滑石、车前子、瞿麦、萹蓄、栀子、大黄、甘草梢","fu":"湿热淋证：小便浑赤涩痛、淋漓不畅"}]},

  // 火·心包三焦

  {wx:1, jing:'手厥阴心包经', zang:'心包', fu:'三焦', gan:'丁', zhi:'戌', yang:false, hour:'戌时(19-21)', color:'#FF7043', tip:'心脏周边放松期。宜散步、听轻音乐、拍腋下 36 下。', route:"起于胸中，出属心包络，下膈历络三焦。分支：从胸出胁（天池），下腋三寸（天泉），上抵腋下，循臑内（曲泽），行太阴、少阴之间，入肘中（郄门、间使），下臂行两筋之间（内关、大陵），入掌中（劳宫），循中指出其端（中冲）。分支：从掌中分出，循小指次指出其端，交于手少阳三焦经。", points:["天池","天泉","曲泽","郄门","间使","内关","大陵","劳宫","中冲"], keyPoints:[{"n":"内关","loc":"腕掌侧横纹上2寸，掌长肌腱与桡侧腕屈肌腱之间","fx":"心痛、心悸、胸闷、胃痛、呕吐、失眠（络穴，八脉交会穴通阴维脉，安神宽胸要穴）"},{"n":"劳宫","loc":"掌心，第2、3掌骨之间偏第3掌骨，握拳屈指时中指尖处","fx":"心痛、口疮、口臭、癫狂、中风昏迷（荥穴）"},{"n":"中冲","loc":"手中指尖端中央","fx":"心痛、心烦、舌强肿痛、中风昏迷（井穴）"},{"n":"大陵","loc":"腕掌侧横纹中点，掌长肌腱与桡侧腕屈肌腱之间","fx":"心痛、胃痛、惊悸、癫狂（原穴，输穴）"},{"n":"间使","loc":"腕横纹上3寸，掌长肌腱与桡侧腕屈肌腱之间","fx":"心痛、胃痛、疟疾、癫狂（经穴）"}], symptoms:"过则心胸烦热、面赤、心悸、掌心发热、腋下肿；不及则心悸怔忡、胸闷气短、失眠多梦、心痛喜按。", formulas:[{"n":"安宫牛黄丸","c":"牛黄、郁金、犀角（现用水牛角代）、黄连、朱砂、梅片、麝香、真珠、山栀、雄黄、黄芩、金箔为衣（成药）","fu":"热入心包：高热神昏、谵语、惊厥（急救用）"},{"n":"牛黄清心丸","c":"牛黄、当归、川芎、甘草、山药、黄芩、苦杏仁、大豆黄卷、大枣、白术、茯苓、桔梗、防风、柴胡、阿胶、干姜、白芍、人参、六神曲、肉桂、麦冬、白蔹、蒲黄、麝香、冰片、水牛角浓缩粉、羚羊角、朱砂、雄黄、金箔（成药）","fu":"心火亢盛、痰热扰心：神志不宁、口舌生疮"},{"n":"丹参饮","c":"丹参、檀香、砂仁","fu":"心胃诸痛：胸脘胃脘疼痛、固定不移"}]},

  {wx:1, jing:'手少阳三焦经', zang:'心包', fu:'三焦', gan:'丙', zhi:'亥', yang:true,  hour:'亥时(21-23)', color:'#FFAB91', tip:'三焦通百脉。宜准备入睡、忌情绪激动；可按外关·支沟。', route:"起于小指次指之端（关冲），上出两指之间（液门、中渚），循手表腕（阳池），出臂外两骨之间（外关、支沟、会宗、三阳络、四渎），上贯肘（天井），循臑外（清泠渊、消泺、臑会），上肩（肩髎），交出足少阳之后，入缺盆，布膻中，散络心包，下膈循属三焦。分支：从膻中上出缺盆，上项（天髎、天牖），系耳后（翳风、瘛脉、颅息），直上出耳上角（角孙），以屈下颊至䪼（颧骨下）；其支者，从耳后入耳中，出走耳前（耳门、耳和髎），过客主人前，交颊至目锐眦（丝竹空），交于足少阳胆经。", points:["关冲","液门","中渚","阳池","外关","支沟","会宗","三阳络","四渎","天井","清泠渊","消泺","臑会","肩髎","天髎","天牖","翳风","瘛脉","颅息","角孙","耳门","耳和髎","丝竹空"], keyPoints:[{"n":"外关","loc":"腕背横纹上2寸，桡骨与尺骨之间","fx":"头痛、目赤肿痛、耳鸣耳聋、热病、胁肋痛（络穴，八脉交会穴通阳维脉）"},{"n":"支沟","loc":"腕背横纹上3寸，桡骨与尺骨之间","fx":"便秘、耳鸣耳聋、胁肋痛、瘰疬（经穴，治便秘要穴）"},{"n":"翳风","loc":"耳垂后方，乳突与下颌角之间凹陷中","fx":"耳聋耳鸣、口歪、口噤、颊肿"},{"n":"阳池","loc":"腕背横纹中，伸指总肌腱尺侧缘凹陷中","fx":"腕痛、目赤肿痛、耳聋、消渴（原穴）"},{"n":"丝竹空","loc":"眉梢凹陷处","fx":"头痛、目赤肿痛、眼睑跳动、齿痛"}], symptoms:"过则耳鸣耳聋、目赤肿痛、咽喉肿痛、发热汗出、小便不利；不及则畏寒肢冷、浮肿、便溏、关节不利、耳聋失聪。", formulas:[{"n":"小柴胡汤","c":"柴胡、黄芩、人参、半夏、甘草、生姜、大枣","fu":"少阳证：寒热往来、胸胁苦满、口苦咽干（少阳经涵盖三焦胆）"},{"n":"五苓散","c":"见膀胱经条","fu":"三焦气化不利、水湿内停"},{"n":"蒿芩清胆汤","c":"青蒿、黄芩、淡竹茹、半夏、赤茯苓、青黛、滑石、枳壳、陈皮、甘草","fu":"少阳湿热证：寒热如疟、寒轻热重、胸胁胀闷、吐酸苦水"}]},

  // 土·脾胃

  {wx:2, jing:'足太阴脾经', zang:'脾', fu:'胃', gan:'己', zhi:'辰', yang:false, hour:'巳时(9-11)', color:'#FF9800', tip:'脾化生血最佳。可吃水果甜点、两踝内侧揉按；不宜久坐。', route:"起于足大指内侧端（隐白），循大指内侧赤白肉际（大都、太白），过核骨后，上内踝前廉（商丘），上腨内（三阴交、漏谷），循胫骨后，交出厥阴之前（地机、阴陵泉），上膝股内前廉，入腹（冲门、府舍），属脾络胃，上膈挟咽，连舌本，散舌下。分支：从胃别上膈，注心中，交于手少阴心经。", points:["隐白","大都","太白","公孙","商丘","三阴交","漏谷","地机","阴陵泉","血海","箕门","冲门","府舍","腹结","大横","腹哀","食窦","天溪","胸乡","周荣","大包"], keyPoints:[{"n":"三阴交","loc":"内踝尖上3寸，胫骨内侧面后缘","fx":"肠鸣腹胀、泄泻、月经不调、遗精、遗尿、失眠（妇科要穴）"},{"n":"阴陵泉","loc":"胫骨内侧髁下方凹陷中","fx":"腹胀、泄泻、水肿、黄疸、小便不利（合穴）"},{"n":"血海","loc":"屈膝，髌骨内上缘上2寸","fx":"月经不调、崩漏、湿疹、瘾疹（血海调经要穴）"},{"n":"公孙","loc":"第1跖骨基底部前下方赤白肉际处","fx":"胃痛、呕吐、腹痛、泄泻（络穴，八脉交会穴通冲脉）"},{"n":"太白","loc":"第1跖趾关节近端赤白肉际凹陷中","fx":"胃痛、腹胀、泄泻、便秘（原穴，输穴）"},{"n":"隐白","loc":"足大趾内侧趾甲角旁","fx":"崩漏、月经过多、便血（井穴，灸治崩漏）"}], symptoms:"过则口疮、湿盛身重、嗜睡、泄泻黄糜；不及则食后腹胀、便溏、面色萎黄、肌肉消瘦、四肢乏力、月经量少。", formulas:[{"n":"四君子汤","c":"人参、白术、茯苓、甘草","fu":"脾胃气虚：食少便溏、面色萎黄、倦怠乏力"},{"n":"参苓白术散","c":"人参、白术、茯苓、山药、莲子、白扁豆、薏苡仁、砂仁、桔梗、甘草","fu":"脾虚湿盛：食少泄泻、形体消瘦、胸脘痞闷"},{"n":"理中丸","c":"人参、干姜、白术、甘草","fu":"脾胃虚寒：脘腹冷痛、泄泻清稀、畏寒肢冷"}]},

  {wx:2, jing:'足阳明胃经', zang:'脾', fu:'胃', gan:'戊', zhi:'戌', yang:true,  hour:'辰时(7-9)', color:'#FFA726', tip:'胃经气血最旺·必吃早餐温热；面部按摩、按足三里。', route:"起于鼻旁（迎香），挟鼻上行，相交于鼻根，旁纳太阳经脉，下循鼻外（承泣、四白），入上齿中，还出挟口两旁（地仓），环唇，下交承浆，却循颐后下廉，出大迎，循颊车，上耳前（下关），过客主人，循发际（头维），至额颅。分支：从大迎前下人迎，循喉咙，入缺盆，下膈属胃络脾。外行线：从缺盆下乳内廉，下挟脐，入气街（气冲）；其支者，起于胃口，下循腹里，下至气街中而合，以下髀关，抵伏兔，下膝膑中（犊鼻），下循胫外廉（下巨虚），下足跗（解溪），入中指内间（内庭、厉兑）。分支：从足三里下三寸（足三里、上巨虚、条口、下巨虚、丰隆），别入中指外间；从足跗（冲阳）别入大指间，交于足太阴脾经。", points:["承泣","四白","巨髎","地仓","大迎","颊车","下关","头维","人迎","水突","气舍","缺盆","气户","库房","屋翳","膺窗","乳中","乳根","不容","承满","梁门","关门","太乙","滑肉门","天枢","外陵","大巨","水道","归来","气冲","髀关","伏兔","阴市","梁丘","犊鼻","足三里","上巨虚","条口","下巨虚","丰隆","解溪","冲阳","陷谷","内庭","厉兑"], keyPoints:[{"n":"足三里","loc":"犊鼻下3寸，胫骨前缘外一横指","fx":"胃痛、腹胀、泄泻、便秘、下肢痿痹、强壮要穴（合穴，本腑下合穴）"},{"n":"天枢","loc":"脐旁2寸","fx":"腹胀肠鸣、便秘、泄泻、绕脐痛、月经不调（大肠募穴）"},{"n":"丰隆","loc":"外踝尖上8寸，条口穴外1寸","fx":"头痛眩晕、痰多咳嗽、癫狂、下肢痿痹（络穴，化痰要穴）"},{"n":"内庭","loc":"足背第2、3趾间缝纹端","fx":"齿痛、口疮、咽喉肿痛、腹胀、泄泻（荥穴）"},{"n":"厉兑","loc":"第2趾外侧趾甲角旁","fx":"面肿、口歪、鼻衄、癫狂（井穴）"},{"n":"颊车","loc":"下颌角前上方约一横指凹陷中","fx":"牙关紧闭、口歪、齿痛、颊肿"}], symptoms:"过则消谷善饥、口渴引饮、面赤、齿痛、口腔溃疡、胃灼热；不及则食少腹胀、嗳气、泄泻、面色萎黄、倦怠乏力、唇淡。", formulas:[{"n":"白虎汤","c":"石膏、知母、粳米、甘草","fu":"阳明气分热盛：大热、大汗、大渴、脉洪大"},{"n":"清胃散","c":"黄连、生地、丹皮、当归、升麻","fu":"胃火牙痛：齿痛龈肿、头痛面热"},{"n":"麦门冬汤","c":"麦冬、半夏、人参、甘草、粳米、大枣","fu":"肺胃阴虚：咳逆上气、咽喉不利、口干"}]},

  // 金·肺大肠

  {wx:3, jing:'手太阴肺经', zang:'肺', fu:'大肠', gan:'辛', zhi:'酉', yang:false, hour:'寅时(3-5)', color:'#9E9E9E', tip:'肺朝百脉。深睡可助肺气交换；咳喘者此时易发作。', route:"起于中焦（胃），下络大肠，环循胃口，上膈属肺。从肺系（气管）横出腋下，沿上臂内侧前缘（手厥阴之前）下行，过肘窝、桡骨内侧缘前缘，入寸口（脉口），经鱼际，止于拇指桡侧端（少商）。分支：从腕后（列缺）直走食指桡侧端，交于手阳明大肠经。", points:["中府","云门","天府","侠白","尺泽","孔最","列缺","经渠","太渊","鱼际","少商"], keyPoints:[{"n":"尺泽","loc":"肘横纹中，肱二头肌腱桡侧凹陷处","fx":"咳嗽、气喘、咽喉肿痛、肘臂挛痛（合穴）"},{"n":"列缺","loc":"桡骨茎突上方，腕横纹上1.5寸","fx":"头痛项强、咳嗽气喘、咽喉肿痛、口歪（络穴，八脉交会穴通任脉）"},{"n":"太渊","loc":"腕掌侧横纹桡侧，桡动脉搏动处","fx":"咳嗽气喘、无脉症、腕臂痛（原穴，脉会太渊）"},{"n":"鱼际","loc":"第1掌骨中点桡侧，赤白肉际处","fx":"咳嗽、咽干、发热（荥穴）"},{"n":"少商","loc":"拇指桡侧指甲角旁","fx":"咽喉肿痛、咳嗽、鼻衄、发热、昏迷（井穴，点刺放血治咽喉肿痛特效）"}], symptoms:"过则肺热咳嗽、胸满、咽喉肿痛、哮喘、痰黄；不及则气短懒言、声低怯、畏寒、易感冒、鼻塞流清涕、皮肤干燥。", formulas:[{"n":"麻黄汤","c":"麻黄、桂枝、杏仁、甘草","fu":"外感风寒表实证：恶寒发热、头痛身痛、无汗而喘"},{"n":"桑菊饮","c":"桑叶、菊花、杏仁、连翘、薄荷、桔梗、甘草、芦根","fu":"风温初起：咳嗽、发热、口微渴"},{"n":"百合固金汤","c":"百合、生地、熟地、麦冬、玄参、当归、白芍、贝母、桔梗、甘草","fu":"肺肾阴虚：咳嗽气喘、咽喉燥痛、痰中带血"}]},

  {wx:3, jing:'手阳明大肠经', zang:'肺', fu:'大肠', gan:'庚', zhi:'寅', yang:true,  hour:'卯时(5-7)', color:'#BDBDBD', tip:'排毒黄金期。宜起床、喝温水、排便；按合谷·曲池。', route:"起于食指桡侧端（商阳），沿食指桡侧上行，经合谷，沿前臂外侧前缘上行至肘外侧（曲池），经上臂外侧前缘上肩（肩髃），出颈（扶突）贯颊，入下齿中，还出挟口两旁（地仓），交人中，左之右、右之左，上挟鼻孔（迎香），交于足阳明胃经。", points:["商阳","二间","三间","合谷","阳溪","偏历","温溜","下廉","上廉","手三里","曲池","肘髎","手五里","臂臑","肩髃","巨骨","天鼎","扶突","口禾髎","迎香"], keyPoints:[{"n":"合谷","loc":"手背第1、2掌骨间，第2掌骨桡侧中点处","fx":"头痛、目赤肿痛、齿痛、口歪、面肿、发热（合谷镇痛要穴，原穴）"},{"n":"曲池","loc":"肘横纹外侧端，屈肘时凹陷中","fx":"咽喉肿痛、齿痛、目赤肿痛、发热、高血压、瘾疹（合穴）"},{"n":"迎香","loc":"鼻翼外缘中点旁，鼻唇沟中","fx":"鼻塞、鼻渊、口歪、面痒"},{"n":"偏历","loc":"阳溪与曲池连线上，腕横纹上3寸","fx":"目赤、耳鸣、鼻衄、水肿（络穴）"},{"n":"阳溪","loc":"腕背横纹桡侧，拇短伸肌腱与拇长伸肌腱之间凹陷中","fx":"头痛、目赤肿痛、齿痛、腕痛（经穴）"},{"n":"商阳","loc":"食指桡侧指甲角旁","fx":"齿痛、咽喉肿痛、耳鸣、昏迷（井穴）"}], symptoms:"过则便秘、口臭、齿痛、目黄、咽喉肿痛、发热；不及则肠鸣泄泻、大便稀溏、肛门重坠、手足无力。", formulas:[{"n":"承气汤类（大承气/小承气/调胃承气）","c":"大黄、芒硝（调胃加甘草；大承气加枳实、厚朴）","fu":"阳明腑实：便秘、腹痛拒按、潮热谵语（需辨证轻重）"},{"n":"白头翁汤","c":"白头翁、黄连、黄柏、秦皮","fu":"热毒痢疾：里急后重、下痢脓血、腹痛"},{"n":"葛根芩连汤","c":"葛根、黄芩、黄连、甘草","fu":"湿热泄泻：身热下利、肛门灼热、喘而汗出"}]},

  // 水·肾膀胱

  {wx:4, jing:'足少阴肾经', zang:'肾', fu:'膀胱', gan:'癸', zhi:'子', yang:false, hour:'酉时(17-19)', color:'#2196F3', tip:'肾藏精。宜静心、枸杞水、揉太溪·涌泉；忌剧烈运动。', route:"起于足小指之下，邪走足心（涌泉），出于然谷之下，循内踝之后（太溪、大钟、水泉、照海），别入跟中，以上腨内（复溜、交信、筑宾），出腘内廉（阴谷），上股内后廉，贯脊属肾络膀胱。其直者，从肾上贯肝膈，入肺中，循喉咙，挟舌本。分支：从肺出络心，注胸中，交于手厥阴心包经。", points:["涌泉","然谷","太溪","大钟","水泉","照海","复溜","交信","筑宾","阴谷","横骨","大赫","气穴","四满","中注","肓俞","商曲","石关","阴都","腹通谷","幽门","步廊","神封","灵墟","神藏","彧中","俞府"], keyPoints:[{"n":"太溪","loc":"内踝尖与跟腱之间凹陷中","fx":"头痛目眩、咽喉肿痛、齿痛、耳鸣、腰痛、月经不调、遗精（原穴，输穴，肾虚要穴）"},{"n":"涌泉","loc":"足底前1/3凹陷处，蜷足时足前部凹陷中","fx":"头痛、头晕、咽喉肿痛、昏厥、小便不利（井穴，回阳九针之一）"},{"n":"照海","loc":"内踝尖下方凹陷中","fx":"咽干、失眠、月经不调、带下、八脉交会穴通阴跷（八脉交会穴）"},{"n":"复溜","loc":"太溪直上2寸，跟腱前缘","fx":"水肿、汗证、泄泻、腰脊痛（经穴，治汗要穴）"},{"n":"肾俞","loc":"第2腰椎棘突下旁开1.5寸","fx":"腰膝酸软、遗精、阳痿、月经不调、耳鸣（肾背俞穴，本条经虽属肾，但俞穴在膀胱经）"}], symptoms:"过则五心烦热、潮热盗汗、口干咽燥、遗精、失眠；不及则畏寒肢冷、腰膝酸软、阳痿遗尿、浮肿、喘咳、听力下降。", formulas:[{"n":"六味地黄丸","c":"熟地、山茱萸、山药、泽泻、茯苓、丹皮","fu":"肾阴虚：腰膝酸软、头晕耳鸣、盗汗遗精、五心烦热"},{"n":"金匮肾气丸","c":"六味地黄丸 + 桂枝、附子","fu":"肾阳虚：腰痛脚软、下半身冷感、小便不利"},{"n":"真武汤","c":"茯苓、白芍、白术、生姜、附子","fu":"肾阳虚水泛：小便不利、四肢沉重、浮肿、振振欲擗地"},{"n":"知柏地黄丸","c":"六味地黄丸 + 知母、黄柏","fu":"阴虚火旺：潮热盗汗、口干咽痛、遗精"}]},

  {wx:4, jing:'足太阳膀胱经', zang:'肾', fu:'膀胱', gan:'壬', zhi:'亥', yang:true,  hour:'申时(15-17)', color:'#42A5F5', tip:'多喝水、拍打屁股上方膀脱经助排毒；可学习记忆。', route:"起于目内眦（睛明），上额（攒竹、眉冲、曲差），交巅（百会旁，五处、承光、通天、络却、玉枕、天柱）。分支：从巅至耳上角。其直者，从巅入络脑，还出别下项（风门、肺俞…等背俞穴），循肩膊内，挟脊抵腰中，入循膂，络肾属膀胱。分支：从腰中下挟脊贯臀（八髎、会阳、承扶），入腘中（殷门、浮郄、委阳、委中）。另一支：从膊内左右别下贯胛（附分、魄户…秩边），挟脊内，过髀枢（环跳外），循髀外后廉下合腘中，以下贯腨内（合阳、承筋、承山），出外踝之后（飞扬、跗阳），循京骨（昆仑、仆参、申脉、金门、京骨、束骨、足通谷）至小指外侧端（至阴），交于足少阴肾经。", points:["睛明","攒竹","眉冲","曲差","五处","承光","通天","络却","玉枕","天柱","大杼","风门","肺俞","厥阴俞","心俞","督俞","膈俞","肝俞","胆俞","脾俞","胃俞","三焦俞","肾俞","气海俞","大肠俞","关元俞","小肠俞","膀胱俞","中膂俞","白环俞","上髎","次髎","中髎","下髎","会阳","承扶","殷门","浮郄","委阳","委中","附分","魄户","膏肓","神堂","膈关","魂门","阳纲","意舍","胃仓","肓门","志室","胞肓","秩边","合阳","承筋","承山","飞扬","跗阳","昆仑","仆参","申脉","金门","京骨","束骨","足通谷","至阴"], keyPoints:[{"n":"委中","loc":"腘横纹中点","fx":"腰背委中求，主治腰背痛、下肢痿痹、急性腰扭伤、腹痛吐泻（五输合穴）"},{"n":"昆仑","loc":"外踝尖与跟腱之间凹陷中","fx":"主治头痛、项强、目眩、肩背拘急、难产（经穴）"},{"n":"至阴","loc":"足小趾外侧趾甲角旁","fx":"胎位不正、难产、头痛、目痛（井穴，灸治胎位不正特效）"},{"n":"睛明","loc":"目内眦角稍上方凹陷处","fx":"近视、目赤肿痛、目翳、夜盲、青光眼"},{"n":"肺俞","loc":"第3胸椎棘突下旁开1.5寸","fx":"咳嗽、气喘、鼻塞、背痛（肺背俞穴）"},{"n":"肾俞","loc":"第2腰椎棘突下旁开1.5寸","fx":"腰膝酸软、遗精、阳痿、月经不调、耳鸣（肾背俞穴）"},{"n":"承山","loc":"小腿后面正中，腓肠肌两肌腹间凹陷","fx":"小腿抽筋、痔疮、便秘、腰背痛"}], symptoms:"过则目赤肿痛、鼻塞鼻渊、项强背痛、小便短赤涩痛；不及则遗尿、尿频清长、腰背酸痛、畏寒肢冷、目视不明。", formulas:[{"n":"五苓散","c":"猪苓、泽泻、白术、茯苓、桂枝","fu":"膀胱气化不利：小便不利、头痛微热、水肿、渴不欲饮"},{"n":"八正散","c":"见小肠经条","fu":"湿热淋证"},{"n":"羌活胜湿汤","c":"羌活、独活、川芎、蔓荆子、防风、藁本、炙甘草","fu":"风湿在表：头痛身重、肩背不可回顾、腰脊重痛"}]}

];

// ====== 面诊数据 ======

var MZ_SVG='<svg viewBox="-90 -10 420 320" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:600px;display:block;margin:0 auto"><ellipse cx="140" cy="145" rx="82" ry="122" fill="#FFFDE7" stroke="#A1887F" stroke-width="1.2"/><path d="M68 95 Q140 50 212 95" stroke="#5D4037" stroke-width="0.8" fill="none" opacity="0.4"/><ellipse cx="140" cy="72" rx="34" ry="13" fill="#FFCDD2" stroke="#E57373" stroke-width="0.6" opacity="0.78"/><text x="140" y="75" text-anchor="middle" font-size="8" fill="#B71C1C" font-weight="700" stroke="white" stroke-width="2.2" paint-order="stroke">额·心</text><ellipse cx="140" cy="115" rx="8" ry="5" fill="#FFE0B2" stroke="#FFB74D" stroke-width="0.6" opacity="0.78"/><text x="140" y="118" text-anchor="middle" font-size="5" fill="#E65100" font-weight="700" stroke="white" stroke-width="2.2" paint-order="stroke">印堂·肺</text><ellipse cx="140" cy="176" rx="10" ry="13" fill="#FFE0B2" stroke="#FFB74D" stroke-width="0.6" opacity="0.78"/><text x="140" y="179" text-anchor="middle" font-size="6" fill="#E65100" font-weight="700" stroke="white" stroke-width="2.2" paint-order="stroke">鼻准·脾</text><ellipse cx="140" cy="176" rx="17" ry="9" fill="#FFF3E0" stroke="#FB8C00" stroke-width="0.6" opacity="0.78"/><text x="95" y="170" text-anchor="middle" font-size="6" fill="#E65100" font-weight="700" stroke="white" stroke-width="2.2" paint-order="stroke">鼻翼·胃</text><ellipse cx="108" cy="156" rx="12" ry="9" fill="#C8E6C9" stroke="#66BB6A" stroke-width="0.6" opacity="0.78"/><text x="108" y="159" text-anchor="middle" font-size="6" fill="#1B5E20" font-weight="700" stroke="white" stroke-width="2.2" paint-order="stroke">左颧·肝</text><ellipse cx="192" cy="156" rx="12" ry="9" fill="#FFE0B2" stroke="#FFB74D" stroke-width="0.6" opacity="0.78"/><text x="192" y="159" text-anchor="middle" font-size="6" fill="#E65100" font-weight="700" stroke="white" stroke-width="2.2" paint-order="stroke">右颧·肺</text><ellipse cx="88" cy="198" rx="9" ry="10" fill="#FFE0B2" stroke="#FFB74D" stroke-width="0.6" opacity="0.78"/><text x="88" y="201" text-anchor="middle" font-size="5" fill="#E65100" font-weight="700" stroke="white" stroke-width="2.2" paint-order="stroke">左颊·大肠</text><ellipse cx="192" cy="198" rx="9" ry="10" fill="#DCEDC8" stroke="#9CCC65" stroke-width="0.6" opacity="0.78"/><text x="192" y="201" text-anchor="middle" font-size="5" fill="#33691E" font-weight="700" stroke="white" stroke-width="2.2" paint-order="stroke">右颊·胆</text><ellipse cx="140" cy="218" rx="18" ry="5" fill="#F8BBD0" stroke="#F06292" stroke-width="0.6" opacity="0.78"/><text x="140" y="220" text-anchor="middle" font-size="6" fill="#AD1457" font-weight="700" stroke="white" stroke-width="2.2" paint-order="stroke">唇·脾胃</text><ellipse cx="140" cy="252" rx="42" ry="8" fill="#B2EBF2" stroke="#4DD0E1" stroke-width="0.6" opacity="0.78"/><text x="140" y="255" text-anchor="middle" font-size="7" fill="#00838F" font-weight="700" stroke="white" stroke-width="2.2" paint-order="stroke">地阁·肾</text><ellipse cx="58" cy="145" rx="7" ry="14" fill="#E1F5FE" stroke="#4FC3F7" stroke-width="0.6" opacity="0.78"/><text x="30" y="100" text-anchor="middle" font-size="6" fill="#0277BD" font-weight="700" stroke="white" stroke-width="2.2" paint-order="stroke">左耳·肾</text><ellipse cx="222" cy="145" rx="7" ry="14" fill="#E1F5FE" stroke="#4FC3F7" stroke-width="0.6" opacity="0.78"/><text x="250" y="100" text-anchor="middle" font-size="6" fill="#0277BD" font-weight="700" stroke="white" stroke-width="2.2" paint-order="stroke">右耳·肾</text><line x1="140" y1="190" x2="140" y2="208" stroke="#CE93D8" stroke-width="1" opacity="0.6"/><line x1="140" y1="200" x2="40" y2="245" stroke="#CE93D8" stroke-width="0.8" stroke-dasharray="3,2" opacity="0.7"/><text x="40" y="248" text-anchor="middle" font-size="6" fill="#8E24AA" font-weight="700" stroke="white" stroke-width="2.2" paint-order="stroke">人中·膀胱</text><path d="M86 112 Q98 102 116 110 Q124 113 128 116" stroke="#3E2723" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M152 116 Q156 113 164 110 Q182 102 194 112" stroke="#3E2723" stroke-width="2.2" fill="none" stroke-linecap="round"/><ellipse cx="108" cy="132" rx="10" ry="6" fill="white" stroke="#5D4037" stroke-width="0.8"/><ellipse cx="172" cy="132" rx="10" ry="6" fill="white" stroke="#5D4037" stroke-width="0.8"/><circle cx="108" cy="132" r="3" fill="#37474F"/><circle cx="172" cy="132" r="3" fill="#37474F"/><circle cx="109" cy="130" r="0.8" fill="white"/><circle cx="173" cy="130" r="0.8" fill="white"/><line x1="140" y1="140" x2="140" y2="183" stroke="#A1887F" stroke-width="1.0"/><path d="M126 183 Q140 198 154 183 Q152 192 140 192 Q128 192 126 183 Z" fill="#FFE0B2" stroke="#A1887F" stroke-width="0.9"/><ellipse cx="135" cy="186" rx="1.6" ry="2.2" fill="#A1887F"/><ellipse cx="145" cy="186" rx="1.6" ry="2.2" fill="#A1887F"/><path d="M128 213 Q140 207 152 209 Q160 207 162 213 Q150 220 140 220 Q130 220 128 213 Z" fill="#F8BBD0" stroke="#C2185B" stroke-width="0.7"/><path d="M52 130 Q44 145 52 162 Q60 165 66 158 L66 134 Q60 130 52 130 Z" fill="#E1F5FE" stroke="#4FC3F7" stroke-width="0.8"/><path d="M56 140 Q54 145 56 152" stroke="#4FC3F7" stroke-width="0.5" fill="none"/><path d="M228 130 Q236 145 228 162 Q220 165 214 158 L214 134 Q220 130 228 130 Z" fill="#E1F5FE" stroke="#4FC3F7" stroke-width="0.8"/><path d="M224 140 Q226 145 224 152" stroke="#4FC3F7" stroke-width="0.5" fill="none"/><line x1="140" y1="58" x2="140" y2="18" stroke="#F9A825" stroke-width="0.8" stroke-dasharray="3,2" opacity="0.7"/><circle cx="140" cy="58" r="3" fill="#F9A825" stroke="white" stroke-width="1.2"/><text x="140" y="18" text-anchor="middle" font-size="6" fill="#F9A825" font-weight="700" stroke="white" stroke-width="2.2" paint-order="stroke">神庭·督脉</text><line x1="113" y1="120" x2="55" y2="72" stroke="#2E7D32" stroke-width="0.8" stroke-dasharray="3,2" opacity="0.7"/><circle cx="113" cy="120" r="3" fill="#2E7D32" stroke="white" stroke-width="1.2"/><text x="55" y="72" text-anchor="start" font-size="6" fill="#2E7D32" font-weight="700" stroke="white" stroke-width="2.2" paint-order="stroke">攒竹·膀胱</text><line x1="188" y1="132" x2="262" y2="92" stroke="#1A237E" stroke-width="0.8" stroke-dasharray="3,2" opacity="0.7"/><circle cx="188" cy="132" r="3" fill="#1A237E" stroke="white" stroke-width="1.2"/><text x="262" y="92" text-anchor="start" font-size="6" fill="#1A237E" font-weight="700" stroke="white" stroke-width="2.2" paint-order="stroke">瞳子髎·胆</text><line x1="128" y1="172" x2="28" y2="100" stroke="#43A047" stroke-width="0.8" stroke-dasharray="3,2" opacity="0.7"/><circle cx="128" cy="172" r="3" fill="#43A047" stroke="white" stroke-width="1.2"/><text x="28" y="100" text-anchor="end" font-size="6" fill="#43A047" font-weight="700" stroke="white" stroke-width="2.2" paint-order="stroke">迎香·大肠</text><line x1="168" y1="146" x2="252" y2="128" stroke="#EF6C00" stroke-width="0.8" stroke-dasharray="3,2" opacity="0.7"/><circle cx="168" cy="146" r="3" fill="#EF6C00" stroke="white" stroke-width="1.2"/><text x="252" y="128" text-anchor="start" font-size="6" fill="#EF6C00" font-weight="700" stroke="white" stroke-width="2.2" paint-order="stroke">四白·胃</text><line x1="140" y1="228" x2="140" y2="292" stroke="#FF6F00" stroke-width="0.8" stroke-dasharray="3,2" opacity="0.7"/><circle cx="140" cy="228" r="3" fill="#FF6F00" stroke="white" stroke-width="1.2"/><text x="140" y="292" text-anchor="middle" font-size="6" fill="#FF6F00" font-weight="700" stroke="white" stroke-width="2.2" paint-order="stroke">承浆·任脉</text><text x="-85" y="5" font-size="6" fill="#5D4037">○ 经络穴位   色块=脏腑反射区（《灵枢·五色》面诊分部）</text></svg>'

var MZ_COLORS=JSON.parse('[{"c":"面色苍白","col":"#F5F5F5","b":"#E0E0E0","jg":"血虚证、失血、阳虚","ys":"肺气虚、贫血、虚寒","jl":"补气养血（红枣、桂圆、阿胶）；忌生冷。"},{"c":"面色萎黄","col":"#FFF9C4","b":"#FDD835","jg":"脾胃虚弱、气血不足","ys":"脾虚湿盛、营养不良","jl":"健脾益气（山药、茯苓，白扁豆）；忌肥甘厚腻。"},{"c":"面色潮红","col":"#FFCDD2","b":"#EF5350","jg":"阴虚内热、实热","ys":"阴虚火旺、面部潮热、午后更甚","jl":"滋阴降火（麦冬、沙参、石斛）；忌辛辣温热。"},{"c":"面色青紫","col":"#B3E5FC","b":"#0288D1","jg":"气血瘀滞、心肺功能异常","ys":"气滞血瘀、呼吸不畅、疼痛固定","jl":"活血化瘀（三七、丹参、山楂）；适度运动。"},{"c":"面色黧黑","col":"#D7CCC8","b":"#6D4C41","jg":"肾虚、水饮内停","ys":"肾阳虚衰、面色黧黑无华、畏寒肢冷","jl":"温补肾阳（黑豆、核桃、肉桂）；早睡养肾。"},{"c":"面色黄而鲜明","col":"#FFF176","b":"#FBC02D","jg":"湿热内蕴（阳黄）","ys":"肝胆湿热、目黄尿黄、口苦胁痛","jl":"清热利湿（茵陈、薏苡仁）；忌酒。"},{"c":"面色黄而晦暗","col":"#FFF59D","b":"#F9A825","jg":"寒湿困脾（阴黄）","ys":"脾胃寒湿、脍腹胀满、大便溏泄","jl":"温中祛湿（干姜，白术、陈皮）；忌寒凉。"},{"c":"面色淡白虚浮","col":"#ECEFF1","b":"#B0BEC5","jg":"脾肾阳虚、水湿内停","ys":"脾肾两虚、浮肿、畏寒、便溏","jl":"温补脾肾（党参，白术、肉桂）；忌熬夜。"},{"c":"面色红赤","col":"#FF8A80","b":"#D32F2F","jg":"实热证、热在气分","ys":"高热、头痛、口渴、便秘","jl":"清热泻火（菊花、金银花、绿豆）；多饮水。"},{"c":"面色青白","col":"#E1F5FE","b":"#4FC3F7","jg":"虚寒证、气血两虚","ys":"阳气不足、畏寒喜暖、痛处喜按","jl":"温补气血（羊肉、红糖、姜）；避寒保暖。"}]');

var MZ_DETAILS=JSON.parse('[{"bu":"额区皱纹","jg":"心脾两虚、睡眠不佳","ys":"川字纹-肝气郁结；横纹-心气耗损"},{"bu":"眉间竖纹","jg":"肺气不宣，呼吸不畅","ys":"印堂悬针纹-心肺功能偏弱"},{"bu":"眼袋/黑眼圈","jg":"脾虚湿盛、肾精不足","ys":"下眼睑肿-脾湿；青黑-肾虚血瘀"},{"bu":"眼白红血丝","jg":"肝火上炎、肺热","ys":"眼白发红-肝火/肺热；黄染-肝胆湿热"},{"bu":"鼻梁色斑","jg":"肝郁气滞","ys":"鼻梁长斑-肝气不舒、情志郁结"},{"bu":"鼻翼红/酒糟鼻","jg":"脾胃湿热、肺热","ys":"鼻翼红-脾胃积热；鼻头红-肺胃热盛"},{"bu":"唇色淡白","jg":"气血两虚、脾虚","ys":"唇淡白-血虚；唇青紫-气滞血瘀"},{"bu":"唇色深红","jg":"阴虚火旺、实热","ys":"唇红而干-阴虚津亏；唇红肿痛-实热"},{"bu":"口周暗沉","jg":"脾胃虚弱、妇科","ys":"口周发青-下焦虚寒；发黄-脾胃湿困"},{"bu":"人中色暗/沟浅","jg":"肾虚、泌尿生殖","ys":"人中浅平-生育力偏弱；色暗-肾虚血瘀"},{"bu":"下颌痘痘","jg":"肾虚、内分泌","ys":"下巴痘-内分泌/肾虚；姨妈前加重-冲任失调"},{"bu":"面颊色斑","jg":"肝郁血瘀、气滞","ys":"颧骨斑-肝郁气滞；黄褐斑-气血瘀滞"},{"bu":"面部浮肿","jg":"脾肾阳虚、水湿内停","ys":"晨起浮肿-脾虚；午后腿肿-肾虚"},{"bu":"面部油脂多","jg":"湿热内蕴、脾胃湿热","ys":"T区油-脾胃湿热；全脸油-湿热体质"},{"bu":"面部干燥/脱皮","jg":"阴虚血燥、肺阴不足","ys":"脸颊干-阴虚；全脸干-血虚风燥"}]');

var MZ_TIZHI=JSON.parse('[{"t":"平和质","col":"#4CAF50","jg":"面色红润有光泽，肤色均匀，眼神明亮，唇色淡红，精力充沛。","ys":"偶尔熬夜后略暗沉，休息后即恢复。"},{"t":"气虚质","col":"#2196F3","jg":"面色偏白或淡黄，缺乏光泽，唇色偏淡，眼神欠佳，易疲劳面容，眼袋常见。","ys":"语弱声低，面部肌肉松弛，缺乏神采。"},{"t":"阳虚质","col":"#0D47A1","jg":"面色晄白（白而虚浮），缺乏血色，唇色淡紫，喜暖畏寒面容，神情偏静。","ys":"受寒后面色更白，腹部怕冷，冬季面唇青紫。"},{"t":"阴虚质","col":"#F44336","jg":"面色偏红或颧红（午后更显），皮肤略干，唇红而偏干，眼睛干涩，面容消瘦。","ys":"面部潮红，五心烦热，口干咽燥，皱纹偏早。"},{"t":"痰湿质","col":"#FF9800","jg":"面部油脂分泌较多，皮肤偏白或黄，体型丰腴，面部略浮肿，眼睑偏肿。","ys":"面部黏腻感，出汗后更明显。"},{"t":"湿热质","col":"#E65100","jg":"面部偏红或黄赤，油腻感强，易生痤疮（红肿热痛），口气偏重。","ys":"面部潮热，口苦咽干，夏季加重。"},{"t":"血瘀质","col":"#9C27B0","jg":"面色晦暗或青紫，唇色偏暗，面部色斑较多（固定不退），两颧有血丝。","ys":"面色黧黑，眼眶暗黑，舌下脉络曲张。"},{"t":"气郁质","col":"#00BCD4","jg":"面部神情抑郁，面容偏瘦，面色暗淡或苍白，面部易生色斑（肝斑）。","ys":"爱叹气，眉间易生川字纹，情志不畅写在脸上。"},{"t":"特禀质","col":"#795548","jg":"面部易过敏（红斑/瘙痒/湿疹），皮肤薄弱，对外界刺激敏感。","ys":"面部常有过敏表现，鼻周/眼周明显，季节性加重。"}]');

var MZ_ZANGFU=JSON.parse('[{"jing":"手太阴肺经","bu":"鼻翼两侧","jg":"肺主皮毛，开窍于鼻；肺气不足则鼻翼色淡，肺热则鼻翼发红。"},{"jing":"手阳明大肠经","bu":"鼻翼外缘（迎香穴区）","jg":"大肠经挟鼻孔，大肠积热则鼻翼红肿。"},{"jing":"足阳明胃经","bu":"前额、发际、眼下、面颊","jg":"胃经循行于面部前侧，胃气血衰则面部肌肉松弛，额部失养。"},{"jing":"足太阴脾经","bu":"口唇四周","jg":"脾开窍于口，其华在唇；脾虚则唇色淡白，脾热则唇色深红。"},{"jing":"手少阴心经","bu":"面部整体光泽（额部为主）","jg":"心主血脉，其华在面；心血充足则面色红润，心血不足则面色苍白无华。"},{"jing":"足太阳膀胱经","bu":"眼睑、额角","jg":"膀胱经起于目内眦，上额交巅；膀胱经气血不足则眼睑浮肿、额部失养。"},{"jing":"足少阴肾经","bu":"下颌、颏部（下巴）","jg":"肾藏精，其华在发，开窍于耳；肾虚则下颌肌肉萎缩，面色黧黑。"},{"jing":"足少阳胆经","bu":"额角（太阳穴区域）","jg":"胆经循行于额角，胆热上炎则额角红肿疼痛。"},{"jing":"足厥阴肝经","bu":"眉间（眉部）、面颊","jg":"肝经上出额，与督脉会于巅；肝郁则眉间川字纹、颧部黄褐斑。"}]');

var MZ_JINGLUO_FACE=JSON.parse('[{"jing":"手阳明大肠经","bu":"鼻翼外侧（迎香穴）","route":"从缺盆上颈，贯面颊，入下齿中，挟鼻孔（迎香）\u2014\u2014大肠热邪上攻面部则鼻翼红肿。","fx":"鼻翼红-清大肠热（桑叶、菊花泡水）；口唇干燥-润大肠（蜂蜜、梨）。"},{"jing":"足阳明胃经","bu":"面部正面（额/眼下/面颊/上唇）","route":"起于鼻旁（迎香），上循发际（头维），下循面颔（颊车、下关），环唇（地仓）\u2014\u2014胃经气血盛衰直接显于面部前侧。","fx":"面色萎黄-补胃气（山药、小米）；面色潮红-清胃热（苦瓜、绿豆）。"},{"jing":"足太阴脾经","bu":"口唇四周","route":"挟咽连舌本，散舌下\u2014\u2014脾开窍于口，其华在唇，气血不足唇色首先反映。","fx":"唇淡白-补脾血（红枣、龙眼）；唇色深红-清脾热（薏米、冬瓜）。"},{"jing":"手少阴心经","bu":"面部整体光泽（额部为主）","route":"从心系上肺，下出腋下，上行于面部\u2014\u2014心主血脉，其华在面，心气血盛则面色红润有光。","fx":"面色苍白/心悸-补心血（桂圆、红豆）；面红心烦-清心火（莲子心、淡竹叶）。"},{"jing":"足太阳膀胱经","bu":"眼睑、额角","route":"起于目内眦（睛明），上额交巅\u2014\u2014膀胱经气血不足则眼睑失养，额部光泽减退。","fx":"眼睑浮肿-温补肾阳（肉桂茶）；眼睑色暗-养血明目（枸杞菊花茶）。"},{"jing":"足少阴肾经","bu":"下颌、颏部（下巴）","route":"从肺出络心，注胸中\u2014\u2014肾精不足则下颌肌肉萎缩，面色黧黑。","fx":"下巴松垂/色暗-补肾填精（黑芝麻、核桃）；耳前色暗-养肾阴。"},{"jing":"足少阳胆经","bu":"额角、太阳穴区域","route":"起于目锐眦，上抵头角（额角），下耳后\u2014\u2014胆经行于面部侧面，胆热上炎则额角红肿疼痛。","fx":"额角色斑-疏肝利胆（玫瑰花茶、山楂）；太阳穴胀痛-清胆热（茵陈）。"},{"jing":"足厥阴肝经","bu":"眉间、颧部","route":"上出额，与督脉会于巅\u2014\u2014肝经循行于面部上部与侧面，肝郁则眉间川字纹、颧部黄褐斑。","fx":"眉间竖纹/黄褐斑-疏肝解郁（玫瑰花、陈皮、柴胡）；面色青暗-养肝血（枸杞、桑葚）。"},{"jing":"手少阳三焦经","bu":"额角侧面、耳前","route":"从膻中上出缺盆，上项，系耳后，直上出耳上角\u2014\u2014三焦经行于面部侧面，三焦气机不畅则面部侧边晦暗。","fx":"耳前色暗-调三焦气（香附、枳壳）；面部油腻-清三焦湿热（薏米、赤小豆）。"},{"jing":"手厥阴心包经","bu":"面部整体侧面","route":"从胸中出属心包络，下膈历络三焦\u2014\u2014心包经代心受邪，心包热则面部潮红，心包寒则面色苍白。","fx":"面红心烦-清心包热（淡竹叶、莲子心）；面白心悸-温心阳（桂枝）。"},{"jing":"手太阴肺经","bu":"鼻（肺之窍）、眉间","route":"肺主气，朝百脉，开窍于鼻，其变动在皮——肺气通于鼻，眉间（印堂）亦属肺，肺热则鼻干、易外感。","fx":"鼻干、易感冒-补肺气（黄芪、百合、银耳）；眉间发青-宣肺（紫苏）。"},{"jing":"手太阳小肠经","bu":"颧部、目外眦","route":"手太阳小肠经循颈上颊，至目锐眦（外眼角），却入耳中——小肠热邪上炎则颧红、目外眦赤。","fx":"颧红、目赤-清小肠热（竹叶、灯心草）；面颊生疮-利小肠（赤小豆）。"}]');



function toggleMianZhen(){

  var panel=document.getElementById('bz-mianzhen');

  if(!panel)return;

  if(panel.style.display==='none'){

    panel.style.display='block';

    renderMianZhen();

  } else {

    panel.style.display='none';

  }

}





function renderJingLuo(){

  const c=document.getElementById('bz-jingluo-list');

  if(!c||!BZ_PILLARS)return;

  const JX_GW={甲:'木',乙:'木',丙:'火',丁:'火',戊:'土',己:'土',庚:'金',辛:'金',壬:'水',癸:'水'};

  const JX_ZW={子:'水',丑:'土',寅:'木',卯:'木',辰:'土',巳:'火',午:'火',未:'土',申:'金',酉:'金',戌:'土',亥:'水'};

  const JX_CANG={子:['癸'],丑:['己','癸','辛'],寅:['甲','丙','戊'],卯:['乙'],辰:['戊','乙','癸'],巳:['丙','庚','戊'],午:['丁','己'],未:['己','丁','乙'],申:['庚','壬','戊'],酉:['辛'],戌:['戊','辛','丁'],亥:['壬','甲']};

  const JX_WM={'木':0,'火':1,'土':2,'金':3,'水':4};

  function csJL(g,z){

    const s=[0,0,0,0,0];

    s[JX_WM[JX_GW[g]]]+=2;

    s[JX_WM[JX_ZW[z]]]+=1;

    (JX_CANG[z]||[]).forEach(x=>{s[JX_WM[JX_GW[x]]]+=0.5;});

    return s;

  }

  function nsJL(p){

    const s=[0,0,0,0,0];

    const ws=[1,1.5,2,1];

    p.forEach((p2,i)=>{const c2=csJL(p2[0],p2[1]);c2.forEach((v,j)=>{s[j]+=v*ws[i];});});

    return s.map(Math.round);

  }

  const yy=BZ_TIME_STATE.selectedLiuNianYear||new Date().getFullYear();

  const selLy=BZ_TIME_STATE.selectedLiuYue;

  const selLr=BZ_TIME_STATE.selectedLiuRi;

  const nowL=Lunar.fromDate(new Date());

  const liuYueGZ=selLy?Lunar.fromYmd(yy,selLy,15).getMonthInGanZhi():nowL.getMonthInGanZhi();

  let liuRiGZ=nowL.getDayInGanZhi();

  if(selLr!==null&&selLy){

    const jq=['立春','惊蛰','清明','立夏','芒种','小暑','立秋','白露','寒露','立冬','大雪','小寒'];

    const l0=Lunar.fromYmd(yy,1,1);

    const jqt=l0.getJieQiTable();

    const jqName=jq[selLy-1]||jq[nowL.getMonth()];

    const jqStart=jqt[jqName];

    if(jqStart){const startL=Lunar.fromSolar(jqStart);liuRiGZ=startL.next(selLr-1).getDayInGanZhi();}

  }

  const natal=nsJL(BZ_PILLARS);

  const ri=JX_WM[JX_GW[BZ_PILLARS[2][0]]];

  const dyScore=BZ_DA_YUN&&BZ_DA_YUN.length>0?csJL(BZ_DA_YUN[0].ganZhi[0],BZ_DA_YUN[0].ganZhi[1]):[0,0,0,0,0];

  const lnScore=BZ_LN_GZ?csJL(BZ_LN_GZ[0],BZ_LN_GZ[1]):[0,0,0,0,0];

  const lyScore=liuYueGZ?csJL(liuYueGZ[0],liuYueGZ[1]):[0,0,0,0,0];

  const lrScore=liuRiGZ?csJL(liuRiGZ[0],liuRiGZ[1]):[0,0,0,0,0];

  const combined=natal.map((v,i)=>Math.round(v*2+dyScore[i]+lnScore[i]*0.5+lyScore[i]*0.3+lrScore[i]*0.1));

  const riS=combined[ri]||1;

  const rows=JL_MERIDIANS.map(m=>{

    const w=m.yang?0.4:0.6;

    const sc=Math.round(combined[m.wx]*w);

    const ratio=combined[m.wx]/riS;

    let st='平';

    if(m.wx===ri){st='本主';}

    else if(ratio>=1.5){st='过旺';}

    else if(ratio>=1.0){st='旺';}

    else if(ratio<=0.2){st='亏虚';}

    else if(ratio<=0.4){st='偏弱';}

    return{...m, score:sc, ratio, status:st};

  });

  const now=new Date();

  const curSHI=Math.floor((now.getHours()*60+now.getMinutes())/120);

  const SHI_NAMES=['子','丑','寅','卯','辰','巳','午','未','申','酉','戌','亥'];

  const SHI_RANGES=['23-01','01-03','03-05','05-07','07-09','09-11','11-13','13-15','15-17','17-19','19-21','21-23'];

  const curShiName=SHI_NAMES[curSHI];

  const OPEN_MAP={子:'足少阳胆经',丑:'足厥阴肝经',寅:'手太阴肺经',卯:'手阳明大肠经',辰:'足阳明胃经',巳:'足太阴脾经',午:'手少阴心经',未:'手太阳小肠经',申:'足太阳膀胱经',酉:'足少阴肾经',戌:'手厥阴心包经',亥:'手少阳三焦经'};

  const openJing=OPEN_MAP[curShiName];

  const SHI_ORDER=['子','丑','寅','卯','辰','巳','午','未','申','酉','戌','亥'];

  rows.sort((a,b)=>{

    const ao=a.jing===openJing?1:0;

    const bo=b.jing===openJing?1:0;

    if(bo-ao!==0)return bo-ao;

    const aShi=a.hour.charAt(0);

    const bShi=b.hour.charAt(0);

    const aOrder=SHI_ORDER.indexOf(aShi);

    const bOrder=SHI_ORDER.indexOf(bShi);

    return aOrder-bOrder;

  });

  const maxSc=Math.max(...rows.map(r=>r.score))||1;

  let html='<div style="font-size:11px;color:#666;padding:4px 0 8px 0;line-height:1.5">本地设备时间：<b>'+now.toLocaleString('zh-CN',{hour12:false})+'</b> · 当前时辰 <span style="color:#2E7D32;font-weight:700">'+curShiName+'时 '+SHI_RANGES[curSHI]+'</span> · 主气开穴：<b>'+openJing+'</b>（子午流注气血最旺）<br><span style="color:#888">💡 点击每行可查看：循行路线 · 全部穴位 · 主要穴位 · 过/不及症状 · 对应经方</span></div>';

  rows.forEach(r=>{

    const pct=Math.round(r.score/maxSc*100);

    const isMain=r.wx===ri;

    const isOpen=r.jing===openJing;

    const cardBg=isOpen?'linear-gradient(90deg,#E8F5E9 0%,#fff 100%)':isMain?'linear-gradient(90deg,#FFF8E1 0%,#fff 100%)':'#fff';

    const borderColor=isOpen?'#81C784':isMain?'#FFB300':'#ddd';

    const ptsHtml=(r.points||[]).map((p,i)=>(i?'、':'')+p).join('、');

    const kpHtml=(r.keyPoints||[]).map(kp=>

      '<div style="margin:6px 0;padding:6px 8px;background:#FFF3E0;border-left:3px solid '+r.color+';border-radius:0 4px 4px 0;font-size:11px;line-height:1.5">'+

      '<div style="font-weight:700;color:'+r.color+';font-size:12px">'+kp.n+'</div>'+

      '<div style="color:#666;margin:1px 0;font-size:10px">📍 '+kp.loc+'</div>'+

      '<div style="color:#444">💊 '+kp.fx+'</div></div>'

    ).join('');

    const fmlHtml=(r.formulas||[]).map(f=>

      '<div style="margin:6px 0;padding:6px 8px;background:#E3F2FD;border-left:3px solid #1976D2;border-radius:0 4px 4px 0;font-size:11px;line-height:1.5">'+

      '<div style="font-weight:700;color:#0D47A1;font-size:12px">'+f.n+'</div>'+

      '<div style="color:#555;margin:1px 0;font-size:10px">组成：'+f.c+'</div>'+

      '<div style="color:#444">主治：'+f.fu+'</div></div>'

    ).join('');

    html+='<div style="margin-bottom:8px;border:1px solid '+borderColor+';border-radius:6px;background:'+cardBg+';overflow:hidden">'+

      '<div onclick="var d=this.nextElementSibling;d.style.display=d.style.display===\'block\'?\'none\':\'block\';var c=d.querySelector(\'details\');if(c)c.open=true;" style="display:flex;align-items:center;gap:8px;padding:8px 10px;cursor:pointer;user-select:none">'+

      '<span style="display:inline-block;width:10px;height:26px;border-radius:2px;background:'+r.color+';flex-shrink:0"></span>'+

      '<span style="font-weight:'+(isOpen?'800':isMain?'700':'600')+';color:'+(isOpen?'#1B5E20':isMain?r.color:'#333')+';flex:1;font-size:13px">'+r.jing+'</span>'+

      '<span style="font-size:11px;color:#888">'+r.zang+'/'+r.fu+' · '+(r.yang?'阳经':'阴经')+' · '+r.hour+'</span>'+

      '<div style="width:60px;height:10px;background:#f0f0f0;border-radius:5px;overflow:hidden"><div style="width:'+pct+'%;height:100%;background:'+r.color+';opacity:'+(r.yang?0.7:0.95)+'"></div></div>'+

      '<span style="width:28px;text-align:right;font-weight:700;color:'+r.color+';font-size:12px">'+r.score+'</span>'+

      '<span style="width:36px;text-align:center;font-size:10px;color:'+(r.status==='过旺'?'#C62828':r.status==='旺'?'#E65100':r.status==='偏弱'?'#F9A825':r.status==='亏虚'?'#757575':isMain?'#2E7D32':'#888')+';background:'+(r.status==='过旺'?'#FFEBEE':r.status==='旺'?'#FFF3E0':r.status==='偏弱'?'#FFFDE7':r.status==='亏虚'?'#FAFAFA':isMain?'#E8F5E9':'#FAFAFA')+';padding:1px 4px;border-radius:3px">'+r.status+'</span>'+

      '<span style="color:#bbb;font-size:14px;margin-left:2px">▼</span></div>'+

      '<div style="display:none;padding:4px 12px 10px 12px;background:#FAFAFA;border-top:1px solid #eee">'+

      '<div style="margin:6px 0;padding:6px 8px;background:#FFFDE7;border-left:3px solid #F57F17;border-radius:0 4px 4px 0;font-size:11px;line-height:1.6;color:#5D4037">'+

      '<div style="font-weight:700;color:#F57F17;font-size:12px;margin-bottom:2px">📍 循行路线</div>'+(r.route||'暂无')+'</div>'+

      '<details style="margin:6px 0"><summary style="cursor:pointer;font-size:12px;color:#2E7D32;font-weight:700;padding:4px 0">🔘 全部穴位（共 '+(r.points||[]).length+' 穴）</summary><div style="padding:8px;background:#F1F8E9;border-radius:4px;font-size:11px;line-height:1.8;color:#33691E">'+ptsHtml+'</div></details>'+

      '<details open style="margin:6px 0"><summary style="cursor:pointer;font-size:12px;color:#E65100;font-weight:700;padding:4px 0">⭐ 主要穴位（特定穴要穴）</summary><div style="padding:4px 0">'+kpHtml+'</div></details>'+

      '<details style="margin:6px 0"><summary style="cursor:pointer;font-size:12px;color:#C62828;font-weight:700;padding:4px 0">🌡️ 过与不及之症状</summary><div style="margin-top:4px;padding:8px;background:#FFEBEE;border-radius:4px;font-size:11px;line-height:1.6;color:#B71C1C">'+(r.symptoms||'暂无')+'</div></details>'+

      '<details style="margin:6px 0"><summary style="cursor:pointer;font-size:12px;color:#0D47A1;font-weight:700;padding:4px 0">💊 对应经方（仅供参考，须辨证论治）</summary><div style="padding:4px 0">'+fmlHtml+'<div style="font-size:10px;color:#888;margin-top:4px">⚠ 中医讲究辨证论治，切勿照搬原方；剂量须由执业中医师开方。</div></div></details>'+

      '<div style="margin-top:6px;padding:6px 8px;background:#E0F2F1;border-radius:4px;font-size:11px;color:#00695C;line-height:1.5">💡 '+(r.tip||'顺势调养、保持作息规律。')+'</div></div></div>';

  });

  html+='<div style="margin-top:8px;font-size:10px;color:#999;line-height:1.5">权重：阴经×0.6（脏）/ 阳经×0.4（腑）；状态判据以日主五行能量为基准：≥1.5×过旺 / 1.0–1.5×旺 / 0.4–1.0×平 / 0.2–0.4×偏弱 / ≤0.2×亏虚。<br>⏰ 子午流注：按当前时辰标记主气开穴经（气血最旺）。📚 经络知识汇总自《灵枢·经脉》与中医基础理论教材，穴位定位仅供科普参考，专业操作请咨询医师。</div>';

  c.innerHTML=html;

  console.log('[JingLuo] rows=' + rows.length + ' combined=' + JSON.stringify(combined));

}



// ====== 面诊渲染函数 ======

var MZ_WM={'木':0,'火':1,'土':2,'金':3,'水':4};

var MZ_WX_FACE={

 木:{color:'#4CAF50',region:'眉间、面颊、目',excess:'面色青暗、目赤干涩、眉间川字纹、颧部黄褐斑',def:'面色青白、视物昏花、爪甲枯槁',exTip:'疏肝解郁（玫瑰花、陈皮、枸杞）；忌怒勿熬夜',defTip:'养肝血（桑葚、当归、桂圆）；早卧养血'},

 火:{color:'#F44336',region:'额部、面整体光泽',excess:'面红潮热、口舌生疮、额角红肿心烦',def:'面色苍白无华、心悸气短、神情淡漠',exTip:'清心降火（莲子心、淡竹叶、麦冬）',defTip:'补心血（桂圆、红豆、红枣）；午时小憩'},

 土:{color:'#FF9800',region:'口唇四周、前额面颊',excess:'面色萎黄油腻、口唇红肿、痤疮频发',def:'唇淡白、面色萎黄无华、肌肉松弛',exTip:'清胃健脾（薏米、冬瓜、苦瓜）',defTip:'健脾益气（山药、小米、红枣）'},

 金:{color:'#9E9E9E',region:'鼻翼、眼睑、毛孔',excess:'面颊潮红、鼻干、毛孔粗大',def:'面色苍白、皮毛枯槁、鼻翼色淡、易过敏',exTip:'清肺润燥（百合、银耳、梨）',defTip:'补肺气（黄芪、太子参、蜂蜜）'},

 水:{color:'#1565C2',region:'下颌、颏、耳前',excess:'面黑浮肿、下颌色暗、油光',def:'面色黧黑、下巴松弛、耳前晦暗、眼眶暗',exTip:'利水渗湿（赤小豆、茯苓、玉米须）',defTip:'补肾填精（黑芝麻、核桃、黑豆）；早睡'}

};



function bzComputeFaceDiag(){

  if(!BZ_PILLARS)return null;

  var JW={甲:'木',乙:'木',丙:'火',丁:'火',戊:'土',己:'土',庚:'金',辛:'金',壬:'水',癸:'水'};

  var ZW={子:'水',丑:'土',寅:'木',卯:'木',辰:'土',巳:'火',午:'火',未:'土',申:'金',酉:'金',戌:'土',亥:'水'};

  var CANG={子:['癸'],丑:['己','癸','辛'],寅:['甲','丙','戊'],卯:['乙'],辰:['戊','乙','癸'],巳:['丙','庚','戊'],午:['丁','己'],未:['己','丁','乙'],申:['庚','壬','戊'],酉:['辛'],戌:['戊','辛','丁'],亥:['壬','甲']};

  var WM={'木':0,'火':1,'土':2,'金':3,'水':4};

  function csJL(g,z){var s=[0,0,0,0,0];s[WM[JW[g]]]+=2;s[WM[ZW[z]]]+=1;(CANG[z]||[]).forEach(function(x){s[WM[JW[x]]]+=0.5;});return s;}

  function nsJL(p){var s=[0,0,0,0,0];var ws=[1,1.5,2,1];p.forEach(function(p2,i){var c2=csJL(p2[0],p2[1]);c2.forEach(function(v,j){s[j]+=v*ws[i];});});return s.map(Math.round);}

  var yy=BZ_TIME_STATE&&BZ_TIME_STATE.selectedLiuNianYear?BZ_TIME_STATE.selectedLiuNianYear:new Date().getFullYear();

  var selLy=BZ_TIME_STATE?BZ_TIME_STATE.selectedLiuYue:null;

  var selLr=BZ_TIME_STATE?BZ_TIME_STATE.selectedLiuRi:null;

  var nowL=Lunar.fromDate(new Date());

  var liuYueGZ=selLy?Lunar.fromYmd(yy,selLy,15).getMonthInGanZhi():nowL.getMonthInGanZhi();

  var liuRiGZ=nowL.getDayInGanZhi();

  if(selLr!==null&&selLy){var jq=['立春','惊蛰','清明','立夏','芒种','小暑','立秋','白露','寒露','立冬','大雪','小寒'];var l0=Lunar.fromYmd(yy,1,1);var jqt=l0.getJieQiTable();var jqName=jq[selLy-1]||jq[nowL.getMonth()];var jqStart=jqt[jqName];if(jqStart){var startL=Lunar.fromSolar(jqStart);liuRiGZ=startL.next(selLr-1).getDayInGanZhi();}}

  var natal=nsJL(BZ_PILLARS);

  var ri=WM[JW[BZ_PILLARS[2][0]]];

  var dyScore=BZ_DA_YUN&&BZ_DA_YUN.length>0?csJL(BZ_DA_YUN[0].ganZhi[0],BZ_DA_YUN[0].ganZhi[1]):[0,0,0,0,0];

  var lnScore=BZ_LN_GZ?csJL(BZ_LN_GZ[0],BZ_LN_GZ[1]):[0,0,0,0,0];

  var lyScore=liuYueGZ?csJL(liuYueGZ[0],liuYueGZ[1]):[0,0,0,0,0];

  var lrScore=liuRiGZ?csJL(liuRiGZ[0],liuRiGZ[1]):[0,0,0,0,0];

  var combined=natal.map(function(v,i){return Math.round(v*2+dyScore[i]+lnScore[i]*0.5+lyScore[i]*0.3+lrScore[i]*0.1);});

  var riS=combined[ri]||1;

  var rows=JL_MERIDIANS.map(function(m){

    var wgt=m.yang?0.4:0.6;

    var sc=Math.round(combined[m.wx]*wgt);

    var ratio=combined[m.wx]/riS;

    var st='平';

    if(m.wx===ri){st='本主';}

    else if(ratio>=1.5){st='过旺';}

    else if(ratio>=1.0){st='旺';}

    else if(ratio<=0.2){st='亏虚';}

    else if(ratio<=0.4){st='偏弱';}

    return {jing:m.jing,zang:m.zang,fu:m.fu,wx:m.wx,color:m.color,yang:m.yang,score:sc,ratio:ratio,status:st};

  });

  return {combined:combined,riS:riS,ri:ri,rows:rows};

}





function renderMianZhen(){

  var c=document.getElementById('bz-mianzhen-content');

  if(!c)return;

  var diag=bzComputeFaceDiag();

  if(!diag){c.innerHTML='<div style="font-size:12px;color:#999;padding:12px">请先排盘，再查看面诊参考。</div>';return;}

  var combined=diag.combined, ri=diag.ri, riS=diag.riS, rows=diag.rows;

  var WXS=['木','火','土','金','水'];

  var JW={甲:'木',乙:'木',丙:'火',丁:'火',戊:'土',己:'土',庚:'金',辛:'金',壬:'水',癸:'水'};

  var w=BZ_PILLARS?JW[BZ_PILLARS[2][0]]:'木';

  var tizhiColor='#4CAF50', ts='平和质';

  try{

    var el={木:0,火:0,土:0,金:0,水:0};

    var ZW={子:'水',丑:'土',寅:'木',卯:'木',辰:'土',巳:'火',午:'火',未:'土',申:'金',酉:'金',戌:'土',亥:'水'};

    BZ_PILLARS.forEach(function(p){el[JW[p[0]]]=(el[JW[p[0]]]||0)+10;el[ZW[p[1]]]=(el[ZW[p[1]]]||0)+8;});

    var mx=Math.max(el.木,el.火,el.土,el.金,el.水);

    var mn=Math.min(el.木,el.火,el.土,el.金,el.水);

    var range=mx-mn;

    if(range>30){

      if(el.木===mx)ts='阴虚质';

      else if(el.火===mx)ts='湿热质';

      else if(el.土===mx)ts='痰湿质';

      else if(el.金===mx)ts='气虚质';

      else if(el.水===mx)ts='阳虚质';

      else ts='偏颇质';

    } else {ts='平和质';}

  }catch(e){}

  var tz=MZ_TIZHI.find(function(t){return ts.indexOf(t.t.replace('质',''))>=0;})||MZ_TIZHI[0];

  tizhiColor=tz.col||'#4CAF50';



  function stColor(st){return st==='过旺'?'#C62828':st==='旺'?'#E65100':st==='偏弱'?'#F9A825':st==='亏虚'?'#757575':st==='本主'?'#2E7D32':'#888';}

  function stBg(st){return st==='过旺'?'#FFEBEE':st==='旺'?'#FFF3E0':st==='偏弱'?'#FFFDE7':st==='亏虚'?'#FAFAFA':st==='本主'?'#E8F5E9':'#F5F5F5';}



  var html='<div style="font-size:12px;color:#666;margin-bottom:12px">日主 <b style="color:'+tizhiColor+'">'+w+'</b> · 体质倾向 <b style="color:'+tizhiColor+'">'+ts+'</b> · 以下面诊为五行·能量·经络联动参考</div>';



  html+='<div style="display:flex;justify-content:center;margin-bottom:10px">'+MZ_SVG+'</div>';

  html+='<div style="margin-top:14px;padding:10px 12px;background:#FAFAF7;border:1px solid #E0E0D8;border-radius:10px">';  html+='<h3 style="margin:0 0 8px;font-size:14px;color:#5D4037">🦘 十二经络在面部的循行与养护</h3>';  html+='<p style="margin:0 0 8px;font-size:12px;color:#6D6D5D;line-height:1.6">面部为经络汇集之处，十二正经与任督二脉皆上行于面。图中虚线圆点为经络在面部的要穴，各经络循行部位与养护要点如下：</p>';  MZ_JINGLUO_FACE.forEach(function(m){    html+='<div style="margin-bottom:8px;padding-bottom:8px;border-bottom:1px dashed #E0E0D8">';    html+='<b style="color:#33691E;font-size:13px">'+m.jing+'</b>';    html+=' <span style="font-size:12px;color:#8E24AA">▸ 面部部位：'+m.bu+'</span><br>';    html+='<span style="font-size:12px;color:#555">循行：'+m.route+'</span><br>';    html+='<span style="font-size:12px;color:#2E7D32">养护：'+m.fx+'</span>';    html+='</div>';  });  html+='</div>';



;



  html+='<div style="margin-bottom:16px"><div style="font-size:12px;font-weight:700;color:#6A1B9A;margin-bottom:4px">🌿 面诊勾稽 — 五行·能量·经络联动</div>';

  html+='<div style="font-size:10px;color:#888;margin-bottom:8px">能量以日主为基准判过／不及，并联动对应经络状态；按偏离程度排序（大运·流年·流月·流日已计入）</div>';

  var faceRows=WXS.map(function(wx){

    var wm=MZ_WM[wx];

    var ratio=combined[wm]/riS;

    var st;

    if(wm===ri)st='本主';

    else if(ratio>=1.5)st='过旺';

    else if(ratio>=1.0)st='旺';

    else if(ratio<=0.2)st='亏虚';

    else if(ratio<=0.4)st='偏弱';

    else st='平';

    var dev=wm===ri?0:(ratio>=1?ratio-1:(1/ratio-1));

    var merTxt=rows.filter(function(r){return r.wx===wm;}).map(function(r){return r.jing+'('+r.status+')';}).join('、');

    return {wx:wx,wm:wm,ratio:ratio,st:st,dev:dev,merTxt:merTxt};

  });

  faceRows.sort(function(a,b){return b.dev-a.dev;});

  faceRows.forEach(function(fr){

    var f=MZ_WX_FACE[fr.wx];

    var isEx=(fr.st==='过旺'||fr.st==='旺');

    var isDef=(fr.st==='亏虚'||fr.st==='偏弱');

    var sign=isEx?f.excess:(isDef?f.def:'面色平和、该部位无特殊异常表现');

    var tip=isEx?f.exTip:(isDef?f.defTip:'保持作息规律、饮食清淡即可。');

    html+='<div style="display:flex;gap:8px;align-items:stretch;margin-bottom:6px;padding:6px;border:1px solid #eee;border-radius:6px;background:#fff">';

    html+='<div style="width:6px;border-radius:3px;background:'+f.color+';flex-shrink:0"></div>';

    html+='<div style="flex:1">';

    html+='<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:3px">';

    html+='<span style="font-weight:700;color:'+f.color+';font-size:12px">'+fr.wx+'行</span>';

    html+='<span style="font-size:10px;color:#888">能量 '+combined[fr.wm]+'（日主 '+riS+'）</span>';

    html+='<span style="font-size:10px;color:'+stColor(fr.st)+';background:'+stBg(fr.st)+';padding:1px 6px;border-radius:3px;font-weight:700">'+fr.st+'</span>';

    html+='<span style="font-size:10px;color:#666">部位：'+f.region+'</span>';

    html+='</div>';

    html+='<div style="font-size:11px;line-height:1.5;color:#333">表现：'+sign+'</div>';

    html+='<div style="font-size:10px;line-height:1.5;color:#2E7D32;margin-top:2px">养护：'+tip+'</div>';

    html+='<div style="font-size:10px;line-height:1.5;color:#6A1B9A;margin-top:2px">经络：'+fr.merTxt+'</div>';

    html+='</div></div>';

  });

  html+='</div>';



  html+='<div style="margin-bottom:14px"><div style="font-size:12px;font-weight:700;color:#2E7D32;margin-bottom:6px">🌿 您的体质面诊特征（'+ts+'）</div><div style="padding:8px 10px;background:#F1F8E9;border-left:3px solid '+tizhiColor+';border-radius:0 6px 6px 0;font-size:11px;line-height:1.6"><div style="font-weight:700;color:'+tizhiColor+';margin-bottom:3px">典型面色：'+tz.jg+'</div><div style="color:#555">其他特征：'+tz.ys+'</div></div><div style="margin-top:8px;font-size:11px;color:#888">其他体质：</div><div style="display:flex;flex-wrap:wrap;gap:4px;margin-top:4px">';

  MZ_TIZHI.forEach(function(t){var isMe=ts.indexOf(t.t.replace('质',''))>=0;html+='<span style="padding:2px 7px;border-radius:10px;font-size:10px;background:'+(isMe?t.col:'#f5f5f5')+';color:'+(isMe?'white':'#666')+';font-weight:'+(isMe?'700':'400')+'">'+t.t+'</span>';});

  html+='</div></div>';



  html+='<div style="margin-bottom:14px"><div style="font-size:12px;font-weight:700;color:#C62828;margin-bottom:6px">🎨 面色主病（望色诊断）</div><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:6px">';

  MZ_COLORS.forEach(function(fc){html+='<div style="padding:6px 8px;background:#FAFAFA;border:1px solid #eee;border-radius:6px;font-size:11px;line-height:1.4"><div style="display:flex;align-items:center;gap:6px;margin-bottom:2px"><div style="width:16px;height:16px;border-radius:50%;background:'+fc.col+';border:1px solid '+fc.b+';flex-shrink:0"></div><span style="font-weight:700;color:#333">'+fc.c+'</span></div><div style="color:#C62828;font-size:10px">实证：'+fc.jg+'</div><div style="color:#E65100;font-size:10px">虚证：'+fc.ys+'</div><div style="color:#2E7D32;font-size:10px">养护：'+fc.jl+'</div></div>';});

  html+='</div></div>';



  html+='<div style="margin-bottom:14px"><div style="font-size:12px;font-weight:700;color:#1565C0;margin-bottom:6px">🔍 面部细节与脏腑对应</div>';

  MZ_DETAILS.forEach(function(d){html+='<div style="padding:5px 8px;margin-bottom:3px;background:#E3F2FD;border-radius:4px;font-size:11px;line-height:1.5"><b style="color:#1565C0">'+d.bu+'</b>：'+d.jg+(d.ys?' <span style="color:#C62828">| '+d.ys+'</span>':'')+'</div>';});

  html+='</div>';





  ;



  html+='<div style="margin-top:10px;padding:8px;background:#FFF9C4;border-radius:6px;font-size:10px;color:#795548;line-height:1.5">⚠️ 面诊为中医望诊科普参考，非疾病诊断。如有明显不适或面部异常，请及时就医。面色受光线、情绪、饮食影响，单次观察仅供参考，建议多次对照、综合判断。</div>';

  c.innerHTML=html;

}







function calculateWuXingForPillars(pillars) {

  const wx = {'木':0, '火':0, '土':0, '金':0, '水':0};

  const CANG = {

    '子':['癸'], '丑':['己','癸','辛'], '寅':['甲','丙','戊'], '卯':['乙'],

    '辰':['戊','乙','癸'], '巳':['丙','庚','戊'], '午':['丁','己'],

    '未':['己','丁','乙'], '申':['庚','壬','戊'], '酉':['辛'],

    '戌':['戊','辛','丁'], '亥':['壬','甲']

  };

  const GW = { '甲':'木','乙':'木','丙':'火','丁':'火','戊':'土','己':'土','庚':'金','辛':'金','壬':'水','癸':'水' };

  const ZW = { '寅':'木','卯':'木','巳':'火','午':'火','辰':'土','戌':'土','丑':'土','未':'土','申':'金','酉':'金','亥':'水','子':'水' };

  

  // 四柱天干地支

  pillars.forEach(p => {

    const gan = p[0], zhi = p[1];

    if (GW[gan]) wx[GW[gan]] += 10;

    if (ZW[zhi]) wx[ZW[zhi]] += 8;

    if (CANG[zhi]) {

      CANG[zhi].forEach((cg, i) => {

        const w = GW[cg];

        if (w) wx[w] += (i === 0 ? 6 : 3);

      });

    }

  });

  

  return wx;

}



// 计算叠加流运的五行能量

function calculateWuXingWithLiu(liuGZ, type) {

  // 先算原局基础（clone避免修改共享对象）

  var base = calculateWuXingForPillars(BZ_PILLARS);

  var wx = JSON.parse(JSON.stringify(base));

  var GW = { "甲":"木","乙":"木","丙":"火","丁":"火","戊":"土","己":"土","庚":"金","辛":"金","壬":"水","癸":"水" };

  var ZW = { "寅":"木","卯":"木","巳":"火","午":"火","辰":"土","戌":"土","丑":"土","未":"土","申":"金","酉":"金","亥":"水","子":"水" };

  var gan = liuGZ[0], zhi = liuGZ[1];

  var weight = type === "dayun" ? 15 : type === "liunian" ? 12 : type === "liuyue" ? 8 : 5;

  if (GW[gan]) wx[GW[gan]] += weight;

  if (ZW[zhi]) wx[ZW[zhi]] += weight * 0.8;

  return wx;

}





// 五行能量趋势图 - 原局→大运→流年→流月→流日







// 计算原局五行能量

function calculateWuXingForPillars(pillars) {

  const wx = {'木':0, '火':0, '土':0, '金':0, '水':0};

  const CANG = {

    '子':['癸'], '丑':['己','癸','辛'], '寅':['甲','丙','戊'], '卯':['乙'],

    '辰':['戊','乙','癸'], '巳':['丙','庚','戊'], '午':['丁','己'],

    '未':['己','丁','乙'], '申':['庚','壬','戊'], '酉':['辛'],

    '戌':['戊','辛','丁'], '亥':['壬','甲']

  };

  const GW = { '甲':'木','乙':'木','丙':'火','丁':'火','戊':'土','己':'土','庚':'金','辛':'金','壬':'水','癸':'水' };

  const ZW = { '寅':'木','卯':'木','巳':'火','午':'火','辰':'土','戌':'土','丑':'土','未':'土','申':'金','酉':'金','亥':'水','子':'水' };

  

  // 四柱天干地支

  pillars.forEach(p => {

    const gan = p[0], zhi = p[1];

    if (GW[gan]) wx[GW[gan]] += 10;

    if (ZW[zhi]) wx[ZW[zhi]] += 8;

    if (CANG[zhi]) {

      CANG[zhi].forEach((cg, i) => {

        const w = GW[cg];

        if (w) wx[w] += (i === 0 ? 6 : 3);

      });

    }

  });

  

  return wx;

}



// 计算叠加流运的五行能量

function calculateWuXingWithLiu(liuGZ, type) {

  // 先算原局基础

  const wx = calculateWuXingForPillars(BZ_PILLARS);

  const GW = { '甲':'木','乙':'木','丙':'火','丁':'火','戊':'土','己':'土','庚':'金','辛':'金','壬':'水','癸':'水' };

  const ZW = { '寅':'木','卯':'木','巳':'火','午':'火','辰':'土','戌':'土','丑':'土','未':'土','申':'金','酉':'金','亥':'水','子':'水' };

  

  // 叠加流运干支

  const gan = liuGZ[0], zhi = liuGZ[1];

  const weight = type === 'dayun' ? 15 : type === 'liunian' ? 12 : type === 'liuyue' ? 8 : 5;

  

  if (GW[gan]) wx[GW[gan]] += weight;

  if (ZW[zhi]) wx[ZW[zhi]] += weight * 0.8;

  

  return wx;

}



function runBazi(isReload, rec){

  const err=document.getElementById('bz-err');err.textContent='';

  var btn=document.getElementById('bz-liuqin-btn');if(btn&&typeof BZ_MODE_LABELS!=='undefined')btn.textContent=BZ_MODE_LABELS[BZ_LIUQIN_MODE];

  if(typeof Lunar==='undefined'){err.textContent='日历库未加载（Lunar=undefined）'+(window.__lunarLoadErr||' 请硬刷 Ctrl+Shift+R');return}

  if(typeof BaziEngine==='undefined'){err.textContent='八字引擎未加载（BaziEngine=undefined）';return}

  let dt, name, birthYear;

  if(isReload && rec){

    var y=rec.y||1990,m=rec.m||1,d=rec.d||1,h=rec.h||12,mi=rec.mi||0;

    dt=new Date(y,m-1,d,h,mi,0);name=rec.name||'';birthYear=rec.birthYear||y;

  }else{

    var r2=getBaziDateTime();if(r2.err){err.textContent=r2.err;return;}

    dt=r2.dt;name=r2.name;

    window.BZ_INPUT_CAL=r2.cal||'solar';

    if(r2.cal==='lunar'){window.BZ_INPUT_LUNAR={y:r2.lunarYear,m:r2.lunarMonth,d:r2.lunarDay};}else{window.BZ_INPUT_LUNAR=null;}

    var city=document.getElementById('bz-loc').value.trim();var off=bzTrueSolarOffset(city);if(off!==0){dt=new Date(dt.getTime()+off*60000);}

    birthYear=dt.getFullYear();

  }

  BZ_BIRTH_DT = dt;

  let lunar,e,bazi,na,yun,daYun,qiYunText;

  try{

    err.textContent='[1/4] 排四柱...';

    lunar=Lunar.fromDate(dt);

    e=lunar.getEightChar();

    bazi=lunar.getBaZi().join(',');

    na=[lunar.getYearNaYin(),lunar.getMonthNaYin(),lunar.getDayNaYin(),lunar.getTimeNaYin()];

    err.textContent='[2/4] 排大运...';

    const genderCode=(isReload&&rec)?(rec.g==='男'?1:0):(document.getElementById('bz-g').value==='男'?1:0);BZ_GENDER=genderCode;

    yun=e.getYun(genderCode);

    daYun=yun.getDaYun().map(function(d){return {startAge:d.getStartAge(),startYear:d.getStartYear(),ganZhi:d.getGanZhi()};});

    qiYunText='起运：出生后'+yun.getStartYear()+'年'+yun.getStartMonth()+'个月 · 交运：'+(yun.getStartYear()+birthYear)+'年';

    err.textContent='[3/4] 分析原型...';

  }catch(ex){err.textContent='排盘出错：'+ex.message+'（行'+(ex.lineNumber||'?')+'）';return}

  let r;

  try{r=BaziEngine.analyzeBazi(bazi,(isReload&&rec)?rec.g:document.getElementById('bz-g').value)}catch(ex){err.textContent='分析出错：'+ex.message;return}

  r.naYin=na;r.yun={qiYun:qiYunText,daYun:daYun};

  window.BZ_LAST_RESULT=r;window.BZ_LAST_EIGHTCHAR=e;window.BZ_BIRTH_YEAR=birthYear;window.BZ_LAST_DAYUN=daYun;window.BZ_LAST_BAZI=bazi;

  // 自动存档（同姓名+同生辰则覆盖）—— 提前到渲染之前，避免渲染异常导致漏存

  try{

    var _beforeCount=(JSON.parse(localStorage.getItem(BZ_LS_KEY)||'[]')).length;

    var _newCount=saveBaziRecordAuto();

    err.textContent='[存档] '+_beforeCount+'->'+_newCount;

  }catch(ex){err.textContent='存档出错：'+ex.message;console.log('auto save err:',ex)}

  err.textContent='[4/4] 渲染结果...';

  try{renderBaziPan(e,r,birthYear)}catch(ex){err.textContent='盘渲染错：'+ex.message;return}

  try{renderBaziResult(r)}catch(ex){err.textContent='结果渲染错：'+ex.message;return}

  try{

    // 五行能量曲线渲染（需在 renderCaiYun 清空 bz-caiyun 之前执行）

    // 五行能量计算

    BZ_PILLARS=r.pillars;

    BZ_DA_YUN=r.yun&&r.yun.daYun?r.yun.daYun:null;

    BZ_DY_GZ=(r.yun&&r.yun.daYun&&r.yun.daYun.length>0)?r.yun.daYun[0].ganZhi:null;

    BZ_LN_GZ=Lunar.fromDate(new Date()).getYearInGanZhi();

    BZ_RI_GAN=r.pillars[2][0];

    // BZ_PILLARS已设置

    var wxHtml=renderWuXing(true);

    renderWuXingTrend();

    try{renderJingLuo();}catch(ex){console.log('十二经络渲染错：',ex.message);}

    try{renderSheHuiGuanXi();renderBaziAnalysis();}catch(ex3){console.log('社会关系渲染错：',ex3&&ex3.message);}
    try{renderMianZhen();}catch(ex2){console.log('面诊渲染错：',ex2&&ex2.message);}

    var wxBox=document.getElementById('bz-wuxing-box');

    

    if(wxBox)wxBox.innerHTML=wxHtml||'';

  }catch(ex){console.log('五行能量曲线渲染错：',ex.message)}

  try{renderCaiYun(r)}catch(ex){err.textContent='财运算错：'+ex.message;return}

  document.getElementById('bz-result').style.display='block';

  try{renderCaiTotal(r, birthYear)}catch(ex){err.textContent='综合财运错：'+ex.message;return}

  try{renderChildren(r,birthYear); renderChildrenV2(r,birthYear)}catch(ex){console.log('children render:',ex)}

  try{initTimeSwitch()}catch(ex){console.log('time switch init:',ex)}

  try{recalcCaiYun()}catch(ex){console.log('recalc err:',ex)}

  err.textContent=name?name+'的八字已排好\u2713':'八字已排好\u2713';

  if(window.BZ_INPUT_CAL==='lunar'&&window.BZ_INPUT_LUNAR){var _il=window.BZ_INPUT_LUNAR;var _lm=_il.m;var _lmd=_lm!==Math.floor(_lm)?'闰'+Math.floor(_lm)+'月':_lm+'月';err.textContent+='（阴历'+_il.y+'年'+_lmd+_il.d+'日 → 阳历'+dt.getFullYear()+'年'+(dt.getMonth()+1)+'月'+dt.getDate()+'日）';}

  try{renderBaziHistory();}catch(ex){console.log('history render err:',ex)}

}



// 神煞数据与计算函数（移到 renderBaziPan 外部）

const BZ_SHENSHA={tianYi:function(g){var m={'甲':'丑未','戊':'丑未','庚':'丑未','乙':'子申','己':'子申','丙':'亥酉','丁':'亥酉','壬':'巳卯','癸':'巳卯','辛':'午寅'};return m[g]||''},taiJi:function(g){var m={'甲':'子午','乙':'子午','丙':'酉卯','丁':'酉卯','戊':'辰戌丑未','己':'辰戌丑未','庚':'寅亥','辛':'寅亥','壬':'巳申','癸':'巳申'};return m[g]||''},wenChang:function(g){var m={'甲':'巳','乙':'午','丙':'申','戊':'申','丁':'酉','己':'酉','庚':'亥','辛':'子','壬':'寅','癸':'卯'};return m[g]||''},tianDe:function(z){var m={'寅':'丁','卯':'申','辰':'壬','巳':'辛','午':'甲','未':'癸','申':'寅','酉':'丙','戌':'乙','亥':'己','子':'庚','丑':'己'};return m[z]||''},yueDe:function(z){var m={'寅':'丙','午':'丙','戌':'丙','申':'壬','子':'壬','辰':'壬','亥':'甲','卯':'甲','未':'甲','巳':'庚','酉':'庚','丑':'庚'};return m[z]||''},yangRen:function(g){var m={'甲':'卯','乙':'寅','丙':'午','戊':'午','丁':'巳','己':'巳','庚':'酉','辛':'申','壬':'子','癸':'亥'};return m[g]||''},kongWang:function(gz){var gzArr=typeof gz==='string'?gz.split(''):gz;var G=['甲','乙','丙','丁','戊','己','庚','辛','壬','癸'];var Z=['子','丑','寅','卯','辰','巳','午','未','申','酉','戌','亥'];var gi=G.indexOf(gzArr[0]),zi=Z.indexOf(gzArr[1]);if(gi<0||zi<0)return '';var s0=(zi-gi+12)%12;return Z[(s0+10)%12]+Z[(s0+11)%12];},huaGai:function(z){var M={'寅':'戌','午':'戌','戌':'戌','巳':'丑','酉':'丑','丑':'丑','申':'辰','子':'辰','辰':'辰','亥':'未','卯':'未','未':'未'};return M[z]||''},taoHua:function(z){var M={'申':'酉','子':'酉','辰':'酉','巳':'午','酉':'午','丑':'午','寅':'卯','午':'卯','戌':'卯','亥':'子','卯':'子','未':'子'};return M[z]||''},yiMa:function(z){var M={'申':'寅','子':'寅','辰':'寅','巳':'亥','酉':'亥','丑':'亥','寅':'申','午':'申','戌':'申','亥':'巳','卯':'巳','未':'巳'};return M[z]||''},jiangXing:function(z){var M={'寅':'午','午':'午','戌':'午','巳':'酉','酉':'酉','丑':'酉','申':'子','子':'子','辰':'子','亥':'卯','卯':'卯','未':'卯'};return M[z]||''},jieSha:function(z){var M={'申':'巳','子':'巳','辰':'巳','寅':'亥','午':'亥','戌':'亥','巳':'寅','酉':'寅','丑':'寅','亥':'申','卯':'申','未':'申'};return M[z]||''},piMa:function(nz){var m={'子':'酉','丑':'戌','寅':'亥','卯':'子','辰':'丑','巳':'寅','午':'卯','未':'辰','申':'巳','酉':'午','戌':'未','亥':'申'};return m[nz]||''},luShen:function(g){var m={'甲':'寅','乙':'卯','丙':'巳','丁':'午','戊':'巳','己':'午','庚':'申','辛':'酉','壬':'亥','癸':'子'};return m[g]||''},tianChu:function(g){var m={'甲':'巳','乙':'午','丙':'巳','丁':'亥','戊':'子','己':'午','庚':'申','辛':'卯','壬':'辰','癸':'卯'};return m[g]||''},xueRen:function(g){var m={'甲':'卯','乙':'辰','丙':'午','丁':'未','戊':'午','己':'未','庚':'酉','辛':'戌','壬':'子','癸':'丑'};return m[g]||''},fuXing:function(g){var m={'甲':'寅','乙':'子','丙':'子','丁':'亥','戊':'丑','己':'子','庚':'午','辛':'酉','壬':'卯','癸':'卯'};return m[g]||''},guoYin:function(g){var m={'甲':'戌','乙':'亥','丙':'丑','丁':'丑','戊':'戌','己':'亥','庚':'丑','辛':'寅','壬':'辰','癸':'寅'};return m[g]||''},deXiu:function(gz){var z=gz[1],g=gz[0];var m={'寅':['丙','丁'],'午':['丙','丁'],'戌':['丙','丁'],'申':['壬','癸'],'子':['壬','癸'],'辰':['壬','癸'],'巳':['庚','辛'],'酉':['庚','辛'],'丑':['庚','辛'],'亥':['甲','乙'],'卯':['甲','乙'],'未':['甲','乙']};var ds=m[z];return ds&&ds.indexOf(g)>-1;},tongZi:function(nz,sz){var grp={'寅':'春','卯':'春','辰':'春','申':'秋','酉':'秋','戌':'秋','巳':'夏','午':'夏','未':'夏','亥':'冬','子':'冬','丑':'冬'};var g=grp[nz];var br=(g==='春'||g==='秋')?['寅','子']:['卯','未'];return br.indexOf(sz)>=0?sz:''},

yinCha:function(rg,rz){var jr=['丙子','丁丑','戊寅','辛卯','壬辰','癸巳','丙午','丁未','戊申','辛酉','壬戌','癸亥'];return jr.indexOf(rg+rz)>=0?rz:''},

shiEda:function(rg,rz){var jz=['甲辰','乙巳','丙申','丁亥','戊戌','己丑','庚辰','辛巳','壬申','癸亥'];return jz.indexOf(rg+rz)>=0?'日柱':''},

jinShen:function(rg){var m={'甲':'巳','乙':'酉'};return m[rg]||''},

guChen:function(rz){var m={'子':'寅','丑':'寅','寅':'巳','卯':'巳','辰':'巳','巳':'申','午':'申','未':'申','申':'亥','酉':'亥','戌':'亥','亥':'丑'};return m[rz]||''},

guaSu:function(rz){var m={'子':'戌','丑':'戌','寅':'丑','卯':'丑','辰':'丑','巳':'辰','午':'辰','未':'辰','申':'未','酉':'未','戌':'未','亥':'午'};return m[rz]||''},

wangShen:function(rg,rz){var wg=['甲','丙','戊','庚','壬'],wz=['子','辰','午','申'];var gi=wg.indexOf(rg),zi=wz.indexOf(rz);return(gi>=0&&gi===zi)?rz:''},

tianLuo:function(rg,yz){var m={'辰':'辰','戌':'辰','丑':'戌','未':'戌','巳':'巳','亥':'巳'};return m[rg]===yz?yz:''},

diWang:function(rg,yz){var m={'辰':'辰','戌':'辰','丑':'戌','未':'戌','巳':'巳','亥':'巳'};return m[yz]===rg?yz:''},

gouJiao:function(nz,z){var m={'子':{g:'卯',j:'丑'},'丑':{g:'辰',j:'戌'},'寅':{g:'午',j:'申'},'卯':{g:'酉',j:'子'},'辰':{g:'卯',j:'丑'},'巳':{g:'午',j:'申'},'午':{g:'酉',j:'子'},'未':{g:'辰',j:'戌'},'申':{g:'午',j:'申'},'酉':{g:'酉',j:'子'},'戌':{g:'卯',j:'丑'},'亥':{g:'辰',j:'戌'}};var r=m[nz];if(!r)return'';return z===r.g||z===r.j?z:''},

jiaoSha2:function(rg,rz){var m={'甲':'酉','乙':'戌','丙':'子','丁':'丑','戊':'子','己':'丑','庚':'卯','辛':'辰','壬':'午','癸':'未'};return m[rg]===rz?rz:''},

zaiSha2:function(rz){var m={'申':'午','子':'午','辰':'午','寅':'酉','午':'酉','戌':'酉','巳':'子','酉':'子','丑':'子','亥':'卯','卯':'卯','未':'卯'};return m[rz]||''},

wuJi2:function(yg,rg){return yg===rg?rg:''},

sangMen:function(nz){var o=['寅','卯','辰','巳','午','未','申','酉','戌','亥','子','丑'];var i=o.indexOf(nz);return i>=0?o[(i+2)%12]:''},

diaoKe:function(nz){var o=['寅','卯','辰','巳','午','未','申','酉','戌','亥','子','丑'];var i=o.indexOf(nz);return i>=0?o[(i+10)%12]:''},

gaiLu:function(rg,gz){var lu={甲:'寅',乙:'卯',丙:'巳',丁:'午',戊:'巳',己:'午',庚:'申',辛:'酉',壬:'亥',癸:'子'};var muWx={甲:'土',乙:'土',丙:'土',丁:'土',戊:'水',己:'水',庚:'金',辛:'金',壬:'木',癸:'木'};var gWx={甲:'木',乙:'木',丙:'火',丁:'火',戊:'土',己:'土',庚:'金',辛:'金',壬:'水',癸:'水'};var g=gz[0],z=gz[1];return (z===lu[rg]&&gWx[g]===muWx[rg])?'盖禄':''},hongLuan:function(nz){var m={子:'卯',丑:'寅',寅:'丑',卯:'子',辰:'亥',巳:'戌',午:'酉',未:'申',申:'未',酉:'午',戌:'巳',亥:'辰'};return m[nz]||''},tianXi:function(nz){var m={子:'酉',丑:'申',寅:'未',卯:'午',辰:'巳',巳:'辰',午:'卯',未:'寅',申:'丑',酉:'子',戌:'亥',亥:'戌'};return m[nz]||''},yueDeHe:function(rz){var m={寅:'辛',午:'辛',戌:'辛',申:'丁',子:'丁',辰:'丁',亥:'己',卯:'己',未:'己',巳:'乙',酉:'乙',丑:'乙'};return m[rz]||''},xueTang:function(g){var m={'甲':'亥','乙':'卯','丙':'寅','丁':'酉','戊':'寅','己':'酉','庚':'巳','辛':'子','壬':'申','癸':'亥'};return m[g]||''}};

function calcShenSha(p){var n=p[0],y=p[1],r=p[2],s=p[3],ng=n[0],nz=n[1],yg=y[0],yz=y[1],rg=r[0],rz=r[1],sg=s[0],sz=s[1];var R=[];var tyN=BZ_SHENSHA.tianYi(ng),tyR=BZ_SHENSHA.tianYi(rg);if(tyN||tyR)R.push({name:'天乙贵人',type:'吉',pos:(tyR||tyN),desc:'逢凶化吉'});var tj=BZ_SHENSHA.taiJi(rg);if(tj)R.push({name:'太极贵人',type:'吉',pos:tj,desc:'聪明好学'});var wc=BZ_SHENSHA.wenChang(rg);if(wc)R.push({name:'文昌贵人',type:'吉',pos:wc,desc:'才华学业'});var td=BZ_SHENSHA.tianDe(yz);if(td)R.push({name:'天德贵人',type:'吉',pos:td,desc:'福德深厚'});var yd=BZ_SHENSHA.yueDe(yz);if(yd)R.push({name:'月德贵人',type:'吉',pos:yd,desc:'心地善良'});var jx=BZ_SHENSHA.jiangXing(rz);if(jx)R.push({name:'将星',type:'吉',pos:jx,desc:'领导才能'});var hg=BZ_SHENSHA.huaGai(nz);if(hg)R.push({name:'华盖',type:'中',pos:hg,desc:'艺术宗教'});var th=BZ_SHENSHA.taoHua(nz);if(th)R.push({name:'桃花',type:'中',pos:th,desc:'人缘感情'});var ym=BZ_SHENSHA.yiMa(nz);if(ym)R.push({name:'驿马',type:'中',pos:ym,desc:'变动远行'});var yr=BZ_SHENSHA.yangRen(rg);if(yr)R.push({name:'羊刃',type:'凶',pos:yr,desc:'刚强冲动'});var kwB=(BZ_SHENSHA.kongWang(n[0]+n[1])||'')+(BZ_SHENSHA.kongWang(r[0]+r[1])||'');R.push({name:'空亡',type:'凶',pos:kwB,desc:'力量减弱'});var gl=BZ_SHENSHA.gaiLu(rg,p);if(gl)R.push({name:'盖禄',type:'吉',pos:p[1],desc:'禄被墓盖'});var hl=BZ_SHENSHA.hongLuan(nz);if(hl===p[1])R.push({name:'红鸾',type:'吉',pos:p[1],desc:'婚嫁喜庆'});var tx=BZ_SHENSHA.tianXi(nz);if(tx===p[1])R.push({name:'天喜',type:'吉',pos:p[1],desc:'吉庆喜事'});var ydh=BZ_SHENSHA.yueDeHe(yz);if(ydh===p[0])R.push({name:'月德合',type:'吉',pos:p[0],desc:'贵人相助'});var xt=BZ_SHENSHA.xueTang(rg);if(xt===p[1])R.push({name:'学堂',type:'吉',pos:p[1],desc:'才华学业'});var yc=BZ_SHENSHA.yinCha(rg,rz);if(yc)R.push({name:'阴阳差错',type:'中',pos:yc,desc:'阴阳失和'});return R}



// 单柱版神煞计算（用于每柱下方独立显示）

function calcShenShaSingle(gz,ctx){var g=gz[0],z=gz[1],R=[];var n=(ctx&&ctx[0])||['',''],y=(ctx&&ctx[1])||['',''],r=(ctx&&ctx[2])||gz,s=(ctx&&ctx[3])||['',''];var rg=r[0],rz=r[1],yg=y[1],yz=y[1],nz=n[1],sg=s[0],sz=s[1];var isMain=(gz[0]===n[0]&&gz[1]===n[1])||(gz[0]===y[0]&&gz[1]===y[1])||(gz[0]===r[0]&&gz[1]===r[1])||(gz[0]===s[0]&&gz[1]===s[1]);var mtch=function(fn){var a=BZ_SHENSHA[fn](nz),b=BZ_SHENSHA[fn](rz);return (a&&z===a)||(b&&z===b);};var tyN=BZ_SHENSHA.tianYi(n[0]),tyR=BZ_SHENSHA.tianYi(rg);if((tyN&&tyN.indexOf(z)>-1)||(tyR&&tyR.indexOf(z)>-1))R.push({name:'天乙贵人',type:'吉',pos:z});var tj=BZ_SHENSHA.taiJi(rg);if(tj&&tj.indexOf(z)>-1)R.push({name:'太极贵人',type:'吉',pos:z});var wc=BZ_SHENSHA.wenChang(rg);if(wc===z)R.push({name:'文昌贵人',type:'吉',pos:z});var yr=BZ_SHENSHA.yangRen(rg);if(yr===z)R.push({name:'羊刃',type:'凶',pos:z});var ls=BZ_SHENSHA.luShen(rg);if(ls===z)R.push({name:'禄神',type:'吉',pos:z});var tc=BZ_SHENSHA.tianChu(rg);if(tc===z)R.push({name:'天厨',type:'吉',pos:z});var xr=BZ_SHENSHA.xueRen(rg);if(xr===z)R.push({name:'血刃',type:'凶',pos:z});var fx=BZ_SHENSHA.fuXing(g);if(fx===z)R.push({name:'福星贵人',type:'吉',pos:z});var gy=BZ_SHENSHA.guoYin(rg);if(gy===z)R.push({name:'国印贵人',type:'吉',pos:z});if(isMain&&BZ_SHENSHA.deXiu(gz))R.push({name:'德秀贵人',type:'吉',pos:z});var td=BZ_SHENSHA.tianDe(yg);if(td===g)R.push({name:'天德贵人',type:'吉',pos:z});var yd=BZ_SHENSHA.yueDe(yg);if(yd===g)R.push({name:'月德贵人',type:'吉',pos:z});var pm=BZ_SHENSHA.piMa(nz);if(pm===z)R.push({name:'披麻',type:'凶',pos:z});var jxB=BZ_SHENSHA.jiangXing(rz);if(jxB===z)R.push({name:'将星',type:'吉',pos:z});if(mtch('huaGai'))R.push({name:'华盖',type:'中',pos:z});if(mtch('taoHua'))R.push({name:'咸池',type:'中',pos:z});if(mtch('yiMa'))R.push({name:'驿马',type:'中',pos:z});if(mtch('jieSha'))R.push({name:'劫煞',type:'凶',pos:z});var tz=BZ_SHENSHA.tongZi(nz,sz);if(tz===z&&g===sg)R.push({name:'童子',type:'中',pos:z});var kwStrB=(BZ_SHENSHA.kongWang(n[0]+n[1])||'')+(BZ_SHENSHA.kongWang(r[0]+r[1])||'');var kwArr=[];for(var kwi=0;kwi<kwStrB.length;kwi++){if(kwArr.indexOf(kwStrB[kwi])<0)kwArr.push(kwStrB[kwi]);}if(kwArr.indexOf(z)>-1)R.push({name:'空亡',type:'凶',pos:z});var yc=BZ_SHENSHA.yinCha(rg,rz);if(yc&&z===yc)R.push({name:'阴阳差错',type:'中',pos:z});var se=BZ_SHENSHA.shiEda(rg,rz);if(se&&g===rg&&z===rz)R.push({name:'十恶大败',type:'凶',pos:z});var js=BZ_SHENSHA.jinShen(rg);if(js===z)R.push({name:'金神',type:'中',pos:z});if(isMain){var gc=BZ_SHENSHA.guChen(rz);if(gc===z)R.push({name:'孤辰',type:'凶',pos:z});}if(isMain){var gs=BZ_SHENSHA.guaSu(rz);if(gs===z)R.push({name:'寡宿',type:'凶',pos:z});}var ws=BZ_SHENSHA.wangShen(rg,rz);if(ws)R.push({name:'亡神',type:'中',pos:z});var tl=BZ_SHENSHA.tianLuo(rg,rz);if(tl===z)R.push({name:'天罗',type:'凶',pos:z});var dw=BZ_SHENSHA.diWang(rg,rz);if(dw===z)R.push({name:'地网',type:'凶',pos:z});var gj=BZ_SHENSHA.gouJiao(nz,z);if(gj===z)R.push({name:'勾绞',type:'凶',pos:z});var js2=BZ_SHENSHA.jiaoSha2(rg,rz);if(js2===z)R.push({name:'绞煞',type:'凶',pos:z});var zs=BZ_SHENSHA.zaiSha2(nz);if(zs===z)R.push({name:'灾煞',type:'凶',pos:z});var wj=BZ_SHENSHA.wuJi2(yg,rg);if(wj===z)R.push({name:'五鬼',type:'中',pos:z});var sm=BZ_SHENSHA.sangMen(nz);if(sm===z)R.push({name:'丧门',type:'凶',pos:z});var dk=BZ_SHENSHA.diaoKe(nz);if(dk===z)R.push({name:'吊客',type:'凶',pos:z});var gl=BZ_SHENSHA.gaiLu(rg,gz);if(gl)R.push({name:'盖禄',type:'吉',pos:z});var hl=BZ_SHENSHA.hongLuan(nz);if(hl===z)R.push({name:'红鸾',type:'吉',pos:z});var tx=BZ_SHENSHA.tianXi(nz);if(tx===z)R.push({name:'天喜',type:'吉',pos:z});var ydh=BZ_SHENSHA.yueDeHe(yz);if(ydh===g)R.push({name:'月德合',type:'吉',pos:g});if(isMain){var xtb=BZ_SHENSHA.xueTang(g);if(xtb===z)R.push({name:'学堂',type:'吉',pos:z});}return R;}

function _ssColor(t){return t==='吉'?'#2e7d32':t==='凶'?'#c62828':'#8d6e63';}

function _ssTag(s){var c=_ssColor(s.type);return s?'<span style="display:block;white-space:normal;background:'+c+'22;border:1px solid '+c+';color:'+c+';font-size:6px!important;padding:1px;border-radius:2px;margin:1px 0">'+s.name+'</span>':'<span style="display:block;font-size:6px!important;color:#ccc;margin:1px 0">—</span>';}

function _ssTags(arr){return arr&&arr.length?arr.map(_ssTag).join(' '):'<span style="font-size:9px;color:#ccc">—</span>';}



function renderBaziPan(e,r,birthYear){

  const bz=r.pillars,riGan=bz[2][0];BZ_RI_GAN=riGan;var nowYear=new Date().getFullYear(),nowAge=nowYear-birthYear;

  let curDyIdx=0;r.yun.daYun.forEach((d,i)=>{if(d.startAge<=nowAge)curDyIdx=i});if(r.yun.daYun[curDyIdx]&&!r.yun.daYun[curDyIdx].ganZhi)curDyIdx=Math.min(curDyIdx+1,r.yun.daYun.length-1);

  const curDy=r.yun.daYun[curDyIdx],liuYear=bzYearGZ(nowYear);

  const wxColor={木:'#2e7d32',火:'#c62828',土:'#8d6e63',金:'#546e7a',水:'#1565c0'};

  const nowL=Lunar.fromDate(new Date());

  const selLy=(typeof BZ_TIME_STATE!=='undefined')?BZ_TIME_STATE.selectedLiuYue:null;

  const selLr=(typeof BZ_TIME_STATE!=='undefined')?BZ_TIME_STATE.selectedLiuRi:null;

  const liuYueGZ=selLy?Lunar.fromYmd(BZ_TIME_STATE.selectedLiuNianYear||nowYear,selLy,15).getMonthInGanZhi():nowL.getMonthInGanZhi();

  var liuRiGZ;

  if(selLr!=null&&selLy){

    var yy=BZ_TIME_STATE.selectedLiuNianYear||nowYear;

    var jq=['立春','惊蛰','清明','立夏','芒种','小暑','立秋','白露','寒露','立冬','大雪','小寒'];

    var l0=Lunar.fromYmd(yy,1,1);

    var jqt=l0.getJieQiTable();

    var jqName=jq[selLy-1];

    var jqStart=jqt[jqName];

    if(jqStart){

      var startL=Lunar.fromSolar(jqStart);

      liuRiGZ=startL.next(selLr-1).getDayInGanZhi();

    }else{

      liuRiGZ=nowL.getDayInGanZhi();

    }

  }else if(selLr!=null){

    var d2=new Date();d2.setDate(d2.getDate()+selLr);

    liuRiGZ=Lunar.fromDate(d2).getDayInGanZhi();

  }else{

    liuRiGZ=nowL.getDayInGanZhi();

  }

  let html='<table style="width:100%;border-collapse:collapse;font-size:11px;background:#fff;table-layout:fixed">';

  var bpM=(typeof BZ_BIRTH_DT!=='undefined'&&BZ_BIRTH_DT)?BZ_BIRTH_DT.getMonth()+1:nowL.getMonth()+1;var bpD=(typeof BZ_BIRTH_DT!=='undefined'&&BZ_BIRTH_DT)?BZ_BIRTH_DT.getDate():nowL.getDay();var bpSC=bz[3]?bz[3][1]:'子';var birthDt=birthYear+'年'+bpM+'月'+bpD+'日 '+bpSC+'时';var yearVal=birthYear+'';var monthVal=bpM+'';var dayVal=bpD+'';var hourVal=bpSC+'时';var daYunVal=curDy?curDy.startYear+'':'—';var jieQi=['立春','惊蛰','清明','立夏','芒种','小暑','立秋','白露','寒露','立冬','大雪','小寒'];var liuYueVal=BZ_TIME_STATE.selectedLiuYue?bzYueLabel(BZ_TIME_STATE.selectedLiuYue):(bzYueLabel(nowL.getMonth())||'--');var liuRiVal=(BZ_TIME_STATE.selectedLiuRi||nowL.getDay())+'日';

  html+='<tr style="background:#f9f9f6"><th style="border:1px solid #e0e0d8;padding:5px;width:140px;white-space:nowrap;font-size:11px">时间</th><th style="border:1px solid #e0e0d8;padding:5px;font-size:11px">年柱<br><span style="font-size:10px;font-weight:700;color:#333">'+yearVal+'</span></th><th style="border:1px solid #e0e0d8;padding:5px;font-size:11px">月柱<br><span style="font-size:10px;font-weight:700;color:#333">'+monthVal+'</span></th><th style="border:1px solid #e0e0d8;padding:5px;font-size:11px">日柱<br><span style="font-size:10px;font-weight:700;color:#333">'+dayVal+'</span></th><th style="border:1px solid #e0e0d8;padding:5px;font-size:11px">时柱<br><span style="font-size:10px;font-weight:700;color:#333">'+hourVal+'</span></th><th style="border:1px solid #e0e0d8;padding:5px;background:#fff8f0;font-size:11px">大运<br><span style="font-size:10px;font-weight:700;color:#c62828">'+daYunVal+'</span></th><th style="border:1px solid #e0e0d8;padding:5px;background:#f0f8ff;font-size:11px">流年<br><span style="font-size:10px;font-weight:700;color:#1565c0">'+(BZ_TIME_STATE.selectedLiuNianYear||nowYear)+'</span></th><th style="border:1px solid #e0e0d8;padding:5px;background:#f8f0ff;font-size:11px">流月<br><span style="font-size:10px;font-weight:700;color:#6a1b9a">'+liuYueVal+'</span></th><th style="border:1px solid #e0e0d8;padding:5px;background:#f0fff8;font-size:11px">流日<br><span style="font-size:10px;font-weight:700;color:#2e7d32">'+liuRiVal+'</span></th></tr>';

const colBg=['','','','','','#fff8f0','#f0f8ff','#f8f0ff','#f0fff8'];

  const lq=BZ_LIUQIN_MODE;

  var _zf={甲:'胆',乙:'肝',丙:'小肠',丁:'心',戊:'胃',己:'脾',庚:'大肠',辛:'肺',壬:'膀胱',癸:'肾'};var _lqMap=function(g){return lq===2?(_zf[g]||BZ_WX[g]+'/'+g):lq===1?bzLiuQin(g):bzShiShen(BZ_RI_GAN,g)};var zhuXing=['主星',_lqMap(bz[0][0]),_lqMap(bz[1][0]),_lqMap(bz[2][0]),_lqMap(bz[3][0]),curDy?_lqMap(curDy.ganZhi[0]):'',_lqMap(liuYear[0]),_lqMap(liuYueGZ[0]),_lqMap(liuRiGZ[0])];

  html+='<tr>'+zhuXing.map(function(x,i){return'<td style="border:1px solid #e0e0d8;padding:5px;text-align:center;font-size:10px;color:#666;background:'+colBg[i]+'">'+x+'</td>'}).join('')+'</tr>';



  const ganRow=['天干'].concat(bz.map(function(p){return'<span style="font-size:18px;font-weight:700;color:'+wxColor[BZ_WX[p[0]]]+'">'+p[0]+'</span>'}),[curDy?'<span style="font-size:18px;font-weight:700;color:'+wxColor[BZ_WX[curDy.ganZhi[0]]]+'">'+curDy.ganZhi[0]+'</span>':'','<span style="font-size:18px;font-weight:700;color:'+wxColor[BZ_WX[liuYear[0]]]+'">'+liuYear[0]+'</span>','<span style="font-size:18px;font-weight:700;color:'+wxColor[BZ_WX[liuYueGZ[0]]]+'">'+liuYueGZ[0]+'</span>','<span style="font-size:18px;font-weight:700;color:'+wxColor[BZ_WX[liuRiGZ[0]]]+'">'+liuRiGZ[0]+'</span>']);

  html+='<tr>'+ganRow.map(function(x,i){return'<td style="border:1px solid #e0e0d8;padding:5px;text-align:center;background:'+colBg[i]+'">'+x+'</td>'}).join('')+'</tr>';

  const zhiRow=['地支'].concat(bz.map(function(p){return'<span style="font-size:16px;font-weight:700;color:'+wxColor[BZ_WX[p[1]]]+'">'+p[1]+'</span>'}),[curDy?'<span style="font-size:16px;font-weight:700;color:'+wxColor[BZ_WX[curDy.ganZhi[1]]]+'">'+curDy.ganZhi[1]+'</span>':'','<span style="font-size:16px;font-weight:700;color:'+wxColor[BZ_WX[liuYear[1]]]+'">'+liuYear[1]+'</span>','<span style="font-size:16px;font-weight:700;color:'+wxColor[BZ_WX[liuYueGZ[1]]]+'">'+liuYueGZ[1]+'</span>','<span style="font-size:16px;font-weight:700;color:'+wxColor[BZ_WX[liuRiGZ[1]]]+'">'+liuRiGZ[1]+'</span>']);

  html+='<tr>'+zhiRow.map(function(x,i){return'<td style="border:1px solid #e0e0d8;padding:5px;text-align:center;background:'+colBg[i]+'">'+x+'</td>'}).join('')+'</tr>';

  const cangRow=['藏干'].concat(bz.map(function(p){var c=BZ_CANG[p[1]]||[];return c.map(function(cg){var tag=_lqMap(cg);return'<div style="font-size:9px;line-height:1.4"><span style="color:#999">'+cg+'</span>'+tag+'</div>'}).join('')}),[curDy?(BZ_CANG[curDy.ganZhi[1]]||[]).map(function(cg){var tag=_lqMap(cg);return'<div style="font-size:9px;line-height:1.4"><span style="color:#999">'+cg+'</span>'+tag+'</div>'}).join(''):'',(BZ_CANG[liuYear[1]]||[]).map(function(cg){var tag=_lqMap(cg);return'<div style="font-size:9px;line-height:1.4"><span style="color:#999">'+cg+'</span>'+tag+'</div>'}).join(''),(BZ_CANG[liuYueGZ[1]]||[]).map(function(cg){var tag=_lqMap(cg);return'<div style="font-size:9px;line-height:1.4"><span style="color:#999">'+cg+'</span>'+tag+'</div>'}).join(''),(BZ_CANG[liuRiGZ[1]]||[]).map(function(cg){var tag=_lqMap(cg);return'<div style="font-size:9px;line-height:1.4"><span style="color:#999">'+cg+'</span>'+tag+'</div>'}).join('')]);

  html+='<tr>'+cangRow.map(function(x,i){return'<td style="border:1px solid #e0e0d8;padding:5px;text-align:center;vertical-align:top;background:'+colBg[i]+'">'+x+'</td>'}).join('')+'</tr>';

  const shengRow=['星运'].concat(bz.map(function(p){return bzSheng12(riGan,p[1])}),[curDy?bzSheng12(riGan,curDy.ganZhi[1]):'',bzSheng12(riGan,liuYear[1]),bzSheng12(riGan,liuYueGZ[1]),bzSheng12(riGan,liuRiGZ[1])]);

  html+='<tr>'+shengRow.map(function(x,i){return'<td style="border:1px solid #e0e0d8;padding:5px;text-align:center;font-size:10px;color:#666;background:'+colBg[i]+'">'+x+'</td>'}).join('')+'</tr>';

  const ziZuoRow=['自坐'].concat(bz.map(function(p){return bzSheng12(p[0],p[1])}),[curDy?bzSheng12(curDy.ganZhi[0],curDy.ganZhi[1]):'',bzSheng12(liuYear[0],liuYear[1]),bzSheng12(liuYueGZ[0],liuYueGZ[1]),bzSheng12(liuRiGZ[0],liuRiGZ[1])]);

  html+='<tr>'+ziZuoRow.map(function(x,i){return'<td style="border:1px solid #e0e0d8;padding:5px;text-align:center;font-size:10px;color:#666;background:'+colBg[i]+'">'+x+'</td>'}).join('')+'</tr>';

  const kwRowR=['空亡'].concat(bz.map(function(p){return bzKongWangByZhu(p[0],p[1])}),[curDy?bzKongWangByZhu(curDy.ganZhi[0],curDy.ganZhi[1]):'',bzKongWangByZhu(liuYear[0],liuYear[1]),bzKongWangByZhu(liuYueGZ[0],liuYueGZ[1]),bzKongWangByZhu(liuRiGZ[0],liuRiGZ[1])]);

  html+='<tr>'+kwRowR.map(function(x,i){return'<td style="border:1px solid #e0e0d8;padding:5px;text-align:center;font-size:10px;color:#888;background:'+colBg[i]+'">'+x+'</td>'}).join('')+'</tr>';

  const naRow=['纳音'].concat(r.naYin.map(function(n){return'<span style="font-size:7px!important;color:#888">'+n+'</span>'}),[curDy?'<span style="font-size:7px!important;color:#888">'+bzNayin(curDy.ganZhi)+'</span>':'','<span style="font-size:7px!important;color:#888">'+bzNayin(liuYear)+'</span>','<span style="font-size:7px!important;color:#888">'+bzNayin(liuYueGZ)+'</span>','<span style="font-size:7px!important;color:#888">'+bzNayin(liuRiGZ)+'</span>']);

  html+='<tr>'+naRow.map(function(x,i){return'<td style="border:1px solid #e0e0d8;padding:5px;text-align:center;background:'+colBg[i]+'">'+x+'</td>'}).join('')+'</tr>';

  const shenRow=['神煞'].concat(bz.map(function(p){return _ssTags(calcShenShaSingle(p,bz))}),[curDy?_ssTags(calcShenShaSingle(curDy.ganZhi.split(''),bz)):[],_ssTags(calcShenShaSingle(liuYear.split(''),bz)),_ssTags(calcShenShaSingle(liuYueGZ.split(''),bz)),_ssTags(calcShenShaSingle(liuRiGZ.split(''),bz))]);

  html+='<tr>'+shenRow.map(function(x,i){return'<td style="border:1px solid #e0e0d8;padding:5px;text-align:center;vertical-align:top;background:'+colBg[i]+'">'+x+'</td>'}).join('')+'</tr>';

  html+='</table>';

  var _pp=document.getElementById('bz-pan');if(_pp)_pp.innerHTML=html;

  var birthDtEl=document.getElementById('bz-birth-dt-inline');if(birthDtEl){var _bt='生日：'+birthDt;if(window.BZ_INPUT_CAL==='lunar'&&window.BZ_INPUT_LUNAR){var _il=window.BZ_INPUT_LUNAR;var _lm=_il.m;var _lmd=_lm!==Math.floor(_lm)?'闰'+Math.floor(_lm)+'月':_lm+'月';_bt+='（阴历'+_il.y+'年'+_lmd+_il.d+'日）';}birthDtEl.textContent=_bt;}

  document.getElementById('bz-qiyun').textContent=r.yun.qiYun;

  // 渲染神煞

  const shenShaList=calcShenSha(bz);

  let ssHtml='<div style="font-size:11px;color:#8B4513;margin-bottom:6px;font-weight:600">神煞</div><div style="display:flex;flex-wrap:wrap;gap:4px">';

  shenShaList.forEach(function(ss){

    const color=ss.type==='吉'?'#2e7d32':ss.type==='凶'?'#c62828':'#8d6e63';

    ssHtml+='<div style="background:#fff;border:1px solid '+color+';border-radius:4px;padding:3px 6px;font-size:9px"><span style="color:'+color+';font-weight:600">'+ss.name+'</span><span style="color:#666;margin-left:3px">'+ss.pos+'</span></div>';

  });

  ssHtml+='</div>';

  if(shenShaList.length===0) ssHtml+='<div style="font-size:11px;color:#888">暂无特殊神煞</div>';

  var _ss=document.getElementById('bz-shensha');if(_ss)_ss.innerHTML=ssHtml;

}



function renderBaziResult(r){

  const mc=document.getElementById('bz-main');
  if(!mc)return;

  mc.innerHTML='<div style="font-size:12px;color:#666">你的主型前世原型</div>'+

    '<div style="font-size:26px;color:#8B4513;font-weight:700;margin:4px 0">'+r.main.name+'</div>'+

    '<div style="font-size:12px;color:#666">强度 '+r.main.pct+'% · 核心命理：'+r.main.core+'</div>'+

    '<div style="display:flex;gap:8px;margin-top:10px">'+

      '<div style="flex:1;background:#fafafa;border-radius:8px;padding:10px;font-size:12px"><div style="color:#8B4513;font-size:11px;margin-bottom:3px;font-weight:600">光明面</div>'+r.main.light+'</div>'+

      '<div style="flex:1;background:#fafafa;border-radius:8px;padding:10px;font-size:12px"><div style="color:#8B4513;font-size:11px;margin-bottom:3px;font-weight:600">阴影面</div>'+r.main.shadow+'</div>'+

    '</div>'+

    '<div style="font-size:13px;margin-top:10px;text-align:left">'+r.main.story+'</div>'+

    '<div style="font-size:12px;color:#666;margin-top:8px;border-top:1px dashed #e0e0d8;padding-top:8px;text-align:left">今生课题：'+r.main.lesson+'</div>';

  var _vv=document.getElementById('bz-vice');if(_vv)_vv.innerHTML='<div style="font-size:12px;color:#666">次强印记 · <b>'+r.vice.name+'</b>（'+r.vice.pct+'%）— '+r.vice.light+' / '+r.vice.shadow+'<br><span style="font-size:11px">'+r.vice.story+'</span></div>';

  const pl=document.getElementById('bz-protolist');if(pl)pl.innerHTML='';

  r.ranked.forEach(x=>{

    const div=document.createElement('div');div.style.cssText='margin-bottom:7px';

    const isMain=x.key===r.main.key;

    div.innerHTML='<div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:2px"><span>'+x.key+'</span><b style="color:#666;font-weight:500">'+x.pct+'%</b></div><div style="background:#eee;border-radius:4px;height:7px;overflow:hidden"><div style="height:100%;background:'+(isMain?'linear-gradient(90deg,#e8a87c,#8B4513)':'#8B4513')+';border-radius:4px;width:'+x.pct+'%"></div></div>';

    pl.appendChild(div);

  });

}



function caiYunScore(riGan,gz){

  const g=gz[0],z=gz[1];

  const riWX=BZ_WX[riGan];

  const ke={木:'土',土:'水',水:'火',火:'金',金:'木'};

  const sheng={木:'火',火:'土',土:'金',金:'水',水:'木'};

  const beiSheng={火:'木',土:'火',金:'土',水:'金',木:'水'};

  const beiKe={土:'木',水:'土',火:'水',金:'火',木:'金'};

  const caiWX=ke[riWX];      // 财星（我克者）

  const shiWX=sheng[riWX];   // 食伤（我生者，生财之源）

  const biWX=riWX;           // 比劫（同我，夺财）

  const yinWX=beiSheng[riWX];// 印星（生我者）

  const guanWX=beiKe[riWX];  // 官杀（克我者）

  const yang=['甲','丙','戊','庚','壬'];

  const gWX=BZ_WX[g];

  let score=50,rel='',tip='';

  if(gWX===caiWX){

    const zheng=yang.includes(riGan)===yang.includes(g);

    score=85;rel=zheng?'正财':'偏财';

    tip=zheng?'正财透干，稳进之财，宜踏实经营、工资分红，忌投机。':'偏财露头，外财机遇，投资偏门易有意外之得，忌贪多冒进。';

  }else if(gWX===shiWX){

    score=75;rel='食伤';

    tip='食伤生财，才华变现之期，凭技艺、创意、表达得财，宜主动出击。';

  }else if(gWX===biWX){

    score=35;rel='比劫';

    tip='比劫夺财，钱财易分于人，防破耗、借贷、合伙分利，宜守不宜攻。';

  }else if(gWX===yinWX){

    score=55;rel='印星';

    tip='印星护身，财运平稳，得长辈贵人荫庇，宜学习积累，不宜冒进。';

  }else if(gWX===guanWX){

    score=45;rel='官杀';

    tip='官杀压顶，财被事夺，多因责任压力耗财，宜稳妥理财、量入为出。';

  }else{

    score=50;rel='中平';tip='干支平运，财气不显不伏，平常心经营即可。';

  }

  const zWX=BZ_WX[z];

  if(zWX===caiWX){score+=4;tip+=' 地支亦藏财，暗财可期。';}

  if(zWX===biWX){score-=4;tip+=' 地支比劫，暗耗须防。';}

  if(zWX===shiWX){score+=2;}

  score=Math.max(12,Math.min(98,score));

  const level=score>=75?'旺':score>=60?'平旺':score>=45?'平':score>=30?'弱':'低迷';

  return {score,rel,level,tip};

}



function renderCaiYun(r){

  const riGan=r.pillars[2][0];

  const now=new Date();

  const nowL=Lunar.fromDate(now);

  const nowYin=nowL.getYearInGanZhi();

  const yGZ=nowL.getYearInGanZhi();

  const mGZ=nowL.getMonthInGanZhi();

  const dGZ=nowL.getDayInGanZhi();

  const ySolar=now.getFullYear()+'年';

  const mSolar=now.getFullYear()+'年'+(now.getMonth()+1)+'月';

  const dSolar=now.getFullYear()+'年'+(now.getMonth()+1)+'月'+now.getDate()+'日';

  const yLunar=nowYin+'年';

  const mLunar=nowYin+'年 '+nowL.getMonthInChinese();

  const dLunar=nowYin+'年 '+nowL.getMonthInChinese()+' '+nowL.getDayInChinese();

  const cards=[

    {label:'本年',gz:yGZ,solar:ySolar,lunar:yLunar},

    {label:'本月',gz:mGZ,solar:mSolar,lunar:mLunar},

    {label:'本日',gz:dGZ,solar:dSolar,lunar:dLunar}

  ];

  const box=document.getElementById('bz-caiyun');box.innerHTML='';

  cards.forEach(c=>{

    const cy=caiYunScore(riGan,c.gz);

    const color=cy.score>=75?'#2e7d32':cy.score>=60?'#8B4513':cy.score>=45?'#888':cy.score>=30?'#c62828':'#b71c1c';

    const div=document.createElement('div');

    div.style.cssText='background:#fafafa;border-radius:8px;padding:10px;margin-bottom:8px';

    div.innerHTML=

      '<div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:4px">'+

        '<span style="font-size:13px;font-weight:700;color:#8B4513">'+c.label+'财运</span>'+

        '<span style="font-size:12px;color:'+color+';font-weight:700">'+cy.score+'分 · '+cy.level+'</span>'+

      '</div>'+

      '<div style="font-size:11px;color:#666;margin-bottom:4px">阳历 '+c.solar+' · 阴历 '+c.lunar+'</div>'+

      '<div style="font-size:11px;color:#666;margin-bottom:6px">流'+c.label+'：'+c.gz+'（'+cy.rel+'）</div>'+

      '<div style="background:#eee;border-radius:4px;height:8px;overflow:hidden;margin-bottom:6px"><div style="height:100%;background:'+color+';border-radius:4px;width:'+cy.score+'%"></div></div>'+

      '<div style="font-size:11px;color:#555;line-height:1.5">'+cy.tip+'</div>';

    box.appendChild(div);

  });

}



function natalWealthScore(riGan, bz) {

  var riWX = BZ_WX[riGan];

  var ke = {木:'土',土:'水',水:'火',火:'金',金:'木'};

  var sheng = {木:'火',火:'土',土:'金',金:'水',水:'木'};

  var beiSheng = {火:'木',土:'火',金:'土',水:'金',木:'水'};

  var beiKe = {土:'木',水:'土',火:'水',金:'火',木:'金'};

  var caiWX = ke[riWX], shiWX = sheng[riWX], biWX = riWX, yinWX = beiSheng[riWX], guanWX = beiKe[riWX];

  var items = [];

  [0,1,3].forEach(function(i){ items.push(bz[i][0]); var c = BZ_CANG[bz[i][1]]||[]; if(c[0]) items.push(c[0]); });

  var rc = BZ_CANG[bz[2][1]]||[]; if(rc[0]) items.push(rc[0]);

  var sum = 0;

  items.forEach(function(el){

    var elWX = BZ_WX[el];

    if (elWX === caiWX) sum += 85;

    else if (elWX === shiWX) sum += 75;

    else if (elWX === biWX) sum += 35;

    else if (elWX === yinWX) sum += 55;

    else if (elWX === guanWX) sum += 45;

    else sum += 50;

  });

  return Math.round(sum / items.length);

}



function drawBars(canvasId, labels, values, curIdx) {

  var cv = document.getElementById(canvasId);

  if (!cv) return;

  var dpr = window.devicePixelRatio || 1;

  var cssW = cv.clientWidth || 320, cssH = 160;

  cv.width = cssW * dpr; cv.height = cssH * dpr;

  var ctx = cv.getContext('2d'); ctx.scale(dpr, dpr);

  ctx.clearRect(0, 0, cssW, cssH);

  var padL = 30, padR = 6, padT = 10, padB = 66;

  var w = cssW - padL - padR, h = cssH - padT - padB;

  var n = values.length;

  var barW = Math.max(6, Math.min(28, (w / n) - 4));

  var gap = (w - barW * n) / (n + 1);

  for (var g = 0; g <= 4; g++) {

    var y = padT + h * (g / 4);

    ctx.beginPath(); ctx.strokeStyle = '#eee'; ctx.lineWidth = 1;

    ctx.moveTo(padL, y); ctx.lineTo(padL + w, y); ctx.stroke();

    ctx.fillStyle = '#bbb'; ctx.font = '9px sans-serif';

    ctx.textAlign = 'right'; ctx.textBaseline = 'middle';

    ctx.fillText(String(100 - g * 25), padL - 3, y);

  }

  for (var i = 0; i < n; i++) {

    var v = values[i];

    var barH = Math.round(h * v / 100);

    var x = padL + gap + i * (barW + gap);

    var y = padT + h - barH;

    var isCur = (i === curIdx);

    var col = isCur ? '#c62828' : (v >= 70 ? '#8B4513' : (v >= 50 ? '#c49a6c' : '#bbb'));

    ctx.fillStyle = col;

    ctx.fillRect(x, y, barW, barH);

    ctx.fillStyle = '#666'; ctx.font = '10px sans-serif';

    ctx.textAlign = 'center'; ctx.textBaseline = 'top';

    ctx.fillText(v, x + barW / 2, y - 14);

    ctx.fillStyle = '#999'; ctx.font = '9px sans-serif';

    ctx.textBaseline = 'bottom';

    var lines = String(labels[i]).split('\n');

    ctx.fillText(lines[0], x + barW / 2, padT + h + 16);

    if (lines[1]) ctx.fillText(lines[1], x + barW / 2, padT + h + 30);

  }

}



function renderCaiTotal(r, birthYear) {

  var riGan = r.pillars[2][0];

  var now = new Date();

  var nowL = Lunar.fromDate(now);

  var liuNian = nowL.getYearInGanZhi();

  var liuYue = nowL.getMonthInGanZhi();

  var liuRi = nowL.getDayInGanZhi();

  var nowYear = now.getFullYear(), nowAge = nowYear - birthYear;

  var curDyIdx = 0;

  r.yun.daYun.forEach(function(d, i){ if (d.startAge <= nowAge) curDyIdx = i; });

  var curDy = r.yun.daYun[curDyIdx];

  var ben = natalWealthScore(riGan, r.pillars);

  var dy  = caiYunScore(riGan, curDy.ganZhi).score;

  var yn  = caiYunScore(riGan, liuNian).score;

  var yue = caiYunScore(riGan, liuYue).score;

  var ri  = caiYunScore(riGan, liuRi).score;

  var total = Math.round((ben + dy + yn + yue + ri) / 5);

  var comps = [['本命财', ben], ['大运财', dy], ['流年财', yn], ['月财', yue], ['日财', ri]];

  document.getElementById('bz-total').innerHTML =

    '<div style="text-align:center;margin-bottom:10px">' +

      '<span style="font-size:36px;font-weight:800;color:#8B4513">' + total + '</span>' +

      '<span style="font-size:13px;color:#666"> 分 · 综合财运指数</span>' +

    '</div>';

  var barsEl = document.getElementById('bz-totalbars');

  barsEl.innerHTML = '';

  comps.forEach(function(c) {

    var div = document.createElement('div');

    div.style.cssText = 'margin-bottom:6px';

    div.innerHTML =

      '<div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:2px">' +

        '<span style="color:#666">' + c[0] + '</span>' +

        '<b style="color:#8B4513">' + c[1] + '</b>' +

      '</div>' +

      '<div style="background:#eee;border-radius:4px;height:6px;overflow:hidden">' +

        '<div style="height:100%;background:' + (c[1] >= 70 ? '#8B4513' : (c[1] >= 50 ? '#c49a6c' : '#bbb')) + ';border-radius:4px;width:' + c[1] + '%"></div>' +

      '</div>';

    barsEl.appendChild(div);

  });

  var dyScores = r.yun.daYun.map(function(d){ return caiYunScore(riGan, d.ganZhi).score; });

  var dyLabels = r.yun.daYun.map(function(d){ return d.startYear + '年\n' + d.startAge + '岁'; });

  drawBars('bz-chart-dy', dyLabels, dyScores, curDyIdx);

  var lnScores = [], lnLabels = [];

  for (var i = -5; i <= 6; i++) {

    var yy = nowYear + i;

    var gz = bzYearGZ(yy);

    var sc = Math.round((ben + dy + caiYunScore(riGan, gz).score) / 3);

    lnScores.push(sc); lnLabels.push(String(yy));

  }

  drawBars('bz-chart-ln', lnLabels, lnScores, 5);

}

