# HILO — WEB-GAMMA

## EN QUÉ QUEDAMOS
Nuevo diseño publicado el 09/12/2026, commit `226523e` (el "modelo 3" que eligió Gastón, con su paleta). Verificado en el dominio oficial: contenido, CSS/JS nuevos, modal de WhatsApp + conversión, formulario, analítica y comparación pixel a pixel contra el modelo. Pendiente de él: precio de la **Consulta de CUITs** y del **Recolector de Maps** (hoy dicen "A consultar") y su foto para la tarjeta del fundador (hoy es un círculo con "GR").

---

## DIARIO

**2026-12-09** — Rediseño nuevo en las 5 páginas + 404, a pedido de Gastón ("la que tenemos no me gusta mucho"). Eligió entre 4 modelos el "tech claro" y lo pasó a su paleta: negro + amarillo `#FFEB3B` + blanco, grises zinc, ⛔ nunca azul. Tipografía Plus Jakarta Sans (la del modelo que aprobó; el brand kit dice Montserrat para el resto de GAMMA). Qué trae: **tema claro/oscuro**, elegido solo según la hora de Argentina (UTC-3 fijo: 20:00 a 06:59 oscuro, 07:00 a 19:59 claro) y con un botón arriba para cambiarlo (la elección vale para esa visita); **Servicios = catálogo completo con precios** (sistema SG por planes, bot de WhatsApp, planillas CAJA y GYM, herramientas, web y publicidad, automatizaciones); portada con tour del sistema por pestañas; **Nosotros** ampliado (fundador y CEO Gastón Omar Ruiz, trato personal, atención 24/7, Córdoba capital). Corrección de Gastón: GAMMA la fundó él solo (se sacó "dos emprendedores"). Se conservó todo lo que no se ve: `<head>` de cada página (SEO, OG, íconos), gtag y conversión de Ads por el modal de WhatsApp (`js/wsp-modal.js`, sin tocar), Metricool en servicios, formulario por `js/contacto.js` (mismos ids y `action`), analítica propia. Verificado antes de publicar: comparación pixel a pixel contra el modelo aprobado (claro y oscuro; escritorio, tablet y celular), conversión/modal/formulario/analítica con las llamadas externas interceptadas, 0 errores de consola. El texto público no nombra tecnología. [main/prod]

**2026-12-07** — Rediseño completo (pedido: "muchísimo más profesional"), commit `4b25111` deployado y verificado. Montserrat + amarillo de marca + zinc, CSS compartido en archivos ≤150 líneas, `site.js` común, hero con captura real del sistema, sección del sistema siempre visible, tildes en todo el texto, sin menciones a tecnología, Lucide en vez de emojis (salvo rubros), OG image 1200×630, 404/sitemap/robots, gtag en las 5 páginas. Gastón pidió sobre la marcha: capturas nuevas del sistema (`Images/sg-*.png`, tomadas en headless del negocio de prueba) y el mail de contacto → `info@gammaautomatizaciones.com`. Se sacó Lenis y el carrusel 3D. La carpeta local pasó a ser clon real del repo (estaba atrasada respecto al deploy del 18/08). [main/prod]

**2026-08-18** — Clonado repo WEB-GAMMA. Agregado: Lenis smooth scroll, navbar shrink al scroll (64px→52px), dot grid CSS en hero, contadores animados en stats (+42%/5x/100%), og:image arreglada a URL absoluta PNG. Deploy a Pages verificado. [main/prod]

---

## Bugs conocidos / Gotchas
- og:image era SVG → WhatsApp no la renderizaba. Ahora es `Images/og.png` 1200×630.
- Build Pages tarda 1-2 min: nunca pasar link sin verificar con curl.
- `gh auth` vencido (07/12): el push va con el token en la URL.
- Las media queries del CSS se reparten en varios archivos: **el orden de carga importa** (`base → nav → ui → anim → footer → index|paginas → theme → wsp-modal`). Si se junta un bloque `@media(max-width:640px)` antes de uno de 900px, el de 900 pisa al de celular (pasó en el armado: Servicios desbordaba en celular).
- Las capturas de página completa de prueba dan diferencias de ~0,3 % intermitentes aun comparando el mismo sitio contra sí mismo: es ruido de la herramienta, no un defecto.
- Punto de retorno si algo se rompe en producción: commit `4b25111` (diseño del 07/12).
