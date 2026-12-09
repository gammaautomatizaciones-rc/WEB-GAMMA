/* GAMMA — portada: el tour del sistema cambia título, texto e imagen según la pestaña (los datos están en data-* de cada botón) */
(function () {
  var tabs = document.querySelectorAll('.tb');
  var tt = document.getElementById('tt'), tp = document.getElementById('tp'), ti = document.getElementById('ti');
  if (!tabs.length || !tt || !tp || !ti) return;
  tabs.forEach(function (b) {
    b.addEventListener('click', function () {
      tabs.forEach(function (x) { x.setAttribute('aria-selected', x === b ? 'true' : 'false'); });
      tt.textContent = b.dataset.t;
      tp.textContent = b.dataset.p;
      ti.src = 'Images/' + b.dataset.img;
      ti.alt = b.dataset.alt;
      ti.classList.remove('chg');
      requestAnimationFrame(function () { ti.classList.add('chg'); });
    });
  });
})();
