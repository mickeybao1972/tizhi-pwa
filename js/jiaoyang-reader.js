/* 教养篇 · 典籍阅读器（左原文 / 右现代文）
 * 数据文件放在 jiaoyang/books/：
 *   - daxue/zhongyong/lunyu/mengzi/daodejing/zhuangzi-inner.json：全文对照
 *   - xinjing/jingang/tanjing/dizang/lengyan.json：原文 + 白话意译/章节导读
 *   - guided.json：五经选段、圣经选段、政治人物与延伸书单
 */
(function (global) {
  'use strict';

  var BOOKS = {
    daxue: { file: 'daxue.json', badge: '全文对照' },
    zhongyong: { file: 'zhongyong.json', badge: '全文对照' },
    lunyu: { file: 'lunyu.json', badge: '全文对照' },
    mengzi: { file: 'mengzi.json', badge: '全文对照' },
    daodejing: { file: 'daodejing.json', badge: '全文对照' },
    'zhuangzi-inner': { file: 'zhuangzi-inner.json', badge: '全文对照' },
    xinjing: { file: 'xinjing.json', badge: '全文对照' },
    jingang: { file: 'jingang.json', badge: '原文+导读' },
    tanjing: { file: 'tanjing.json', badge: '原文+导读' },
    dizang: { file: 'dizang.json', badge: '原文+导读' },
    lengyan: { file: 'lengyan.json', badge: '原文+导读' },
    shijing: { file: 'guided.json', guided: 'shijing', badge: '精选对照' },
    shangshu: { file: 'guided.json', guided: 'shangshu', badge: '精选对照' },
    liji: { file: 'guided.json', guided: 'liji', badge: '精选对照' },
    zhouyi: { file: 'zhouyi-full.json', badge: '全本原典' },
    chunqiu: { file: 'guided.json', guided: 'chunqiu', badge: '精选对照' },
    'bible-law': { file: 'guided.json', guided: 'bible-law', badge: '精选对照' },
    'bible-wisdom': { file: 'guided.json', guided: 'bible-wisdom', badge: '精选对照' },
    'bible-gospel': { file: 'guided.json', guided: 'bible-gospel', badge: '精选对照' },
    'bible-church': { file: 'guided.json', guided: 'bible-church', badge: '精选对照' },
    zhenguan: { file: 'guided.json', guided: 'zhenguan', badge: '精选对照' },
    'difan-zizhi': { file: 'guided.json', guided: 'difan-zizhi', badge: '精选对照' },
    'guanzi-hanfeizi': { file: 'guided.json', guided: 'guanzi-hanfeizi', badge: '精选对照' },
    'zuozhi-xuezhi': { file: 'guided.json', guided: 'zuozhi-xuezhi', badge: '精选对照' },
    zengjiashu: { file: 'guided.json', guided: 'zengjiashu', badge: '精选对照' },
    'haiguo-shengshi': { file: 'guided.json', guided: 'haiguo-shengshi', badge: '精选对照' },
    caocao: { file: 'guided.json', guided: 'caocao', badge: '诗文选读' },
    mao: { file: 'guided.json', guided: 'mao', badge: '诗文选读' },
    sushi: { file: 'guided.json', guided: 'sushi', badge: '诗文选读' },
    'mao-shijianlun': { file: 'mao-shijianlun.json', badge: '全文' },
    'mao-maodunlun': { file: 'mao-maodunlun.json', badge: '全文' },
    'mao-lunchijiuzhan': { file: 'mao-lunchijiuzhan.json', badge: '全文' },
    'mao-weirenmin': { file: 'mao-weirenmin.json', badge: '全文' },
    'mao-baishien': { file: 'mao-baishien.json', badge: '全文' },
    'mao-yugong': { file: 'mao-yugong.json', badge: '全文' },
    'mao-qinyuanchun': { file: 'mao-qinyuanchun.json', badge: '全文' },
    'mao-poems': { file: 'mao-poems.json', badge: '诗词编年' },
    'wang-yangming': { file: 'wang-yangming.json', badge: '选读对照' },
    'wu-yinfu': { file: 'wu-yinfu-full.json', badge: '全本原典' },
    'wu-huangting': { file: 'wu-huangting-full.json', badge: '全本原典' },
    'wu-cantongqi': { file: 'wu-cantongqi-full.json', badge: '全本原典' },
    'wu-wuzhen': { file: 'wu-wuzhen-full.json', badge: '全本原典' },
    'wu-huangdi-neijing': { file: 'wu-huangdi-neijing-full.json', badge: '全本原典' },
    'wu-nanjing': { file: 'wu-nanjing-full.json', badge: '全本原典' },
    'wu-shanghan': { file: 'wu-shanghan-full.json', badge: '全本原典' },
    'wu-jingui': { file: 'wu-jingui-full.json', badge: '全本原典' },
    'wu-shennong': { file: 'wu-shennong-full.json', badge: '全本原典' },
    'wu-huangdi-neijing-guide': { file: 'wu-huangdi-neijing.json', badge: '白话选读' },
    'wu-nanjing-guide': { file: 'wu-nanjing.json', badge: '白话选读' },
    'wu-shanghan-guide': { file: 'wu-shanghan.json', badge: '白话选读' },
    'wu-jingui-guide': { file: 'wu-jingui.json', badge: '白话选读' },
    'wu-shennong-guide': { file: 'wu-shennong.json', badge: '白话选读' },
    'wu-yuanhai': { file: 'wu-yuanhai-full.json', badge: '全本原典' },
    'wu-sanming': { file: 'wu-sanming-full.json', badge: '全本原典' },
    'wu-ditian': { file: 'wu-ditian-full.json', badge: '全本原典' },
    'wu-qiongtong': { file: 'wu-qiongtong-full.json', badge: '全本原典' },
    'wu-ziwei': { file: 'wu-ziwei-full.json', badge: '全本原典' },
    'wu-mayix': { file: 'wu-mayix-full.json', badge: '参读全本' },
    'wu-liuzhuang': { file: 'wu-liuzhuang-full.json', badge: '全本原典' },
    'wu-bingjian': { file: 'wu-bingjian-full.json', badge: '全文对照' },
    'wu-zangshu': { file: 'wu-zangshu-full.json', badge: '全本原典' },
    'wu-qingnang': { file: 'wu-qingnang-full.json', badge: '全本原典' },
    'wu-meihua': { file: 'wu-meihua-full.json', badge: '全本原典' },
    'wu-zengshan': { file: 'wu-zengshan-full.json', badge: '全本原典' },
    'wu-qimen': { file: 'wu-qimen-full.json', badge: '全本原典' },
    'wu-liuren': { file: 'wu-liuren-full.json', badge: '全本原典' },
    'wu-jinsuoyuguan': { file: 'wu-jinsuoyuguan.json', badge: '全本原典' },
    'wu-zoumayinyang': { file: 'wu-zoumayinyang-full.json', badge: '全文' },
    'zhouyi-guide': { file: 'guided.json', guided: 'zhouyi', badge: '白话选读' },
    'wu-yinfu-guide': { file: 'wu-yinfu.json', badge: '白话对照' },
    'wu-ziwei-guide': { file: 'wu-ziwei.json', badge: '白话选读' },
    'wu-zoumayinyang-guide': { file: 'wu-zoumayinyang.json', badge: '歌诀选读' }
  };

  // 按页面卡片中出现的关键词匹配 → 内部 id
  var CARD_KEYS = [
    ['大学', 'daxue'], ['论语', 'lunyu'], ['孟子', 'mengzi'], ['中庸', 'zhongyong'],
    ['诗经', 'shijing'], ['尚书', 'shangshu'], ['礼记', 'liji'], ['周易', 'zhouyi'], ['春秋', 'chunqiu'],
    ['心经', 'xinjing'], ['金刚经', 'jingang'], ['地藏经', 'dizang'], ['楞严经', 'lengyan'], ['六祖坛经', 'tanjing'],
    ['创世记', 'bible-law'], ['诗篇', 'bible-wisdom'], ['四福音', 'bible-gospel'], ['使徒行传', 'bible-church'],
    ['贞观政要', 'zhenguan'], ['帝范', 'difan-zizhi'], ['管子', 'guanzi-hanfeizi'], ['佐治药言', 'zuozhi-xuezhi'],
    ['曾国藩家书', 'zengjiashu'], ['海国图志', 'haiguo-shengshi']
  ];
  var PERSON_KEYS = [
    ['曹操', 'caocao'], ['毛泽东', 'mao-poems'], ['王阳明', 'wang-yangming'], ['曾国藩', 'zengjiashu'], ['苏轼', 'sushi']
  ];
  var WUSHU_KEYS = [
    ['黄帝阴符经', 'wu-yinfu'], ['黄庭经', 'wu-huangting'], ['周易参同契', 'wu-cantongqi'], ['悟真篇', 'wu-wuzhen'],
    ['黄帝内经', 'wu-huangdi-neijing'], ['难经', 'wu-nanjing'], ['伤寒论', 'wu-shanghan'], ['金匮要略', 'wu-jingui'], ['神农本草经', 'wu-shennong'],
    ['渊海子平', 'wu-yuanhai'], ['三命通会', 'wu-sanming'], ['滴天髓', 'wu-ditian'], ['穷通宝鉴', 'wu-qiongtong'], ['紫微斗数全书', 'wu-ziwei'],
    ['麻衣神相', 'wu-mayix'], ['柳庄相法', 'wu-liuzhuang'], ['冰鉴', 'wu-bingjian'], ['葬书', 'wu-zangshu'], ['青囊经', 'wu-qingnang'],
    ['金锁玉关', 'wu-jinsuoyuguan'], ['走马阴阳', 'wu-zoumayinyang'],
    ['周易', 'zhouyi'], ['梅花易数', 'wu-meihua'], ['增删卜易', 'wu-zengshan'], ['奇门遁甲', 'wu-qimen'], ['大六壬', 'wu-liuren']
  ];

  var guidedCache = null;
  var bookCache = {};
  var currentId = null;
  var currentDoc = null;
  var lastFocused = null;
  var overflowBefore = '';

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];
    });
  }
  function isOpen() { var el = $('jy-reader'); return !!(el && el.classList.contains('open')); }

  function fetchJson(url) {
    return fetch(url).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status + ' · ' + url);
      return r.json();
    });
  }

  function loadBook(id) {
    var meta = BOOKS[id];
    if (!meta) return Promise.reject(new Error('未知书目：' + id));
    if (bookCache[id]) return Promise.resolve(bookCache[id]);
    if (meta.guided) {
      var p = guidedCache ? Promise.resolve(guidedCache) : fetchJson('jiaoyang/books/guided.json').then(function (g) { guidedCache = g; return g; });
      return p.then(function (g) {
        if (!g[meta.guided]) throw new Error('缺少导读：' + meta.guided);
        bookCache[id] = g[meta.guided];
        return bookCache[id];
      });
    }
    return fetchJson('jiaoyang/books/' + meta.file).then(function (d) { bookCache[id] = d; return d; });
  }

  function setLoading(id) {
    var meta = BOOKS[id] || {};
    $('jy-reader-title').textContent = meta.title || '正在载入…';
    $('jy-reader-sub').textContent = '';
    $('jy-reader-chapter').innerHTML = '';
    $('jy-reader-kind').textContent = '';
    $('jy-reader-intro').innerHTML = '正在载入经典全文…';
    $('jy-reader-content').innerHTML = '<div class="jy-reader-loading">正在打开书卷…</div>';
    $('jy-reader-source').innerHTML = '';
    $('jy-reader-progress').textContent = '';
  }

  function renderBook(doc) {
    $('jy-reader-title').textContent = doc.title || '';
    $('jy-reader-sub').textContent = (doc.sub || '') + (doc.author ? ' · ' + doc.author : '');
    var rel = doc.related || [], relHtml = '';
    for (var ri = 0; ri < rel.length; ri++) {
      relHtml += ' <button type="button" class="jy-related-link" data-jy-open="' + esc(rel[ri].id) + '">' + esc(rel[ri].label) + '</button>';
    }
    $('jy-reader-intro').innerHTML = '<b>导读：</b>' + esc(doc.intro || '') + relHtml;
    var kind = doc.kind || 'parallel';
    var single = kind === 'text' || kind === 'notes' || kind === 'poems';
    $('jy-reader-kind').textContent = doc.kindLabel || (kind === 'text' ? '全文' : (kind === 'notes' ? '导读笔记' : (kind === 'guide' ? '原文 + 章节导读' : '原文 ⇄ 白话对照')));
    var colheads = document.querySelector('.jy-reader-colheads');
    if (colheads) colheads.style.display = single ? 'none' : '';
    var sel = $('jy-reader-chapter');
    var chs = doc.chapters || [];
    sel.innerHTML = '';
    for (var i = 0; i < chs.length; i++) {
      var o = document.createElement('option');
      o.value = String(i);
      o.textContent = (i + 1) + '. ' + (chs[i].title || ('第 ' + (i + 1) + ' 章'));
      sel.appendChild(o);
    }
    var sourceText = doc.source || '';
    $('jy-reader-source').innerHTML = sourceText ? '<b>来源与说明：</b>' + esc(sourceText) : '';
    renderChapter(0);
  }

  function renderChapter(index) {
    var doc = currentDoc;
    if (!doc) return;
    var chs = doc.chapters || [];
    if (index < 0 || index >= chs.length) return;
    var ch = chs[index];
    var paras = ch.paragraphs || [];
    $('jy-reader-chapter').value = String(index);
    $('jy-reader-progress').textContent = doc.kind === 'poems'
      ? '共 ' + chs.length + ' 段 · 第 ' + (index + 1) + ' 段'
      : '共 ' + chs.length + ' 章 · 第 ' + (index + 1) + ' 章';
    if (doc.kind === 'poems') { renderPoemPeriod(doc, index); return; }
    if (doc.kind === 'text' || doc.kind === 'notes') {
      var full = '';
      for (var fi = 0; fi < paras.length; fi++) {
        var ft = typeof paras[fi] === 'string' ? paras[fi] : (paras[fi].original || '');
        if (ft) full += '<p>' + esc(ft) + '</p>';
      }
      $('jy-reader-content').innerHTML = '<div class="jy-reader-fulltext">' + full + '</div>';
      var fscroll = $('jy-reader-scroll');
      if (fscroll) fscroll.scrollTop = 0;
      return;
    }
    var isGuide = doc.kind === 'guide' || (ch.summary && !!(ch.paragraphs && ch.paragraphs.length));
    var modHead = $('jy-reader-modhead');
    if (modHead) modHead.textContent = isGuide ? '现代文 · 章节导读' : '现代文 · 白话解释';
    var html = '';
    if (isGuide) {
      var left = '';
      for (var i = 0; i < paras.length; i++) {
        var txt = typeof paras[i] === 'string' ? paras[i] : (paras[i].original || '');
        if (txt) left += '<p>' + esc(txt) + '</p>';
      }
      html += '<div class="jy-reader-guide-row">'
        + '<div class="jy-pj-orig jy-reader-orig-full">' + left + '</div>'
        + '<aside class="jy-pj-mod jy-reader-guide-side"><div class="jy-guide-tag">本章导读</div><p>'
        + esc(ch.summary || '（本章暂无导读）') + '</p><div class="jy-guide-note">导读是本站的白话大意，不是逐句译文；请以原文为准。</div></aside>'
        + '</div>';
    } else {
      for (var j = 0; j < paras.length; j++) {
        var p = paras[j];
        var orig = typeof p === 'string' ? p : (p.original || '');
        var trans = typeof p === 'string' ? '' : (p.translation || '');
        html += '<div class="jy-reader-pair">'
          + '<div class="jy-pj-orig">' + esc(orig) + '</div>'
          + '<div class="jy-pj-mod">' + (trans ? esc(trans) : '<span class="jy-note-empty">（原文对照；此段暂无白话）</span>') + '</div>'
          + '</div>';
      }
    }
    $('jy-reader-content').innerHTML = html;
    var scroll = $('jy-reader-scroll');
    if (scroll) scroll.scrollTop = 0;
  }

  function renderPoemPeriod(doc, index) {
    var ch = doc.chapters[index];
    var html = '';
    var rail = '<div class="jy-poem-rail" aria-label="诗词编年段落">';
    for (var i = 0; i < doc.chapters.length; i++) {
      var cc = doc.chapters[i];
      var short = String(cc.title || '').split(' · ')[0].replace(/^\s+|\s+$/g, '');
      rail += '<button type="button" class="jy-poem-stop' + (i === index ? ' active' : '')
        + '" onclick="jyReaderSelect(' + i + ')" title="' + esc(cc.title) + '">' + esc(short) + '</button>';
    }
    rail += '</div>';
    html += rail;
    html += '<div class="jy-poem-period-head"><div class="jy-poem-kicker">诗词编年 · 第 ' + (index + 1) + ' 段</div>'
      + '<h3>' + esc(ch.title || '') + '</h3>'
      + '<span class="jy-poem-period-years">' + esc(ch.years || '') + '</span>'
      + '<p class="jy-poem-period-summary">' + esc(ch.summary || '') + '</p></div>';
    var poems = ch.poems || [];
    for (var pi = 0; pi < poems.length; pi++) {
      var p = poems[pi];
      var lines = String(p.text || '').split('\n');
      var body = '';
      for (var li = 0; li < lines.length; li++) body += '<div>' + esc(lines[li] || ' ') + '</div>';
      html += '<article class="jy-poem-card">'
        + '<div class="jy-poem-date">' + esc(p.date || '') + '</div>'
        + '<h4 class="jy-poem-title">' + esc(p.title || '') + '</h4>'
        + '<div class="jy-poem-text">' + body + '</div>'
        + (p.note ? '<p class="jy-poem-note"><b>背景</b> ' + esc(p.note) + '</p>' : '')
        + '</article>';
    }
    html += '<div class="jy-poem-nav">';
    if (index > 0) html += '<button type="button" onclick="jyReaderSelect(' + (index - 1) + ')">← 上一段</button>';
    if (index < doc.chapters.length - 1) html += '<button type="button" onclick="jyReaderSelect(' + (index + 1) + ')">下一段 →</button>';
    html += '</div>';
    $('jy-reader-content').innerHTML = html;
    var scroll = $('jy-reader-scroll');
    if (scroll) scroll.scrollTop = 0;
  }

  function openJyReader(id) {
    if (!BOOKS[id]) return;
    currentId = id;
    currentDoc = null;
    lastFocused = document.activeElement;
    var el = $('jy-reader');
    if (!el) return;
    overflowBefore = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    el.classList.add('open');
    el.setAttribute('aria-hidden', 'false');
    setLoading(id);
    loadBook(id).then(function (doc) {
      if (currentId !== id) return;
      currentDoc = doc;
      renderBook(doc);
      var closeBtn = el.querySelector('.jy-reader-close');
      if (closeBtn) closeBtn.focus();
    }).catch(function (err) {
      $('jy-reader-title').textContent = '打开失败';
      $('jy-reader-content').innerHTML = '<div class="jy-reader-loading">典籍载入失败：' + esc(err && err.message ? err.message : err) + '<br>请确认本地服务在运行，或按 Ctrl+Shift+R 再试。</div>';
    });
  }

  function closeJyReader() {
    var el = $('jy-reader');
    if (!el) return;
    el.classList.remove('open');
    el.setAttribute('aria-hidden', 'true');
    document.documentElement.style.overflow = overflowBefore || '';
    currentId = null;
    currentDoc = null;
    if (lastFocused && lastFocused.focus) { try { lastFocused.focus(); } catch (e) {} }
  }

  // 把书名/人物名本身变成阅读入口，不再额外放“阅读”按钮
  function makeTitleClickable(titleEl, id) {
    if (!titleEl || titleEl.getAttribute('data-jy-open')) return;
    titleEl.setAttribute('data-jy-open', id);
    titleEl.setAttribute('role', 'button');
    titleEl.setAttribute('tabindex', '0');
    titleEl.classList.add('jy-title-link');
    titleEl.title = '点击阅读 · ' + (BOOKS[id].badge || '打开阅读');
  }

  function bindCards() {
    var root = $('p-jiaoyang');
    if (!root) return;
    var books = root.querySelectorAll('.jy-book');
    for (var i = 0; i < books.length; i++) {
      var nameEl = books[i].querySelector('.jy-book-name');
      if (!nameEl) continue;
      var txt = nameEl.textContent || '';
      for (var k = 0; k < CARD_KEYS.length; k++) {
        if (txt.indexOf(CARD_KEYS[k][0]) >= 0) { makeTitleClickable(nameEl, CARD_KEYS[k][1]); break; }
      }
    }
    var people = root.querySelectorAll('.jy-person');
    for (var j = 0; j < people.length; j++) {
      var nm = people[j].querySelector('.jy-person-name');
      if (!nm) continue;
      var pt = nm.textContent || '';
      for (var q = 0; q < PERSON_KEYS.length; q++) {
        if (pt.indexOf(PERSON_KEYS[q][0]) >= 0) { makeTitleClickable(nm, PERSON_KEYS[q][1]); break; }
      }
    }
    // 山医命相卜：把 .jy-five-item 里的《书名》变成阅读入口
    var wu = root.querySelectorAll('.jy-five-item');
    for (var wi = 0; wi < wu.length; wi++) {
      if (wu[wi].getAttribute('data-jy-wushu') === '1') continue;
      var wh = wu[wi].innerHTML;
      for (var wk = 0; wk < WUSHU_KEYS.length; wk++) {
        var wname = WUSHU_KEYS[wk][0], wid = WUSHU_KEYS[wk][1], wtok = '《' + wname + '》';
        if (wh.indexOf(wtok) >= 0) {
          wh = wh.replace(wtok, '<span class="jy-title-link jy-wushu-link" data-jy-open="' + wid + '" role="button" tabindex="0" title="点击阅读">' + wtok + '</span>');
        }
      }
      wu[wi].innerHTML = wh;
      wu[wi].setAttribute('data-jy-wushu', '1');
    }
  }

  // event delegation for all injected/generated read buttons
  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest ? e.target.closest('[data-jy-open]') : null;
    if (t) { e.preventDefault(); openJyReader(t.getAttribute('data-jy-open')); }
    if (e.target && e.target.id === 'jy-reader') closeJyReader();
  });
  document.addEventListener('keydown', function (e) {
    if ((e.key === 'Escape' || e.keyCode === 27) && isOpen()) closeJyReader();
    if ((e.key === 'Enter' || e.key === ' ' || e.keyCode === 13 || e.keyCode === 32) && e.target && e.target.closest) {
      var t = e.target.closest('[data-jy-open]');
      if (t && !isOpen()) { e.preventDefault(); openJyReader(t.getAttribute('data-jy-open')); }
    }
  });
  document.addEventListener('change', function (e) {
    if (e.target && e.target.id === 'jy-reader-chapter') renderChapter(parseInt(e.target.value, 10) || 0);
  });

  // ── 九宫单页阅读模式：点一宫，只显示这一宫 ──
  var JY_PALACES = [
    { id: 'jy-north', label: '坎1 · 道教' },
    { id: 'jy-kun', label: '坤2 · 西医' },
    { id: 'jy-east', label: '震3 · 儒教' },
    { id: 'jy-xun', label: '巽4 · 人文' },
    { id: 'jy-center', label: '中5 · 中治' },
    { id: 'jy-qian', label: '乾6 · 经典科学' },
    { id: 'jy-west', label: '兑7 · 基督教' },
    { id: 'jy-gen', label: '艮8 · 现代科学' },
    { id: 'jy-south', label: '离9 · 大乘佛教' }
  ];

  function jyShowPalace(id) {
    var page = $('p-jiaoyang');
    if (!page) return;
    var target = document.getElementById(id);
    if (!target) return;
    var sections = page.querySelectorAll('.jy-wrap > section.jy-sec');
    for (var i = 0; i < sections.length; i++) sections[i].classList.remove('jy-palace-active');
    target.classList.add('jy-palace-active');
    page.classList.add('jy-palace-mode');
    var info = null;
    for (var k = 0; k < JY_PALACES.length; k++) if (JY_PALACES[k].id === id) { info = JY_PALACES[k]; break; }
    var here = $('jy-palace-here');
    if (here) here.textContent = info ? info.label : '';
    window.scrollTo(0, 0);
  }

  function jyShowOverview(skipScroll) {
    var page = $('p-jiaoyang');
    if (!page) return;
    page.classList.remove('jy-palace-mode');
    var sections = page.querySelectorAll('.jy-wrap > section.jy-palace-active');
    for (var i = 0; i < sections.length; i++) sections[i].classList.remove('jy-palace-active');
    var here = $('jy-palace-here');
    if (here) here.textContent = '';
    if (skipScroll !== false) window.scrollTo(0, 0);
  }

  function jyPalaceStep(delta) {
    var page = $('p-jiaoyang');
    if (!page || !page.classList.contains('jy-palace-mode')) return;
    var idx = -1;
    for (var i = 0; i < JY_PALACES.length; i++) {
      var el = document.getElementById(JY_PALACES[i].id);
      if (el && el.classList.contains('jy-palace-active')) { idx = i; break; }
    }
    if (idx < 0) return;
    var next = (idx + (delta < 0 ? -1 : 1) + JY_PALACES.length) % JY_PALACES.length;
    jyShowPalace(JY_PALACES[next].id);
  }

  global.jyShowPalace = jyShowPalace;
  global.jyShowOverview = jyShowOverview;
  global.jyPalaceStep = jyPalaceStep;

  // ── 科学长河 · 时间线筛选（全部 / 世界 / 中国）──
  function jyScienceTimeline(track) {
    var ol = $('jy-science-timeline');
    if (!ol) return;
    var items = ol.querySelectorAll('.jy-tl-item');
    var shown = 0;
    for (var i = 0; i < items.length; i++) {
      var show = track === 'all' || items[i].getAttribute('data-track') === track;
      items[i].style.display = show ? '' : 'none';
      if (show) shown++;
    }
    var btns = document.querySelectorAll('.jy-tl-btn[data-jy-track]');
    for (var b = 0; b < btns.length; b++) {
      var on = btns[b].getAttribute('data-jy-track') === track;
      btns[b].classList.toggle('active', on);
      btns[b].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    var c = $('jy-tl-count');
    if (c) c.textContent = '显示 ' + shown + ' 个节点';
  }
  global.jyScienceTimeline = jyScienceTimeline;

  global.openJyReader = openJyReader;
  global.closeJyReader = closeJyReader;
  global.JY_READER_BOOKS = BOOKS;
  global.jyReaderSelect = function (i) { renderChapter(parseInt(i, 10) || 0); };

  // run after DOM is ready (script tag is at the end of body anyway)
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bindCards);
  else bindCards();
})(window);
