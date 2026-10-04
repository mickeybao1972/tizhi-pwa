

// 时间维度切换功能（内联）

if(typeof window.BZ_TIME_STATE==='undefined'){window.BZ_TIME_STATE={mode:'natal',selectedDaYunIdx:null,selectedLiuNianYear:null,selectedLiuYue:null,selectedLiuRi:null}}



// ========== 五行能量曲线 ==========



function renderWuXing(show){

  if(!show||!BZ_PILLARS)return'';

  var CANG={子:['癸'],丑:['己','癸','辛'],寅:['甲','丙','戊'],卯:['乙'],辰:['戊','乙','癸'],巳:['丙','庚','戊'],午:['丁','己'],未:['丁','乙','己'],申:['庚','壬','戊'],酉:['辛'],戌:['戊','辛','丁'],亥:['壬','甲']};

  var GW={甲:'木',乙:'木',丙:'火',丁:'火',戊:'土',己:'土',庚:'金',辛:'金',壬:'水',癸:'水'};

  var ZW={子:'水',丑:'土',寅:'木',卯:'木',辰:'土',巳:'火',午:'火',未:'土',申:'金',酉:'金',戌:'土',亥:'水'};

  var WX=['木','火','土','金','水'];

  var WL=['木/肝胆','火/心小肠','土/脾胃','金/肺大肠','水/肾膀胱'];

  var WC=['#4CAF50','#F44336','#FF9800','#9E9E9E','#2196F3'];

  var WCB=['#E8F5E9','#FFEBEE','#FFF3E0','#F5F5F5','#E3F2FD'];

  var WM={木:0,火:1,土:2,金:3,水:4};

  var WDEF=[{msg:'木气过旺：肝气郁结/偏头痛/易怒',tip:'疏肝理气，少熬夜多伸懒腰'},{msg:'木气亏虚：肝血不足/视物模糊/指甲脆断',tip:'养血柔肝，多食绿叶菜/枸杞'},{msg:'火气过旺：心火亢盛/失眠多梦/口舌生疮',tip:'清心降火，少思虑多静坐'},{msg:'火气亏虚：心阳不足/手脚冰凉/心悸心慌',tip:'温补心阳，适度运动晒后背'},{msg:'土气过旺：脾胃湿热/腹胀便溏/血脂偏高',tip:'健脾祛湿，忌甜腻多揉腹'},{msg:'土气亏虚：脾胃虚弱/消化不良/营养不良',tip:'健脾养胃，细嚼慢咽定时定量'},{msg:'金气过旺：肺气上逆/咳嗽咽干/大肠燥结',tip:'润肺肃降，多白色食物如梨银耳'},{msg:'金气亏虚：肺气不足/易感冒/便秘气虚',tip:'补肺益气，适当有氧运动'},{msg:'水气过旺：肾水过盛/下肢水肿/湿气重',tip:'利水渗湿，少盐多利尿食物'},{msg:'水气亏虚：肾阴不足/腰膝酸软/耳鸣脱发',tip:'滋阴补肾，早睡养肾少吃辛辣'}];



  function cs(g,z){var s=[0,0,0,0,0];s[WM[GW[g]]]+=2;s[WM[ZW[z]]]+=1;(CANG[z]||[]).forEach(function(x){s[WM[GW[x]]]+=0.5;});return s;}

  function ns(p){var s=[0,0,0,0,0];var ws=[1,1.5,2,1];p.forEach(function(p2,i){var c2=cs(p2[0],p2[1]);c2.forEach(function(v,j){s[j]+=v*ws[i];});});return s.map(Math.round);}



  var natal=ns(BZ_PILLARS);

  var ri=WM[GW[BZ_PILLARS[2][0]]];

  var nowDate=new Date();

  var nowL=Lunar.fromDate(nowDate);

  var yy=BZ_TIME_STATE.selectedLiuNianYear||nowDate.getFullYear();

  var selLy=BZ_TIME_STATE.selectedLiuYue;

  var selLr=BZ_TIME_STATE.selectedLiuRi;

  var liuYueGZ=selLy?Lunar.fromYmd(yy,selLy,15).getMonthInGanZhi():nowL.getMonthInGanZhi();

  var liuRiGZ;

  if(selLr!==null&&selLy){

    var jq=['立春','惊蛰','清明','立夏','芒种','小暑','立秋','白露','寒露','立冬','大雪','小寒'];

    var l0=Lunar.fromYmd(yy,1,1);

    var jqt=l0.getJieQiTable();

    var jqName=jq[selLy-1]||jq[nowL.getMonth()];

    var jqStart=jqt[jqName];

    if(jqStart){var startL=Lunar.fromSolar(jqStart);liuRiGZ=startL.next(selLr-1).getDayInGanZhi();}else liuRiGZ=nowL.getDayInGanZhi();

  } else {

    liuRiGZ=nowL.getDayInGanZhi();

  }

  var dyScore=BZ_DA_YUN&&BZ_DA_YUN.length>0?cs(BZ_DA_YUN[0].ganZhi[0],BZ_DA_YUN[0].ganZhi[1]):[0,0,0,0,0];

  var lnScore=BZ_LN_GZ?cs(BZ_LN_GZ[0],BZ_LN_GZ[1]):[0,0,0,0,0];

  var liuYueScore=liuYueGZ?cs(liuYueGZ[0],liuYueGZ[1]):[0,0,0,0,0];

  var liuRiScore=liuRiGZ?cs(liuRiGZ[0],liuRiGZ[1]):[0,0,0,0,0];

  var combined=natal.map(function(v,i){return Math.round(v*2+dyScore[i]+lnScore[i]*0.5+liuYueScore[i]*0.3+liuRiScore[i]*0.1);});

  var riS=combined[ri];

  var diags=WX.map(function(w,i){var r=riS>0?combined[i]/riS:0;var st='平';if(i!==ri){if(r>=1.5)st='过旺';else if(r<=0.4)st='亏虚';}return{wx:i,score:combined[i],ratio:r,status:st};});



  var maxS=Math.max.apply(null,combined.concat([riS]))||1;

  var htm='<div id="bz-wuxing-card" style="margin:16px 0;padding:14px;background:#faf9f6;border-radius:12px;border:1px solid #e8e4dc">'+

    '<div style="display:flex;align-items:center;gap:8px;margin-bottom:12px">'+

    '<span style="font-size:16px">🔮</span>'+

    '<span style="font-size:15px;font-weight:700;color:#5D4037">五行脏腑能量曲线</span></div>'+

    '<div style="position:relative"><canvas id="wx-canvas" width="700" height="180" style="width:100%;max-width:700px;display:block;border-radius:8px;background:#fff"></canvas>'+

    '<div id="wx-ttip" style="display:none;position:absolute;background:rgba(50,40,30,0.9);color:#fff;padding:6px 10px;border-radius:6px;font-size:12px;pointer-events:none;z-index:10"></div></div>'+

    '<div id="wx-layer-legend" style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;padding-top:8px;border-top:1px dashed #e0d8c8"></div><div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:10px" id="wx-legend"></div>'+

    '<div id="wx-diag-list" style="margin-top:12px;display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:8px"></div></div>';



  setTimeout(function(){

    var cv=document.getElementById('wx-canvas');

    if(!cv)return;

    var dpr=window.devicePixelRatio||1;

    var cssW=cv.clientWidth||700;

    var cssH=180;

    cv.width=cssW*dpr;cv.height=cssH*dpr;

    var ctx=cv.getContext('2d');ctx.scale(dpr,dpr);

    var padL=50,padR=20,padT=10,padB=30;

    var w=cssW-padL-padR,h=cssH-padT-padB;



    // 背景格

    ctx.strokeStyle='#f0ebe0';ctx.lineWidth=1;

    for(var g=0;g<=4;g++){var y=padT+h*g/4;ctx.beginPath();ctx.moveTo(padL,y);ctx.lineTo(padL+w,y);ctx.stroke();}

    ctx.fillStyle='#999';ctx.font='10px sans-serif';ctx.textAlign='right';

    for(var g=0;g<=4;g++){ctx.fillText(String(100-g*25)+'%',padL-5,padT+h*g/4+3);}



    // 画5根堆叠柱状图（金木水火土），每柱5层：本命/大运/流年/流月/流日

    var layers=[[],[],[],[],[]];

    for(var i=0;i<5;i++){

      layers[i]=[natal[i], dyScore[i], lnScore[i]*0.8, liuYueScore[i]*0.6, liuRiScore[i]*0.4];

    }

    var totals=[0,0,0,0,0];

    for(var i=0;i<5;i++){for(var k=0;k<5;k++)totals[i]+=layers[i][k];}

    var maxTot=Math.max.apply(null,totals.concat([1]));

    var layerColors=[

      ['#2E7D32','#43A047','#66BB6A','#81C784','#A5D6A7'],

      ['#B71C1C','#D32F2F','#E53935','#EF5350','#E57373'],

      ['#E65100','#EF6C00','#F57C00','#FB8C00','#FFB74D'],

      ['#424242','#616161','#757575','#9E9E9E','#BDBDBD'],

      ['#0D47A1','#1565C0','#1976D2','#42A5F5','#90CAF9']

    ];

    var layerLabels=["本命","大运","流年","流月","流日"];

    var barW=Math.min(50,(w-20)/5-10);

    var barGap=(w-barW*5)/6;

    for(var i=0;i<5;i++){

      var x=padL+barGap+i*(barW+barGap);

      var tot=totals[i];

      var barH=(tot/maxTot)*h*0.92;

      var y0=padT+h-barH;

      var yc=padT+h;  // 从柱底起，往上堆

      // 绘制顺序：流日(k=4) 先画(最底)、本命(k=0) 最后画(最顶)

      // 但用户要"本命的立柱放在最下面"——所以反过来：本命(k=0) 先画在最底、流日(k=4) 最后画在最顶

      for(var k=0;k<5;k++){

        var layerH=(layers[i][k]/maxTot)*h*0.92;

        yc-=layerH;

        var c=layerColors[i][k];

        ctx.fillStyle=c;

        ctx.globalAlpha=k===0?1:(0.75+k*0.05);

        ctx.fillRect(x,yc,barW,layerH);

        if(k>0){ctx.fillStyle="rgba(255,255,255,0.6)";ctx.fillRect(x,yc,barW,1);}

        // 本命层加黑边让"底座"更明显

        if(k===0){ctx.strokeStyle="rgba(0,0,0,0.4)";ctx.lineWidth=1;ctx.strokeRect(x+0.5,yc+0.5,barW-1,layerH-1);}

        ctx.globalAlpha=1;

        // 占比大的显示数字（≥12px 高度）

        if(layerH>=12){

          if(k===0){ctx.fillStyle="#fff";ctx.font="bold 12px sans-serif";}

          else{ctx.fillStyle="#fff";ctx.font="bold 10px sans-serif";}

          ctx.textAlign="center";

          ctx.fillText(Math.round(layers[i][k]),x+barW/2,yc+layerH/2+3);

        }

        }

      // 总数标在柱顶

      ctx.fillStyle=WC[i];ctx.font="bold 13px sans-serif";ctx.textAlign="center";

      ctx.fillText(WX[i]+Math.round(tot),x+barW/2,y0-5);

      // X 轴标签

      ctx.fillStyle="#666";ctx.font="10px sans-serif";ctx.textAlign="center";

      ctx.fillText(WL[i].split("/")[1]||WX[i],x+barW/2,padT+h+14);

    }



    // 日主参考线（按 tot[ri] 总高度）

    var riTot=totals[ri];

    var riY=padT+h-(riTot/maxTot)*h*0.92;

    ctx.setLineDash([4,3]);ctx.strokeStyle="rgba(0,0,0,0.3)";ctx.lineWidth=1;

    ctx.beginPath();ctx.moveTo(padL,riY);ctx.lineTo(padL+w,riY);ctx.stroke();

    ctx.setLineDash([]);

    ctx.fillStyle="#666";ctx.font="9px sans-serif";ctx.textAlign="left";

    ctx.fillText("日主基准 "+Math.round(riTot),padL+4,riY-3);



    // 5层颜色 legend（独立区域）

    var layLeg=document.getElementById("wx-layer-legend");

    if(layLeg){

      layLeg.innerHTML="";

      layerColors.forEach(function(c,k){

        layLeg.innerHTML+='<span style="display:inline-flex;align-items:center;gap:4px;margin-right:10px;font-size:11px"><span style="width:12px;height:10px;background:'+c+';opacity:'+(k===0?1:(0.65+k*0.07))+';border-radius:2px"></span>'+layerLabels[k]+"</span>";

      });

    }





    // Legend

    var leg=document.getElementById('wx-legend');

    if(leg){leg.innerHTML='';WX.forEach(function(w,i){

      var d=diags[i];var col=WC[i];var bg=WCB[i];

      var tag=d.status==='平'?'<span style="background:'+bg+';color:'+col+';padding:2px 8px;border-radius:10px;font-size:11px">'+d.score+'分 · '+d.status+'</span>':

        '<span style="background:'+bg+';color:'+col+';padding:2px 8px;border-radius:10px;font-size:11px;font-weight:700">'+d.score+'分 · '+d.status+'</span>';

      leg.innerHTML+='<div style="display:flex;align-items:center;gap:5px"><span style="width:10px;height:10px;border-radius:50%;background:'+col+'"></span><span style="font-size:12px">'+WL[i]+'</span>'+tag+'</div>';

    });}



    // 诊断

    var dlist=document.getElementById('wx-diag-list');

    if(dlist){

      dlist.innerHTML='';

      diags.forEach(function(d){

        if(d.status==='平')return;

        var def=WDEF[d.wx*2+(d.status==='过旺'?0:1)];

        if(!def)return;

        dlist.innerHTML+='<div style="background:'+WCB[d.wx]+';border-left:3px solid '+WC[d.wx]+';padding:8px 10px;border-radius:4px">'+

          '<div style="font-size:12px;font-weight:600;color:'+WC[d.wx]+';margin-bottom:3px">'+WL[d.wx]+' — '+d.status+'</div>'+

          '<div style="font-size:11px;color:#555;margin-bottom:2px">'+def.msg+'</div>'+

          '<div style="font-size:11px;color:#888">💡'+def.tip+'</div></div>';

      });

      if(!dlist.innerHTML) dlist.innerHTML='<div style="color:#888;font-size:12px;grid-column:1/-1;text-align:center">五行平衡，脏腑无明显偏颇 🌿</div>';

    }

  },50);

  return htm;

}



