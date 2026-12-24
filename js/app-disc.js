// ═══════════════════════════════════════════════════════════

// DISC测试数据

// ═══════════════════════════════════════════════════════════

const DISC_Q = [

  {q:'1.你做事是一个值得信赖的人吗？', d:[5,10,14,18,24,30]},

  {q:'2.你个性温和吗？', d:[2,8,15,17,25,28]},

  {q:'3.你有活力吗？', d:[3,6,13,20,22,29]},

  {q:'4.你善解人意吗？', d:[4,9,12,19,23,27]},

  {q:'5.你独立吗？', d:[5,10,14,18,24,30]},

  {q:'6.你受人爱戴吗？', d:[3,6,13,20,22,29]},

  {q:'7.做事认真且正直吗？', d:[1,7,11,16,21,26]},

  {q:'8.你富有同情心吗？', d:[2,8,15,17,25,28]},

  {q:'9.你有说服力吗？', d:[4,9,12,19,23,27]},

  {q:'10.你大胆吗？', d:[5,10,14,18,24,30]},

  {q:'11.你精确吗？', d:[1,7,11,16,21,26]},

  {q:'12.你适应能力强吗？', d:[4,9,12,19,23,27]},

  {q:'13.你组织能力好吗？', d:[3,6,13,20,22,29]},

  {q:'14.你是否积极主动？', d:[5,10,14,18,24,30]},

  {q:'15.你害羞吗？', d:[2,8,15,17,25,28]},

  {q:'16.你强势吗？', d:[1,7,11,16,21,26]},

  {q:'17.你镇定吗？', d:[2,8,15,17,25,28]},

  {q:'18.你勇于学习吗？', d:[5,10,14,18,24,30]},

  {q:'19.你反应快吗？', d:[4,9,12,19,23,27]},

  {q:'20.你外向吗？', d:[3,6,13,20,22,29]},

  {q:'21.你注意细节吗？', d:[1,7,11,16,21,26]},

  {q:'22.你爱说话吗？', d:[3,6,13,20,22,29]},

  {q:'23.你的协调能力好吗？', d:[4,9,12,19,23,27]},

  {q:'24.你勤劳吗？', d:[5,10,14,18,24,30]},

  {q:'25.你慷慨吗？', d:[2,8,15,17,25,28]},

  {q:'26.你小心翼翼吗？', d:[1,7,11,16,21,26]},

  {q:'27.你令人愉快吗？', d:[4,9,12,19,23,27]},

  {q:'28.你传统吗？', d:[2,8,15,17,25,28]},

  {q:'29.你亲切吗？', d:[3,6,13,20,22,29]},

  {q:'30.你工作足够有效率吗？', d:[5,10,14,18,24,30]},

];



// 维度映射：题目索引(0-29) → 哪个动物维度

// DISC_MAP: 每道题(索引) → 对应的维度

// 老虎(D/老虎)=索引4,9,13,17,23,29

// 孔雀(I/孔雀)=索引2,5,12,19,21,28

// 考拉(S/考拉)=索引1,7,14,16,24,27

// 猫头鹰(C/猫头鹰)=索引0,6,10,15,20,25

// 变色龙根据四维均匀程度自动计算，不单独计分

const DISC_MAP = {

  0:0, 1:2, 2:1, 3:null, 4:0,

  5:1, 6:3, 7:2, 8:null, 9:0,

  10:3, 11:null, 12:1, 13:0, 14:2,

  15:3, 16:2, 17:0, 18:null, 19:1,

  20:3, 21:1, 22:null, 23:0, 24:2,

  25:3, 26:null, 27:2, 28:1, 29:0,

};



const DISC_TYPES = [

  {idx:0, name:'🐯 老虎', short:'老虎', color:'#E67E22', bg:'#FEF3E2',

    desc:'支配型（Dominance）。你是一个有决断力、目标感强的人，喜欢掌控局面，敢于冒险，行动迅速。你有强烈的竞争意识，渴望成功，在团队中往往扮演领导者的角色。',

    traits:['有自信、有权威','决断力高','竞争性强','喜欢冒险','积极主动'],

    advice:'你的优势是决策果断、执行力强。建议注意倾听他人意见，给团队成员表达的机会，避免过于强硬而造成沟通障碍。在与稳健型（考拉）相处时，多一些耐心；在与严谨型（猫头鹰）合作时，提供足够的细节和数据支撑。'},

  {idx:1, name:'🦚 孔雀', short:'孔雀', color:'#27AE60', bg:'#E8F8F0',

    desc:'表达型（Influence）。你热情外向，善于表达，人际沟通能力很强，容易感染周围的人。你是天生的社交高手，喜欢成为焦点，在团队中往往是活跃气氛的那个人。',

    traits:['热情洋溢','善于表达','人际高手','乐观开朗','有感染力'],

    advice:'你的优势是人际影响力强、善于激励团队。建议发挥创意和表达能力的同时，学会专注完成任务，避免过度追求认可而忽视细节。在与严谨型（猫头鹰）合作时，注意提供数据和事实支撑；在与支配型（老虎）沟通时，直接切入重点。'},

  {idx:2, name:'🐨 考拉', short:'考拉', color:'#2980B9', bg:'#EBF5FB',

    desc:'稳健型（Steadiness）。你性格温和，善于配合，极具耐心，喜欢稳定的节奏。你是团队中的稳定力量，重视和谐，善于倾听，在人际交往中给人安全感。',

    traits:['温和耐心','善于配合','重视和谐','倾听者','稳定可靠'],

    advice:'你的优势是建立信任、促进团队协作。建议在保持温和特质的同时，适度表达自己的想法和需求，勇于在必要时发声。在与支配型（老虎）相处时，理解对方对速度和结果的追求；在与表达型（孔雀）合作时，享受活跃氛围的同时保持专注。'},

  {idx:3, name:'🦉 猫头鹰', short:'猫头鹰', color:'#8E44AD', bg:'#F5EEF8',

    desc:'严谨型（Conscientiousness）。你注重细节，追求精确，做事严谨，思维缜密。你喜欢在行动前充分分析和规划，重视规则和质量，在团队中是可靠的分析者。',

    traits:['注重细节','追求精确','思维缜密','严谨负责','善于分析'],

    advice:'你的优势是质量意识强、分析深入。建议在保持高标准的同时，给自己和他人一些弹性空间，接受不完美的存在。在与表达型（孔雀）相处时，理解对方对快速迭代的偏好；在与支配型（老虎）合作时，适时提供决策所需的关键细节。'},

  {idx:4, name:'🦎 变色龙', short:'变色龙', color:'#16A085', bg:'#E8F6F3',

    desc:'综合型（Versatile）。你兼具多种特质，适应能力强，能够根据环境和对象灵活调整自己的行为方式。你是天然的协调者，能够在不同风格的人之间搭建桥梁。',

    traits:['适应力强','灵活多变','善于协调','面面俱到','包容性强'],

    advice:'你的优势是弹性高、适应力强，能够融入各种团队。建议在发挥多面性的同时，找到自己相对更倾向的主导风格，避免为了取悦所有人而失去自我核心。找到最让你感到自然和舒适的角色，是变色龙修炼的关键。'},

];



const DISC_OPTS = [

  {v:1,l:'不同意'},{v:2,l:'有一点同意'},{v:3,l:'差不多'},

  {v:4,l:'比较同意'},{v:5,l:'非常同意'}

];



// ═══════════════════════════════════════════════════════════

// DISC状态

// ═══════════════════════════════════════════════════════════

let discIdx = 0;

let discAns = {}; // idx → value (1-5)



function startDISC(){

    discIdx = 0; discAns = {};

    document.getElementById('disc-page-cover').style.display = 'flex';

    document.getElementById('disc-page-test').style.display = 'none';

    document.getElementById('disc-page-report').style.display = 'none';

    showModule('di');

  discRenderQ();

}



// ═══ 统一返回首页（任何子页面都可调用）═══
function backToHome(){ showModule('home'); }

