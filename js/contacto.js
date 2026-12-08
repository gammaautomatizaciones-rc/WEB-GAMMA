/* GAMMA — formulario de contacto: se envía por fetch sin salir del sitio y dispara la conversión
   de Ads. Para cambiar de proveedor se cambia SOLO el action del <form>. */
(function () {
  var form = document.getElementById('contact-form');
  var status = document.getElementById('form-status');
  if (!form || !status) return;

  function mostrar(clase, texto, linkTexto, linkHref) {
    status.className = 'form-status ' + clase;
    status.textContent = texto;
    if (!linkHref) return;
    var a = document.createElement('a');
    a.href = linkHref;
    a.target = '_blank';
    a.rel = 'noopener';
    a.textContent = linkTexto;
    status.appendChild(a);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    mostrar('', 'Enviando...');

    fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        mostrar('ok', 'Listo, recibimos tu mensaje. Te respondemos a la brevedad.');
        form.reset();
        if (typeof gtag_report_conversion === 'function') gtag_report_conversion();
      })
      .catch(function () {
        // Nunca decir "enviado" si falló: el que escribe se queda esperando una respuesta que no llega.
        mostrar('error', 'No se pudo enviar. Escribinos por WhatsApp: ', '+54 9 385 513 4762', 'https://wa.me/5493855134762');
      })
      .then(function () { btn.disabled = false; });
  });
})();
