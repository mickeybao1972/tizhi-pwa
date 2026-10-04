

/* i18n: 中英文切换 (界面与导航，题目保持中文) */

const I18N = {

  zh: {},

  en: {

    app_badge:'TCM Constitution Assessment',

    cover_title:'Four-Examination Self-Test System',

    cover_sub:'Based on the national standard Classification and Determination of TCM Constitution (ZY/T 001.1-1994)',

    flow_title:'Test Flow',

    flow_wz:'Observation', flow_wz_s:'Tongue and complexion - 4 questions - about 1 min',

    flow_wm:'Smell and Sound', flow_wm_s:'Breath, phlegm, odor - 4 questions - about 1 min',

    flow_wq:'Inquiry', flow_wq_s:'61 questions - about 8 min (full standard version)',

    flow_cx:'Pulse', flow_cx_s:'Subjective pulse typing - 1 question - about 30 sec',

    flow_rp:'Report', flow_rp_s:'Constitution determination, organ tendency, wellness advice',

    cover_note:'This assessment is for TCM constitution reference only and is not a basis for disease diagnosis or treatment.',

    form_title:'Subject Information',

    lbl_name:'Name', lbl_gender:'Gender', lbl_age:'Age', lbl_phone:'Phone', lbl_address:'Address',

    ph_name:'Enter name', ph_age:'years', ph_phone:'Mobile number', ph_address:'City or street',

    opt_select:'Please select', opt_male:'Male', opt_female:'Female',

    btn_start:'Start Assessment ->',

    other_tools:'Other Tools',

    btn_disc:'DISC Personality Test - 5 Animal Types',

    btn_history:'Test History',

    report_title:'Constitution Assessment Report',

    report_sub:'Computed per the national standard for TCM Constitution Classification',

    r_badge:'Constitution Determination',

    r_organ_title:'Zang-Fu (Organ) Tendency',

    r_grid_title:'Nine Constitution Comparison',

    r_grid_sub:'? marks your result; numbers show the main constitution ranking',

    btn_retake:'Retake',

    hist_mine:'My Records',

    dev_designed:'Designed by: ', dev_contact:'Contact: ', dev_meta:'TCM Constitution Assessment',

    disclaimer:'This assessment is for TCM constitution reference only and is not a basis for disease diagnosis or treatment. The constitution classification, organ tendency, and wellness advice are for reference only and cannot replace professional TCM diagnosis and treatment. If you have obvious discomfort, please consult a TCM practitioner or visit a medical institution.',

    hist_title:'Test History', hist_keep:'Keeps the latest 20 records', hist_empty:'No test records yet',

    btn_prev:'<- Previous', btn_next:'Next ->', btn_result:'View Result ->',

    disc_badge:'DISC Behavior Style Test', disc_title:'Personality Self-Test', disc_sub:'Understand your style through 5 animals',

    disc_note:'Based on DISC behavior style theory - 30 questions - about 3 min\nFor workplace communication, team building, and interpersonal understanding',

    disc_start:'Start Test ->', disc_back:'<- Back to Constitution Test',

    disc_mtag:'DISC Personality Test', disc_prev:'<- Previous', disc_next:'Next ->', disc_view:'View Result ->',

    disc_rpt_title:'DISC Personality Report', disc_rpt_sub:'Based on DISC Behavior Style Test - 2026.7.25',

    disc_bar_title:'DISC Four-Quadrant Distribution', disc_retake:'Retake', disc_view_hist:'View History',

    disc_disclaimer:'DISC is a behavior style reference tool and does not indicate ability or character. Each type has unique value; effective communication requires understanding and respecting different styles.',

    disc_credit:'DISC Personality Test',

    th_type:'Constitution', th_score:'Conversion Score', th_dist:'Distribution', th_judge:'Determination',

    sync_syncing:'Syncing...', sync_success:'Synced to cloud', sync_offline:'Saved locally'

  }

};

const I18N_ZH = {

  hist_empty:'暂无测试记录',

  btn_prev:'← 上一题', btn_next:'下一题 →', btn_result:'查看结果 →',

  disc_next:'下一题 →', disc_view:'查看结果 →', disc_prev:'← 上一题',

  sync_syncing:'同步中...', sync_success:'已同步到云端', sync_offline:'已保存到本地'

};

const MODULE_EN = {'问诊':'Inquiry','望诊':'Observation','闻诊':'Smell and Sound','切诊':'Pulse'};

let LANG = localStorage.getItem('lang') || 'zh';

function i18nPick(k){

  if(LANG==='en' && I18N.en[k]!=null) return I18N.en[k];

  if(I18N_ZH[k]!=null) return I18N_ZH[k];

  return k;

}

var _i18nInited=false;

function initI18n(){

  document.querySelectorAll('[data-i18n]').forEach(function(el){

    if(!el.getAttribute('data-i18n-zh')) el.setAttribute('data-i18n-zh', el.textContent);

  });

  document.querySelectorAll('[data-i18n-ph]').forEach(function(el){

    if(!el.getAttribute('data-i18n-ph-zh')) el.setAttribute('data-i18n-ph-zh', el.placeholder||'');

  });

  _i18nInited=true;

}

function refreshLang(){

  if(!_i18nInited) initI18n();

  document.documentElement.lang = (LANG==='en')?'en':'zh-CN';

  document.title = (LANG==='en') ? 'Constitution & DISC Self-Assessment' : '四诊体质·DISC性格自测系统';

  document.querySelectorAll('[data-i18n]').forEach(function(el){

    var k=el.getAttribute('data-i18n');

    el.textContent = (LANG==='en') ? i18nPick(k) : el.getAttribute('data-i18n-zh');

  });

  document.querySelectorAll('[data-i18n-ph]').forEach(function(el){

    var k=el.getAttribute('data-i18n-ph');

    el.placeholder = (LANG==='en') ? i18nPick(k) : el.getAttribute('data-i18n-ph-zh');

  });

  var lbl=document.getElementById('lang-btn');

  if(lbl) lbl.textContent = (LANG==='zh')?'EN':'中';

  rerenderCurrent();

}

function rerenderCurrent(){

  try{

    if(document.getElementById('p1') && document.getElementById('p1').classList.contains('active')) renderQ();

    if(document.getElementById('pDISC') && document.getElementById('pDISC').classList.contains('active')){

      var t=document.getElementById('disc-page-test'), r=document.getElementById('disc-page-report');

      if(t && t.style.display==='flex') discRenderQ();

      else if(r && r.style.display==='flex') discRenderReport();

    }

    if(document.getElementById('p-history') && document.getElementById('p-history').classList.contains('active')) renderHistoryPage();

  }catch(e){ console.log('rerenderCurrent',e); }

}