// ═══ DISC 性格模块：重置到封面子页（进入模块时调用）═══
function discShowCover(){
  var c = document.getElementById('disc-page-cover');
  var t = document.getElementById('disc-page-test');
  var r = document.getElementById('disc-page-report');
  if (c) c.style.display = 'flex';
  if (t) t.style.display = 'none';
  if (r) r.style.display = 'none';
}

// ═══ 体质测评：从报告/答题回到测评封面 ═══
function showCover(){
  var cs = document.getElementById('cover-section');
  var rs = document.getElementById('report-section');
  var p0 = document.getElementById('p0');
  if (cs) cs.style.display = 'flex';
  if (rs) rs.style.display = 'none';
  if (p0) p0.classList.remove('showing-report');
  showModule('th');                      // 统一入口：负责 display / active / 导航高亮 / 表单预填
  if (typeof syncConstitutionFormFromArchive === 'function') syncConstitutionFormFromArchive();
}



function discStartTest(){

  discIdx = 0; discAns = {};

  document.getElementById('disc-page-cover').style.display = 'none';

  document.getElementById('disc-page-test').style.display = 'flex';

  document.getElementById('disc-page-report').style.display = 'none';

  discRenderQ();

}



function discRenderQ(){

  const total = DISC_Q.length;

  const idx = discIdx;

  const q = DISC_Q[idx];

  document.getElementById('disc-pt').textContent = (idx+1)+' / '+total;

  document.getElementById('disc-pf').style.width = ((idx+1)/total*100)+'%';

  document.getElementById('disc-qn').innerHTML = '<b>DISC</b> 第 '+(idx+1)+' 题 · '+total+'题中';

  document.getElementById('disc-qt').textContent = q.q;

  const el = document.getElementById('disc-qo');

  el.innerHTML = '';

  DISC_OPTS.forEach(o => {

    const sel = discAns[idx] === o.v;

    const d = document.createElement('div');

    d.className = 'opt' + (sel ? ' selected' : '');

    d.onclick = () => { discAns[idx] = o.v; discRenderQ(); };

    d.innerHTML = '<div class="oc"></div><div class="olbl">'+o.l+'</div>';

    el.appendChild(d);

  });

  document.getElementById('disc-bp').disabled = idx === 0;

  const isLast = idx === total - 1;

  const bn = document.getElementById('disc-bn');

  bn.textContent = isLast ? (LANG==='en'?'View Result ->':'查看结果 →') : (LANG==='en'?'Next ->':'下一题 →');

  bn.disabled = discAns[idx] === undefined;

}



function discPrev(){ if(discIdx > 0){ discIdx--; discRenderQ(); } }

function discNext(){

  if(discIdx < DISC_Q.length - 1){ discIdx++; discRenderQ(); }

  else { discShowReport(); }

}



// ═══════════════════════════════════════════════════════════

// DISC计分算法

// 老虎(D)=题5,10,14,18,24,30 → 索引4,9,13,17,23,29

// 孔雀(I)=题3,6,13,20,22,29 → 索引2,5,12,19,21,28

// 考拉(S)=题2,8,15,17,25,28 → 索引1,7,14,16,24,27

// 猫头鹰(C)=题1,7,11,16,21,26 → 索引0,6,10,15,20,25

// 变色龙=各项均匀程度（自动计算）

// 每维度6题，每题1-5分，满分30分

// ═══════════════════════════════════════════════════════════

function discCalcScores(){

  // raw[0]=老虎D, raw[1]=孔雀I, raw[2]=考拉S, raw[3]=猫头鹰C

  const raw = [0, 0, 0, 0];

  DISC_Q.forEach((_, qi) => {

    const v = discAns[qi];

    if(v === undefined) return;

    const dim = DISC_MAP[qi]; // 0=老虎,1=孔雀,2=考拉,3=猫头鹰, null=无效题

    if(dim !== null && dim < 4) raw[dim] += v;

  });

  // 原始分即0-30分（每维度6题×5分=30）

  const scores = raw.map(r => Math.round(r));

  // 变色龙：四项分数越接近，得分越高（差异越小→越像变色龙）

  const maxScore = Math.max(...scores);

  const minScore = Math.min(...scores);

  const range = maxScore - minScore;

  // range=0→30分(最均匀)，range=24→0分(最悬殊)

  const chameleonScore = Math.max(0, Math.round(30 - range * 1.2));

  return { scores, chameleonScore };

}



// DISC判定逻辑

function discJudge(scores, chameleonScore){

  const sc = scores;

  const max = Math.max(...sc);

  const second = [...sc].sort((a,b)=>b-a)[1];

  const range = Math.max(...sc) - Math.min(...sc);



  let typeIdx = 4; // 默认变色龙

  let label = '🦎 变色龙';

  let subLabel = '综合型 · 面面俱到';



  // 变色龙判定：四项分数差异小（任意两项差≤4）

  if(range <= 4){

    typeIdx = 4;

    label = '🦎 变色龙';

    subLabel = '综合型 · 面面俱到';

  } else if(max - second > 4){

    // 单项明显突出

    typeIdx = sc.indexOf(max);

    const type = DISC_TYPES[typeIdx];

    label = type.name;

    subLabel = type.short + '型';

  } else {

    // 两项或多维度综合：以最高项为主类型

    const topTwoIdx = sc.map((v,i)=>[v,i]).sort((a,b)=>b[0]-a[0]).slice(0,2).map(x=>x[1]);

    const names = topTwoIdx.map(i=>DISC_TYPES[i].short).join('+');

    label = '🦎 变色龙';

    subLabel = names + '综合型';

    typeIdx = topTwoIdx[0]; // 以第一高分为主类型展示

  }



  return { typeIdx, label, subLabel, max, second, range };

}



function discShowReport(){

  document.getElementById('disc-page-test').style.display = 'none';

  document.getElementById('disc-page-report').style.display = 'flex';

    discRenderReport();

}



// Demo 模式（仅供截图调试使用，URL 加 ?demo=1 直接渲染报告）

if (location.search.includes('demo=1')) {

  window.addEventListener('DOMContentLoaded', () => {

    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));

    document.getElementById('pDISC').classList.add('active');

    document.getElementById('disc-page-cover').style.display = 'none';

    document.getElementById('disc-page-test').style.display = 'none';

    document.getElementById('disc-page-report').style.display = 'flex';

    // 伪造 30 题答案：老虎型偏高分

    for (let i = 0; i < 30; i++) {

      const map = DISC_MAP[i] || 0;

      discAns[i] = (map === 0 ? 5 : map === 1 ? 2 : map === 2 ? 3 : map === 3 ? 2 : 3);

    }

    discShowReport();

  });

}