// ========== end 五行能量曲线 ==========



function initTimeSwitch(){if(document.getElementById('btn-dayun'))return;var container=document.getElementById('bz-time-btns');if(!container)return;var switchHtml='<div id="bz-sel-dt-inline" style="font-size:11px;color:#8B4513;text-align:center;line-height:1.4;padding:1px 0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">请选择流年/流月/流日</div>'+'<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:0">'+'<button data-mode="dayun" id="btn-dayun" style="width:100%;padding:5px 0;border:1px solid #8B4513;border-radius:4px;background:#fff;color:#8B4513;font-size:11px;cursor:pointer;text-align:center;box-sizing:border-box">大运 <span style="font-size:9px">▼</span></button>'+'<button data-mode="liunian" id="btn-liunian" style="width:100%;padding:5px 0;border:1px solid #1565c0;border-radius:4px;background:#fff;color:#1565c0;font-size:11px;cursor:pointer;text-align:center;box-sizing:border-box">流年 <span style="font-size:9px">▼</span></button>'+'<button data-mode="liuyue" id="btn-liuyue" style="width:100%;padding:5px 0;border:1px solid #2e7d32;border-radius:4px;background:#fff;color:#2e7d32;font-size:11px;cursor:pointer;text-align:center;box-sizing:border-box">流月 <span style="font-size:9px">▼</span></button>'+'<button data-mode="liuri" id="btn-liuri" style="width:100%;padding:5px 0;border:1px solid #c62828;border-radius:4px;background:#fff;color:#c62828;font-size:11px;cursor:pointer;text-align:center;box-sizing:border-box">流日 <span style="font-size:9px">▼</span></button>'+'</div>';container.innerHTML=switchHtml;document.querySelectorAll('#bz-time-btns button').forEach(function(btn){btn.addEventListener('click',function(e){e.stopPropagation();switchTimeMode(this.dataset.mode)})});if(window.BZ_TIME_STATE&&BZ_TIME_STATE.selectedLiuNianYear===null){var _now=new Date();var _jy=['立春','惊蛰','清明','立夏','芒种','小暑','立秋','白露','寒露','立冬','大雪','小寒'];var _l0=Lunar.fromYmd(_now.getFullYear(),1,1);var _jqt=_l0.getJieQiTable();var _mi=12,_off=1,_best=-Infinity;for(var _k=0;_k<12;_k++){var _s=_jqt[_jy[_k]];if(_s){var _sd=new Date(_s.getYear(),_s.getMonth()-1,_s.getDay());if(_sd<=_now&&_sd.getTime()>_best){_best=_sd.getTime();_mi=_k+1;_off=Math.floor((_now-_sd)/86400000)+1;}}}BZ_TIME_STATE.selectedLiuNianYear=_now.getFullYear();BZ_TIME_STATE.selectedLiuYue=_mi;BZ_TIME_STATE.selectedLiuRi=_off;}}



