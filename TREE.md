# TREE — WEB-GAMMA-main
> Estructura auto-generada por generate-tree.py. Las notas entre parentesis
> y la seccion '## RELACIONES' se PRESERVAN entre regeneraciones.

```
WEB-GAMMA-main/
├── [css]
│   ├── base.css (tokens de marca claro, reset, tipografía, botones, secciones, tarjetas, banner — se carga PRIMERO)
│   ├── nav.css (barra fija, menú celular, botón de tema, botón flotante de WhatsApp)
│   ├── ui.css (piezas compartidas: captura en marco, listas con tilde, cifras, precios, sección oscura)
│   ├── anim.css (niveles data-anim y aparición al scrollear)
│   ├── footer.css (pie de página)
│   ├── index.css (solo portada: hero, rubros, tour por pestañas, planes, catálogo)
│   ├── paginas.css (informacion, servicios, nosotros, contacto y 404)
│   ├── theme.css (tema oscuro: redefine los tokens con data-theme="dark")
│   └── wsp-modal.css (modal "contanos tu rubro" del modal de WhatsApp; sigue el tema)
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
│   ├── site.js (compartido: tema, menú, aparición, contadores, analítica)
│   ├── tour.js (solo portada: pestañas del tour del sistema)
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
- Cada página carga los CSS en este orden (el orden importa por las media queries): base → nav → ui → anim → footer → (index | paginas) → theme → wsp-modal. El 404 carga solo base, ui, paginas, theme.
- Cada página termina con `js/site.js` + `js/wsp-modal.js` (la portada suma `js/tour.js`, contacto suma `js/contacto.js`).
- El `<head>` lleva un script en línea que fija `data-anim` y `data-theme` (hora de Argentina) antes de pintar.
- Los links a WhatsApp NO llevan `onclick`: la conversión de Google Ads (`gtag_report_conversion`, definida en el head de cada página) la dispara `wsp-modal.js` al enviar, y `contacto.js` al enviar el formulario.
- Un cambio de color/fuente/radio se hace en `css/base.css` (tokens) y se propaga a todo.
- Los iconos son SVG en línea (Lucide) dentro de cada página; no hay sprite.
