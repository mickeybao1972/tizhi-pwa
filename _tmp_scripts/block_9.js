

(function(){

  var btn=document.getElementById("bz-liuqin-btn");

  if(btn&&typeof BZ_MODE_LABELS!=="undefined")

    btn.textContent=BZ_MODE_LABELS[BZ_LIUQIN_MODE]||"十神";

})();