function bzUpdateSelDtInline(){
  var el=document.getElementById('bz-sel-dt-inline');
  if(!el)return;
  var st=window.BZ_TIME_STATE;
  if(!st){el.textContent='';return;}
  var now=new Date();
  var yy=(st.selectedLiuNianYear!==null&&st.selectedLiuNianYear!==undefined)?st.selectedLiuNianYear:now.getFullYear();
  var jieName=['立春','惊蛰','清明','立夏','芒种','小暑','立秋','白露','寒露','立冬','大雪','小寒'];
  var selYueIdx=st.selectedLiuYue;  // 1-12
  var selRi=st.selectedLiuRi;  // 1-30
  // V3.2.21：三选（流年+流月+流日）必须全选才刷新公历日期
  // V3.2.22：只显示选中日的公历日期（去掉节气起始日）
  // V3.2.23：修复流日面板只显示1天bug——jqEnd错取同年小寒导致循环day1即break，按 selLy===12 跨年取下一年节气
  // V3.2.23：非选中按钮底色加深到 #f5f5f5，边框 #ccc，使 30 天全部可见
  var allPicked=(st.selectedLiuNianYear!==null&&st.selectedLiuNianYear!==undefined)&&(selYueIdx!==null&&selYueIdx!==undefined)&&(selRi!==null&&selRi!==undefined);
  if(!allPicked){el.textContent='';return;}
  var jqSolar=null;
  try{var l0=Lunar.fromYmd(yy,1,1);var jqt=l0.getJieQiTable();if(selYueIdx){var jqn=jieName[selYueIdx-1];if(jqt[jqn])jqSolar=jqt[jqn];}}catch(e){}
  var text='';
  if(jqSolar&&selRi!==null&&selRi!==undefined&&selRi>=1){
    var d=new Date(jqSolar.getYear(),jqSolar.getMonth()-1,jqSolar.getDay()+selRi-1);
    text=d.getFullYear()+'-'+((d.getMonth()+1)<10?'0'+(d.getMonth()+1):(d.getMonth()+1))+'-'+(d.getDate()<10?'0'+d.getDate():d.getDate());
  }
  el.textContent=text||'请选择流年/流月/流日';
}


function switchTimeMode(mode){BZ_TIME_STATE.mode=mode;var titles={dayun:'选择大运',liunian:'选择流年',liuyue:'选择流月',liuri:'选择流日'};var colors={dayun:'#8B4513',liunian:'#1565c0',liuyue:'#2e7d32',liuri:'#c62828'};document.querySelectorAll('#bz-time-btns button').forEach(function(btn){if(btn.dataset.mode===mode){btn.style.background=colors[mode];btn.style.color='#fff'}else{btn.style.background='#fff';btn.style.color=colors[btn.dataset.mode]}});var selector=document.getElementById('bz-time-selector');if(!selector){selector=document.createElement('div');selector.id='bz-time-selector';selector.style.display='none';document.body.appendChild(selector)}if(selector.style.display==='block'){selector.style.display='none';var ov0=document.getElementById('bz-overlay');if(ov0)ov0.style.display='none';return}var overlay=document.getElementById('bz-overlay');if(!overlay){overlay=document.createElement('div');overlay.id='bz-overlay';overlay.style='position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.4);z-index:998;';overlay.addEventListener('click',closeTimePanel);document.body.appendChild(overlay)}overlay.style.display='block';var hdr='<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;padding-bottom:10px;border-bottom:1px solid #eee">'+'<span style="font-size:14px;font-weight:700;color:'+colors[mode]+'">'+titles[mode]+'</span>'+'<button onclick="closeTimePanel()" style="padding:4px 10px;border:1px solid #ccc;border-radius:4px;background:#fff;cursor:pointer;font-size:12px">关闭</button></div>';var body='';if(mode==='dayun')body=getDaYunBody();else if(mode==='liunian')body=getLiuNianBody();else if(mode==='liuyue')body=getLiuYueBody();else if(mode==='liuri')body=getLiuRiBody();selector.innerHTML=hdr+body;selector.style.display='block';selector.style.position='fixed';selector.style.top='50%';selector.style.left='50%';selector.style.transform='translate(-50%,-50%)';selector.style.width='90%';selector.style.maxWidth='480px';selector.style.maxHeight='80vh';selector.style.overflowY='auto';selector.style.background='#fff';selector.style.borderRadius='12px';selector.style.padding='16px';selector.style.zIndex='999';selector.style.boxShadow='0 8px 32px rgba(0,0,0,0.15)'}

function closeTimePanel(){var sel=document.getElementById('bz-time-selector');if(sel)sel.style.display='none';var ov=document.getElementById('bz-overlay');if(ov)ov.style.display='none'}

