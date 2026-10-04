
function renderBaziAnalysis(){
  var box=document.getElementById('bz-analysis');
  if(!box){return;}
  if(typeof BZ_RI_GAN==='undefined'||!BZ_RI_GAN){box.style.display='none';return;}
  // Define SOC_MAP early to avoid undefined errors
  var SOC_MAP={'比肩':'自我与同辈','劫财':'竞争与合伙','食神':'才艺与享受','伤官':'表达与叛逆','偏财':'投资与人脉','正财':'薪酬与稳健','七杀':'压力与权柄','正官':'责任与声望','偏印':'玄学与孤高','正印':'庇护与学识'};
  try{
    var riGan=BZ_RI_GAN;
    var dw=BZ_WX[riGan];
    var gKey=(typeof BZ_GENDER!=='undefined'&&BZ_GENDER===0)?0:1;
    var pillars=(typeof BZ_PILLARS!=='undefined'&&BZ_PILLARS)?BZ_PILLARS:[];
    var CANG={'子':['癸'],'丑':['己','癸','辛'],'寅':['甲','丙','戊'],'卯':['乙'],'辰':['戊','乙','癸'],'巳':['丙','庚','戊'],'午':['丁','己'],'未':['己','丁','乙'],'申':['庚','壬','戊'],'酉':['辛'],'戌':['戊','辛','丁'],'亥':['壬','甲']};
    var WX_ZANG={'木':'肝胆','火':'心小肠','土':'脾胃','金':'肺大肠','水':'肾膀胱'};
    // SOC_MAP already defined above
    var ZI_NV=(gKey===0)?{'食神':'女儿','伤官':'儿子'}:{'食神':'孙子','伤官':'孙女'};
    function tenOf(g){return(typeof bzShiShen==='function')?bzShiShen(riGan,g):'';}
    function liuOf(g){return(typeof bzLiuQin==='function')?bzLiuQin(g):'';}
    function p(t){return '<p style="color:#444;margin:0 0 8px 0;font-size:12.5px;line-height:1.7">'+t+'</p>';}
    function b2(t){return '<b style="color:#8B4513">'+t+'</b>';}
    function uniq(a){var o={};for(var i=0;i<a.length;i++){if(a[i])o[a[i]]=1;}return Object.keys(o);}
    var yueZhi=pillars[1]?pillars[1][1]:'';
    var yueBen=(CANG[yueZhi]&&CANG[yueZhi][0])||'';
    var yueGod=tenOf(yueBen);
    var riZhi=pillars[2]?pillars[2][1]:'';
    var riBen=(CANG[riZhi]&&CANG[riZhi][0])||'';
    var riGod=tenOf(riBen);
    var allTen=[];
    pillars.forEach(function(pp){if(pp&&pp[0])allTen.push(tenOf(pp[0]));if(pp&&pp[1]){var bx=(CANG[pp[1]]&&CANG[pp[1]][0])||'';if(bx)allTen.push(tenOf(bx));}});
    allTen=uniq(allTen);
    // V3.2.21 统一调 bzBodyStrength + bzYongShen（与图2 子女推算同一算法，方案C 保留分数展示）
    var _tenGods={};
    allTen.forEach(function(t){if(t){_tenGods[t]=(_tenGods[t]||0)+1;}});
    var tenBi=(_tenGods['比肩']||0)+(_tenGods['劫财']||0);
    var tenYin=(_tenGods['正印']||0)+(_tenGods['偏印']||0);
    var diRoot=0,diYin=0;
    pillars.forEach(function(pp){if(pp&&pp[1]){var h=CANG[pp[1]]||[];for(var i=0;i<h.length;i++){if(BZ_WX[h[i]]===dw)diRoot++;else if(BZ_X_SHENG_INV[dw]===BZ_WX[h[i]])diYin++;}}});
    var bs=(typeof bzBodyStrength==='function')?bzBodyStrength({pillars:pillars,dayGan:riGan,tenGods:_tenGods}):{level:'弱',score:0,ling:0,shi:0,di:0};
    var isStrong=(bs.level==='强'||bs.level==='旺');
    var lingScore=bs.ling||0;
    var shiScore=bs.shi||0;
    var diScore=bs.di||0;
    var score=bs.score||0;
    var ys=(typeof bzYongShen==='function')?bzYongShen({pillars:pillars,dayGan:riGan,tenGods:_tenGods},bs):{xi:[],ji:[]};
    var xi=uniq((ys.xi||[]).filter(function(x){return x;}));
    var ji=uniq((ys.ji||[]).filter(function(x){return x;}));
    var LING_DESC={'3':'得令','2':'得相','0':'休囚','-1':'囚死','-2':'死绝'};
    var html='';
    var gxStr=(gKey===0)?'女命':'男命';
    var pillarStr=(pillars[0]?pillars[0].join(''):'—')+' '+(pillars[1]?pillars[1].join(''):'—')+' '+(pillars[2]?pillars[2].join(''):'—')+' '+(pillars[3]?pillars[3].join(''):'—');
    html+='<div style="background:#fff;border-radius:10px;padding:14px;margin-bottom:12px;box-shadow:0 1px 3px rgba(0,0,0,.06)"><h3 style="font-size:13px;color:#8B4513;margin:0 0 6px;border-left:3px solid #8B4513;padding-left:8px">一、旺衰与喜用</h3>';
    var lingName=LING_DESC[lingScore]||'未知';
    var lingSentence=lingScore>=3?'得月令之气强力帮扶':lingScore>=2?'得月令相生助力，根基较稳':lingScore>=0?'月令休囚无大助力':lingScore>=-1?'月令囚死受克':'月令死绝，根基极弱';
    html+=p('你属'+dw+'命（'+riGan+'），生于'+gxStr+'，四柱为'+pillarStr+'。');
    html+=p('月令为'+yueZhi+'（本气'+yueBen+'，月令十神'+(yueGod||'—')+'）。'+riGan+'在'+yueZhi+'月'+lingSentence+'（'+lingName+'）。');
    var hjS=[];
    if(tenBi>0)hjS.push('天干见'+tenBi+'颗'+(tenBi>1?'比劫':'比肩')+'帮身');
    if(tenYin>0)hjS.push('另见'+tenYin+'颗印星生扶');
    if(diRoot>0||diYin>0)hjS.push('地支藏'+(diRoot+diYin)+'颗根气');
    html+=p('帮身力量：'+(hjS.length?hjS.join('，'):'天干地支皆无帮扶')+'。综合得令'+lingScore+'分、得势'+shiScore.toFixed(1)+'分、得地'+diScore.toFixed(1)+'分，总分'+score.toFixed(1)+'（以≥6为身强），判为'+(isStrong?'身强，可担财官':'身弱，宜先扶抑')+'。');
    var mainUse=xi[0]||dw;
    var useReason=isStrong?(mainUse===BZ_X_KE[dw]?'食伤泄秀，吐'+dw+'之精华':'财星耗身，担起家财'):(mainUse===BZ_X_SHENG[dw]?'印星生扶日主'+dw:'比劫助力，担起命局');
    html+=p(b2('主用神')+'：'+mainUse+'。'+useReason+'。'+b2('辅用神')+'：'+(xi.slice(1).join('、')||'—')+'。'+b2('忌神')+'：'+ji.join('、')+'。');
    html+='</div>';
    html+='<div style="background:#fff;border-radius:10px;padding:14px;margin-bottom:12px;box-shadow:0 1px 3px rgba(0,0,0,.06)"><h3 style="font-size:13px;color:#8B4513;margin:0 0 6px;border-left:3px solid #8B4513;padding-left:8px">二、格局</h3>';
    var geJuName=yueGod?(yueGod+'格'):'普通命局';
    var fuN=[];
    if(yueGod==='七杀'&&allTen.indexOf('正印')>=0)fuN.push('杀印相生——压力化为学识');
    if(yueGod==='伤官'&&allTen.indexOf('七杀')>=0)fuN.push('伤官驾杀——聪明果断');
    if(yueGod==='食神'&&allTen.indexOf('偏财')>=0)fuN.push('食神生财——以技生财');
    if(yueGod==='正官'&&allTen.indexOf('正印')>=0)fuN.push('官印相生——正统仕途');
    if(yueGod==='正印'&&allTen.indexOf('正官')>=0)fuN.push('官印相生——正统仕途');
    var tou=[];
    pillars.forEach(function(pp){if(pp&&pp[0]){var t=tenOf(pp[0]);if(t&&tou.indexOf(t)<0)tou.push(t);}});
    var juNote=fuN.length?fuN.join('；'):(yueGod?'月令成'+yueGod+'格，天干透出'+tou.join('、')+'，格局清纯可取':'无明显格局，以日主强弱论命');
    html+=p('月令本气'+yueBen+'立'+geJuName+'。'+juNote+'。');
    html+='</div>';
    html+='<div style="background:#fff;border-radius:10px;padding:14px;margin-bottom:12px;box-shadow:0 1px 3px rgba(0,0,0,.06)"><h3 style="font-size:13px;color:#8B4513;margin:0 0 6px;border-left:3px solid #8B4513;padding-left:8px">三、六亲</h3>';
    var gL=[];
    var lbs=['年','月','日','时'];
    for(var ii=0;ii<4;ii++){if(pillars[ii]&&pillars[ii][0])gL.push(lbs[ii]+'干'+pillars[ii][0]+'为'+liuOf(pillars[ii][0]));}
    html+=p('四柱天干六亲：'+(gL.length?gL.join('，'):'—')+'。');
    var fuNote='';
    if(gKey===0){var fuS0=allTen.indexOf('正官')>=0?'正官':(allTen.indexOf('七杀')>=0?'七杀':null);fuNote=fuS0?(fuS0==='正官'?'女命正官为夫星，透出则婚缘较稳，丈夫为人正派':'女命无正官只见七杀，婚恋多波折或缘分偏晚，对象可能强势'):'女命夫星暂未透出，待大运流年引动方见';}
    else{var fuS1=allTen.indexOf('正财')>=0?'正财':(allTen.indexOf('偏财')>=0?'偏财':null);fuNote=fuS1?(fuS1==='正财'?'男命正财为妻星，透出则家庭稳':'男命偏财重于正财，情感关系较为复杂'):'男命妻星暂未透出，待大运流年引动';}
    html+=p('夫妻宫（日支'+riZhi+'，本气'+riBen+'，坐'+(riGod||'—')+'）。'+fuNote+'。');
    var ziT=[];
    if(allTen.indexOf('食神')>=0)ziT.push('食神透——子女为'+ZI_NV['食神']);
    if(allTen.indexOf('伤官')>=0)ziT.push('伤官透——子女为'+ZI_NV['伤官']);
    html+=p('子女星：'+(ziT.length?ziT.join('；'):'食伤暂未透出，子女缘分待大运流年引动')+'。');
    html+='</div>';
    html+='<div style="background:#fff;border-radius:10px;padding:14px;margin-bottom:12px;box-shadow:0 1px 3px rgba(0,0,0,.06)"><h3 style="font-size:13px;color:#8B4513;margin:0 0 6px;border-left:3px solid #8B4513;padding-left:8px">四、健康</h3>';
    var c={'木':0,'火':0,'土':0,'金':0,'水':0};
    pillars.forEach(function(pp){if(pp&&pp[0])c[BZ_WX[pp[0]]]++;if(pp&&pp[1]&&CANG[pp[1]])c[BZ_WX[CANG[pp[1]][0]]]++;});
    var wxA=Object.keys(c).map(function(k){return [k,c[k]];}).sort(function(a,b){return b[1]-a[1];});
    var maxW=wxA[0],minW=wxA[wxA.length-1];
    html+=p('五行分布（木火土金水）：'+c['木']+'、'+c['火']+'、'+c['土']+'、'+c['金']+'、'+c['水']+'。'+b2('最旺')+'为'+maxW[0]+'（'+maxW[1]+'颗），对应'+WX_ZANG[maxW[0]]+'系统偏亢；'+b2('最弱')+'为'+minW[0]+'（'+minW[1]+'颗），对应'+WX_ZANG[minW[0]]+'系统偏虚。养生上宜补弱抑亢，调平两极。');
    html+='</div>';
    html+='<div style="background:#fff;border-radius:10px;padding:14px;margin-bottom:12px;box-shadow:0 1px 3px rgba(0,0,0,.06)"><h3 style="font-size:13px;color:#8B4513;margin:0 0 6px;border-left:3px solid #8B4513;padding-left:8px">五、社会关系</h3>';
    var socT=[];
    allTen.forEach(function(t){if(t&&SOC_MAP&&SOC_MAP[t])socT.push(b2(t)+'：'+SOC_MAP[t]);});
    html+=p('十神角色：'+(socT.length?socT.join('；'):'—')+'。');
    var chN=[];
    if(allTen.indexOf('伤官')>=0)chN.push('伤官透——表达力强、不喜束缚');
    if(allTen.indexOf('七杀')>=0)chN.push('七杀透——有魄力敢担事');
    if(allTen.indexOf('正印')>=0)chN.push('正印透——好学、得长辈庇护');
    if(allTen.indexOf('偏印')>=0)chN.push('偏印透——思维独到、兴趣多元');
    if(allTen.indexOf('食神')>=0)chN.push('食神透——温和有才艺');
    if(allTen.indexOf('正官')>=0)chN.push('正官透——守规矩、有责任心');
    if(allTen.indexOf('正财')>=0)chN.push('正财透——务实、勤俭');
    if(allTen.indexOf('偏财')>=0)chN.push('偏财透——人脉活络、善交际');
    if(chN.length)html+=p('性格事业提示：'+chN.join('；')+'。');
    html+='</div>';
    html+='<div style="background:#fff;border-radius:10px;padding:14px;margin-bottom:12px;box-shadow:0 1px 3px rgba(0,0,0,.06)"><h3 style="font-size:13px;color:#8B4513;margin:0 0 6px;border-left:3px solid #8B4513;padding-left:8px">六、当前大运流年</h3>';
    var dyNote='',liuNote='';
    if(typeof BZ_DY_GZ!=='undefined'&&BZ_DY_GZ){dyNote='<b style="color:#8B4513">当前大运</b> '+BZ_DY_GZ;}
    if(typeof BZ_LN_GZ!=='undefined'&&BZ_LN_GZ){liuNote='<b style="color:#8B4513">流年</b> '+BZ_LN_GZ;}
    html+=p((dyNote||liuNote)?(dyNote+(dyNote&&liuNote?'；':'')+liuNote):'需排盘后查看大运流年');
    html+='</div>';
    html+='<p style="color:#999;font-size:11px;text-align:center;margin:8px 0 0">※ 本解读仅为命理倾向参考，非临床诊断。具体调理请咨询专业医师。</p>';
    box.innerHTML=html;
    box.style.display='block';
  }catch(ex){
    box.innerHTML='<p style="color:#999;font-size:12px">解读生成失败：'+ex.message+'</p>';
    box.style.display='block';
  }
}window.renderBaziAnalysis=renderBaziAnalysis;

