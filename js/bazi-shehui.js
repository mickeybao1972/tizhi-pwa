function renderSheHuiGuanXi(){
  var box=document.getElementById('bz-social');
  if(!box)return;
  if(typeof BZ_RI_GAN==='undefined'||!BZ_RI_GAN){box.style.display='none';return;}
  var GW={'甲':'木','乙':'木','丙':'火','丁':'火','戊':'土','己':'土','庚':'金','辛':'金','壬':'水','癸':'水'};
  var ZHI_BENQI={'子':'癸','丑':'己','寅':'甲','卯':'乙','辰':'戊','巳':'丙','午':'丁','未':'己','申':'庚','酉':'辛','戌':'戊','亥':'壬'};
  var dayMaster=BZ_RI_GAN;
  var dayMasterEl=GW[BZ_RI_GAN]||'?';
  // 十神→脏腑：按日主天干纳甲(甲胆乙肝丙小肠丁心戊胃己脾庚大肠辛肺壬膀胱癸肾)
  var GAN_WX={'甲':'木','乙':'木','丙':'火','丁':'火','戊':'土','己':'土','庚':'金','辛':'金','壬':'水','癸':'水'};
  var GAN_YIN={'甲':1,'乙':0,'丙':1,'丁':0,'戊':1,'己':0,'庚':1,'辛':0,'壬':1,'癸':0};
  var GAN_BY_WX={'木':['甲','乙'],'火':['丙','丁'],'土':['戊','己'],'金':['庚','辛'],'水':['壬','癸']};
  var ZANG_GAN={'甲':'胆','乙':'肝','丙':'小肠','丁':'心','戊':'胃','己':'脾','庚':'大肠','辛':'肺','壬':'膀胱','癸':'肾'};
  var SHENG={'木':'火','火':'土','土':'金','金':'水','水':'木'};
  var KE={'木':'土','土':'水','水':'火','火':'金','金':'木'};
  var KE_ME={'木':'金','金':'火','火':'水','水':'土','土':'木'};
  var SHENG_ME={'木':'水','火':'木','土':'火','金':'土','水':'金'};
  function _pickGan(wx, sameYin){ return GAN_BY_WX[wx][sameYin?0:1]; }
  function _tenToGan(ten, dm){
    var Wd=GAN_WX[dm], Yd=GAN_YIN[dm]; if(!Wd)return '';
    if(ten==='比肩') return _pickGan(Wd,Yd);
    if(ten==='劫财') return _pickGan(Wd,1-Yd);
    if(ten==='食神') return _pickGan(SHENG[Wd],Yd);
    if(ten==='伤官') return _pickGan(SHENG[Wd],1-Yd);
    if(ten==='正财') return _pickGan(KE[Wd],1-Yd);
    if(ten==='偏财') return _pickGan(KE[Wd],Yd);
    if(ten==='正官') return _pickGan(KE_ME[Wd],1-Yd);
    if(ten==='七杀') return _pickGan(KE_ME[Wd],Yd);
    if(ten==='正印') return _pickGan(SHENG_ME[Wd],1-Yd);
    if(ten==='偏印') return _pickGan(SHENG_ME[Wd],Yd);
    return '';
  }
  // TEN2ZANG 在 keys 声明后填充(避免 keys 提升为 undefined)

  var rels=[
    {id:'比肩', ten:'比肩', soc:'同事/合伙人/同辈', zang:'大肠', liu:'兄弟'},
    {id:'劫财', ten:'劫财', soc:'竞争对手/朋友分财', zang:'肺', liu:'兄弟'},
    {id:'食神', ten:'食神', soc:'晚辈/艺人/学生', zang:'胃', liu:'子孙'},
    {id:'伤官', ten:'伤官', soc:'创意人/表达者/技术', zang:'大肠', liu:'子孙'},
    {id:'偏财', ten:'偏财', soc:'客户/商人/父亲', zang:'胃', liu:'父亲'},
    {id:'正财', ten:'正财', soc:'妻子/稳定收入', zang:'大肠', liu:'妻子'},
    {id:'七杀', ten:'七杀', soc:'上司/对手/压力源', zang:'肝', liu:'儿子'},
    {id:'正官', ten:'正官', soc:'上级/体制/正当约束', zang:'心', liu:'女儿'},
    {id:'偏印', ten:'偏印', soc:'贵人/学术/偏门', zang:'脾', liu:'母亲'},
    {id:'正印', ten:'正印', soc:'母亲/庇护/贵人', zang:'心', liu:'母亲'}
  ];
  var keys=['比肩','劫财','食神','伤官','偏财','正财','七杀','正官','偏印','正印'];
  var TEN2ZANG={}; keys.forEach(function(k){ TEN2ZANG[k]=ZANG_GAN[_tenToGan(k, dayMaster)]||''; });
  // 六亲：分男女（与 bzLiuQin 保持一致）
  var LIUQIN={
    1:{比肩:'兄弟',劫财:'姐妹',食神:'孙子',伤官:'孙女',正财:'妻',偏财:'父亲',正官:'女儿',七杀:'儿子',正印:'母亲',偏印:'继母'},
    0:{比肩:'姐妹',劫财:'兄弟',食神:'女儿',伤官:'儿子',正财:'父亲',偏财:'婆婆',正官:'丈夫',七杀:'情人',正印:'母亲',偏印:'继母'}
  };
  var gKey=(typeof BZ_GENDER!=='undefined'&&BZ_GENDER===0)?0:1;
  // 初始化能量表
  var inner={}, outer={};
  keys.forEach(function(k){inner[k]=0;outer[k]=0;});
  // 十神计分：给一组 [天干,地支] 对，按权重累加
  function addPair(score, gz, w){
    if(!gz||gz.length<2)return;
    var g=gz.charAt(0), z=gz.charAt(1);
    if(g&&GW[g]) score[bzShiShen(BZ_RI_GAN,g)] += w;
    if(z&&ZHI_BENQI[z]) score[bzShiShen(BZ_RI_GAN,ZHI_BENQI[z])] += w;
  }
  // 内圈：本命四柱（4 天干 + 4 地支本气）
  if(typeof BZ_PILLARS!=='undefined'&&BZ_PILLARS){
    for(var pi=0;pi<BZ_PILLARS.length;pi++){
      var p=BZ_PILLARS[pi];
      if(p&&p.length>=2) addPair(inner, p[0]+p[1], 1);
    }
  }
  // 外圈：跟随基本命盘时间选择器（大运/流年/流月/流日）
  var st=(typeof BZ_TIME_STATE!=='undefined')?BZ_TIME_STATE:null;
  var nowYear2=new Date().getFullYear();
  var nowL2=null; try{ nowL2=Lunar.fromDate(new Date()); }catch(e){ nowL2=null; }
  var selLy=(st&&st.selectedLiuYue!=null)?st.selectedLiuYue:null;
  var selLr=(st&&st.selectedLiuRi!=null)?st.selectedLiuRi:null;
  var selYear=(st&&st.selectedLiuNianYear!=null)?st.selectedLiuNianYear:nowYear2;
  var dyGZ='';
  if(st&&st.selectedDaYunIdx!=null&&typeof BZ_DA_YUN!=='undefined'&&BZ_DA_YUN&&BZ_DA_YUN[st.selectedDaYunIdx]){ dyGZ=BZ_DA_YUN[st.selectedDaYunIdx].ganZhi||''; }
  else if(typeof BZ_DY_GZ!=='undefined'&&BZ_DY_GZ){ dyGZ=BZ_DY_GZ; }
  if(dyGZ) addPair(outer, dyGZ, 2);
  if(typeof bzYearGZ==='function'){ addPair(outer, bzYearGZ(selYear), 1); }
  else if(nowL2&&nowL2.getYearInGanZhi){ addPair(outer, nowL2.getYearInGanZhi(), 1); }
  if(selLy!=null){ try{ addPair(outer, Lunar.fromYmd(selYear, selLy, 15).getMonthInGanZhi(), 0.5); }catch(e){} }
  else if(nowL2&&nowL2.getMonthInGanZhi){ addPair(outer, nowL2.getMonthInGanZhi(), 0.5); }
  if(selLr!=null&&selLy!=null){
    try{
      var jqA=['立春','惊蛰','清明','立夏','芒种','小暑','立秋','白露','寒露','立冬','大雪','小寒'];
      var l0a=Lunar.fromYmd(selYear,1,1);
      var jqta=l0a.getJieQiTable();
      var jqNa=jqA[selLy-1];
      var jqSt=jqta[jqNa];
      if(jqSt){ var startLa=Lunar.fromSolar(jqSt); addPair(outer, startLa.next(selLr-1).getDayInGanZhi(), 0.3); }
      else if(nowL2&&nowL2.getDayInGanZhi){ addPair(outer, nowL2.getDayInGanZhi(), 0.3); }
    }catch(e){ if(nowL2&&nowL2.getDayInGanZhi) addPair(outer, nowL2.getDayInGanZhi(), 0.3); }
  } else if(nowL2&&nowL2.getDayInGanZhi){ addPair(outer, nowL2.getDayInGanZhi(), 0.3); }

  var maxIn=1, maxOut=1;
  keys.forEach(function(k){ if(inner[k]>maxIn)maxIn=inner[k]; if(outer[k]>maxOut)maxOut=outer[k]; });
  function nodeR(t){ return 12+16*(t>1?1:(t<0?0:t)); }

  // 关系（十神之间）— 画在内圈，表示你天生的关系结构
  var edges=[
    ['比肩','劫财','close'],['食神','伤官','close'],['偏财','正财','close'],['七杀','正官','close'],['偏印','正印','close'],
    ['正印','比肩','help'],['正印','劫财','help'],['偏印','比肩','help'],['偏印','劫财','help'],
    ['正官','正财','help'],['正官','偏财','help'],['正印','七杀','help'],['正印','正官','help'],['食神','正官','help'],['伤官','七杀','help'],
    ['食神','七杀','harm'],['伤官','正官','harm'],['伤官','正印','harm'],['劫财','正财','harm'],['劫财','偏财','harm'],['七杀','比肩','harm'],['七杀','劫财','harm'],
    ['比肩','食神','neutral'],['食神','正财','neutral'],['伤官','正财','neutral'],['伤官','偏财','neutral']
  ];
  var colors={help:'#43a047',harm:'#e53935',neutral:'#fb8c00',close:'#1e88e5'};

  var cx=450, cy=450, R1=160, R2=250;
  var pos={};
    // 日主五行色
  var DM_WX=(GW[BZ_RI_GAN]||'').charAt(0);
  var WX_COLOR_MAP={'木':'#2e7d32','火':'#e53935','土':'#fdd835','金':'#B0BEC5','水':'#1e88e5'};
  var DM_COLOR=WX_COLOR_MAP[DM_WX]||'#7e57c2';
  // 十神→五行（以日主五行为基准）
  var TEN_WX={'比肩':'同','劫财':'同','食神':'生','伤官':'生','偏财':'我克','正财':'我克','七杀':'克我','正官':'克我','偏印':'生我','正印':'生我'};
  var WX_CYCLE={'木':{'同':'木','生':'火','我克':'土','克我':'金','生我':'水'},
                '火':{'同':'火','生':'土','我克':'金','克我':'水','生我':'木'},
                '土':{'同':'土','生':'金','我克':'水','克我':'木','生我':'火'},
                '金':{'同':'金','生':'水','我克':'木','克我':'火','生我':'土'},
                '水':{'同':'水','生':'木','我克':'火','克我':'土','生我':'金'}};
for(var i=0;i<rels.length;i++){
    var ang=i*36*Math.PI/180 - Math.PI/2;
    var twx=TEN_WX[rels[i].id]; var wx=twx?((WX_CYCLE[DM_WX]||{})[twx]||DM_WX):DM_WX; var nodeColor=WX_COLOR_MAP[wx]||DM_COLOR;
    pos[rels[i].id]={ang:ang, color:nodeColor, ten:rels[i].ten, soc:rels[i].soc,
      ix:cx+Math.cos(ang)*R1, iy:cy+Math.sin(ang)*R1,
      ox:cx+Math.cos(ang)*R2, oy:cy+Math.sin(ang)*R2,
      ir:nodeR(inner[rels[i].id]/maxIn), or:nodeR(outer[rels[i].id]/maxOut),
      tIn:inner[rels[i].id]/maxIn, tOut:outer[rels[i].id]/maxOut};
  }

  // 外圈环衬底：本命五行评分最高的五行
  var strongestEl='木', strongestScore=-1;
  try {
    var _wxScores=(window.BZ_LAST_RESULT&&window.BZ_LAST_RESULT.wuxing)||null;
    if(!_wxScores && window.BZ_LAST_RESULT && window.BZ_LAST_RESULT.wuxingCount) _wxScores=BZ_LAST_RESULT.wuxingCount;
    if(!_wxScores && typeof calculateWuXingForPillars==='function' && typeof BZ_PILLARS!=='undefined' && BZ_PILLARS) _wxScores=calculateWuXingForPillars(BZ_PILLARS);
    if(_wxScores){
      ['木','火','土','金','水'].forEach(function(k){
        var v=Number(_wxScores[k]||0);
        if(v>strongestScore){ strongestScore=v; strongestEl=k; }
      });
    }
  } catch(e) {}
  if(!(strongestScore>0)) strongestEl=DM_WX;
  var strongestColor=WX_COLOR_MAP[strongestEl]||DM_COLOR;
  function _ringTint(hex, ratio){
    var h=String(hex||'').replace('#','');
    if(h.length===3) h=h.charAt(0)+h.charAt(0)+h.charAt(1)+h.charAt(1)+h.charAt(2)+h.charAt(2);
    if(h.length!==6) return hex;
    var rr=parseInt(h.slice(0,2),16), gg=parseInt(h.slice(2,4),16), bb=parseInt(h.slice(4,6),16);
    if(isNaN(rr)||isNaN(gg)||isNaN(bb)) return hex;
    return 'rgb('+Math.round(rr+(255-rr)*ratio)+','+Math.round(gg+(255-gg)*ratio)+','+Math.round(bb+(255-bb)*ratio)+')';
  }
  var innerBandColor=_ringTint(DM_COLOR,0.70);   // 日主颜色浅色（略加深，白底上更清楚）
  var outerBandColor=_ringTint(strongestColor,0.55); // 最强五行颜色（稍浅衬底，白底上更清楚）

  var svg='<svg viewBox="0 0 900 900" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:880px;height:auto;background:#fff;border-radius:8px;display:block;margin:0 auto">';

  // 内外圈彩色衬底环：内圈=日主五行浅色；外圈=本命最强五行颜色
  // 先画宽环衬底，再叠加关系线/节点；文字自带白描边，依然清晰
  svg+='<circle cx="'+cx+'" cy="'+cy+'" r="'+R2+'" fill="none" stroke="'+outerBandColor+'" stroke-width="52" opacity="0.95"/>';
  svg+='<circle cx="'+cx+'" cy="'+cy+'" r="'+R1+'" fill="none" stroke="'+innerBandColor+'" stroke-width="44" opacity="0.95"/>';
  // 环边缘细线：用对应原色画一圈，让衬底边界更清楚
  svg+='<circle cx="'+cx+'" cy="'+cy+'" r="'+(R2+26)+'" fill="none" stroke="'+strongestColor+'" stroke-width="1.2" opacity="0.28"/>';
  svg+='<circle cx="'+cx+'" cy="'+cy+'" r="'+(R2-26)+'" fill="none" stroke="'+strongestColor+'" stroke-width="1.2" opacity="0.22"/>';
  svg+='<circle cx="'+cx+'" cy="'+cy+'" r="'+(R1+22)+'" fill="none" stroke="'+DM_COLOR+'" stroke-width="1.2" opacity="0.28"/>';
  svg+='<circle cx="'+cx+'" cy="'+cy+'" r="'+(R1-22)+'" fill="none" stroke="'+DM_COLOR+'" stroke-width="1.2" opacity="0.22"/>';

  // 内圈关系线（结构）
  for(var e=0;e<edges.length;e++){
    var a=pos[edges[e][0]], b=pos[edges[e][1]]; if(!a||!b)continue;
    var t=edges[e][2];
    if(t==='close'){
      svg+='<line x1="'+a.ix+'" y1="'+a.iy+'" x2="'+b.ix+'" y2="'+b.iy+'" stroke="'+colors.close+'" stroke-width="2" opacity="0.85"/>';
    } else {
      var dash=t==='neutral'?'3,3':'';
      svg+='<line x1="'+a.ix+'" y1="'+a.iy+'" x2="'+b.ix+'" y2="'+b.iy+'" stroke="'+colors[t]+'" stroke-width="0.8" '+(dash?'stroke-dasharray="'+dash+'"':'')+' opacity="0.30"/>';
    }
  }

  // 日主→内圈（主骨架，灰粗）
  for(var id in pos){
    var p=pos[id];
    svg+='<line x1="'+cx+'" y1="'+cy+'" x2="'+p.ix+'" y2="'+p.iy+'" stroke="#555" stroke-width="3" opacity="0.9"/>';
  }
  // 内→外（激活线）：tOut>tIn 橙实线(被激发)，否则灰虚线(沉寂)
  for(var id2 in pos){
    var p=pos[id2];
    var active=p.tOut>p.tIn+0.001;
    if(active){
      svg+='<line x1="'+p.ix+'" y1="'+p.iy+'" x2="'+p.ox+'" y2="'+p.oy+'" stroke="#fb8c00" stroke-width="2.5" opacity="0.9"/>';
    } else {
      svg+='<line x1="'+p.ix+'" y1="'+p.iy+'" x2="'+p.ox+'" y2="'+p.oy+'" stroke="#bbb" stroke-width="2.5" stroke-dasharray="4,4" opacity="0.55"/>';
    }
  }

  // 内圈节点
  for(var id3 in pos){
    var p=pos[id3];
    var fIn=Math.max(8.5,Math.min(22,p.ir*0.7));
    svg+='<circle cx="'+p.ix+'" cy="'+p.iy+'" r="'+p.ir+'" fill="'+p.color+'" stroke="#fff" stroke-width="3"/>';
    svg+='<text x="'+p.ix+'" y="'+p.iy+'" text-anchor="middle" dominant-baseline="central" fill="#fff" font-size="'+fIn+'" font-weight="bold">'+p.ten+'</text>';
  }
  // 外圈节点
  for(var id4 in pos){
    var p=pos[id4];
    svg+='<circle cx="'+p.ox+'" cy="'+p.oy+'" r="'+p.or+'" fill="'+p.color+'" stroke="#fff" stroke-width="3"/>';
  }
  // 外圈标签：粗体十神名写在节点圆内;三行小字(六亲/脏腑/社会)改为"竖直堆叠"——上半圈往上排、下半圈往下排、左右两节点靠dy判定,行距18px,字与字之间留6px空隙,绝不重叠
  for(var id5 in pos){
    var p=pos[id5];
    var r=Math.max(12, Math.min(26, p.or));           // 节点圆半径 12–26
    var fsIn=Math.max(11, Math.min(16, r*0.6));       // 圆内十神名 11–16, 醒目
    var fsOut=12;                                     // 圆外三行小字统一 12px
    var dx=Math.cos(p.ang), dy=Math.sin(p.ang);
    // 圆内:粗体十神名居中
    svg+='<text x="'+p.ox+'" y="'+(p.oy+fsIn*0.35)+'" text-anchor="middle" fill="#fff" font-size="'+fsIn+'" font-weight="bold" style="paint-order:stroke;stroke:rgba(0,0,0,.3);stroke-width:.8px">'+p.ten+'</text>';
    // 圆外:三行小字统一以节点圆心 x 为基线,根据上下半圈竖直堆叠(行距18px),不再沿径向挤
    var liu=LIUQIN[gKey][p.ten]||'';
    var zang=TEN2ZANG[p.ten]||'';
    var soc=p.soc||'';
    var txt=[[liu,'#0277bd'],[zang,'#2e7d32'],[soc,'#e65100']];
    var top=(dy<-0.3);                                // 上半圈往节点上方堆,下半圈往下方堆
    var gap=18;                                       // 行距 18px(字号12 → 6px 净空,清晰)
    var startY=top ? (p.oy-r-gap) : (p.oy+r+gap);
    for(var ln=0;ln<txt.length;ln++){
      var y=startY + (top?-1:1)*ln*gap;
      svg+='<text x="'+p.ox+'" y="'+y+'" text-anchor="middle" fill="'+txt[ln][1]+'" font-size="'+fsOut+'" style="paint-order:stroke;stroke:#fff;stroke-width:2.5px;stroke-linejoin:round">'+txt[ln][0]+'</text>';
    }
  }

  // 中央日主
  var yuan=(typeof BZ_GENDER!=='undefined'&&BZ_GENDER===0)?'元女':'元男';
  svg+='<circle cx="'+cx+'" cy="'+cy+'" r="50" fill="'+DM_COLOR+'" stroke="'+DM_COLOR+'" stroke-width="3"/>';
  svg+='<text x="'+cx+'" y="'+(cy-14)+'" text-anchor="middle" fill="#fff" font-size="34" font-weight="bold">'+dayMaster+'</text>';
  svg+='<text x="'+cx+'" y="'+(cy+6)+'" text-anchor="middle" fill="#c8e6c9" font-size="14" font-weight="bold">'+yuan+'</text>';
  // 日主标注已删除
  svg+='<text x="'+cx+'" y="'+(cy+28)+'" text-anchor="middle" fill="#c8e6c9" font-size="11">'+dayMasterEl+'</text>';

  // 图例已移至图表下方(HTML 横排)

  svg+='</svg>';

  // 对照表已取消：六亲/脏腑/社会关系直接画在外圈标签上

  var LEGEND_HTML='<div style="display:flex;flex-wrap:wrap;gap:14px;align-items:center;font-size:11.5px;color:#555;padding:2px 4px;margin-top:2px"><span style="display:inline-flex;align-items:center;gap:6px"><span style="width:22px;height:3px;background:#555;display:inline-block"></span>日主→内圈(本命骨架)</span><span style="display:inline-flex;align-items:center;gap:6px"><span style="width:22px;height:3px;background:#1e88e5;display:inline-block"></span>十神合化(亲密同类)</span><span style="display:inline-flex;align-items:center;gap:6px"><span style="width:22px;height:3px;background:#fb8c00;display:inline-block"></span>内→外橙线=当前被激发</span><span style="display:inline-flex;align-items:center;gap:6px"><span style="width:22px;height:0;border-top:2px dashed #bbb;display:inline-block"></span>内→外灰虚=沉寂</span><span style="display:inline-flex;align-items:center;gap:6px"><span style="width:12px;height:0;border-top:2px solid #43a047;display:inline-block"></span><span style="width:12px;height:0;border-top:2px solid #e53935;display:inline-block"></span><span style="width:12px;height:0;border-top:2px solid #fb8c00;display:inline-block"></span>内圈关系:相生/相克/中性</span></div>';
  var html='<div style="background:#fff;border-radius:10px;padding:14px;margin-bottom:12px;box-shadow:0 1px 3px rgba(0,0,0,.06)">';
  html+='<h3 style="font-size:13px;color:#8B4513;margin:0 0 6px;border-left:3px solid #8B4513;padding-left:8px">🌐 社会关系总览 — 十神能量(本命内圈 × 后天外圈)</h3>';
  html+='<p style="color:#666;margin:0 0 12px 0;font-size:12px">内圈=你天生的十神能量(本命四柱)；外圈=所选大运/流年/流月/流日激发的能量(未选时取今日)。节点越大该十神越强。外圈标签含：十神名·六亲(分男女)·脏腑·社会身份。日主到内圈灰线是本性骨架，内外橙线表示此刻正被运势激发。内圈环衬底取日主五行的浅色，外圈环衬底取本命五行评分最高者的颜色。</p>';
  html+='<div style="display:flex;justify-content:center;flex-wrap:wrap;margin-bottom:16px">'+svg+'</div>';
  var RING_LEGEND='<div style="display:flex;flex-wrap:wrap;gap:14px;align-items:center;font-size:11.5px;color:#555;padding:6px 4px 0">'
    + '<span style="display:inline-flex;align-items:center;gap:6px"><span style="width:22px;height:10px;border-radius:5px;background:'+innerBandColor+';display:inline-block;border:1px solid '+DM_COLOR+'33"></span>内圈环衬底：日主'+DM_WX+'（浅色）</span>'
    + '<span style="display:inline-flex;align-items:center;gap:6px"><span style="width:22px;height:10px;border-radius:5px;background:'+outerBandColor+';display:inline-block;border:1px solid '+strongestColor+'33"></span>外圈环衬底：本命最强五行 '+strongestEl+'</span>'
    + '</div>';
  html+=LEGEND_HTML;
  html+=RING_LEGEND;
  html+='</div>';
  box.innerHTML=html;
  box.style.display='block';
}
