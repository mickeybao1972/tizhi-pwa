(function () {
  var box = document.getElementById('wy-content');
  var sel = document.getElementById('wy-year');
  if (!box || !sel) return;

  function currentLuckYear() {
    try { return window.Wuyun.luckYearOfDate(new Date()); }
    catch (e) { return new Date().getFullYear(); }
  }

  function render() {
    if (!window.Wuyun) {
      box.innerHTML = '<div class="js-noresult">历法数据尚未加载，请按 Ctrl+Shift+R 重刷。</div>';
      return;
    }
    var y = +sel.value;
    box.innerHTML = window.Wuyun.block(y);
    var note = document.getElementById('wy-current-note');
    if (note) {
      var cur = currentLuckYear();
      note.textContent = y === cur ? '这是当前运气年' : '当前运气年是 ' + cur;
    }
  }

  function init() {
    if (!window.Wuyun) {
      box.innerHTML = '<div class="js-noresult">历法数据尚未加载，请按 Ctrl+Shift+R 重刷。</div>';
      return;
    }
    var h = '';
    for (var y = 2024; y <= 2039; y++) {
      h += '<option value="' + y + '">' + y + ' ' + window.Wuyun.info(y).gz.text + '</option>';
    }
    sel.innerHTML = h;
    sel.value = String(currentLuckYear());
    render();
  }

  window.wySetYear = function (y) {
    y = +y;
    if (!(y >= 2024 && y <= 2039)) return;
    sel.value = String(y);
    render();
  };

  init();
})();
