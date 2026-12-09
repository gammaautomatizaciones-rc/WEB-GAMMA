/* GAMMA — comportamiento compartido de todas las páginas: tema claro/oscuro, nivel de animación, menú celular,
   aparición de tarjetas, contadores y analítica propia. Sin librerías. */
(function () {
  var html = document.documentElement;

  // Nivel de animación y tema: los fija el <head> antes de pintar (hora de Argentina); esto es solo el respaldo
  if (!html.dataset.anim) {
    var nivel = '';
    try { nivel = localStorage.getItem('gamma_anim') || ''; } catch (e) { nivel = ''; }
    html.dataset.anim = nivel || (matchMedia('(prefers-reduced-motion: reduce)').matches ? 'none' : 'full');
  }
  if (!html.dataset.theme) html.dataset.theme = 'light';
  var full = html.dataset.anim === 'full';
  var io = 'IntersectionObserver' in window;

  // Botón de tema: la elección vale para esta visita; en la próxima manda la hora de Argentina
  document.querySelectorAll('.tt').forEach(function (b) {
    b.addEventListener('click', function () {
      var n = html.dataset.theme === 'dark' ? 'light' : 'dark';
      html.dataset.theme = n;
      try { sessionStorage.gamma_theme = n; } catch (e) {}
    });
  });

  // Menú celular
  var nav = document.querySelector('.nav'), nt = document.querySelector('.nt');
  if (nav && nt) {
    nt.addEventListener('click', function () { nt.setAttribute('aria-expanded', nav.classList.toggle('open')); });
    document.querySelectorAll('.nl a').forEach(function (a) {
      a.addEventListener('click', function () { nav.classList.remove('open'); nt.setAttribute('aria-expanded', 'false'); });
    });
  }

  // Aparición al scrollear: [data-reveal] con retraso escalonado de hasta 6 pasos (solo con animaciones completas)
  var els = document.querySelectorAll('[data-reveal]');
  if (!full || !io) els.forEach(function (e) { e.classList.add('on'); });
  else {
    var o = new IntersectionObserver(function (es) {
      es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('on'); o.unobserve(x.target); } });
    }, { threshold: 0.12 });
    els.forEach(function (e, i) { if (!e.style.getPropertyValue('--i')) e.style.setProperty('--i', i % 6); o.observe(e); });
  }

  // Contadores de las cifras: arrancan en 0 recién cuando se ven (solo con animaciones completas)
  if (full && io) document.querySelectorAll('[data-count]').forEach(function (el) {
    var fin = +el.dataset.count, pre = el.dataset.pre || '', post = el.dataset.suf || '';
    el.textContent = pre + 0 + post;
    var oc = new IntersectionObserver(function (xs) {
      if (!xs[0].isIntersecting) return;
      oc.disconnect();
      var t0 = performance.now();
      (function paso(t) {
        var p = Math.min((t - t0) / 1100, 1);
        el.textContent = pre + Math.round(fin * (1 - Math.pow(1 - p, 3))) + post;
        if (p < 1) requestAnimationFrame(paso);
      })(t0);
    }, { threshold: 0.6 });
    oc.observe(el);
  });

  // Analítica propia: visitas, clics en botones y profundidad de scroll
  var API = 'https://gamma-analytics.gammasg.workers.dev';
  var SITE = 'gammaautomatizaciones';
  var pagina = location.pathname;
  function mandar(ruta, datos) {
    datos.site = SITE;
    datos.page = pagina;
    fetch(API + ruta, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(datos) }).catch(function () {});
  }
  mandar('/api/visit', { referrer: document.referrer, user_agent: navigator.userAgent, screen_w: screen.width, screen_h: screen.height });
  // Nombre del clic: data-track > id > "sección:texto". En fase de captura porque el modal de WhatsApp frena la propagación
  function nombre(el) {
    if (el.dataset.track || el.id) return el.dataset.track || el.id;
    var sec = el.closest('section[id]'), donde = sec ? sec.id : (el.closest('header') ? 'hero' : 'pagina');
    return donde + ':' + (el.textContent || el.getAttribute('aria-label') || 'clic').trim().toLowerCase().replace(/[^a-z0-9áéíóúñ]+/g, '-').slice(0, 40);
  }
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-track], a.btn, .tb, .tt, .snav a, a.cat, .wf');
    if (el) mandar('/api/click', { element: nombre(el) });
  }, true);
  var maxScroll = 0;
  addEventListener('scroll', function () {
    var h = html.scrollHeight - innerHeight;
    if (h > 0) maxScroll = Math.max(maxScroll, Math.round(scrollY / h * 100));
  }, { passive: true });
  addEventListener('pagehide', function () {
    navigator.sendBeacon(API + '/api/scroll', JSON.stringify({ site: SITE, page: pagina, depth: maxScroll }));
  });
})();
