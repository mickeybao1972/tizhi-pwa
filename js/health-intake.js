/* 三生雅集 · 身体页「体检指标与问诊补充」
   - 不改原有九种体质题目、计分与报告
   - 只把体检/化验、已确诊慢病、当前用药、问诊与望闻切记录挂到当前档案
   - 只做常用筛查切点提醒，不作诊断，不生成处方或调整用药建议
*/
(function (global) {
  'use strict';

  var DX_LIST = ['高血压', '糖尿病', '血脂异常', '高尿酸血症 / 痛风', '脂肪肝', '慢性肾脏病', '冠心病 / 脑卒中', '其他'];
  var NUM_FIELDS = [
    { key: 'height', label: '身高', unit: 'cm', step: '0.1', min: 50, max: 250, ph: '如 175' },
    { key: 'weight', label: '体重', unit: 'kg', step: '0.1', min: 10, max: 400, ph: '如 80' },
    { key: 'waist', label: '腰围', unit: 'cm', step: '0.1', min: 30, max: 250, ph: '如 90' },
    { key: 'temp', label: '体温', unit: '℃', step: '0.1', min: 30, max: 45, ph: '如 36.5' },
    { key: 'hr', label: '静息心率', unit: '次/分', step: '1', min: 20, max: 250, ph: '如 72' },
    { key: 'sbp', label: '收缩压（上压）', unit: 'mmHg', step: '1', min: 40, max: 300, ph: '如 125' },
    { key: 'dbp', label: '舒张压（下压）', unit: 'mmHg', step: '1', min: 20, max: 200, ph: '如 80' },
    { key: 'fpg', label: '空腹血糖', unit: 'mmol/L', step: '0.01', min: 1, max: 50, ph: '如 6.1' },
    { key: 'hba1c', label: '糖化血红蛋白 HbA1c', unit: '%', step: '0.1', min: 3, max: 20, ph: '如 5.8' },
    { key: 'tc', label: '总胆固醇 TC', unit: 'mmol/L', step: '0.01', min: 0.1, max: 30, ph: '如 5.2' },
    { key: 'tg', label: '甘油三酯 TG', unit: 'mmol/L', step: '0.01', min: 0.1, max: 30, ph: '如 1.7' },
    { key: 'ldl', label: '低密度脂蛋白 LDL-C', unit: 'mmol/L', step: '0.01', min: 0.1, max: 30, ph: '如 3.4' },
    { key: 'hdl', label: '高密度脂蛋白 HDL-C', unit: 'mmol/L', step: '0.01', min: 0.1, max: 30, ph: '如 1.0' },
    { key: 'ua', label: '血尿酸', unit: 'μmol/L', step: '1', min: 50, max: 2000, ph: '如 420' }
  ];
  var ASK_FIELDS = [
    { key: 'chief', label: '主诉：最主要的不舒服 / 最想解决的问题', rows: 2, ph: '用自己的话写；例如持续多久、何时加重' },
    { key: 'history', label: '既往史、手术史、过敏史', rows: 2, ph: '诊断过的病、做过的手术、药物/食物过敏' },
    { key: 'cold', label: '① 怕风、怕冷、怕热？手脚温还是凉？', rows: 1, ph: '例：怕冷，手脚偏凉' },
    { key: 'sweat', label: '② 有无出汗？出汗部位和多少？', rows: 1, ph: '例：稍动就出汗，以头部为主' },
    { key: 'head', label: '③ 头痛、头晕（恶心呕吐）？肩颈腰腿痛？', rows: 1, ph: '写部位、时间、与活动的关系' },
    { key: 'mouth', label: '④ 口干、口苦？喝水多少？喜冷饮还是热饮？', rows: 1, ph: '写晨起/全天、是否想喝水、喝水能否解渴' },
    { key: 'mood', label: '⑤ 心烦易怒、胸闷、心慌心悸、气短？', rows: 1, ph: '有/没有、频率、在什么情况下出现' },
    { key: 'diet', label: '⑥ 胃口、冷热饮食；胃痛、胃胀、反酸、烧心、打嗝？', rows: 1, ph: '写胃口好坏、冷热偏好、饭后是否加重' },
    { key: 'stool', label: '⑦ 大便：次数、颜色、是否成型、有无排不尽 / 黏腻？', rows: 1, ph: '如：每日 1–2 次，基本成型' },
    { key: 'urine', label: '⑧ 小便：颜色、量、有无尿频、尿急、尿不尽？', rows: 1, ph: '写颜色、次数、夜里是否起夜' },
    { key: 'sleep', label: '⑨ 睡眠：入睡、易醒、梦、精力；女性月经带下 / 男性相关情况（可选）', rows: 2, ph: '如：入睡难、凌晨易醒、梦多；月经周期等' },
    { key: 'look', label: '望诊补充：舌象、面色、形态（如已有测评答案，可只写新变化 / 医生观察）', rows: 2, ph: '自然光下观察；建议饭后 1 小时、避染苔食物后拍原图' },
    { key: 'listen', label: '闻诊补充：声音、呼吸、咳嗽、口气或体味', rows: 1, ph: '本人自述或接诊医生记录；声像/气味本身不能由本页判断' },
    { key: 'pulse', label: '切诊补充：脉象、按诊（只填中医师面诊时的实际记录）', rows: 1, ph: '未面诊或不确定可留空；不要用智能手表心率/HRV 代替脉象' }
  ];
  var TEXT_KEYS = ['date', 'source', 'sex', 'visitMode', 'doctor', 'dxOther', 'meds', 'medStatus', 'rxStart', 'nextVisit', 'rxText', 'other'];
  ASK_FIELDS.forEach(function (f) { TEXT_KEYS.push(f.key); });
  NUM_FIELDS.forEach(function (f) { TEXT_KEYS.push(f.key); });
  var MED_STATUS = ['未服药', '正在服药', '已停用（遵医嘱）', '按需使用'];

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  function currentPerson() { return global.ARCH && typeof global.ARCH.current === 'function' ? global.ARCH.current() : null; }
  function today() {
    var d = new Date(), p = function (n) { return (n < 10 ? '0' : '') + n; };
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate());
  }
  function v(id) { var e = $(id); return e ? String(e.value || '').trim() : ''; }
  function nv(o, k) {
    var s = o && o[k] != null ? String(o[k]).trim() : '', n = parseFloat(s);
    return isFinite(n) ? n : null;
  }
  function fmt(n, d) {
    if (n == null || !isFinite(n)) return '';
    var s = Number(n).toFixed(d == null ? 1 : d);
    return s.replace(/\.0+$/, '');
  }

  function build() {
    if ($('health-intake-modal')) return;
    var mount = document.createElement('div');
    mount.id = 'health-intake-mount';
    mount.innerHTML = [
      '<div class="hi-overlay" id="health-intake-modal" role="dialog" aria-modal="true" aria-labelledby="hi-title">',
      '  <div class="hi-panel">',
      '    <div class="hi-head">',
      '      <div><div class="hi-kicker">身体 · 体质模块补充</div><h2 id="hi-title">🩺 体检指标与问诊补充</h2><p class="hi-sub" id="hi-person">当前档案</p></div>',
      '      <button type="button" class="hi-close" id="hi-close" onclick="closeHealthIntake()" aria-label="关闭体检与问诊补充">×</button>',
      '    </div>',
      '    <div class="hi-body" id="hi-body">',
      '      <div class="hi-note"><b>和体质测评的关系：</b>上面的九种体质题目和计分完全不变。这里只补充真实问诊、已确诊慢病、用药和现代体检化验，保存到<b>当前档案、仅本机浏览器</b>；不是诊断，不自动生成或调整处方。</div>',
      '      <div id="hi-save-msg" class="hi-save-msg" role="status" aria-live="polite"></div>',
      '      <div class="hi-card">',
      '        <div class="hi-card-title"><span>一、本次记录</span><small>按体检/就诊当天实际情况填写；不知道的项目留空</small></div>',
      '        <div class="hi-grid hi-grid-meta">',
      '          <div class="hi-field"><label for="hi-date">体检 / 问诊日期</label><input id="hi-date" data-hi="date" type="date"></div>',
      '          <div class="hi-field"><label for="hi-source">体检机构 / 来源（选填）</label><input id="hi-source" data-hi="source" type="text" placeholder="如：某医院体检中心 / 化验单"></div>',
      '          <div class="hi-field"><label for="hi-sex">用于腰围提示的性别</label><select id="hi-sex" data-hi="sex"><option value="">未填</option><option value="男">男</option><option value="女">女</option></select></div>',
      '          <div class="hi-field"><label for="hi-visitMode">接诊方式</label><select id="hi-visitMode" data-hi="visitMode"><option value="">未填</option><option value="线下面诊">线下面诊</option><option value="线上问诊">线上问诊</option><option value="仅本人记录">仅本人记录</option></select></div>',
      '          <div class="hi-field"><label for="hi-doctor">接诊医师 / 科室（选填）</label><input id="hi-doctor" data-hi="doctor" type="text" placeholder="写姓名或科室均可"></div>',
      '        </div>',
      '      </div>',
      '      <div class="hi-card">',
      '        <div class="hi-card-title"><span>二、现代医学体检 / 化验</span><small>数值按报告原文填，单位已固定；参考范围因实验室和个体目标而异</small></div>',
      '        <div class="hi-subhead">一般测量</div>',
      '        <div class="hi-grid" id="hi-num-general"></div>',
      '        <div class="hi-subhead">血压、血糖</div>',
      '        <div class="hi-grid" id="hi-num-metabolic"></div>',
      '        <div class="hi-subhead">血脂、尿酸</div>',
      '        <div class="hi-grid" id="hi-num-lipid"></div>',
      '        <div class="hi-mininote">建议填<b>最近一次</b>规范化检测结果：空腹静脉血糖、糖化血红蛋白、血脂、血尿酸；血压建议按规范测量（静坐休息后，非运动/咖啡/吸烟后）。化验值受检测方法、进食、药物和急性疾病影响。',
      '      </div>',
      '      <div class="hi-card">',
      '        <div class="hi-card-title"><span>三、已确诊慢病与目前用药</span><small>只勾医生已明确诊断的；没有确诊不要因为一项数值偏高就勾</small></div>',
      '        <div class="hi-checks" id="hi-dx-checks"></div>',
      '        <div class="hi-field hi-wide"><label for="hi-dxOther">其他已确诊疾病（选填）</label><input id="hi-dxOther" data-hi="dxOther" type="text" placeholder="写疾病名或时间"></div>',
      '        <div class="hi-area-grid">',
      '          <div class="hi-field hi-wide"><label for="hi-meds">目前正在服用的药物 / 保健品（选填）</label><textarea id="hi-meds" data-hi="meds" rows="2" placeholder="如：降压药、降糖药、降脂药、降尿酸药或中药；可按自己的药盒原文记录"></textarea></div>',
      '          <div class="hi-field"><label for="hi-medStatus">目前是否服药</label><select id="hi-medStatus" data-hi="medStatus"><option value="">未填</option></select></div>',
      '          <div class="hi-field"><label for="hi-rxStart">医生开的药开始日期（选填）</label><input id="hi-rxStart" data-hi="rxStart" type="date"></div>',
      '          <div class="hi-field"><label for="hi-nextVisit">约定复诊 / 下次面诊日期（选填）</label><input id="hi-nextVisit" data-hi="nextVisit" type="date"></div>',
      '          <div class="hi-field hi-wide"><label for="hi-rxText">医生已开的处方 / 治疗方案原文（选填，不自动生成）</label><textarea id="hi-rxText" data-hi="rxText" rows="2" placeholder="照医生给的原方/医嘱抄录；本页不提供剂量建议，不调整处方"></textarea></div>',
      '        </div>',
      '      </div>',
      '      <div class="hi-card">',
      '        <div class="hi-card-title"><span>四、问诊补充 · 望 / 闻 / 切</span><small>问诊字段取自群《问诊单-模板.xlsx》和实际中医问诊的常见条目；已有体质测评答案不必重复</small></div>',
      '        <div class="hi-ask-list" id="hi-ask-list"></div>',
      '        <div class="hi-field hi-wide"><label for="hi-other">其他补充（选填）</label><textarea id="hi-other" data-hi="other" rows="2" placeholder="症状变化、睡眠/运动/饮酒等情况"></textarea></div>',
      '      </div>',
      '      <div class="hi-card hi-result-card">',
      '        <div class="hi-card-title"><span>五、按常用切点生成的提示（非诊断）</span><small id="hi-result-time"></small></div>',
      '        <div id="hi-findings" class="hi-findings" aria-live="polite"><div class="hi-empty">填写并保存后，这里会对已填的 BMI、腰围、血压、血糖、血脂、尿酸做提示。</div></div>',
      '        <div class="hi-mininote hi-safety"><b>边界：</b>这些只是按成人常用筛查切点做的数值提醒，不是疾病诊断，也不是个体治疗目标。单次读数可能受测量方法、药物、进食、急性疾病、妊娠等影响；已确诊者的血压/血糖/血脂/尿酸目标常要个体化。任何用药、停药、减量、加量和处方调整请咨询开方医生；如有胸痛、呼吸困难、意识改变、肢体无力等，请及时急诊。</div>',
      '      </div>',
      '      <div class="hi-ref">字段参考：群内《问诊单-模板.xlsx》＋《国家基本公共卫生服务规范（第三版）》健康体检表；数值提醒参考中国高血压防治指南（2024）、中国糖尿病防治指南（2024）、中国血脂管理指南（2023）、中国高尿酸血症与痛风诊疗指南（2019）及《成人肥胖食养指南（2024）》常用成人切点。本页不是任何指南的完整复制，具体以医生和原始报告为准。</div>',
      '    </div>',
      '    <div class="hi-footer">',
      '      <button type="button" class="hi-btn hi-btn-primary" id="hi-save" onclick="saveHealthIntake(event)">保存到当前档案</button>',
      '      <button type="button" class="hi-btn hi-btn-ghost" onclick="closeHealthIntake()">关闭</button>',
      '    </div>',
      '  </div>',
      '</div>'
    ].join('\n');
    document.body.appendChild(mount);

    var gen = $('hi-num-general'), met = $('hi-num-metabolic'), lip = $('hi-num-lipid');
    var gk = ['height', 'weight', 'waist', 'temp', 'hr'], mk = ['sbp', 'dbp', 'fpg', 'hba1c'], lk = ['tc', 'tg', 'ldl', 'hdl', 'ua'];
    var by = {}; NUM_FIELDS.forEach(function (f) { by[f.key] = f; });
    function nf(k) {
      var f = by[k];
      return '<div class="hi-field hi-num"><label for="hi-' + f.key + '">' + esc(f.label) + ' <span class="hi-unit">' + esc(f.unit) + '</span></label>' +
        '<input id="hi-' + f.key + '" data-hi="' + f.key + '" type="number" inputmode="decimal" autocomplete="off" ' +
        'step="' + f.step + '" min="' + f.min + '" max="' + f.max + '" placeholder="' + esc(f.ph) + '"></div>';
    }
    function renderFields(box, keys) { if (box) box.innerHTML = keys.map(nf).join(''); }
    renderFields(gen, gk); renderFields(met, mk); renderFields(lip, lk);

    var ch = $('hi-dx-checks'); if (ch) ch.innerHTML = DX_LIST.map(function (d) {
      return '<label class="hi-check"><input type="checkbox" data-hi-dx value="' + esc(d) + '"><span>' + esc(d) + '</span></label>';
    }).join('');
    var ms = $('hi-medStatus'); if (ms) ms.innerHTML += MED_STATUS.map(function (s) { return '<option value="' + esc(s) + '">' + esc(s) + '</option>'; }).join('');
    var ask = $('hi-ask-list'); if (ask) ask.innerHTML = ASK_FIELDS.map(function (f) {
      return '<div class="hi-field hi-ask"><label for="hi-' + f.key + '">' + esc(f.label) + '</label><textarea id="hi-' + f.key + '" data-hi="' + f.key + '" rows="' + f.rows + '" placeholder="' + esc(f.ph) + '"></textarea></div>';
    }).join('');

    var ov = $('health-intake-modal');
    ov.addEventListener('click', function (ev) { if (ev.target === ov) closeHealthIntake(); });
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && ov.classList.contains('open')) closeHealthIntake();
    });
  }

  function fillControls(rec) {
    rec = rec || {};
    var p = currentPerson();
    document.querySelectorAll('#health-intake-modal [data-hi]').forEach(function (el) {
      var k = el.getAttribute('data-hi'), x = rec[k];
      el.value = x == null ? '' : String(x);
    });
    var dxchs = document.querySelectorAll('#health-intake-modal [data-hi-dx]');
    dxchs.forEach(function (el) { el.checked = Array.isArray(rec.knownDx) && rec.knownDx.indexOf(el.value) >= 0; });
    if (!rec.date) { var d = $('hi-date'); if (d) d.value = today(); }
    var sx = $('hi-sex');
    if (sx && !sx.value && p && (p.gender === '男' || p.gender === '女')) sx.value = p.gender;
  }

  function collect() {
    var rec = {};
    TEXT_KEYS.forEach(function (k) { rec[k] = v('hi-' + k); });
    rec.knownDx = [];
    document.querySelectorAll('#health-intake-modal [data-hi-dx]:checked').forEach(function (el) { rec.knownDx.push(el.value); });
    rec.updatedAt = new Date().toISOString();
    return rec;
  }

  function validate(rec) {
    var errs = [];
    NUM_FIELDS.forEach(function (f) {
      var s = rec[f.key] == null ? '' : String(rec[f.key]).trim();
      if (!s) return;
      var x = Number(s);
      if (!isFinite(x) || x < f.min || x > f.max) errs.push(f.label + '应为 ' + f.min + '–' + f.max + ' ' + f.unit + ' 之间的数值');
    });
    if (rec.sbp && rec.dbp) {
      var sy = Number(rec.sbp), dy = Number(rec.dbp);
      if (isFinite(sy) && isFinite(dy) && dy >= sy) errs.push('舒张压（下压）应低于收缩压（上压），请核对是否填反');
    }
    return errs;
  }

  function add(out, level, title, text) { out.push({ level: level, title: title, text: text }); }

  function dxDisplay(rec) {
    rec = rec || {};
    var dx = Array.isArray(rec.knownDx) ? rec.knownDx.filter(function (x) { return DX_LIST.indexOf(x) >= 0; }) : [];
    var named = dx.filter(function (x) { return x !== '其他'; });
    var extra = String(rec.dxOther || '').trim();
    if (dx.indexOf('其他') >= 0 || extra) named.push('其他' + (extra ? '（' + extra + '）' : ''));
    return named;
  }

  function buildFindings(rec) {
    rec = rec || {};
    var out = [], dx = dxDisplay(rec);
    var h = nv(rec, 'height'), w = nv(rec, 'weight'), waist = nv(rec, 'waist'), sex = rec.sex || '';
    var sbp = nv(rec, 'sbp'), dbp = nv(rec, 'dbp'), fpg = nv(rec, 'fpg'), a1c = nv(rec, 'hba1c');
    var tc = nv(rec, 'tc'), tg = nv(rec, 'tg'), ldl = nv(rec, 'ldl'), hdl = nv(rec, 'hdl'), ua = nv(rec, 'ua');

    if (dx.length) add(out, 'info', '已确诊记录（由医生诊断）', '已记录：' + dx.join('、') + '。这是既往诊断，不代表当前控制情况；诊疗目标、复查时间和用药以接诊医生方案为准。');

    if (h && w) {
      var bmi = w / Math.pow(h / 100, 2), btxt = 'BMI ' + fmt(bmi) + ' kg/m²，';
      if (bmi < 18.5) add(out, 'warn', '体重 / BMI', btxt + '低于中国成人常用参考范围（18.5–23.9），提示体重偏低，请医生评估营养或基础疾病。');
      else if (bmi < 24) add(out, 'ok', '体重 / BMI', btxt + '在中国成人参考范围（18.5–23.9）内。');
      else if (bmi < 28) add(out, 'warn', '体重 / BMI', btxt + '达到中国成人超重范围（24–＜28），建议做体重管理并评估代谢风险。');
      else add(out, 'warn', '体重 / BMI', btxt + '达到中国成人肥胖范围（≥28），建议到医生/营养门诊做综合评估。');
    }

    if (waist) {
      if (sex === '男') {
        if (waist >= 90) add(out, 'warn', '腰围', '男性腰围 ' + fmt(waist) + ' cm，达到中国成人中心型肥胖切点（≥90 cm）；代谢风险需要一并评估。');
        else if (waist >= 85) add(out, 'warn', '腰围', '男性腰围 ' + fmt(waist) + ' cm，处于中心型肥胖前期（85–＜90 cm）。');
        else add(out, 'ok', '腰围', '男性腰围 ' + fmt(waist) + ' cm，低于前期切点（85 cm）。');
      } else if (sex === '女') {
        if (waist >= 85) add(out, 'warn', '腰围', '女性腰围 ' + fmt(waist) + ' cm，达到中国成人中心型肥胖切点（≥85 cm）；代谢风险需要一并评估。');
        else if (waist >= 80) add(out, 'warn', '腰围', '女性腰围 ' + fmt(waist) + ' cm，处于中心型肥胖前期（80–＜85 cm）。');
        else add(out, 'ok', '腰围', '女性腰围 ' + fmt(waist) + ' cm，低于前期切点（80 cm）。');
      } else add(out, 'info', '腰围', '已记录腰围 ' + fmt(waist) + ' cm；腰围切点因性别而异，填写性别后才能给出对应提示。');
    }

    if (sbp != null || dbp != null) {
      var bp = (sbp != null ? fmt(sbp) : '—') + '/' + (dbp != null ? fmt(dbp) : '—') + ' mmHg';
      if ((sbp != null && sbp >= 180) || (dbp != null && dbp >= 120)) add(out, 'warn', '血压', bp + ' 明显升高，请尽快联系医生；如伴胸痛、呼吸困难、意识改变、肢体无力等请立即急诊。不要自行加减降压药。');
      else if ((sbp != null && sbp >= 140) || (dbp != null && dbp >= 90)) add(out, 'warn', '血压', bp + ' 达到成人诊室血压的常用高血压诊断切点（≥140/90）。单次测量不能确诊，需规范测量、非同日复测或动态监测，由医生确认。');
      else if ((sbp != null && sbp >= 120) || (dbp != null && dbp >= 80)) add(out, 'warn', '血压', bp + ' 高于理想范围但未达 140/90；属于需要关注的正常高值范围，建议规范复测和医生评估，已确诊者按医生方案。');
      else if ((sbp != null && sbp < 90) || (dbp != null && dbp < 60)) add(out, 'warn', '血压', bp + ' 偏低；如伴头晕、乏力、晕厥或正在服降压药，请咨询医生。');
      else add(out, 'ok', '血压', bp + ' 在一般成人理想参考范围内（未用降压药、规范测量的情况下）；已确诊或服药者以医生设定目标为准。');
    }

    if (fpg != null) {
      if (fpg >= 7.0) add(out, 'warn', '空腹血糖', '空腹血糖 ' + fmt(fpg, 2) + ' mmol/L，达到糖尿病血糖诊断阈值之一（≥7.0）。单次读数不等于确诊，需在规范条件下复查或结合 OGTT / HbA1c，由医生判断；若已有糖尿病，请按医生方案复查。');
      else if (fpg >= 6.1) add(out, 'warn', '空腹血糖', '空腹血糖 ' + fmt(fpg, 2) + ' mmol/L，处于空腹血糖受损/糖尿病前期筛查范围（6.1–＜7.0）。建议复测，并由医生评估是否做糖耐量试验。');
      else if (fpg < 3.9) add(out, 'warn', '空腹血糖', '空腹血糖 ' + fmt(fpg, 2) + ' mmol/L 偏低；反复低血糖或正在用降糖药，请及时和医生沟通。');
      else add(out, 'ok', '空腹血糖', '空腹血糖 ' + fmt(fpg, 2) + ' mmol/L 在一般成人参考范围内（3.9–＜6.1）。');
    }
    if (a1c != null) {
      if (a1c >= 6.5) add(out, 'warn', '糖化血红蛋白 HbA1c', 'HbA1c ' + fmt(a1c) + '%，达到糖尿病诊断阈值之一（≥6.5%）。需医生结合复查确认；贫血、妊娠等情况会影响结果，已有糖尿病者按医生目标管理。');
      else if (a1c >= 5.7) add(out, 'warn', '糖化血红蛋白 HbA1c', 'HbA1c ' + fmt(a1c) + '%，高于一般参考范围（5.7–＜6.5% 为需关注的糖尿病前期筛查范围）。建议医生评估并决定是否做 OGTT。');
      else add(out, 'ok', '糖化血红蛋白 HbA1c', 'HbA1c ' + fmt(a1c) + '% 在一般参考范围内（＜5.7%）。');
    }

    if (tc != null || tg != null || ldl != null || hdl != null) {
      var lp = [], lv = 'ok';
      if (tc != null) {
        if (tc >= 5.2) { lp.push('总胆固醇 ' + fmt(tc, 2) + ' mmol/L，高于一般合适水平（＜5.2）'); lv = 'warn'; }
        else lp.push('总胆固醇 ' + fmt(tc, 2) + ' mmol/L 在一般合适水平（＜5.2）');
      }
      if (tg != null) {
        if (tg >= 5.6) { lp.push('甘油三酯 ' + fmt(tg, 2) + ' mmol/L 明显升高（重度高甘油三酯血症范围），有胰腺炎风险，请尽快就医，不要自行用药'); lv = 'warn'; }
        else if (tg >= 1.7) { lp.push('甘油三酯 ' + fmt(tg, 2) + ' mmol/L，高于一般合适水平（＜1.7）'); lv = 'warn'; }
        else lp.push('甘油三酯 ' + fmt(tg, 2) + ' mmol/L 在一般合适水平（＜1.7）');
      }
      if (ldl != null) {
        if (ldl >= 4.1) { lp.push('低密度脂蛋白 LDL-C ' + fmt(ldl, 2) + ' mmol/L 明显升高（≥4.1），请医生评估'); lv = 'warn'; }
        else if (ldl >= 3.4) { lp.push('低密度脂蛋白 LDL-C ' + fmt(ldl, 2) + ' mmol/L 高于一般低危参考（＜3.4）；如有糖尿病、高血压、吸烟或已患心脑血管病，医生设定的目标通常更低'); lv = 'warn'; }
        else lp.push('低密度脂蛋白 LDL-C ' + fmt(ldl, 2) + ' mmol/L 在一般参考范围内（目标需根据个人心血管风险由医生设定）');
      }
      if (hdl != null) {
        if (hdl < 1.0) { lp.push('高密度脂蛋白 HDL-C ' + fmt(hdl, 2) + ' mmol/L 偏低（＜1.0）'); lv = 'warn'; }
        else lp.push('高密度脂蛋白 HDL-C ' + fmt(hdl, 2) + ' mmol/L 未低于常用低值切点 1.0');
      }
      add(out, lv, '血脂', lp.join('；') + '。不同风险分层者的控制目标不同，不能仅凭一次化验自行用药或停药。');
    }

    if (ua != null) {
      if (ua >= 420) add(out, 'warn', '血尿酸', '血尿酸 ' + fmt(ua) + ' μmol/L，超过常用高尿酸血症诊断切点 420（一般要求非同日两次空腹血尿酸均超过 420 并由医生评估）。如已有痛风/正在降尿酸治疗，目标与复查按医生安排，不要自行停药或调量。');
      else add(out, 'ok', '血尿酸', '血尿酸 ' + fmt(ua) + ' μmol/L 未超过 420 的常用切点；仍应结合化验单参考范围和痛风病史，女性参考上限可能不同，请医生解读。');
    }

    if (rec.medStatus || rec.meds || rec.rxText) {
      var mt = rec.medStatus ? ('目前服药状态：' + rec.medStatus + '。') : '';
      add(out, 'info', '用药记录', mt + '已保存你填写的药物/处方原文；本页不会计算或建议剂量、停药、换药。处方调整请咨询开方医生。');
    }
    return out;
  }

  function allFindings(rec) {
    if (!rec) return [];
    return buildFindings(rec);
  }

  function renderFindings() {
    var box = $('hi-findings'); if (!box) return;
    var p = currentPerson(); var rec = p && p.healthIntake;
    var tm = $('hi-result-time');
    if (!rec || !rec.updatedAt) {
      if (tm) tm.textContent = '';
      box.innerHTML = '<div class="hi-empty">填写并保存后，这里会对已填的 BMI、腰围、血压、血糖、血脂、尿酸做提示。</div>';
      return;
    }
    if (tm) tm.textContent = '记录于 ' + (rec.date || '未填日期');
    var fs = buildFindings(rec);
    if (!fs.length) {
      box.innerHTML = '<div class="hi-empty">已保存记录，但还没有可生成提示的体检数值；问诊文字仍可在上方查看。</div>';
      return;
    }
    box.innerHTML = fs.map(function (f) {
      return '<div class="hi-finding hi-level-' + f.level + '"><div class="hi-finding-title">' + esc(f.title) + '<span>' + (f.level === 'warn' ? '需关注 / 复核' : (f.level === 'ok' ? '一般参考范围' : '记录')) + '</span></div><p>' + esc(f.text) + '</p></div>';
    }).join('');
  }

  function renderReportBlock() {
    var box = $('health-intake-report'); if (!box) return;
    var p = currentPerson(); var rec = p && p.healthIntake;
    if (!rec || !rec.updatedAt) {
      box.innerHTML = '<div class="hi-report-card"><div class="hi-report-top"><b>🩺 体检指标与问诊补充</b><button type="button" class="hi-rbtn" onclick="openHealthIntake()">填写 / 查看 →</button></div><p class="hi-rnote">还没有填写。可在当前档案里补充现代体检化验、已确诊慢病/用药和问诊信息；不会改动上面的体质分数。</p></div>';
      return;
    }
    var fs = buildFindings(rec), warn = fs.filter(function (f) { return f.level === 'warn'; });
    var tags = [];
    var dxs = dxDisplay(rec);
    if (dxs.length) tags.push('已确诊：' + dxs.join('、'));
    if (rec.medStatus) tags.push(rec.medStatus);
    if (rec.date) tags.push('记录日期 ' + rec.date);
    var list = warn.length ? warn.slice(0, 4).map(function (f) { return '<li><b>' + esc(f.title) + '：</b>' + esc(f.text) + '</li>'; }).join('') : '<li>所填指标未触发本页的常用筛查切点；这不等于没有疾病，仍以医生评估和原始报告为准。</li>';
    box.innerHTML = '<div class="hi-report-card"><div class="hi-report-top"><b>🩺 体检指标与问诊补充</b><button type="button" class="hi-rbtn" onclick="openHealthIntake()">查看 / 编辑 →</button></div>' +
      (tags.length ? '<div class="hi-report-tags">' + tags.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div>' : '') +
      '<ul class="hi-report-list">' + list + '</ul>' +
      (warn.length > 4 ? '<div class="hi-rnote">另有 ' + (warn.length - 4) + ' 项提示，点“查看 / 编辑”看全部。</div>' : '') +
      '<div class="hi-rnote">这些是与体质问卷并列的体检/问诊记录，<b>不是诊断，也不改动上面的九种体质判定</b>；具体诊疗请带原始报告咨询医生。</div></div>';
  }

  function openHealthIntake() {
    build();
    var p = currentPerson();
    var rec = p && p.healthIntake ? p.healthIntake : {};
    fillControls(rec);
    var person = $('hi-person');
    if (person) person.textContent = p ? ('当前档案：' + p.name + ' · 本机浏览器保存') : '⚠ 还没有选择当前档案；请先到「档案」新建或选择一个人。';
    var save = $('hi-save'); if (save) save.disabled = !p;
    var msg = $('hi-save-msg'); if (msg) msg.textContent = '';
    var ov = $('health-intake-modal'); if (!ov) return;
    ov.classList.add('open'); document.body.classList.add('hi-modal-open');
    renderFindings();
    var body = $('hi-body'); if (body) body.scrollTop = 0;
    var first = $('hi-close'); if (first) { try { first.focus({ preventScroll: true }); } catch (e) {} }
  }

  function closeHealthIntake() {
    var ov = $('health-intake-modal'); if (ov) ov.classList.remove('open');
    document.body.classList.remove('hi-modal-open');
    var btn = $('btn-health-intake'); if (btn) { try { btn.focus({ preventScroll: true }); } catch (e) {} }
  }

  function saveHealthIntake(ev) {
    if (ev && ev.preventDefault) ev.preventDefault();
    var p = currentPerson();
    var msg = $('hi-save-msg');
    if (!p) { if (msg) { msg.textContent = '还没有当前档案，请先到「📋 档案」新建或选择一个人。'; msg.className = 'hi-save-msg bad'; } return false; }
    var rec = collect(), errs = validate(rec);
    if (errs.length) {
      if (msg) { msg.textContent = '请先修正：' + errs.join('；'); msg.className = 'hi-save-msg bad'; }
      return false;
    }
    p.healthIntake = rec;
    var saved = global.ARCH.save(p);
    if (!saved) { if (msg) { msg.textContent = '保存失败：本机浏览器存储可能已满或被禁用。'; msg.className = 'hi-save-msg bad'; } return false; }
    if (msg) { msg.textContent = '✓ 已保存到当前档案「' + p.name + '」的本机浏览器；不会上传。'; msg.className = 'hi-save-msg good'; }
    renderFindings(); renderReportBlock();
    return false;
  }

  function init() {
    if (!$('p0') || !$('btn-health-intake')) return;
    build();
    var rep = $('health-intake-report');
    if (rep && !rep.getAttribute('data-hi-report-hook')) rep.setAttribute('data-hi-report-hook', '1');
    renderReportBlock();
    try {
      if (global.ARCH && global.ARCH.current) fillControls(currentPerson() && currentPerson().healthIntake || {});
    } catch (e) {}
  }

  global.openHealthIntake = openHealthIntake;
  global.closeHealthIntake = closeHealthIntake;
  global.saveHealthIntake = saveHealthIntake;
  global.renderHealthIntakeReport = renderReportBlock;
  global.buildHealthIntakeFindings = buildFindings;
  global.__hiGetFindings = function () { var p = currentPerson(); return allFindings(p && p.healthIntake); };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
  window.addEventListener('arch:current-changed', function () {
    var ov = $('health-intake-modal');
    if (ov && ov.classList.contains('open')) openHealthIntake();
    renderReportBlock();
  });
})(window);
