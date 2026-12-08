# HILO — WEB-GAMMA

## EN QUÉ QUEDAMOS
Rediseño completo deployado el 07/12/2026. Gastón lo mira en producción y dice qué ajustar. Pendiente de su decisión: si los precios publicados (planes de SG y servicios) siguen vigentes.

---

## DIARIO

**2026-12-07** — Rediseño completo (pedido: "muchísimo más profesional"), commit `4b25111` deployado y verificado. Montserrat + amarillo de marca + zinc, CSS compartido en archivos ≤150 líneas, `site.js` común, hero con captura real del sistema, sección del sistema siempre visible, tildes en todo el texto, sin menciones a tecnología, Lucide en vez de emojis (salvo rubros), OG image 1200×630, 404/sitemap/robots, gtag en las 5 páginas. Gastón pidió sobre la marcha: capturas nuevas del sistema (`Images/sg-*.png`, tomadas en headless del negocio de prueba) y el mail de contacto → `info@gammaautomatizaciones.com`. Se sacó Lenis y el carrusel 3D. La carpeta local pasó a ser clon real del repo (estaba atrasada respecto al deploy del 18/08). [main/prod]

**2026-08-18** — Clonado repo WEB-GAMMA. Agregado: Lenis smooth scroll, navbar shrink al scroll (64px→52px), dot grid CSS en hero, contadores animados en stats (+42%/5x/100%), og:image arreglada a URL absoluta PNG. Deploy a Pages verificado. [main/prod]

---

## Bugs conocidos / Gotchas
- og:image era SVG → WhatsApp no la renderizaba. Ahora es `Images/og.png` 1200×630.
- Build Pages tarda 1-2 min: nunca pasar link sin verificar con curl.
- `gh auth` vencido (07/12): el push va con el token en la URL.
