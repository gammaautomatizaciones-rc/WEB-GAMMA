/* GAMMA — comportamiento compartido de todas las páginas: nivel de animación, menú celular,
   barra al scrollear, aparición de tarjetas, contadores y analítica propia. Sin librerías. */
(function () {
  var html = document.documentElement;
  html.classList.add('js');

  // Nivel de animación: guardado > preferencia del sistema > completas
  var nivel = '';
  try { nivel = localStorage.getItem('gamma_anim') || ''; } catch (e) { nivel = ''; }
  if (!nivel) nivel = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'none' : 'full';
  html.dataset.anim = nivel;

  // Menú celular
  var toggle = document.querySelector('.nav-toggle');
  var links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var abierto = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', abierto ? 'true' : 'false');
    });
    links.addEventListener('click', function (e) {
      if (!e.target.closest('a')) return;
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  }

  // Barra: marca cuando ya se scrolleó
  var nav = document.querySelector('.navbar');
  function marcarScroll() { if (nav) nav.classList.toggle('scrolled', scrollY > 24); }
  addEventListener('scroll', marcarScroll, { passive: true });
  marcarScroll();

  // Aparición al scrollear: cada [data-reveal] escalona hasta 12 hijos (tope de la regla)
  var grupos = document.querySelectorAll('[data-reveal]');
  grupos.forEach(function (g) {
    Array.prototype.forEach.call(g.children, function (hijo, i) {
      hijo.style.setProperty('--i', Math.min(i, 11));
    });
  });
  if ('IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('is-in');
        obs.unobserve(en.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    grupos.forEach(function (g) { obs.observe(g); });
  } else {
    grupos.forEach(function (g) { g.classList.add('is-in'); });
  }

  // Contadores de las cifras (idea kpi-contador-count-up): solo con animaciones completas
  function contar(el) {
    var m = el.textContent.trim().match(/^([^\d]*)(\d+)([^\d]*)$/);
    if (!m) return; // "24/7" y similares quedan fijos
    var pre = m[1], fin = parseInt(m[2], 10), post = m[3], t0 = null;
    function paso(ts) {
      if (!t0) t0 = ts;
      var p = Math.min((ts - t0) / 1200, 1), e = 1 - Math.pow(1 - p, 3);
      el.textContent = pre + Math.round(e * fin) + post;
      if (p < 1) requestAnimationFrame(paso);
    }
    requestAnimationFrame(paso);
  }
  var statsEl = document.querySelector('.stats');
  if (statsEl && nivel === 'full' && 'IntersectionObserver' in window) {
    var obsStats = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) return;
      statsEl.querySelectorAll('.stat-number').forEach(contar);
      obsStats.disconnect();
    }, { threshold: 0.4 });
    obsStats.observe(statsEl);
  }

  // Analítica propia: visitas, clics en botones y profundidad de scroll
  var API = 'https://gamma-analytics.gammasg.workers.dev';
  var SITE = 'gammaautomatizaciones';
  var pagina = location.pathname;
  function mandar(ruta, datos) {
    datos.site = SITE;
    datos.page = pagina;
    fetch(API + ruta, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos)
    }).catch(function () {});
  }
  mandar('/api/visit', {
    referrer: document.referrer,
    user_agent: navigator.userAgent,
    screen_w: screen.width,
    screen_h: screen.height
  });
  // En fase de captura: el modal de WhatsApp frena la propagación y si no, no se contaría el clic
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-track], .btn-wsp, .wsp-float, .nav-cta, .btn-primary, .btn-ghost');
    if (!el) return;
    mandar('/api/click', { element: el.dataset.track || el.id || el.className.split(' ')[0] });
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