function refreshDaYunBtn(){var r=window.BZ_LAST_RESULT;var dyBtn=document.getElementById('btn-dayun');var lnBtn=document.getElementById('btn-liunian');var yueBtn=document.getElementById('btn-liuyue');var riBtn=document.getElementById('btn-liuri');if(BZ_TIME_STATE.selectedDaYunIdx!==null&&r&&r.yun.daYun[BZ_TIME_STATE.selectedDaYunIdx]){var d=r.yun.daYun[BZ_TIME_STATE.selectedDaYunIdx];dyBtn.innerHTML='大运 <span style="font-size:9px">▼</span><br><span style="font-size:9px">'+d.ganZhi+' '+d.startAge+'岁</span>'}else{dyBtn.innerHTML='大运 <span style="font-size:9px">▼</span>'}if(BZ_TIME_STATE.selectedLiuNianYear){lnBtn.innerHTML='流年 <span style="font-size:9px">▼</span><br><span style="font-size:9px">'+BZ_TIME_STATE.selectedLiuNianYear+'年</span>'}else{lnBtn.innerHTML='流年 <span style="font-size:9px">▼</span>'}if(BZ_TIME_STATE.selectedLiuYue){var jieQi=['立春','惊蛰','清明','立夏','芒种','小暑','立秋','白露','寒露','立冬','大雪','小寒'];yueBtn.innerHTML='流月 <span style="font-size:9px">▼</span><br><span style="font-size:9px">'+jieQi[BZ_TIME_STATE.selectedLiuYue-1]+'</span>'}else{yueBtn.innerHTML='流月 <span style="font-size:9px">▼</span>'}if(BZ_TIME_STATE.selectedLiuRi!==null){riBtn.innerHTML='流日 <span style="font-size:9px">▼</span><br><span style="font-size:9px">'+BZ_TIME_STATE.selectedLiuRi+'日</span>'}else{riBtn.innerHTML='流日 <span style="font-size:9px">▼</span>'}}

function getDaYunBody(){var r=window.BZ_LAST_RESULT;if(!r)return'';var html='<div style="display:flex;gap:6px;overflow-x:auto;padding:4px">';r.yun.daYun.forEach(function(d,i){var isSel=BZ_TIME_STATE.selectedDaYunIdx===i;html+='<div onclick="selectDaYun('+i+')" style="flex:0 0 72px;text-align:center;padding:8px 4px;border-radius:8px;cursor:pointer;background:'+(isSel?'#8B4513;color:#fff':'#fafafa;color:#333')+';border:1px solid '+(isSel?'#8B4513':'#e0d8d0')+';font-size:12px">'+'<div style="font-size:10px;margin-bottom:2px">'+d.startAge+'岁</div><div style="font-weight:700;font-size:14px">'+d.ganZhi+'</div><div style="font-size:10px;margin-top:2px">'+d.startYear+'年起</div></div>'});return html+'</div>'}function getLiuNianBody(){var nowYear=new Date().getFullYear();var r=window.BZ_LAST_RESULT;var baseYear=nowYear;var range=10;var dayunNote='';if(BZ_TIME_STATE.selectedDaYunIdx!==null&&r&&r.yun.daYun[BZ_TIME_STATE.selectedDaYunIdx]){var d=r.yun.daYun[BZ_TIME_STATE.selectedDaYunIdx];baseYear=d.startYear;range=9;dayunNote='（'+d.ganZhi+'大运内 '+d.startAge+'–'+(d.startAge+9)+'岁）'}var html='<div style="font-size:11px;color:#888;margin-bottom:8px">年份范围：'+baseYear+'–'+(baseYear+range)+dayunNote+'</div>'+'<div style="display:flex;gap:6px;flex-wrap:wrap">';for(var i=0;i<=range;i++){var yy=baseYear+i;var gz=bzYearGZ(yy);var isSel=BZ_TIME_STATE.selectedLiuNianYear===yy;html+='<div onclick="selectLiuNian('+yy+')" style="width:68px;text-align:center;padding:8px 4px;border-radius:8px;cursor:pointer;background:'+(isSel?'#1565c0;color:#fff':'#f5f8ff;color:#1565c0')+';border:1px solid '+(isSel?'#1565c0':'#d0dff0')+';font-size:12px">'+'<div>'+yy+'</div><div style="font-weight:700;font-size:13px">'+gz+'</div></div>'}return html+'</div>'}function getLiuYueBody(){var months=['正月','二月','三月','四月','五月','六月','七月','八月','九月','十月','冬月','腊月'];var jie=['立春','惊蛰','清明','立夏','芒种','小暑','立秋','白露','寒露','立冬','大雪','小寒'];var qi=['雨水','春分','谷雨','小满','夏至','大暑','处暑','秋分','霜降','小雪','冬至','大寒'];var yy=BZ_TIME_STATE.selectedLiuNianYear||new Date().getFullYear();var lunar0=Lunar.fromYmd(yy,1,1);var jqt=lunar0.getJieQiTable();function fmt(s){return s?s.getMonth()+'/'+s.getDay():''}var html='<div style="font-size:11px;color:#888;margin-bottom:8px">年份：'+yy+'年（命理月以"节"起算，每月节→气→下节）</div>'+'<div style="display:flex;gap:5px;flex-wrap:wrap">';months.forEach(function(m,i){var isSel=BZ_TIME_STATE.selectedLiuYue===i+1;var j=jie[i];var q=qi[i];var s=jqt[j];var mid=jqt[q];var e=jqt[jie[(i+1)%12]];var rng=fmt(s)+'~'+fmt(e);var midStr=fmt(mid);html+='<div onclick="selectLiuYue('+(i+1)+')" style="width:82px;text-align:center;padding:6px 3px;border-radius:8px;cursor:pointer;background:'+(isSel?'#2e7d32;color:#fff':'#f0fff4;color:#2e7d32')+';border:1px solid '+(isSel?'#2e7d32':'#c0e8d0')+';font-size:11px">'+'<div style="font-size:9px;opacity:0.65">'+m+'</div>'+'<div style="font-weight:700;font-size:12px">'+j+'</div>'+'<div style="font-size:10px;opacity:0.8;color:'+(isSel?'#c8e6c9':'#5a8a6a')+'">'+q+'·'+midStr+'</div>'+'<div style="font-size:9px;opacity:0.65;margin-top:1px">'+rng+'</div>'+'</div>'});return html+'</div>'}function getLiuRiBody(){var yy=BZ_TIME_STATE.selectedLiuNianYear||new Date().getFullYear();var selLy=BZ_TIME_STATE.selectedLiuYue;if(!selLy){return'<div style="font-size:12px;color:#c62828;text-align:center;padding:20px">请先选择流月，再选择流日</div>'}var jieQi=['立春','惊蛰','清明','立夏','芒种','小暑','立秋','白露','寒露','立冬','大雪','小寒'];var monthName=jieQi[selLy-1]+'月';var lunar0=Lunar.fromYmd(yy,1,1);var jqt=lunar0.getJieQiTable();var jqStart=jqt[jieQi[selLy-1]];var nextIdx=selLy%12;var wrapYear=(selLy===11||selLy===12);var jqEndYear=wrapYear?yy+1:yy;var jqEnd=(wrapYear?Lunar.fromYmd(jqEndYear,1,1).getJieQiTable():lunar0.getJieQiTable())[jieQi[nextIdx]];if(!jqStart||!jqEnd){return'<div style="font-size:12px;color:#c62828;text-align:center;padding:20px">节气数据未加载</div>'}var startLunar=Lunar.fromSolar(jqStart);var html='<div style="font-size:11px;color:#888;margin-bottom:8px">选择'+yy+'年'+monthName+'的日期（第1天高亮）</div>'+'<div style="display:flex;gap:4px;flex-wrap:wrap">';var curLunar=startLunar;var dayCount=0;while(dayCount<32){dayCount++;var solarD=curLunar.getSolar();var mm=solarD.getMonth();var dd=solarD.getDay();var dateStr=mm+'/'+dd;var gz=curLunar.getDayInGanZhi();var isSel=BZ_TIME_STATE.selectedLiuRi===dayCount;var isFirstDay=dayCount===1;html+='<div onclick="selectLiuRi('+dayCount+')" style="width:52px;text-align:center;padding:6px 2px;border-radius:8px;cursor:pointer;background:'+(isSel?'#c62828;color:#fff':isFirstDay?'#fff0f0;color:#c62828':'#f9f9f9;color:#666')+';border:1px solid '+(isFirstDay?'#c62828':'#ccc')+';font-size:10px">'+'<div>'+dayCount+'日</div><div style="font-size:9px;opacity:0.7">'+dateStr+'</div>'+'<div style="font-weight:700;font-size:9px;color:'+(isSel?'#fff':(isFirstDay?'#c62828':'#666'))+'">'+gz+'</div>'+'</div>';var nextLunar=curLunar.next(1);if(!nextLunar||solarD.isAfter(jqEnd)||solarD.toYmd()===jqEnd.toYmd()){break}curLunar=nextLunar}return html+'</div>'}

