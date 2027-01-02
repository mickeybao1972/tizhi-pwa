/* ============================================================
   统一档案存储（以「人」为核心）
   —— 体质 / DISC / 命理 三模块共用这一份数据
   存储：localStorage['archives_v2']；当前人 archives_current_id
   ============================================================ */
(function (global) {
  'use strict';

  var KEY       = 'archives_v2';
  var CUR_KEY   = 'archives_current_id';
  var MIGRATED  = 'archives_v2_migrated';

  // 旧存储（只读，用于迁移；迁移后仍保留作为备份）
  var LEGACY = {
    tcm:  'tcm_records',
    disc: 'disc_records',
    bazi: 'bazi_records_v1'
  };

  function uid() {
    return 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  }
  function nowISO() { return new Date().toISOString(); }
  function normName(n) {
    var s = String(n == null ? '' : n).trim();
    return s || '未命名';
  }
  function read() {
    try {
      var a = JSON.parse(localStorage.getItem(KEY) || '[]');
      return Array.isArray(a) ? a : [];
    } catch (e) { return []; }
  }
  function write(a) {
    try { localStorage.setItem(KEY, JSON.stringify(a)); return true; }
    catch (e) { console.error('[ARCH] 写入失败', e); return false; }
  }
  function readLegacy(k) {
    try {
      var a = JSON.parse(localStorage.getItem(k) || '[]');
      return Array.isArray(a) ? a : [];
    } catch (e) { return []; }
  }
  function sameId(a, b) { return String(a) === String(b); }

  var ARCH = {

    /* ---------- 基础读写 ---------- */
    all: read,

    get: function (id) {
      var arr = read();
      for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return arr[i];
      return null;
    },

    byName: function (name) {
      var n = normName(name), arr = read();
      for (var i = 0; i < arr.length; i++) if (arr[i].name === n) return arr[i];
      return null;
    },

    /* ---------- 建/存/删 ---------- */
    ensure: function (name, extra) {
      var n = normName(name), arr = read(), p = null;
      for (var i = 0; i < arr.length; i++) if (arr[i].name === n) { p = arr[i]; break; }
      if (!p) {
        p = {
          id: uid(), name: n, gender: '', birth: null, phone: '', address: '',
          bazi: null, tcm: [], disc: [],
          created_at: nowISO(), updated_at: nowISO()
        };
        arr.push(p);
      }
      if (extra) {
        if (extra.gender && !p.gender) p.gender = extra.gender;
        if (extra.birth && !p.birth) p.birth = extra.birth;
        if (extra.phone && extra.phone !== '-' && !p.phone) p.phone = extra.phone;
        if (extra.address && extra.address !== '-' && !p.address) p.address = extra.address;
      }
      p.updated_at = nowISO();
      write(arr);
      return p;
    },

    save: function (p) {
      if (!p || !p.id) return null;
      var arr = read(), found = false;
      p.updated_at = nowISO();
      for (var i = 0; i < arr.length; i++) {
        if (arr[i].id === p.id) { arr[i] = p; found = true; break; }
      }
      if (!found) arr.push(p);
      write(arr);
      return p;
    },

    remove: function (id) {
      var arr = read();
      var p = null;
      for (var i = 0; i < arr.length; i++) if (arr[i].id === id) { p = arr[i]; break; }
      arr = arr.filter(function (x) { return x.id !== id; });
      write(arr);
      // 同时清理旧存储里的副本，避免删除后又被回退读取出来
      if (p) {
        try {
          var tid = {};
          (p.tcm || []).forEach(function (r) { tid[String(r.id)] = 1; });
          var t = readLegacy(LEGACY.tcm).filter(function (r) { return !tid[String(r.id)]; });
          localStorage.setItem(LEGACY.tcm, JSON.stringify(t));
          var did = {};
          (p.disc || []).forEach(function (r) { did[String(r.id)] = 1; });
          var d = readLegacy(LEGACY.disc).filter(function (r) { return !did[String(r.id)]; });
          localStorage.setItem(LEGACY.disc, JSON.stringify(d));
          if (p.bazi && p.bazi.id) {
            var b = readLegacy(LEGACY.bazi).filter(function (r) { return String(r.id) !== String(p.bazi.id); });
            localStorage.setItem(LEGACY.bazi, JSON.stringify(b));
          }
        } catch (e) {}
      }
      if (ARCH.currentId() === id) ARCH.setCurrent('');
      return arr;
    },

    // 改名（同步更新记录里内嵌的姓名与旧存储副本）
    rename: function (id, newName) {
      var nn = normName(newName);
      var arr = read(), p = null;
      for (var i = 0; i < arr.length; i++) {
        if (arr[i].id === id) p = arr[i];
        else if (arr[i].name === nn) return { error: '已存在同名档案：' + nn };
      }
      if (!p) return { error: '档案不存在' };
      var oldName = p.name;
      if (nn === oldName) return { ok: true, person: p };
      p.name = nn;
      (p.tcm || []).forEach(function (r) { if (r.user) r.user.name = nn; else r.name = nn; });
      (p.disc || []).forEach(function (r) { r.name = nn; });
      if (p.bazi) p.bazi.name = nn;
      p.updated_at = nowISO();
      write(arr);
      try {
        var tid = {};
        (p.tcm || []).forEach(function (r) { tid[String(r.id)] = 1; });
        var t = readLegacy(LEGACY.tcm);
        t.forEach(function (r) { if (tid[String(r.id)]) { if (!r.user) r.user = {}; r.user.name = nn; } });
        localStorage.setItem(LEGACY.tcm, JSON.stringify(t));
        var did = {};
        (p.disc || []).forEach(function (r) { did[String(r.id)] = 1; });
        var d = readLegacy(LEGACY.disc);
        d.forEach(function (r) { if (did[String(r.id)]) r.name = nn; });
        localStorage.setItem(LEGACY.disc, JSON.stringify(d));
        var b = readLegacy(LEGACY.bazi);
        b.forEach(function (r) {
          if ((p.bazi && p.bazi.id && String(r.id) === String(p.bazi.id)) || r.name === oldName) r.name = nn;
        });
        localStorage.setItem(LEGACY.bazi, JSON.stringify(b));
      } catch (e) {}
      return { ok: true, person: p };
    },

    // 本地 API 模式下，把此前只迁入了概要的命理档案补成完整记录
    hydrateBazi: function () {
      try {
        if (!(typeof BZ_USE_API !== 'undefined' && BZ_USE_API && typeof fetch === 'function' && typeof BZ_API_BASE === 'string')) return;
        var need = read().filter(function (p) { return p.bazi && p.bazi.id && !p.bazi.eightchar; });
        if (!need.length) return;
        need.forEach(function (p) {
          fetch(BZ_API_BASE + '/archive/' + encodeURIComponent(p.bazi.id))
            .then(function (r) { return r.json(); })
            .then(function (d) {
              if (!d || !d.success || !d.archive) return;
              var cur = ARCH.get(p.id); if (!cur) return;
              var rec = d.archive;
              if (!rec.id) rec.id = p.bazi.id;
              cur.bazi = rec;
              ARCH._applyBazi(cur, rec);
              if (typeof renderHistoryPage === 'function') renderHistoryPage();
            })
            .catch(function () {});
        });
      } catch (e) {}
    },

    /* ---------- 当前人 ---------- */
    currentId: function () {
      try { return localStorage.getItem(CUR_KEY) || ''; } catch (e) { return ''; }
    },
    current: function () {
      var id = ARCH.currentId();
      return id ? ARCH.get(id) : null;
    },
    setCurrent: function (id) {
      try { localStorage.setItem(CUR_KEY, id || ''); } catch (e) {}
      if (typeof renderArchiveBar === 'function') renderArchiveBar();
      try { window.dispatchEvent(new CustomEvent('arch:current-changed', { detail: { id: id || '' } })); } catch (e) {}
    },

    // 保证有当前人：没有就挑最近更新的，再没有就建一个「未命名」
    ensureCurrent: function (name) {
      var c = ARCH.current();
      if (c) return c;
      var arr = read();
      if (arr.length) {
        arr.sort(function (a, b) { return String(b.updated_at || '').localeCompare(String(a.updated_at || '')); });
        ARCH.setCurrent(arr[0].id);
        return arr[0];
      }
      var p = ARCH.ensure(name || '未命名');
      ARCH.setCurrent(p.id);
      return p;
    },

    /* ---------- 记录写入 ---------- */
    _push: function (pid, key, rec) {
      var p = ARCH.get(pid);
      if (!p) return null;
      p[key] = p[key] || [];
      rec = rec || {};
      if (rec.id == null) rec.id = Date.now();
      var exists = false;
      for (var i = 0; i < p[key].length; i++) {
        if (sameId(p[key][i].id, rec.id)) { exists = true; break; }
      }
      if (!exists) p[key].unshift(rec);
      if (p[key].length > 300) p[key] = p[key].slice(0, 300);
      return ARCH.save(p);
    },

    addTcm:  function (pid, rec) { return ARCH._push(pid, 'tcm', rec); },
    addDisc: function (pid, rec) { return ARCH._push(pid, 'disc', rec); },

    setBazi: function (pid, data) {
      var p = ARCH.get(pid);
      if (!p) return null;
      ARCH._applyBazi(p, data);
      return p;
    },

    // 内部：把八字记录写进人档，并补全性别/生辰
    _applyBazi: function (p, data) {
      if (!p || !data) return p;
      if (!p.bazi) p.bazi = data;
      if (data.g && !p.gender) p.gender = data.g;
      // 生辰统一用阳历存：阴历输入优先用保存好的 solar；旧阴历记录现场换算
      var by = null, bm = null, bd = null;
      if (data.solar && data.solar.y) { by = data.solar.y; bm = data.solar.m; bd = data.solar.d; }
      else if (data.cal === 'lunar' && typeof Lunar !== 'undefined') {
        try {
          var _lm = Math.floor(data.m), _ld = Math.floor(data.d);
          var _so = Lunar.fromYmd(data.y, data.m !== _lm ? -_lm : _lm, _ld).getSolar();
          by = _so.getYear(); bm = _so.getMonth(); bd = _so.getDay();
        } catch (e) {}
      }
      if (by && bm && bd) {
        p.birth = { y: by, m: bm, d: bd, h: data.h, mi: data.mi, loc: data.loc || '' };
      } else if (data.y) {
        p.birth = { y: data.y, m: data.m, d: data.d, h: data.h, mi: data.mi, loc: data.loc || '' };
      }
      return ARCH.save(p);
    },

    /* ---------- 便捷：按姓名写记录（自动建人） ---------- */
    addTcmByName: function (name, rec) {
      var p = ARCH.ensure(name);
      return ARCH.addTcm(p.id, rec);
    },
    addDiscByName: function (name, rec) {
      var p = ARCH.ensure(name);
      return ARCH.addDisc(p.id, rec);
    },

    /* ---------- 聚合读取（模块读路径统一走这里） ---------- */
    allTcm: function () {
      var out = [];
      read().forEach(function (p) { (p.tcm || []).forEach(function (r) { out.push(r); }); });
      return out.sort(function (a, b) { return (+b.id || 0) - (+a.id || 0); });
    },
    allDisc: function () {
      var out = [];
      read().forEach(function (p) { (p.disc || []).forEach(function (r) { out.push(r); }); });
      return out.sort(function (a, b) { return (+b.id || 0) - (+a.id || 0); });
    },

    /* ---------- 按记录 id 删除（跨人） ---------- */
    removeTcm: function (id) {
      var arr = read(), changed = false;
      arr.forEach(function (p) {
        if (!p.tcm) return;
        var before = p.tcm.length;
        p.tcm = p.tcm.filter(function (r) { return String(r.id) !== String(id); });
        if (p.tcm.length !== before) changed = true;
      });
      if (changed) write(arr);
      return changed;
    },
    removeDisc: function (id) {
      var arr = read(), changed = false;
      arr.forEach(function (p) {
        if (!p.disc) return;
        var before = p.disc.length;
        p.disc = p.disc.filter(function (r) { return String(r.id) !== String(id); });
        if (p.disc.length !== before) changed = true;
      });
      if (changed) write(arr);
      return changed;
    },
    clearTcm: function () { var arr = read(); arr.forEach(function (p) { p.tcm = []; }); write(arr); },
    clearDisc: function () { var arr = read(); arr.forEach(function (p) { p.disc = []; }); write(arr); },

    /* ---------- 迁移旧数据 ---------- */
    migrate: function (force) {
      if (!force && localStorage.getItem(MIGRATED) === '1') return { skipped: true };
      var added = { tcm: 0, disc: 0, bazi: 0 };

      readLegacy(LEGACY.tcm).forEach(function (r) {
        var name = (r.user && r.user.name) || r.name || '未命名';
        var p = ARCH.ensure(name, {
          gender: (r.user && r.user.gender) || '',
          phone: r.user && r.user.phone,
          address: r.user && r.user.address
        });
        p.tcm = p.tcm || [];
        var has = false;
        for (var i = 0; i < p.tcm.length; i++) if (sameId(p.tcm[i].id, r.id)) { has = true; break; }
        if (!has) { p.tcm.unshift(r); added.tcm++; ARCH.save(p); }
      });

      readLegacy(LEGACY.disc).forEach(function (r) {
        var name = r.name || (r.user && r.user.name) || '未命名';
        var p = ARCH.ensure(name);
        p.disc = p.disc || [];
        var has = false;
        for (var i = 0; i < p.disc.length; i++) if (sameId(p.disc[i].id, r.id)) { has = true; break; }
        if (!has) { p.disc.unshift(r); added.disc++; ARCH.save(p); }
      });

      readLegacy(LEGACY.bazi).forEach(function (r) {
        var p = ARCH.ensure(r.name);
        if (!p.bazi) { ARCH._applyBazi(p, r); added.bazi++; }
      });

      var done = function () {
        try { localStorage.setItem(MIGRATED, '1'); } catch (e) {}
        if (typeof renderArchiveBar === 'function') renderArchiveBar();
        if (typeof renderHistoryPage === 'function') renderHistoryPage();
      };

      // 本地环境：再把磁盘上的八字档案并进来
      try {
        if (typeof BZ_USE_API !== 'undefined' && BZ_USE_API &&
            typeof BZ_API_BASE === 'string' && typeof fetch === 'function') {
          fetch(BZ_API_BASE + '/archives')
            .then(function (r) { return r.json(); })
            .then(function (d) {
              var list = d.archives || [];
              return Promise.all(list.map(function (a) {
                return fetch(BZ_API_BASE + '/archive/' + encodeURIComponent(a.id))
                  .then(function (x) { return x.json(); })
                  .then(function (dd) {
                    if (dd && dd.success && dd.archive) {
                      if (!dd.archive.id) dd.archive.id = a.id;
                      return dd.archive;
                    }
                    return a;
                  })
                  .catch(function () { return a; });
              })).then(function (fulls) {
                fulls.forEach(function (r) {
                  var p = ARCH.ensure(r.name);
                  if (!p.bazi) { ARCH._applyBazi(p, r); added.bazi++; }
                });
                done();
              });
            })
            .catch(done);
          return added;
        }
      } catch (e) {}
      done();
      return added;
    },

    /* ---------- 调试 ---------- */
    dump: function () { return read(); }
  };

  global.ARCH = ARCH;
})(window);