function discRenderReport(){

  const {scores, chameleonScore} = discCalcScores();

  const judge = discJudge(scores, chameleonScore);

  const mainType = DISC_TYPES[judge.typeIdx];



  // 结果卡片

  document.getElementById('disc-result-card').innerHTML = `

    <div class="disc-main-icon">${mainType.name.split(' ')[0]}</div>

    <div class="disc-main-label">${mainType.name.split(' ')[1]}</div>

    <div class="disc-sub-label">${judge.subLabel}</div>

    <div class="disc-main-desc">${mainType.desc}</div>

  `;



  // 得分条

  const scoreColors = ['#E67E22','#27AE60','#2980B9','#8E44AD'];

  const scoreLabels = ['🐯 老虎(D)','🦚 孔雀(I)','🐨 考拉(S)','🦉 猫头鹰(C)'];

  const scoreMax = 30;

  ((document.getElementById('disc-scores-rows'))||{innerHTML:''}).innerHTML = scores.map((s,i) => `

    <div class="disc-score-row">

      <div class="disc-slabel" style="color:${scoreColors[i]}">${scoreLabels[i].split('(')[0]}</div>

      <div class="disc-sbar"><div class="disc-sbf" style="width:${(s/scoreMax)*100}%;background:${scoreColors[i]}"></div></div>

      <div class="disc-sval">${s}分</div>

    </div>

  `).join('') + `

    <div class="disc-score-row" style="margin-top:8px;padding-top:8px;border-top:1px dashed #eee">

      <div class="disc-slabel" style="color:#16A085">🦎 变色龙</div>

      <div class="disc-sbar"><div class="disc-sbf" style="width:${(chameleonScore/scoreMax)*100}%;background:#16A085"></div></div>

      <div class="disc-sval">${chameleonScore}分</div>

    </div>

  `;



  // 四象限分布图 + 各类型得分（一体化）

  const [d,i,s,c] = scores;

  const dimData = [

    {label:'支配(D)', emoji:'🐯', color:'#E67E22', val:d, idx:0},

    {label:'影响(I)', emoji:'🦚', color:'#27AE60', val:i, idx:1},

    {label:'稳健(S)', emoji:'🐨', color:'#2980B9', val:s, idx:2},

    {label:'严谨(C)', emoji:'🦉', color:'#8E44AD', val:c, idx:3}

  ];

  document.getElementById('disc-bar-chart').innerHTML = `

    <div class="disc-quad">

      ${dimData.map(d => `

        <div class="disc-quad-card" style="background:${d.color}10;border-color:${d.color}40">

          <div class="disc-quad-bar" style="width:${(d.val/scoreMax)*100}%;background:${d.color}"></div>

          <div class="disc-quad-emoji">${d.emoji}</div>

          <div class="disc-quad-label" style="color:${d.color}">${d.label}</div>

          <div class="disc-quad-val">${d.val} 分</div>

        </div>

      `).join('')}

    </div>

  `;



  // 特质卡

  document.getElementById('disc-char-cards').innerHTML = mainType.traits.map(t => `

    <div class="disc-char">

      <div class="dci">✨</div>

      <div class="dcn">${t}</div>

    </div>

  `).join('');



  // 沟通建议

  document.getElementById('disc-advice').innerHTML = `

    <div class="disc-advice-title">💬 与不同类型沟通建议</div>

    ${DISC_TYPES.filter(t=>t.idx!==judge.typeIdx).slice(0,3).map(t => `

      <div class="disc-advice-item">

        <div class="disc-advice-icon">${t.name.split(' ')[0]}</div>

        <div class="disc-advice-text">

          <strong>${t.short}型</strong>：${t.advice.split('。')[1]||t.advice.split('。')[0]+'。'}

        </div>

      </div>

    `).join('')}

  `;



  // 保存 DISC 记录

  saveDiscRecord(judge, scores, chameleonScore);

}



function discRestart(){

  discIdx = 0; discAns = {};

  document.getElementById('disc-page-report').style.display = 'none';

  document.getElementById('disc-page-test').style.display = 'none';

  discRenderQ();

}



// === 历史记录全屏页 ===

// 档案页入口统一走 showModule，避免自己操作 DOM 导致 display 与 active 不一致
function showHistoryPage() { showModule('ar'); }