function selectDaYun(idx){BZ_TIME_STATE.selectedDaYunIdx=idx;var r=window.BZ_LAST_RESULT;if(r&&r.yun.daYun[idx]){var d=r.yun.daYun[idx];BZ_TIME_STATE.selectedLiuNianYear=d.startYear}closeTimePanel();recalcCaiYun()}

function selectLiuNian(year){BZ_TIME_STATE.selectedLiuNianYear=year;closeTimePanel();recalcCaiYun()}

function selectLiuYue(month){BZ_TIME_STATE.selectedLiuYue=month;closeTimePanel();recalcCaiYun()}

function selectLiuRi(offset){BZ_TIME_STATE.selectedLiuRi=offset;closeTimePanel();recalcCaiYun()}

function recalcCaiYun(){var r=window.BZ_LAST_RESULT;var birthYear=window.BZ_BIRTH_YEAR;if(!r)return;if(window.BZ_TIME_STATE&&BZ_TIME_STATE.selectedLiuNianYear===null){var _now2=new Date();var _jy2=['立春','惊蛰','清明','立夏','芒种','小暑','立秋','白露','寒露','立冬','大雪','小寒'];var _l02=Lunar.fromYmd(_now2.getFullYear(),1,1);var _jqt2=_l02.getJieQiTable();var _mi2=12,_off2=1,_best2=-Infinity;for(var _k2=0;_k2<12;_k2++){var _s2=_jqt2[_jy2[_k2]];if(_s2){var _sd2=new Date(_s2.getYear(),_s2.getMonth()-1,_s2.getDay());if(_sd2<=_now2&&_sd2.getTime()>_best2){_best2=_sd2.getTime();_mi2=_k2+1;_off2=Math.floor((_now2-_sd2)/86400000)+1;}}}BZ_TIME_STATE.selectedLiuNianYear=_now2.getFullYear();BZ_TIME_STATE.selectedLiuYue=_mi2;BZ_TIME_STATE.selectedLiuRi=_off2;}var riGan=r.pillars[2][0];var nowYear=new Date().getFullYear();var nowAge=nowYear-birthYear;var curDyIdx=0;r.yun.daYun.forEach(function(d,i){if(d.startAge<=nowAge)curDyIdx=i});if(r.yun.daYun[curDyIdx]&&!r.yun.daYun[curDyIdx].ganZhi)curDyIdx=Math.min(curDyIdx+1,r.yun.daYun.length-1);var curDaYun=BZ_TIME_STATE.selectedDaYunIdx!==null?r.yun.daYun[BZ_TIME_STATE.selectedDaYunIdx]:r.yun.daYun[curDyIdx];var liuNianYear=BZ_TIME_STATE.selectedLiuNianYear!==null?BZ_TIME_STATE.selectedLiuNianYear:nowYear;var curLiuNian=bzYearGZ(liuNianYear);var yy=liuNianYear;var curLiuYue=BZ_TIME_STATE.selectedLiuYue!==null?Lunar.fromYmd(yy,BZ_TIME_STATE.selectedLiuYue,15).getMonthInGanZhi():Lunar.fromDate(new Date()).getMonthInGanZhi();var curLiuRi;if(BZ_TIME_STATE.selectedLiuRi!==null&&BZ_TIME_STATE.selectedLiuYue){var jq=['立春','惊蛰','清明','立夏','芒种','小暑','立秋','白露','寒露','立冬','大雪','小寒'];var l0=Lunar.fromYmd(yy,1,1);var jqt=l0.getJieQiTable();var jqName=jq[BZ_TIME_STATE.selectedLiuYue-1];var jqStart=jqt[jqName];if(jqStart){var startL=Lunar.fromSolar(jqStart);var targetL=startL.next(BZ_TIME_STATE.selectedLiuRi-1);curLiuRi=targetL.getDayInGanZhi()}else{curLiuRi=Lunar.fromDate(new Date()).getDayInGanZhi()}}else if(BZ_TIME_STATE.selectedLiuRi!==null){var liuRiDate=new Date();liuRiDate.setDate(liuRiDate.getDate()+BZ_TIME_STATE.selectedLiuRi);curLiuRi=Lunar.fromDate(liuRiDate).getDayInGanZhi()}else{curLiuRi=Lunar.fromDate(new Date()).getDayInGanZhi()}var liuYueIdx=BZ_TIME_STATE.selectedLiuYue!==null?BZ_TIME_STATE.selectedLiuYue:new Date().getMonth()+1;var jieQi=['立春','惊蛰','清明','立夏','芒种','小暑','立秋','白露','寒露','立冬','大雪','小寒'];var dyLabel='大运',ynLabel='流年',yueLabel='流月',riLabel='流日';if(BZ_TIME_STATE.selectedDaYunIdx!==null)dyLabel=BZ_TIME_STATE.selectedDaYunIdx+'号大运 '+curDaYun.ganZhi+' '+curDaYun.startAge+'岁';if(BZ_TIME_STATE.selectedLiuNianYear)ynLabel=liuNianYear+'年 '+curLiuNian;if(BZ_TIME_STATE.selectedLiuYue)yueLabel=yy+'年'+BZ_TIME_STATE.selectedLiuYue+'月 '+jieQi[BZ_TIME_STATE.selectedLiuYue-1]+'月';if(BZ_TIME_STATE.selectedLiuRi!==null)riLabel=BZ_TIME_STATE.selectedLiuRi+'日 '+curLiuRi;var cards=[{label:dyLabel,gz:curDaYun.ganZhi,note:'十年大运'},{label:ynLabel,gz:curLiuNian,note:'年度运势'},{label:yueLabel,gz:curLiuYue,note:'月度流转'},{label:riLabel,gz:curLiuRi,note:'当日气运'}];var currentSelHtml='<div style="background:linear-gradient(135deg,#faf8f5 0%,#f5f0e8 100%);border-radius:10px;padding:12px;margin-bottom:12px;border:1px solid #e8e0d5">'+'<div style="font-size:12px;color:#8B4513;font-weight:600;margin-bottom:8px;border-left:3px solid #8B4513;padding-left:8px">📍 当前时间维度</div>'+'<div style="display:flex;gap:8px;flex-wrap:wrap">';var selItems=[];if(BZ_TIME_STATE.selectedDaYunIdx!==null&&r.yun.daYun[BZ_TIME_STATE.selectedDaYunIdx]){var d=r.yun.daYun[BZ_TIME_STATE.selectedDaYunIdx];selItems.push('<div style="flex:1;min-width:80px;text-align:center;padding:8px;background:#fff8f0;border-radius:6px;border:1px solid #e8d8c8"><div style="font-size:10px;color:#888">大运</div><div style="font-size:14px;font-weight:700;color:#8B4513">'+d.ganZhi+'</div><div style="font-size:9px;color:#666">'+d.startAge+'岁起</div></div>')}if(BZ_TIME_STATE.selectedLiuNianYear){selItems.push('<div style="flex:1;min-width:80px;text-align:center;padding:8px;background:#f0f8ff;border-radius:6px;border:1px solid #d0e0f0"><div style="font-size:10px;color:#888">流年</div><div style="font-size:14px;font-weight:700;color:#1565c0">'+curLiuNian+'</div><div style="font-size:9px;color:#666">'+BZ_TIME_STATE.selectedLiuNianYear+'年</div></div>')}if(BZ_TIME_STATE.selectedLiuYue){selItems.push('<div style="flex:1;min-width:80px;text-align:center;padding:8px;background:#f0fff4;border-radius:6px;border:1px solid #c8e8d0"><div style="font-size:10px;color:#888">流月</div><div style="font-size:14px;font-weight:700;color:#2e7d32">'+curLiuYue+'</div><div style="font-size:9px;color:#666">'+jieQi[BZ_TIME_STATE.selectedLiuYue-1]+'</div></div>')}if(BZ_TIME_STATE.selectedLiuRi!==null){selItems.push('<div style="flex:1;min-width:80px;text-align:center;padding:8px;background:#fff0f0;border-radius:6px;border:1px solid #f0d0d0"><div style="font-size:10px;color:#888">流日</div><div style="font-size:14px;font-weight:700;color:#c62828">'+curLiuRi+'</div><div style="font-size:9px;color:#666">'+BZ_TIME_STATE.selectedLiuRi+'日</div></div>')}currentSelHtml+=selItems.join('')+'</div></div>';var box=document.getElementById('bz-caiyun');if(box)box.innerHTML=currentSelHtml;cards.forEach(function(c){var cy=caiYunScore(riGan,c.gz);var color=cy.score>=75?'#2e7d32':cy.score>=60?'#8B4513':cy.score>=45?'#888':cy.score>=30?'#c62828':'#b71c1c';var div=document.createElement('div');div.style.cssText='background:#fafafa;border-radius:8px;padding:10px;margin-bottom:8px';div.innerHTML='<div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:4px">'+'<span style="font-size:13px;font-weight:700;color:#8B4513">'+c.label+'</span>'+'<span style="font-size:12px;color:'+color+';font-weight:700">'+cy.score+'分 · '+cy.level+'</span>'+'</div>'+'<div style="font-size:11px;color:#666;margin-bottom:4px">干支：'+c.gz+'（'+cy.rel+'）· '+c.note+'</div>'+'<div style="background:#eee;border-radius:4px;height:8px;overflow:hidden;margin-bottom:6px"><div style="height:100%;background:'+color+';border-radius:4px;width:'+cy.score+'%"></div></div>'+'<div style="font-size:11px;color:#555;line-height:1.5">'+cy.tip+'</div>';box.appendChild(div)});var ben=natalWealthScore(riGan,r.pillars);var dyScore=caiYunScore(riGan,curDaYun.ganZhi).score;var ynScore=caiYunScore(riGan,curLiuNian).score;var yueScore=caiYunScore(riGan,curLiuYue).score;var riScore=caiYunScore(riGan,curLiuRi).score;var total=Math.round((ben+dyScore+ynScore+yueScore+riScore)/5);var _tt=document.getElementById('bz-total');if(_tt)_tt.innerHTML='<div style="text-align:center;margin-bottom:10px">'+'<span style="font-size:36px;font-weight:800;color:#8B4513">'+total+'</span>'+'<span style="font-size:13px;color:#666"> 分 · 综合财运指数</span>'+'</div>';var barsEl=document.getElementById('bz-totalbars');if(barsEl)barsEl.innerHTML='';var comps=[['本命财',ben],['大运财',dyScore],['流年财',ynScore],['月财',yueScore],['日财',riScore]];comps.forEach(function(c){var div=document.createElement('div');div.style.cssText='margin-bottom:6px';div.innerHTML='<div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:2px">'+'<span style="color:#666">'+c[0]+'</span>'+'<b style="color:#8B4513">'+c[1]+'</b>'+'</div>'+'<div style="background:#eee;border-radius:4px;height:6px;overflow:hidden">'+'<div style="height:100%;background:'+(c[1]>=70?'#8B4513':c[1]>=50?'#c49a6c':'#bbb')+';border-radius:4px;width:'+c[1]+'%"></div>'+'</div>';barsEl.appendChild(div)});updatePanHighlight(curDaYun,curLiuNian);renderCaiTotalDynamic(r,birthYear,curDaYun,curLiuNian,curLiuYue,curLiuRi);refreshDaYunBtn();if(typeof renderSheHuiGuanXi==='function'){try{renderSheHuiGuanXi()}catch(e){}}if(typeof bzUpdateSelDtInline==='function'){try{bzUpdateSelDtInline()}catch(e){console.warn('bzUpdateSelDtInline',e)}}}

