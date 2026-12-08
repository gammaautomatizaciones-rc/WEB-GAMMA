# TREE — WEB-GAMMA-main
> Estructura auto-generada por generate-tree.py. Las notas entre parentesis
> y la seccion '## RELACIONES' se PRESERVAN entre regeneraciones.

```
WEB-GAMMA-main/
├── [css]
│   ├── anim.css (niveles data-anim, aparición al scrollear, entrada del hero)
│   ├── base.css (tokens de marca, reset, tipografía — se carga PRIMERO en todas las páginas)
│   ├── contacto.css (solo contacto: canales + formulario)
│   ├── footer.css (pie + botón flotante de WhatsApp)
│   ├── hero.css (hero de portada a 2 columnas y .hero-center para internas)
│   ├── index.css (solo portada: rubros, capturas, cifras, GAMMA SG, planes)
│   ├── informacion.css (solo información)
│   ├── nav.css (barra fija + menú celular)
│   ├── quienes-somos.css (solo nosotros)
│   ├── servicios.css (solo servicios)
│   ├── ui.css (botones, tags, cabeceras, tarjetas, grillas, cta-box)
│   └── wsp-modal.css (modal "contanos tu rubro" del modal de WhatsApp)
├── [Images]
│   ├── apple-touch-icon.png
│   ├── caja.png
│   ├── ChatGPT Image 31 jul 2025, 04_48_08 p.m..png
│   ├── clientes.png
│   ├── facturacion.png
│   ├── favicon.ico
│   ├── GAMMMA (3).png
│   ├── LOGO FINAK.png
│   ├── logo-gamma.png
│   ├── logo-gamma.svg
│   ├── LOGO.png
│   ├── og.png (1200x630, la que muestra WhatsApp al compartir el link)
│   ├── reportes.png
│   ├── sg-caja.png
│   ├── sg-clientes.png
│   ├── sg-estadisticas.png
│   ├── sg-facturacion.png
│   ├── sg-stock.png
│   ├── sg-ventas.png
│   ├── stock.png
│   └── ventas.png
├── [js]
│   ├── contacto.js (envío del formulario por fetch, solo contacto.html)
│   ├── servicios.js (carrusel 3D viejo — YA NO se carga desde ninguna página)
│   ├── site.js (compartido: nivel de animación, menú, barra, reveal, contadores, analítica)
│   └── wsp-modal.js (intercepta todo link a wa.me, pregunta el rubro y dispara la conversión de Ads)
├── 404.html
├── CLAUDE.md
├── CNAME (gammaautomatizaciones.com)
├── contacto.html
├── generar-logo-png.html (herramienta de desarrollo, excluida en robots.txt)
├── HILO_CONVERSACION.md
├── index.css (copia vieja del css/index.css anterior al rediseño — no se carga)
├── index.html
├── informacion.html
├── quienes-somos.html
├── robots.txt
├── servicios.html
└── TREE.md
```

## RELACIONES
- Cada página carga los 7 CSS compartidos en este orden: base → nav → ui → hero → (el suyo) → footer → anim → wsp-modal.
- Cada página termina con `js/site.js` + `js/wsp-modal.js` (contacto suma `js/contacto.js`).
- Los links a WhatsApp NO llevan `onclick`: la conversión de Google Ads (`gtag_report_conversion`, definida en el head de cada página) la dispara `wsp-modal.js` al enviar, y `contacto.js` al enviar el formulario.
- Un cambio de color/fuente/radio se hace en `css/base.css` (tokens) y se propaga a todo.
- El sprite de iconos (`#i-wsp`, `#i-check`) está al principio del `<body>` de cada página.