// ═══ 档案：以命理档案（人）为基准；体质/DISC 记录按姓名归到各人名下 ═══
// ═══ 档案页：以「人」为核心（统一档案 archives_v2） ═══
function _escHtml(s){
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

// 进入命理页并加载某个人的盘
function _bzSetDefaultForm(){
  var _dc = document.getElementById('bz-cal');
  if (_dc) { _dc.value = 'solar'; if (typeof toggleCal === 'function') toggleCal(); }
  var defs = { y: 1990, m: 1, d: 1, h: 12, mi: 0 };
  ['y','m','d','h','mi'].forEach(function (k) {
    var el = document.getElementById('bz-' + k);
    if (el) el.value = defs[k];
  });
  var loc = document.getElementById('bz-loc');
  if (loc) loc.value = '';
  if (typeof _bzUpdateCalPreview === 'function') _bzUpdateCalPreview();
}

// 命理上下文：命理主页 + 面诊 + 十二正经 两个独立页
function _inZiweiContext(){
  var el = document.getElementById('p-ziwei');
  return !!(el && el.classList.contains('active'));
}

function _inBaziContext(){
  var ids = ['p-bazi', 'p-mianzhen', 'p-jingluo', 'p-children', 'p-wuxing'];
  for (var i = 0; i < ids.length; i++) {
    var el = document.getElementById(ids[i]);
    if (el && el.classList.contains('active')) return true;
  }
  return false;
}

// ═══ 命理 ↔ 当前档案：进入命理/切换当前档案时立即带出八字 ═══
// resetIfEmpty: 当前档案没有命盘也没有生辰时，重置表单并收起旧盘，避免把上一个人的盘留在页面
function syncBaziFromArchive(resetIfEmpty){
  if (!window.ARCH) return;
  var p = ARCH.current();
  if (!p) return;
  try {
    var b = p.bazi;
    if (b) {
      // 有完整命盘数据（eightchar/result/y）直接重排，不需要走网络
      if (b.eightchar || b.result || b.y) {
        if (typeof _fillFormAndRun === 'function') {
          var rec = {};
          for (var k in b) rec[k] = b[k];
          rec.name = b.name || p.name || '';
          rec.g = b.g || p.gender || '男';
          if (rec.m == null) rec.m = 1;
          if (rec.d == null) rec.d = 1;
          if (rec.h == null) rec.h = 0;
          if (rec.mi == null) rec.mi = 0;
          rec.loc = rec.loc || '';
          _fillFormAndRun(rec);
        } else if (b.id && typeof loadBaziRecord === 'function') {
          loadBaziRecord(b.id);
        }
        return;
      }
      // 概要命盘但档案里有生辰：直接按生辰重排，避免再按 id 去读一个找不到的旧档案
      if (!(p.birth && p.birth.y) && b.id && typeof loadBaziRecord === 'function') {
        loadBaziRecord(b.id);
        return;
      }
    }
    // 没有命盘但有生辰：按档案里的生辰排盘（会写回命理档案）
    if (p.birth && p.birth.y) {
      if (typeof _fillFormAndRun === 'function') {
        _fillFormAndRun({
          name: p.name || '', g: p.gender || '男',
          y: p.birth.y, m: p.birth.m || 1, d: p.birth.d || 1,
          h: (p.birth.h == null ? 0 : p.birth.h), mi: (p.birth.mi || 0),
          loc: p.birth.loc || ''
        });
      }
      return;
    }
    // 既无命盘也无生辰：只带出姓名/性别；重置日期并收起旧结果
    var n = document.getElementById('bz-name');
    if (n) n.value = (p.name && p.name !== '未命名') ? p.name : '';
    var g = document.getElementById('bz-g');
    if (g && p.gender) g.value = p.gender;
    if (resetIfEmpty) {
      _bzSetDefaultForm();
      var res = document.getElementById('bz-result');
      if (res) res.style.display = 'none';
      try {
        window.BZ_LAST_RESULT = undefined; window.BZ_LAST_EIGHTCHAR = undefined;
        window.BZ_LAST_BAZI = ''; window.BZ_PILLARS = null;
      } catch (e) {}
      var _jlEl = document.getElementById('bz-jingluo-list');
      if (_jlEl) _jlEl.innerHTML = '<div style="font-size:12px;color:#999;padding:12px">请先排盘，再查看十二正经能量分布。</div>';
      var _mzEl = document.getElementById('bz-mianzhen-content');
      if (_mzEl) _mzEl.innerHTML = '<div style="font-size:12px;color:#999;padding:12px">请先排盘，再查看面诊参考。</div>';
      var _chEl = document.getElementById('bz-children');
      if (_chEl) _chEl.innerHTML = '<div style="font-size:12px;color:#999;padding:12px">请先排盘，再查看子女推算。</div>';
      var _ch2El = document.getElementById('bz-children-v2');
      if (_ch2El) { _ch2El.innerHTML = ''; _ch2El.style.display = 'none'; }
      var _wxEl = document.getElementById('bz-wuxing-box');
      if (_wxEl) _wxEl.innerHTML = '<div style="font-size:12px;color:#999;padding:12px">请先排盘，再查看当日五行能量图。</div>';
      var _wxc = document.getElementById('bz-wuxing-trend-canvas');
      if (_wxc) { try { _wxc.width = 0; _wxc.height = 0; } catch (e) {} }
    }
  } catch (e) { console.warn('[BZ] syncBaziFromArchive', e); }
}

function openBaziPerson(id){
  var p = window.ARCH ? ARCH.get(id) : null;
  if (!p) return;
  if (typeof ARCH.setCurrent === 'function') ARCH.setCurrent(p.id);
  showModule('bz'); // showModule('bz') 会调用 syncBaziFromArchive(true)
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ═══ 档案主页：人员列表 + 三模块入口 + 综合报告 ═══
var GAN_WX = { '甲':'木','乙':'木','丙':'火','丁':'火','戊':'土','己':'土','庚':'金','辛':'金','壬':'水','癸':'水' };

// 命理一句话：日主五行 + 纳音
function _destinyLabel(p){
  var b = p && p.bazi;
  if (!b) return '';
  var r = b.result || {};
  var gan = r.dayGan || (r.pillars && r.pillars[2] && r.pillars[2][0]) || '';
  var wx = GAN_WX[gan] || '';
  var ny = (r.naYin && r.naYin[2]) || '';
  if (wx) return gan + wx + '命' + (ny ? '（' + ny + '）' : '');
  return ny || (b.eightchar || '');
}

// 最近一条体质 / DISC
function _latest(p, key){
  var arr = (p && p[key]) || [];
  if (!arr.length) return null;
  return arr.slice().sort(function (a, b) { return (+b.id || 0) - (+a.id || 0); })[0];
}

// 生成某个人的综合报告
function showPersonReport(pid){
  var p = window.ARCH ? ARCH.get(pid) : null;
  if (!p) return;
  var modal = document.getElementById('hist-modal');
  var body = document.getElementById('hist-modal-body');
  if (!modal || !body) return;

  var b = p.bazi || {};
  var r = b.result || {};
  var t = _latest(p, 'tcm');
  var d = _latest(p, 'disc');

  var birth = p.birth
    ? (p.birth.y + '-' + p.birth.m + '-' + p.birth.d + ' ' +
       String(p.birth.h == null ? '' : p.birth.h).padStart(2, '0') + ':' +
       String(p.birth.mi || 0).padStart(2, '0') + (p.birth.loc ? ' ' + p.birth.loc : ''))
    : '未填';

  var h = '';
  h += '<div class="rpt-hd">'
     +   '<div class="rpt-name">' + _escHtml(p.name) + '</div>'
     +   '<div class="rpt-sub">' + _escHtml((p.gender || '-') + ' · ' + birth) + '</div>'
     + '</div>';

  // 命理
  h += '<div class="rpt-sec"><h4>🔮 命理</h4>';
  if (b.eightchar) {
    h += '<div class="rpt-line"><b>八字</b> ' + _escHtml(b.eightchar) + '</div>';
    h += '<div class="rpt-line"><b>日主</b> ' + _escHtml(String(r.dayGan || '') + (GAN_WX[r.dayGan] || '') + '命') + '</div>';
    if (r.naYin && r.naYin.length) h += '<div class="rpt-line"><b>纳音</b> ' + _escHtml(r.naYin.join(' / ')) + '</div>';
    if (r.wuxingCount) {
      var wx = ['木','火','土','金','水'].map(function(k){ return k + ' ' + (r.wuxingCount[k] === undefined ? (r.wuxingCount[{'木':'木','火':'火','土':'土','金':'金','水':'水'}[k]] || 0) : r.wuxingCount[k]); }).join('　');
      h += '<div class="rpt-line"><b>五行</b> ' + _escHtml(wx) + '</div>';
    }
    if (r.main && r.main.name) h += '<div class="rpt-line"><b>主星象</b> ' + _escHtml(r.main.name) + (r.main.pct ? '（' + r.main.pct + '%）' : '') + '</div>';
    if (r.vice && r.vice.name) h += '<div class="rpt-line"><b>副星象</b> ' + _escHtml(r.vice.name) + (r.vice.pct ? '（' + r.vice.pct + '%）' : '') + '</div>';
  } else {
    h += '<div class="rpt-line" style="color:#bbb">尚未排盘</div>';
  }
  h += '</div>';

  // 体质
  h += '<div class="rpt-sec"><h4>🌿 体质</h4>';
  if (t) {
    h += '<div class="rpt-line"><b>结论</b> ' + _escHtml(t.result || '-') + (t.resultType ? '（' + _escHtml(t.resultType) + '）' : '') + '</div>';
    if (t.description) h += '<div class="rpt-line" style="font-size:12px;color:var(--tl)">' + _escHtml(t.description) + '</div>';
    if (t.scores) {
      var top = Object.keys(t.scores).map(function(k){ return [k, t.scores[k]]; })
        .sort(function(a, b){ return b[1] - a[1]; }).slice(0, 3);
      h += '<div style="margin-top:6px">' + top.map(function(x){
        return '<span class="rpt-tag" style="background:#6B9E7A18;color:#4A7C59">' + _escHtml(x[0] + ' ' + x[1]) + '</span>';
      }).join('') + '</div>';
    }
    h += '<div class="rpt-line" style="font-size:11px;color:#aaa">测评时间：' + _escHtml(t.date || '-') + '</div>';
  } else {
    h += '<div class="rpt-line" style="color:#bbb">尚无体质测评</div>';
  }
  h += '</div>';

  // 性格
  h += '<div class="rpt-sec"><h4>🐯 性格</h4>';
  if (d) {
    h += '<div class="rpt-line"><b>类型</b> ' + _escHtml((d.discEmoji || '') + ' ' + (d.discSubLabel || '-')) + '</div>';
    if (d.discDesc) h += '<div class="rpt-line" style="font-size:12px;color:var(--tl)">' + _escHtml(d.discDesc) + '</div>';
    if (d.discScores) {
      var cs = ['D','I','S','C'].map(function(k){
        return '<span class="rpt-tag" style="background:#8B451315;color:#8B4513">' + k + ' ' + (d.discScores[k] || 0) + '</span>';
      }).join('');
      h += '<div style="margin-top:6px">' + cs + '</div>';
    }
    h += '<div class="rpt-line" style="font-size:11px;color:#aaa">测评时间：' + _escHtml(d.date || '-') + '</div>';
  } else {
    h += '<div class="rpt-line" style="color:#bbb">尚无性格测评</div>';
  }
  h += '</div>';

  h += '<div class="rpt-foot">综合报告 · 生成于 ' + new Date().toLocaleString('zh-CN') + '</div>';

  body.innerHTML = h;
  modal.style.display = 'flex';
}

// ═══ 档案页：三个模块各自单列（命理 / 体质 / DISC），统一行卡片风格 ═══
function _arcBirthText(p){
  if (p && p.birth && p.birth.y) {
    return p.gender ? (p.gender + ' · ' + p.birth.y + '-' + p.birth.m + '-' + p.birth.d)
                    : (p.birth.y + '-' + p.birth.m + '-' + p.birth.d);
  }
  var b = p && p.bazi;
  if (b && b.y) {
    return (b.g || '') + ' ' + b.y + '-' + b.m + '-' + b.d;
  }
  return '';
}

function _arcSection(ico, title, count, rowsHtml, emptyText){
  return '<div class="arc-sec">'
       +   '<div class="arc-sec-hd">'
       +     '<span class="arc-sec-ico">' + ico + '</span>'
       +     '<span class="arc-sec-title">' + title + '</span>'
       +     '<span class="arc-sec-cnt">' + count + '</span>'
       +   '</div>'
       +   (rowsHtml || ('<div class="arc-empty">' + emptyText + '</div>'))
       + '</div>';
}

function _arcRow(ico, icoBg, t1, t2, onclick, extra){
  return '<div class="arc-row" onclick="' + onclick + '">'
       +   '<div class="arc-ico" style="background:' + icoBg + '">' + ico + '</div>'
       +   '<div class="arc-main">'
       +     '<div class="arc-t1">' + t1 + '</div>'
       +     '<div class="arc-t2">' + t2 + '</div>'
       +   '</div>'
       +   (extra || '')
       +   '<div class="arc-go">›</div>'
       + '</div>';
}

function renderHistoryPage(){
  var container = document.getElementById('hist-all-list');
  if (!container) return;
  if (!window.ARCH) {
    container.innerHTML = '<div style="text-align:center;padding:40px;color:#c62828">档案模块未加载</div>';
    return;
  }

  var people = ARCH.all();

  // 命理：有八字档案的人
  var baziPeople = people.filter(function (p) { return !!p.bazi; })
    .sort(function (a, b) { return String(b.updated_at || '').localeCompare(String(a.updated_at || '')); });

  // 体质记录：跨人摊平
  var tcmRows = [];
  people.forEach(function (p) {
    (p.tcm || []).forEach(function (r) { tcmRows.push({ p: p, r: r }); });
  });
  tcmRows.sort(function (a, b) { return (+b.r.id || 0) - (+a.r.id || 0); });

  // DISC 记录：跨人摊平
  var discRows = [];
  people.forEach(function (p) {
    (p.disc || []).forEach(function (r) { discRows.push({ p: p, r: r }); });
  });
  discRows.sort(function (a, b) { return (+b.r.id || 0) - (+a.r.id || 0); });

  // ---- 命理行 ----
  var baziHtml = baziPeople.map(function (p) {
    var destiny = _destinyLabel(p);
    var birth = _arcBirthText(p);
    var gz = (p.bazi && p.bazi.eightchar) || '';
    var t1 = _escHtml(p.name) + (destiny ? '<span class="arc-tag">' + _escHtml(destiny) + '</span>' : '');
    var parts = [];
    if (birth) parts.push(birth);
    if (gz) parts.push(gz);
    var t2 = _escHtml(parts.join(' · ') || '未填生辰');
    var extra = '<button class="arc-btn" onclick="event.stopPropagation();showPersonReport(\''
              + _escHtml(p.id) + '\')">📄 报告</button>';
    return _arcRow('🔮', '#f3e5f5', t1, t2, 'openBaziPerson(\'' + _escHtml(p.id) + '\')', extra);
  }).join('');

  // ---- 体质行 ----
  var tcmHtml = tcmRows.map(function (x) {
    var r = x.r, p = x.p;
    var name = (r.user && r.user.name) || p.name || '未命名';
    var result = r.result || '';
    var type = r.resultType || '';
    var t1 = _escHtml(name)
           + (result ? '<span class="arc-tag" style="background:#e8f5e9;color:#4a7c59">'
                     + _escHtml(result) + (type ? ' · ' + _escHtml(type) : '') + '</span>' : '');
    var t2 = _escHtml((r.date || '').split(' ')[0] || '');
    if (r.description) t2 += ' · ' + _escHtml(r.description);
    return _arcRow('🌿', '#e8f5e9', t1, t2, 'showTCMRecordDetail(' + r.id + ')', '');
  }).join('');

  // ---- DISC 行 ----
  var discHtml = discRows.map(function (x) {
    var r = x.r, p = x.p;
    var name = r.name || (r.user && r.user.name) || p.name || '未命名';
    var label = r.discSubLabel || r.discType || '';
    var col = r.discColor || '#8B6914';
    var t1 = _escHtml(name)
           + (label ? '<span class="arc-tag" style="background:' + _escHtml(col) + '18;color:' + _escHtml(col) + '">'
                    + _escHtml((r.discEmoji || '🐯') + ' ' + label) + '</span>' : '');
    var t2 = _escHtml((r.date || '').split(' ')[0] || '');
    if (r.discDesc) t2 += ' · ' + _escHtml(r.discDesc);
    return _arcRow('🐯', '#fff8e1', t1, t2, 'showDiscRecordDetail(' + r.id + ')', '');
  }).join('');

  container.innerHTML =
      _arcSection('🌿', '体质记录', tcmRows.length, tcmHtml,
                  '还没有体质测评，去「🌿 身体」测一次')
    + _arcSection('🐯', 'DISC 记录', discRows.length, discHtml,
                  '还没有 DISC 测评，去「🐯 性格」测一次')
    + _arcSection('🔮', '命理档案', baziPeople.length, baziHtml,
                  '还没有命理档案，去「🔮 命理」排一次盘');
}

// ═══ 当前档案 chip：全站统一渲染 ═══
function renderArchiveBar(){
  var cur = window.ARCH ? ARCH.current() : null;
  var label = cur ? ('👤 ' + cur.name) : '👤 未选择档案';
  var nodes = document.querySelectorAll('[data-arch-chip]');
  for (var i = 0; i < nodes.length; i++) {
    nodes[i].textContent = label;
    nodes[i].title = cur ? ('当前档案：' + cur.name) : '点击选择档案';
  }
}

// ═══ 档案选择器 ═══
function openPersonPicker(){
  if (!window.ARCH) return;
  var modal = document.getElementById('hist-modal');
  var body = document.getElementById('hist-modal-body');
  if (!modal || !body) return;

  var list = ARCH.all().slice().sort(function (a, b) {
    return String(b.updated_at || '').localeCompare(String(a.updated_at || ''));
  });
  var curId = ARCH.currentId();

  var html = '<div style="font-size:15px;font-weight:700;margin-bottom:4px;color:#8B4513">当前档案 · 管理</div>';
  html += '<div style="font-size:11px;color:var(--tl);margin-bottom:12px">点击姓名切换当前档案；✎ 改名 / 改性别；✕ 删除档案（含其全部记录）</div>';
  if (!list.length) {
    html += '<div style="font-size:13px;color:#aaa;margin-bottom:10px">还没有档案，先新建一个</div>';
  } else {
    list.forEach(function (p) {
      var sub = p.birth
        ? ((p.gender || '') + ' ' + p.birth.y + '-' + p.birth.m + '-' + p.birth.d)
        : '未填生辰';
      html += '<div class="arch-pick-row" onclick="archPickPerson(\'' + _escHtml(p.id) + '\')">'
           +   '<div><div>' + _escHtml(p.name) + '</div>'
           +   '<div class="apr-sub">' + _escHtml(sub) + '</div></div>'
           +   '<div class="arch-pick-ops">'
           +     (p.id === curId ? '<span class="apr-cur">当前</span>' : '')
           +     '<button class="arch-pick-btn" title="改名 / 改性别" onclick="event.stopPropagation();archEditPerson(\'' + _escHtml(p.id) + '\')">✎</button>'
           +     '<button class="arch-pick-btn del" title="删除档案" onclick="event.stopPropagation();archDeletePerson(\'' + _escHtml(p.id) + '\')">✕</button>'
           +   '</div>'
           + '</div>';
    });
  }
  html += '<div class="arch-pick-new">'
       +   '<input id="arch-new-name" placeholder="新建档案：输入姓名" maxlength="20">'
       +   '<button onclick="archCreatePerson()">新建</button>'
       + '</div>';

  body.innerHTML = html;
  modal.style.display = 'flex';
  var inp = document.getElementById('arch-new-name');
  if (inp) inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') archCreatePerson(); });
}

// ═══ 切换当前档案后，让正在看的体质报告跟随新档案 ═══
function archRefreshBodyReport(){
  try {
    var p = window.ARCH ? ARCH.current() : null;
    if (!p) return;
    var p0 = document.getElementById('p0');
    var rs = document.getElementById('report-section');
    if (!p0 || !rs) return;
    if (!p0.classList.contains('active')) return;
    if (rs.style.display !== 'block') return;   // 只在报告正在显示时刷新
    var t = _latest(p, 'tcm');
    if (t) {
      showReportFromRecord(t);
    } else {
      // 这个人没有体质记录：回到封面，让用户去测
      if (typeof showCover === 'function') showCover();
      if (typeof syncConstitutionFormFromArchive === 'function') syncConstitutionFormFromArchive();
      alert('「' + p.name + '」还没有体质测评记录，先测一次吧。');
    }
  } catch (e) { console.warn('[ARCH] archRefreshBodyReport', e); }
}

// ═══ 点击人名：自动带出此人已经测过的记录总览 ═══
function openPersonArchiveSummary(id){
  if (!window.ARCH) return;
  var p = ARCH.get(id);
  if (!p) return;
  var modal = document.getElementById('hist-modal');
  var body = document.getElementById('hist-modal-body');
  if (!modal || !body) return;

  var t = _latest(p, 'tcm');
  var d = _latest(p, 'disc');
  var b = p.bazi;
  var hasAny = !!(t || d || b);
  var pid = _escHtml(p.id);

  var birth = '';
  if (p.birth && p.birth.y) {
    birth = (p.gender ? p.gender + ' · ' : '') + p.birth.y + '-' + p.birth.m + '-' + p.birth.d;
    if (p.birth.h != null && p.birth.h !== '') {
      birth += ' ' + String(p.birth.h).padStart(2, '0') + ':' + String(p.birth.mi || 0).padStart(2, '0');
    }
  } else if (p.bazi && p.bazi.y) {
    birth = (p.bazi.g ? p.bazi.g + ' · ' : '') + p.bazi.y + '-' + p.bazi.m + '-' + p.bazi.d;
  }

  var h = '<div style="text-align:center;margin-bottom:14px">'
        +   '<div style="font-size:20px;font-weight:700;color:#5D2E0A;letter-spacing:1px">' + _escHtml(p.name) + '</div>'
        +   '<div style="font-size:12px;color:var(--tl);margin-top:4px">' + _escHtml(birth || '未填生辰') + '</div>'
        + '</div>';

  h += '<div style="display:flex;flex-direction:column;gap:8px">';

  // 体质
  if (t) {
    h += '<div class="arc-row" style="margin:0" onclick="showTCMRecordDetail(' + JSON.stringify(t.id) + ')">'
       +   '<div class="arc-ico" style="background:#e8f5e9">🌿</div>'
       +   '<div class="arc-main">'
       +     '<div class="arc-t1">体质 <span class="arc-tag" style="background:#e8f5e9;color:#4a7c59">'
       +       _escHtml(t.result || '') + (t.resultType ? ' · ' + _escHtml(t.resultType) : '') + '</span></div>'
       +     '<div class="arc-t2">最近 ' + _escHtml((t.date || '').split(' ')[0]) + ' · 共 ' + (p.tcm || []).length + ' 条记录</div>'
       +   '</div>'
       +   '<div class="arc-go">›</div>'
       + '</div>';
  } else {
    h += '<div class="arc-empty" style="margin:0">🌿 还没有体质测评</div>';
  }

  // DISC
  if (d) {
    h += '<div class="arc-row" style="margin:0" onclick="showDiscRecordDetail(' + JSON.stringify(d.id) + ')">'
       +   '<div class="arc-ico" style="background:#fff8e1">' + _escHtml(d.discEmoji || '🐯') + '</div>'
       +   '<div class="arc-main">'
       +     '<div class="arc-t1">性格 <span class="arc-tag" style="background:#8B451315;color:#8B4513">'
       +       _escHtml(d.discSubLabel || d.discType || '') + '</span></div>'
       +     '<div class="arc-t2">最近 ' + _escHtml((d.date || '').split(' ')[0]) + ' · 共 ' + (p.disc || []).length + ' 条记录</div>'
       +   '</div>'
       +   '<div class="arc-go">›</div>'
       + '</div>';
  } else {
    h += '<div class="arc-empty" style="margin:0">🐯 还没有 DISC 测评</div>';
  }

  // 命理
  if (b) {
    var dl = _destinyLabel(p);
    h += '<div class="arc-row" style="margin:0" onclick="closeHistModal();openBaziPerson(\'' + pid + '\')">'
       +   '<div class="arc-ico" style="background:#f3e5f5">🔮</div>'
       +   '<div class="arc-main">'
       +     '<div class="arc-t1">命理' + (dl ? ' <span class="arc-tag">' + _escHtml(dl) + '</span>' : '') + '</div>'
       +     '<div class="arc-t2">' + _escHtml(b.eightchar || '已排盘') + ' · 点击看盘</div>'
       +   '</div>'
       +   '<div class="arc-go">›</div>'
       + '</div>';
  } else {
    h += '<div class="arc-empty" style="margin:0">🔮 还没有命理排盘</div>';
  }
  h += '</div>';

  if (!hasAny) {
    h += '<div style="font-size:11px;color:var(--tl);text-align:center;margin-top:10px">还没有测评记录，可以从这里开始：</div>'
       + '<div style="display:flex;gap:6px;margin-top:8px">'
       +   '<button onclick="closeHistModal();showModule(\'th\')" style="flex:1;padding:9px 4px;border:1px solid var(--brd);border-radius:10px;background:#fff;color:#4a7c59;font-size:12px;cursor:pointer;font-family:inherit">🌿 测体质</button>'
       +   '<button onclick="closeHistModal();showModule(\'di\')" style="flex:1;padding:9px 4px;border:1px solid var(--brd);border-radius:10px;background:#fff;color:#8B6914;font-size:12px;cursor:pointer;font-family:inherit">🐯 测性格</button>'
       +   '<button onclick="closeHistModal();showModule(\'bz\')" style="flex:1;padding:9px 4px;border:1px solid var(--brd);border-radius:10px;background:#fff;color:#6A1B9A;font-size:12px;cursor:pointer;font-family:inherit">🔮 排命盘</button>'
       + '</div>';
  }

  h += '<div style="display:flex;gap:8px;margin-top:14px">'
     +   '<button onclick="closeHistModal();showModule(\'ar\')" style="flex:1;padding:9px;border:1px solid var(--brd);border-radius:10px;background:#fff;color:#8B4513;font-size:12px;cursor:pointer;font-family:inherit">📋 档案页</button>'
     +   (hasAny ? '<button onclick="showPersonReport(\'' + pid + '\')" style="flex:1;padding:9px;border:none;border-radius:10px;background:var(--p);color:#fff;font-size:12px;cursor:pointer;font-family:inherit">📄 综合报告</button>' : '')
     + '</div>';

  body.innerHTML = h;
  modal.style.display = 'flex';
}

function archPickPerson(id){
  ARCH.setCurrent(id);
  renderArchiveBar();
  if (typeof syncConstitutionFormFromArchive === 'function') syncConstitutionFormFromArchive();
  // 如果此刻正在看「体质评估报告」，切人后继续留在报告页（archRefreshBodyReport 会刷新报告）
  var onReport = false;
  try {
    var p0 = document.getElementById('p0');
    var rs = document.getElementById('report-section');
    onReport = !!(p0 && p0.classList.contains('active') && rs && rs.style.display === 'block');
  } catch (e) {}
  // 如果此刻在命理主页或命理的独立参考页（面诊/十二正经），切人后立即按新档案出八字
  var onBz = _inBaziContext();
  var onZw = _inZiweiContext();
  closeHistModal();
  renderHistoryPage();
  archRefreshBodyReport();
  if (onBz) {
    if (typeof syncBaziFromArchive === 'function') syncBaziFromArchive(true);
    return;
  }
  if (onZw) {
    if (typeof syncZiweiFromArchive === 'function') syncZiweiFromArchive();
    return;
  }
  // 其他场景：自动弹出此人的档案总览（最近体质/DISC/命理 + 各模块记录数）
  if (!onReport) openPersonArchiveSummary(id);
}

function archCreatePerson(){
  var inp = document.getElementById('arch-new-name');
  var name = inp ? inp.value.trim() : '';
  if (!name) { alert('请输入姓名'); return; }
  var p = ARCH.ensure(name);
  ARCH.setCurrent(p.id);
  renderArchiveBar();
  if (typeof syncConstitutionFormFromArchive === 'function') syncConstitutionFormFromArchive();
  var onBz = _inBaziContext();
  var onZw = _inZiweiContext();
  closeHistModal();
  renderHistoryPage();
  archRefreshBodyReport();
  if (onBz && typeof syncBaziFromArchive === 'function') syncBaziFromArchive(true);
  else if (onZw && typeof syncZiweiFromArchive === 'function') syncZiweiFromArchive();
}

// ═══ 档案管理：改名 / 改性别 ═══
function archEditPerson(id){
  if (!window.ARCH) return;
  var p = ARCH.get(id); if (!p) return;
  var modal = document.getElementById('hist-modal');
  var body = document.getElementById('hist-modal-body');
  if (!modal || !body) return;
  var g = p.gender || '';
  var bt = p.birth || {};
  if (!bt.y && p.bazi) bt = p.bazi;
  function _bv(v){ return (v === undefined || v === null) ? '' : v; }
  body.innerHTML =
      '<div style="font-size:15px;font-weight:700;margin-bottom:4px;color:#8B4513">修改档案</div>'
    + '<div style="font-size:11px;color:var(--tl);margin-bottom:12px">改名会同步到该人的体质 / DISC / 命理记录</div>'
    + '<div class="arch-form-label">姓名</div>'
    + '<input id="arch-edit-name" class="arch-form-input" maxlength="20" value="' + _escHtml(p.name) + '">'
    + '<div class="arch-form-label">性别</div>'
    + '<select id="arch-edit-gender" class="arch-form-input">'
    +   '<option value="">未填</option><option value="男">男</option><option value="女">女</option>'
    + '</select>'
    + '<div class="arch-form-label">出生（公历）</div>'
    + '<div class="arch-form-grid">'
    +   '<input id="arch-edit-y" class="arch-form-input" type="number" placeholder="年" value="' + _escHtml(_bv(bt.y)) + '">'
    +   '<input id="arch-edit-m" class="arch-form-input" type="number" placeholder="月" value="' + _escHtml(_bv(bt.m)) + '">'
    +   '<input id="arch-edit-d" class="arch-form-input" type="number" placeholder="日" value="' + _escHtml(_bv(bt.d)) + '">'
    +   '<input id="arch-edit-h" class="arch-form-input" type="number" placeholder="时" value="' + _escHtml(_bv(bt.h)) + '">'
    +   '<input id="arch-edit-mi" class="arch-form-input" type="number" placeholder="分" value="' + _escHtml(_bv(bt.mi)) + '">'
    + '</div>'
    + '<div class="arch-form-label">地点（可选，用于真太阳时）</div>'
    + '<input id="arch-edit-loc" class="arch-form-input" maxlength="30" placeholder="省市区" value="' + _escHtml(bt.loc || '') + '">'
    + '<div class="arch-form-label">手机号（可选）</div>'
    + '<input id="arch-edit-phone" class="arch-form-input" maxlength="30" placeholder="联系电话" value="' + _escHtml(p.phone || '') + '">'
    + '<div class="arch-form-label">通讯地址（可选）</div>'
    + '<input id="arch-edit-address" class="arch-form-input" maxlength="80" placeholder="省市区/街道" value="' + _escHtml(p.address || '') + '">'
    + '<div class="arch-form-hint">时辰按 23:00–00:59 为子时；年柱以立春为界。修改生辰后，原有命理排盘需重新排盘。</div>'
    + '<div style="display:flex;gap:8px;margin-top:16px">'
    +   '<button onclick="archSavePerson(\'' + _escHtml(p.id) + '\')" style="flex:1;padding:10px;border:none;border-radius:8px;background:var(--p);color:#fff;font-size:13px;cursor:pointer;font-family:inherit">保存</button>'
    +   '<button onclick="openPersonPicker()" style="flex:1;padding:10px;border:1px solid var(--brd);border-radius:8px;background:#fff;color:var(--tl);font-size:13px;cursor:pointer;font-family:inherit">取消</button>'
    + '</div>'
    + (p.bazi ? '<div style="margin-top:12px;text-align:center"><button onclick="archDeleteBaziOnly(\'' + _escHtml(p.id) + '\')" style="background:none;border:none;color:#c62828;font-size:12px;cursor:pointer;font-family:inherit">删除该人的命理档案</button></div>' : '');
  modal.style.display = 'flex';
  var sel = document.getElementById('arch-edit-gender');
  if (sel) sel.value = g;
  var inp = document.getElementById('arch-edit-name');
  if (inp) { inp.focus(); inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') archSavePerson(id); }); }
}

function archSavePerson(id){
  if (!window.ARCH) return;
  var nameEl = document.getElementById('arch-edit-name');
  var name = nameEl ? nameEl.value.trim() : '';
  if (!name) { alert('请输入姓名'); return; }
  var gEl = document.getElementById('arch-edit-gender');
  var gender = gEl ? gEl.value : '';

  // 生辰
  function _sv(id){ var e = document.getElementById(id); return e ? e.value.trim() : ''; }
  var by = _sv('arch-edit-y'), bm = _sv('arch-edit-m'), bd = _sv('arch-edit-d');
  var bh = _sv('arch-edit-h'), bmi = _sv('arch-edit-mi'), bloc = _sv('arch-edit-loc');
  var phone = _sv('arch-edit-phone'), address = _sv('arch-edit-address');
  var anyDate = by || bm || bd || bh || bmi;
  var birth = null;
  if (anyDate || bloc) {
    if (!by) { alert('请填写出生年份（或把年/月/日/时/分清空）'); return; }
    var y = +by, m = bm === '' ? 1 : +bm, d = bd === '' ? 1 : +bd;
    var h = bh === '' ? 0 : +bh, mi = bmi === '' ? 0 : +bmi;
    if (!(y >= 1800 && y <= 2200)) { alert('出生年份应在 1800–2200 之间'); return; }
    if (!(m >= 1 && m <= 12)) { alert('出生月份应在 1–12 之间'); return; }
    if (!(d >= 1 && d <= 31)) { alert('出生日期应在 1–31 之间'); return; }
    if (!(h >= 0 && h <= 23)) { alert('出生小时应在 0–23 之间'); return; }
    if (!(mi >= 0 && mi <= 59)) { alert('出生分钟应在 0–59 之间'); return; }
    var dt = new Date(y, m - 1, d, h, mi, 0);
    if (dt.getFullYear() !== y || dt.getMonth() !== m - 1 || dt.getDate() !== d) {
      alert('出生日期不存在，请检查'); return;
    }
    birth = { y: y, m: m, d: d, h: h, mi: mi, loc: bloc };
  }
  function _sameBirth(a, b) {
    var A = a || {}, B = b || {};
    return String(A.y || '') === String(B.y || '') && String(A.m || '') === String(B.m || '') &&
           String(A.d || '') === String(B.d || '') && String(A.h || '') === String(B.h || '') &&
           String(A.mi || '') === String(B.mi || '') && String(A.loc || '') === String(B.loc || '');
  }

  var res = ARCH.rename(id, name);
  if (!res || res.error) { alert((res && res.error) || '保存失败'); return; }
  var p = ARCH.get(id);
  if (!p) { alert('档案不存在'); return; }

  var oldBirth = p.birth || (p.bazi ? { y: p.bazi.y, m: p.bazi.m, d: p.bazi.d, h: p.bazi.h, mi: p.bazi.mi, loc: p.bazi.loc } : {});
  var birthChanged = !_sameBirth(oldBirth, birth);
  var clearedBazi = false;
  if (birthChanged && p.bazi) {
    if (!confirm('该档案已有命理排盘。修改生辰后原命盘将失效并被清除，是否继续？')) return;
    archDeleteBaziStorage(p);
    p.bazi = null;
    clearedBazi = true;
  }
  if (birthChanged) p.birth = birth;

  if (gender && p.gender !== gender) {
    p.gender = gender;
    (p.tcm || []).forEach(function (r) { if (r.user) r.user.gender = gender; });
    if (p.bazi) p.bazi.g = gender;
  }
  if (phone && phone !== (p.phone || '')) {
    p.phone = phone;
    (p.tcm || []).forEach(function (r) { if (r.user) r.user.phone = phone; });
  }
  if (address && address !== (p.address || '')) {
    p.address = address;
    (p.tcm || []).forEach(function (r) { if (r.user) r.user.address = address; });
  }
  ARCH.save(p);
  // 本地 API 模式下同步磁盘命理档案的名字/性别（先取完整记录再写回，避免覆盖丢数据）
  try {
    if (p && p.bazi && p.bazi.id && typeof BZ_USE_API !== 'undefined' && BZ_USE_API &&
        typeof fetch === 'function' && typeof BZ_API_BASE === 'string') {
      fetch(BZ_API_BASE + '/archive/' + encodeURIComponent(p.bazi.id))
        .then(function (r) { return r.json(); })
        .then(function (d) {
          if (!d || !d.success || !d.archive) return;
          var a = d.archive;
          a.name = p.name;
          if (gender) a.g = gender;
          return fetch(BZ_API_BASE + '/archive', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(a) });
        })
        .catch(function () {});
    }
  } catch (e) {}
  renderArchiveBar();
  if (typeof syncConstitutionFormFromArchive === 'function') syncConstitutionFormFromArchive();
  renderHistoryPage();
  archRefreshBodyReport();
  openPersonPicker();
  if (clearedBazi) alert('生辰已更新，旧命理档案已清除，请到「命理」页重新排盘保存。');
}

// ═══ 档案管理：删除整个档案（连带记录） ═══
function archDeleteBaziStorage(p){
  if (!p || !p.bazi) return;
  var rec = p.bazi;
  var bid = rec.id;
  try {
    if (typeof _lsReadAll === 'function' && typeof _lsWriteAll === 'function') {
      var arr = _lsReadAll().filter(function (r) {
        if (bid && String(r.id) === String(bid)) return false;
        if (!bid && r.name === rec.name && r.y == rec.y && r.m == rec.m && r.d == rec.d && r.h == rec.h && r.mi == rec.mi) return false;
        return true;
      });
      _lsWriteAll(arr);
    }
  } catch (e) {}
  try {
    if (bid && typeof BZ_USE_API !== 'undefined' && BZ_USE_API &&
        typeof fetch === 'function' && typeof BZ_API_BASE === 'string') {
      fetch(BZ_API_BASE + '/archive/' + encodeURIComponent(bid), { method: 'DELETE' }).catch(function () {});
    }
  } catch (e) {}
}

function archDeletePerson(id){
  if (!window.ARCH) return;
  var p = ARCH.get(id); if (!p) return;
  var n1 = (p.tcm || []).length, n2 = (p.disc || []).length;
  var msg = '删除档案「' + p.name + '」？\n将同时删除体质记录 ' + n1 + ' 条、DISC 记录 ' + n2 + ' 条'
          + (p.bazi ? '、命理档案 1 份' : '') + '，删除后不可恢复。';
  if (!confirm(msg)) return;
  archDeleteBaziStorage(p);
  // 旧存储里的 tcm/disc 副本由 ARCH.remove 内部清理
  ARCH.remove(id);
  if (!ARCH.current()) {
    var rest = ARCH.all().slice().sort(function (a, b) {
      return String(b.updated_at || '').localeCompare(String(a.updated_at || ''));
    });
    if (rest.length) ARCH.setCurrent(rest[0].id);
  }
  renderArchiveBar();
  if (typeof syncConstitutionFormFromArchive === 'function') syncConstitutionFormFromArchive();
  renderHistoryPage();
  archRefreshBodyReport();
  openPersonPicker();
}

// ═══ 档案管理：只删除命理档案（保留体质/DISC） ═══
function archDeleteBaziOnly(id){
  if (!window.ARCH) return;
  var p = ARCH.get(id); if (!p || !p.bazi) return;
  if (!confirm('删除「' + p.name + '」的命理档案？体质 / DISC 记录不受影响。')) return;
  archDeleteBaziStorage(p);
  p.bazi = null;
  ARCH.save(p);
  renderArchiveBar();
  renderHistoryPage();
  openPersonPicker();
}

// ═══ 初始化：迁移旧数据 + 渲染当前人 ═══
function initArchives(){
  if (!window.ARCH) return;
  try {
    ARCH.migrate();
    ARCH.ensureCurrent();
    if (typeof ARCH.hydrateBazi === 'function') ARCH.hydrateBazi();
    renderArchiveBar();
  } catch (e) { console.warn('[ARCH] 初始化失败', e); }
}




function showDiscRecordDetail(id) {

  const r = getDiscRecords().find(x => x.id === id);

  if (!r) return;

  const modal = document.getElementById('hist-modal');

  const body = document.getElementById('hist-modal-body');

  const discColors = {D:'#E67E22',I:'#27AE60',S:'#2980B9',C:'#8E44AD'};

  body.innerHTML = `

    <div style="text-align:center;margin-bottom:16px">

      <div style="font-size:40px">${r.discEmoji}</div>

      <div style="font-size:22px;font-weight:700;color:${r.discColor};margin:6px 0 2px">${r.discSubLabel}</div>

      <div style="font-size:12px;color:var(--tl)">${r.date}</div>

    </div>

    <div style="font-size:13px;color:var(--tl);line-height:1.8;margin-bottom:14px">${r.discDesc}</div>

    <div style="background:#f8f4ee;border-radius:12px;padding:14px;margin-bottom:14px">

      <div style="font-size:12px;font-weight:700;color:#8B6914;margin-bottom:10px">DISC 四项得分</div>

      ${Object.entries(r.discScores).map(([k,v]) => `

        <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px">

          <span style="width:18px;font-weight:700;font-size:13px;color:${discColors[k]}">${k}</span>

          <div style="flex:1;height:8px;background:#eee;border-radius:4px;overflow:hidden"><div style="width:${(v/30)*100}%;height:100%;background:${discColors[k]};border-radius:4px"></div></div>

          <span style="font-size:12px;color:var(--tl);min-width:28px;text-align:right">${v}分</span>

        </div>

      `).join('')}

    </div>

    <div style="text-align:center;margin-top:4px">
      <button onclick="if(confirm('删除这条 DISC 记录？')){deleteDiscRecord(${r.id});closeHistModal();}" style="background:none;border:none;color:#c62828;font-size:12px;cursor:pointer;font-family:inherit">删除这条记录</button>
    </div>

  `;

  modal.style.display = 'flex';

}



function showTCMRecordDetail(id) {

  const r = getRecords().find(x => x.id === id);

  if (!r) return;

  const modal = document.getElementById('hist-modal');

  const body = document.getElementById('hist-modal-body');

  const sorted = Object.entries(r.scores||{}).sort((a,b)=>b[1]-a[1]);

  const colors = {'平和质':'#6B9E7A','气虚质':'#E67E22','阳虚质':'#2980B9','阴虚质':'#8E44AD','痰湿质':'#16A085','湿热质':'#D35400','血瘀质':'#C0392B','气郁质':'#8E44AD','特禀质':'#7F8C8D'};

  body.innerHTML = `

    <div style="text-align:center;margin-bottom:16px">

      <div style="font-size:40px">🌿</div>

      <div style="font-size:22px;font-weight:700;color:#4A7C59;margin:6px 0 2px">${r.result}</div>

      <div style="font-size:12px;color:var(--tl)">${r.date}</div>

    </div>

    ${r.description ? `<div style="font-size:13px;color:var(--tl);line-height:1.8;margin-bottom:14px">${r.description}</div>` : ''}

    <div style="background:#f8f4ee;border-radius:12px;padding:14px;margin-bottom:14px">

      <div style="font-size:12px;font-weight:700;color:#8B6914;margin-bottom:10px">九大体质得分</div>

      ${sorted.map(([k,v]) => `

        <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px">

          <span style="width:54px;font-size:12px;color:${colors[k]||'#555'}">${k}</span>

          <div style="flex:1;height:8px;background:#eee;border-radius:4px;overflow:hidden"><div style="width:${Math.min(100,v)}%;height:100%;background:${colors[k]||'#aaa'};border-radius:4px"></div></div>

          <span style="font-size:12px;color:var(--tl);min-width:30px;text-align:right">${v}分</span>

        </div>

      `).join('')}

    </div>

    <div style="text-align:center;margin-top:4px">
      <button onclick="if(confirm('删除这条体质记录？')){deleteRecord(${r.id});closeHistModal();}" style="background:none;border:none;color:#c62828;font-size:12px;cursor:pointer;font-family:inherit">删除这条记录</button>
    </div>

  `;

  modal.style.display = 'flex';

}



function closeHistModal() {

  document.getElementById('hist-modal').style.display = 'none';

}