function updatePanHighlight(curDy,liuYearGZ){var r=window.BZ_LAST_RESULT;var birthYear=window.BZ_BIRTH_YEAR;var e=window.BZ_LAST_EIGHTCHAR;if(!e||!r)return;var curDyIdx=0;if(curDy)r.yun.daYun.forEach(function(d,i){if(d.startAge===curDy.startAge)curDyIdx=i});renderBaziPanWithHighlight(e,r,birthYear,curDyIdx,liuYearGZ)}



function renderCaiTotalDynamic(r,birthYear,curDy,liuNianGZ,liuYueGZ,liuRiGZ){var riGan=r.pillars[2][0];var ben=natalWealthScore(riGan,r.pillars);var dy=caiYunScore(riGan,curDy?curDy.ganZhi:liuNianGZ).score;var yn=caiYunScore(riGan,liuNianGZ).score;var yue=caiYunScore(riGan,liuYueGZ).score;var ri=caiYunScore(riGan,liuRiGZ).score;var total=Math.round((ben+dy+yn+yue+ri)/5);var comps=[['本命财',ben],['大运财',dy],['流年财',yn],['月财',yue],['日财',ri]];document.getElementById('bz-total').innerHTML='<div style="text-align:center;margin-bottom:10px">'+'<span style="font-size:36px;font-weight:800;color:#8B4513">'+total+'</span>'+'<span style="font-size:13px;color:#666"> 分 · 综合财运指数</span>'+'</div>';var barsEl=document.getElementById('bz-totalbars');if(barsEl)barsEl.innerHTML='';comps.forEach(function(c){var div=document.createElement('div');div.style.cssText='margin-bottom:6px';div.innerHTML='<div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:2px">'+'<span style="color:#666">'+c[0]+'</span>'+'<b style="color:#8B4513">'+c[1]+'</b>'+'</div>'+'<div style="background:#eee;border-radius:4px;height:6px;overflow:hidden">'+'<div style="height:100%;background:'+(c[1]>=70?'#8B4513':c[1]>=50?'#c49a6c':'#bbb')+';border-radius:4px;width:'+c[1]+'%"></div>'+'</div>';barsEl.appendChild(div)});var nowYear=new Date().getFullYear();var curDyIdx=0;r.yun.daYun.forEach(function(d,i){if(d.startAge<=nowYear-birthYear)curDyIdx=i});if(r.yun.daYun[curDyIdx]&&!r.yun.daYun[curDyIdx].ganZhi)curDyIdx=Math.min(curDyIdx+1,r.yun.daYun.length-1);if(curDy)r.yun.daYun.forEach(function(d,i){if(d.startAge===curDy.startAge)curDyIdx=i});var dyScores=r.yun.daYun.map(function(d){return caiYunScore(riGan,d.ganZhi).score});var dyLabels=r.yun.daYun.map(function(d){return d.startAge+'岁'});drawBars('bz-chart-dy',dyLabels,dyScores,curDyIdx);var lnScores=[],lnLabels=[];var r=window.BZ_LAST_RESULT;var baseYear=BZ_TIME_STATE.selectedLiuNianYear||nowYear;var range=10;if(BZ_TIME_STATE.selectedDaYunIdx!==null&&r&&r.yun.daYun[BZ_TIME_STATE.selectedDaYunIdx]){var d=r.yun.daYun[BZ_TIME_STATE.selectedDaYunIdx];baseYear=d.startYear;range=9}var midIdx=Math.round(range*0.5);for(var i=0;i<=range;i++){var yy=baseYear+i;var gz=bzYearGZ(yy);var sc=Math.round((ben+dy+caiYunScore(riGan,gz).score)/3);lnScores.push(sc);lnLabels.push(String(yy))}drawBars('bz-chart-ln',lnLabels,lnScores,midIdx)}

