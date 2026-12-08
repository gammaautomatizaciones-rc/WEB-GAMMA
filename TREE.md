# TREE — WEB-GAMMA
> Estructura auto-generada por generate-tree.py. Las notas entre parentesis
> y la seccion '## RELACIONES' se PRESERVAN entre regeneraciones.

```
WEB-GAMMA/
├── [css]
│   ├── base.css            (tokens de marca, reset, tipografía — se carga PRIMERO en todas las páginas)
│   ├── nav.css             (barra fija + menú celular)
│   ├── ui.css              (botones, tags, cabeceras, tarjetas, grillas, cta-box)
│   ├── hero.css            (hero de portada a 2 columnas y .hero-center para internas)
│   ├── footer.css          (pie + botón flotante de WhatsApp)
│   ├── anim.css            (niveles data-anim, aparición al scrollear, entrada del hero)
│   ├── wsp-modal.css       (modal "contanos tu rubro" del modal de WhatsApp)
│   ├── index.css           (solo portada: rubros, capturas, cifras, GAMMA SG, planes)
│   ├── servicios.css       (solo servicios)
│   ├── informacion.css     (solo información)
│   ├── quienes-somos.css   (solo nosotros)
│   └── contacto.css        (solo contacto: canales + formulario)
├── [Images]
│   ├── og.png              (1200x630, la que muestra WhatsApp al compartir el link)
│   ├── sg-caja.png · sg-ventas.png · sg-stock.png · sg-clientes.png · sg-estadisticas.png · sg-facturacion.png
│   │                       (capturas reales de GAMMA SG, 07/12/2026, 1400×850; se regeneran con ../tools/capturas-sg.js)
│   ├── caja.png · ventas.png · stock.png · clientes.png · reportes.png · facturacion.png  (capturas VIEJAS de marzo, ya no se usan)
│   ├── logo-gamma.svg · logo-gamma.png · favicon.ico · apple-touch-icon.png
│   └── (otros PNG sueltos: logos viejos, no se usan)
├── [js]
│   ├── site.js             (compartido: nivel de animación, menú, barra, reveal, contadores, analítica)
│   ├── wsp-modal.js        (intercepta todo link a wa.me, pregunta el rubro y dispara la conversión de Ads)
│   ├── contacto.js         (envío del formulario por fetch, solo contacto.html)
│   └── servicios.js        (carrusel 3D viejo — YA NO se carga desde ninguna página)
├── 404.html · robots.txt · sitemap.xml
├── CLAUDE.md · HILO_CONVERSACION.md · TREE.md
├── CNAME                   (gammaautomatizaciones.com)
├── generar-logo-png.html   (herramienta de desarrollo, excluida en robots.txt)
├── index.css               (copia vieja del css/index.css anterior al rediseño — no se carga)
├── index.html · servicios.html · informacion.html · quienes-somos.html · contacto.html
```

## RELACIONES
- Cada página carga los 7 CSS compartidos en este orden: base → nav → ui → hero → (el suyo) → footer → anim → wsp-modal.
- Cada página termina con `js/site.js` + `js/wsp-modal.js` (contacto suma `js/contacto.js`).
- Los links a WhatsApp NO llevan `onclick`: la conversión de Google Ads (`gtag_report_conversion`, definida en el head de cada página) la dispara `wsp-modal.js` al enviar, y `contacto.js` al enviar el formulario.
- Un cambio de color/fuente/radio se hace en `css/base.css` (tokens) y se propaga a todo.
- El sprite de iconos (`#i-wsp`, `#i-check`) está al principio del `<body>` de cada página.