function renderBaziPanWithHighlight(e,r,birthYear,curDyIdx,liuYearGZ){var bz=r.pillars;var riGan=bz[2][0];BZ_RI_GAN=riGan;var nowYear=new Date().getFullYear();var nowAge=nowYear-birthYear;var curDy=r.yun.daYun[curDyIdx];var wxColor={木:'#2e7d32',火:'#c62828',土:'#8d6e63',金:'#546e7a',水:'#1565c0'};var nowL=Lunar.fromDate(new Date());var selLy=(typeof BZ_TIME_STATE!=='undefined')?BZ_TIME_STATE.selectedLiuYue:null;var selLr=(typeof BZ_TIME_STATE!=='undefined')?BZ_TIME_STATE.selectedLiuRi:null;var liuYueGZ=selLy?Lunar.fromYmd(BZ_TIME_STATE.selectedLiuNianYear||nowYear,selLy,15).getMonthInGanZhi():nowL.getMonthInGanZhi();var liuRiGZ;if(selLr!=null&&selLy){var yy=BZ_TIME_STATE.selectedLiuNianYear||nowYear;var jq=['立春','惊蛰','清明','立夏','芒种','小暑','立秋','白露','寒露','立冬','大雪','小寒'];var l0=Lunar.fromYmd(yy,1,1);var jqt=l0.getJieQiTable();var jqName=jq[selLy-1];var jqStart=jqt[jqName];if(jqStart){var startL=Lunar.fromSolar(jqStart);liuRiGZ=startL.next(selLr-1).getDayInGanZhi()}else{liuRiGZ=nowL.getDayInGanZhi()}}else if(selLr!=null){var d2=new Date();d2.setDate(d2.getDate()+selLr);liuRiGZ=Lunar.fromDate(d2).getDayInGanZhi()}else{liuRiGZ=nowL.getDayInGanZhi()}var html='<table class="bz-pan-table" style="width:100%;border-collapse:collapse;font-size:11px;background:#fff;table-layout:fixed">';  var bpM=(typeof BZ_BIRTH_DT!=='undefined'&&BZ_BIRTH_DT)?BZ_BIRTH_DT.getMonth()+1:nowL.getMonth()+1;var bpD=(typeof BZ_BIRTH_DT!=='undefined'&&BZ_BIRTH_DT)?BZ_BIRTH_DT.getDate():nowL.getDay();var bpSC=bz[3]?bz[3][1]:'子';var birthDt=birthYear+'年'+bpM+'月'+bpD+'日 '+bpSC+'时';var yearVal=birthYear+'';var monthVal=bpM+'';var dayVal=bpD+'';var hourVal=bpSC+'时';var daYunVal=curDy?curDy.startYear+'':'—';var jieQi=['立春','惊蛰','清明','立夏','芒种','小暑','立秋','白露','寒露','立冬','大雪','小寒'];var liuYueVal=BZ_TIME_STATE.selectedLiuYue?jieQi[BZ_TIME_STATE.selectedLiuYue-1]:(jieQi[nowL.getMonth()-1]||'--');var liuRiVal=(BZ_TIME_STATE.selectedLiuRi||nowL.getDay())+'日';html+='<tr style="background:#f9f9f6"><th style="border:1px solid #e0e0d8;padding:5px;width:140px;white-space:nowrap;font-size:11px">时间</th><th style="border:1px solid #e0e0d8;padding:5px;font-size:11px"><span class="bz-col-label">年柱</span><br><span style="font-size:10px;font-weight:700;color:#333">'+yearVal+'</span></th><th style="border:1px solid #e0e0d8;padding:5px;font-size:11px"><span class="bz-col-label">月柱</span><br><span style="font-size:10px;font-weight:700;color:#333">'+monthVal+'</span></th><th style="border:1px solid #e0e0d8;padding:5px;font-size:11px"><span class="bz-col-label">日柱</span><br><span style="font-size:10px;font-weight:700;color:#333">'+dayVal+'</span></th><th style="border:1px solid #e0e0d8;padding:5px;font-size:11px"><span class="bz-col-label">时柱</span><br><span style="font-size:10px;font-weight:700;color:#333">'+hourVal+'</span></th><th style="border:1px solid #e0e0d8;padding:5px;background:#fff8f0;font-size:11px"><span class="bz-col-label">大运</span><br><span style="font-size:10px;font-weight:700;color:#c62828">'+daYunVal+'</span></th><th style="border:1px solid #e0e0d8;padding:5px;background:#f0f8ff;font-size:11px"><span class="bz-col-label">流年</span><br><span style="font-size:10px;font-weight:700;color:#1565c0">'+(BZ_TIME_STATE.selectedLiuNianYear||nowYear)+'</span></th><th style="border:1px solid #e0e0d8;padding:5px;background:#f8f0ff;font-size:11px"><span class="bz-col-label">流月</span><br><span style="font-size:10px;font-weight:700;color:#6a1b9a">'+liuYueVal+'</span></th><th style="border:1px solid #e0e0d8;padding:5px;background:#f0fff8;font-size:11px"><span class="bz-col-label">流日</span><br><span style="font-size:10px;font-weight:700;color:#2e7d32">'+liuRiVal+'</span></th></tr>';var yearVal=birthYear+'';var monthVal=bpM+'';var dayVal=bpD+'';var hourVal=bpSC+'时';var daYunVal=curDy?curDy.startYear+'':'—';var liuYueVal=BZ_TIME_STATE.selectedLiuYue?jieQi[BZ_TIME_STATE.selectedLiuYue-1]:(jieQi[nowL.getMonth()-1]||'--');var liuRiVal=(BZ_TIME_STATE.selectedLiuRi||nowL.getDay())+'日';var colBg=['','','','','','#fff8f0','#f0f8ff','#f8f0ff','#f0fff8'];var lq=BZ_LIUQIN_MODE;var _lqMap=function(g){return lq===2?(zf={甲:'胆',乙:'肝',丙:'小肠',丁:'心',戊:'胃',己:'脾',庚:'大肠',辛:'肺',壬:'膀胱',癸:'肾'},zf[g]||BZ_WX[g]+'/'+g):lq===1?bzLiuQin(g):bzShiShen(BZ_RI_GAN,g)};var zf;var zhuXing=['主星',_lqMap(bz[0][0]),_lqMap(bz[1][0]),_lqMap(bz[2][0]),_lqMap(bz[3][0]),curDy?_lqMap(curDy.ganZhi[0]):'',_lqMap(liuYearGZ[0]),_lqMap(liuYueGZ[0]),_lqMap(liuRiGZ[0])];html+='<tr>'+zhuXing.map(function(x,i){return'<td style="border:1px solid #e0e0d8;padding:5px;text-align:center;font-size:10px;color:#666;background:'+colBg[i]+(i===0?';white-space:nowrap;width:140px':'')+'">'+x+'</td>'}).join('')+'</tr>';var ganRow=['天干'].concat(bz.map(function(p){return'<span style="font-size:18px;font-weight:700;color:'+wxColor[BZ_WX[p[0]]]+'">'+p[0]+'</span>'}),[curDy?'<span style="font-size:18px;font-weight:700;color:'+wxColor[BZ_WX[curDy.ganZhi[0]]]+'">'+curDy.ganZhi[0]+'</span>':'','<span style="font-size:18px;font-weight:700;color:'+wxColor[BZ_WX[liuYearGZ[0]]]+'">'+liuYearGZ[0]+'</span>','<span style="font-size:18px;font-weight:700;color:'+wxColor[BZ_WX[liuYueGZ[0]]]+'">'+liuYueGZ[0]+'</span>','<span style="font-size:18px;font-weight:700;color:'+wxColor[BZ_WX[liuRiGZ[0]]]+'">'+liuRiGZ[0]+'</span>']);html+='<tr>'+ganRow.map(function(x,i){return'<td style="border:1px solid #e0e0d8;padding:5px;text-align:center;background:'+colBg[i]+'">'+x+'</td>'}).join('')+'</tr>';var zhiRow=['地支'].concat(bz.map(function(p){return'<span style="font-size:16px;font-weight:700;color:'+wxColor[BZ_WX[p[1]]]+'">'+p[1]+'</span>'}),[curDy?'<span style="font-size:16px;font-weight:700;color:'+wxColor[BZ_WX[curDy.ganZhi[1]]]+'">'+curDy.ganZhi[1]+'</span>':'','<span style="font-size:16px;font-weight:700;color:'+wxColor[BZ_WX[liuYearGZ[1]]]+'">'+liuYearGZ[1]+'</span>','<span style="font-size:16px;font-weight:700;color:'+wxColor[BZ_WX[liuYueGZ[1]]]+'">'+liuYueGZ[1]+'</span>','<span style="font-size:16px;font-weight:700;color:'+wxColor[BZ_WX[liuRiGZ[1]]]+'">'+liuRiGZ[1]+'</span>']);html+='<tr>'+zhiRow.map(function(x,i){return'<td style="border:1px solid #e0e0d8;padding:5px;text-align:center;background:'+colBg[i]+'">'+x+'</td>'}).join('')+'</tr>';var cangRow=['藏干'].concat(bz.map(function(p){var c=BZ_CANG[p[1]]||[];return c.map(function(cg){var tag=lq?bzLiuQin(cg):bzShiShen(riGan,cg);return'<div style="font-size:9px;line-height:1.4"><span style="color:#999">'+cg+'</span>'+tag+'</div>'}).join('')}),[curDy?(BZ_CANG[curDy.ganZhi[1]]||[]).map(function(cg){var tag=lq?bzLiuQin(cg):bzShiShen(riGan,cg);return'<div style="font-size:9px;line-height:1.4"><span style="color:#999">'+cg+'</span>'+tag+'</div>'}).join(''):'',(BZ_CANG[liuYearGZ[1]]||[]).map(function(cg){var tag=lq?bzLiuQin(cg):bzShiShen(riGan,cg);return'<div style="font-size:9px;line-height:1.4"><span style="color:#999">'+cg+'</span>'+tag+'</div>'}).join(''),(BZ_CANG[liuYueGZ[1]]||[]).map(function(cg){var tag=lq?bzLiuQin(cg):bzShiShen(riGan,cg);return'<div style="font-size:9px;line-height:1.4"><span style="color:#999">'+cg+'</span>'+tag+'</div>'}).join(''),(BZ_CANG[liuRiGZ[1]]||[]).map(function(cg){var tag=lq?bzLiuQin(cg):bzShiShen(riGan,cg);return'<div style="font-size:9px;line-height:1.4"><span style="color:#999">'+cg+'</span>'+tag+'</div>'}).join('')]);html+='<tr>'+cangRow.map(function(x,i){return'<td style="border:1px solid #e0e0d8;padding:5px;text-align:center;vertical-align:top;background:'+colBg[i]+'">'+x+'</td>'}).join('')+'</tr>';var shengRow=['星运'].concat(bz.map(function(p){return bzSheng12(riGan,p[1])}),[curDy?bzSheng12(riGan,curDy.ganZhi[1]):'',bzSheng12(riGan,liuYearGZ[1]),bzSheng12(riGan,liuYueGZ[1]),bzSheng12(riGan,liuRiGZ[1])]);html+='<tr>'+shengRow.map(function(x,i){return'<td style="border:1px solid #e0e0d8;padding:5px;text-align:center;font-size:10px;color:#666;background:'+colBg[i]+'">'+x+'</td>'}).join('')+'</tr>';var ziRow=['自坐'].concat(bz.map(function(p){return bzSheng12(p[0],p[1])}),[curDy?bzSheng12(curDy.ganZhi[0],curDy.ganZhi[1]):'',bzSheng12(liuYearGZ[0],liuYearGZ[1]),bzSheng12(liuYueGZ[0],liuYueGZ[1]),bzSheng12(liuRiGZ[0],liuRiGZ[1])]);html+='<tr>'+ziRow.map(function(x,i){return'<td style="border:1px solid #e0e0d8;padding:5px;text-align:center;font-size:10px;color:#666;background:'+colBg[i]+'">'+x+'</td>'}).join('')+'</tr>';var kwRow=['空亡'].concat(bz.map(function(p){return bzKongWangByZhu(p[0],p[1])}),[curDy?bzKongWangByZhu(curDy.ganZhi[0],curDy.ganZhi[1]):'',bzKongWangByZhu(liuYearGZ[0],liuYearGZ[1]),bzKongWangByZhu(liuYueGZ[0],liuYueGZ[1]),bzKongWangByZhu(liuRiGZ[0],liuRiGZ[1])]);html+='<tr>'+kwRow.map(function(x,i){return'<td style="border:1px solid #e0e0d8;padding:5px;text-align:center;font-size:10px;color:#888;background:'+colBg[i]+'">'+x+'</td>'}).join('')+'</tr>';



var naRow=['纳音'].concat(r.naYin.map(function(n){return'<span style="font-size:7px!important;color:#888">'+n+'</span>'}),[curDy?'<span style="font-size:7px!important;color:#888">'+bzNayin(curDy.ganZhi)+'</span>':'','<span style="font-size:7px!important;color:#888">'+bzNayin(liuYearGZ)+'</span>','<span style="font-size:7px!important;color:#888">'+bzNayin(liuYueGZ)+'</span>','<span style="font-size:7px!important;color:#888">'+bzNayin(liuRiGZ)+'</span>']);html+='<tr>'+naRow.map(function(x,i){return'<td style="border:1px solid #e0e0d8;padding:5px;text-align:center;font-size:10px;color:#666;background:'+colBg[i]+'">'+x+'</td>'}).join('')+'</tr>';var shenRow=['神煞'].concat(bz.map(function(p){return _ssTags(calcShenShaSingle(p,bz))}),[curDy?_ssTags(calcShenShaSingle(curDy.ganZhi.split(''),bz)):[],_ssTags(calcShenShaSingle(liuYearGZ.split(''),bz)),_ssTags(calcShenShaSingle(liuYueGZ.split(''),bz)),_ssTags(calcShenShaSingle(liuRiGZ.split(''),bz))]);html+='<tr>'+shenRow.map(function(x,i){return'<td style="border:1px solid #e0e0d8;padding:5px;text-align:center;vertical-align:top;background:'+colBg[i]+'">'+x+'</td>'}).join('')+'</tr>';var _pp=document.getElementById('bz-pan');if(_pp)_pp.innerHTML=html;var birthDtEl2=document.getElementById('bz-birth-dt-inline');if(birthDtEl2)birthDtEl2.textContent='生日：'+birthDt}

