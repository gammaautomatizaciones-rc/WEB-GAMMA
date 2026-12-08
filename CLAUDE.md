# WEB-GAMMA — gammaautomatizaciones.com

## Qué es
Web oficial de GAMMA Automatizaciones. Landing pública orientada a Google Ads + WhatsApp.
Rediseñada completa el 07/12/2026 (pedido de Gastón: "que se vea muchísimo más profesional").

## Path y repo
- Local: `C:/Users/Gaston/Desktop/GAMMA/PROYECTOS/GAMMA WEB OFICIAL/WEB-GAMMA-main/` — **clon real con `.git`** desde el 07/12/2026 (antes era un ZIP; ver el CLAUDE.md de la carpeta padre).
- Repo: `https://github.com/gammaautomatizaciones-rc/WEB-GAMMA`
- Deploy: **GitHub Pages** → `gammaautomatizaciones.com` (CNAME en repo)
- Cuenta GitHub: `gammaautomatizaciones-rc`
- Token: `~/.claude/credenciales/key_github_gammaautomatizaciones-rc.md` (fine-grained `github_pat_…`). ⛔ `gh auth` está vencido: se pushea con el token en la URL.

## Stack
- HTML + CSS + JS vanilla. Sin frameworks, sin bundler, **sin librerías de CDN** (Lenis se sacó el 07/12 por la regla de animaciones del 25/10; el smooth scroll es `scroll-behavior` nativo).
- Fuente: Montserrat 500/700/900 (Google Fonts). Marca: amarillo `#FFEB3B`, grises zinc. Tokens en `css/base.css`.
- Máx 150 líneas por archivo de CSS/JS (regla global). Los HTML son contenido y superan las 150: no se parten.

## Estructura (detalle y relaciones: `TREE.md`)
- CSS compartido, en este orden en todas las páginas: `base → nav → ui → hero → <página> → footer → anim → wsp-modal`.
- JS: `js/site.js` (compartido) + `js/wsp-modal.js` en todas; `js/contacto.js` solo en contacto. `js/servicios.js` quedó huérfano (carrusel viejo).
- Iconos: Lucide como SVG inline; sprite `#i-wsp` / `#i-check` al principio de cada `<body>`.

| Archivo | CSS propio | Notas |
|---|---|---|
| `index.html` | `css/index.css` | hero a 2 columnas con captura real (`Images/caja.png`); la sección "qué hace el sistema" está siempre visible (`#sistema`) |
| `servicios.html` | `css/servicios.css` | destacados en fila con scroll-snap (sin carrusel 3D); Metricool solo acá |
| `informacion.html` | `css/informacion.css` | |
| `quienes-somos.html` | `css/quienes-somos.css` | |
| `contacto.html` | `css/contacto.css` | formulario Formspree por fetch (`js/contacto.js`); ya no es de alto fijo |
| `404.html` · `sitemap.xml` · `robots.txt` | — | agregados 07/12 |

## Deploy (flujo estándar, desde esta carpeta, PowerShell)
```powershell
$T = (Select-String -Path "$HOME\.claude\credenciales\key_github_gammaautomatizaciones-rc.md" -Pattern 'github_pat_[A-Za-z0-9_]{20,}').Matches[0].Value
git add <archivos>   # ⛔ nunca git add -A (hook lo bloquea)
git commit -m "..."
git push "https://$T@github.com/gammaautomatizaciones-rc/WEB-GAMMA.git" main
```
**Esperar el build (1-2 min) y verificar el CONTENIDO antes de pasar el link:**
```powershell
(Invoke-WebRequest https://gammaautomatizaciones.com -UseBasicParsing).Content -match '<title>(.*?)</title>'; $Matches[1]
(Invoke-WebRequest https://gammaautomatizaciones.com/css/base.css -UseBasicParsing).Headers['Content-Type']
```

## Analytics
- Google Ads: `AW-17488015524` (gtag en el head de las 5 páginas). Conversión `gtag_report_conversion()`: la dispara `js/wsp-modal.js` SIEMPRE que se manda un WhatsApp y `js/contacto.js` al enviar el formulario. ⛔ Los links a `wa.me` NO llevan `onclick` (el modal intercepta el clic en fase de captura).
- GAMMA Analytics: `https://gamma-analytics.gammasg.workers.dev` (`site: gammaautomatizaciones`; visitas, clics, scroll) desde `js/site.js` en todas las páginas.

## Animaciones
- Nivel en `<html data-anim="full|reduced|none">`: lo pone `site.js` desde `localStorage.gamma_anim` o `prefers-reduced-motion`. No hay selector visible (es una landing). Solo `transform`/`opacity`, nada infinito, sin blur.
- Patrones de la galería usados: `lista-escalonada-starting-style` (entrada del hero, `.in` + `--i`), `tarjetas-reveal-al-scroll-observer` (`[data-reveal]`), `kpi-contador-count-up` (cifras), `barra-inferior-indicador-elastico` (subrayado del nav).

## Gotchas conocidos
- `og:image` = `https://gammaautomatizaciones.com/Images/og.png` (1200×630, generada con Chrome headless desde un HTML; WhatsApp no renderiza SVG ni imágenes chicas).
- Las grillas usan `minmax(0, 1fr)`: con `1fr` pelado la fila de planes desbordaba el celular (visto 07/12).
- El primer build de Pages tarda 1-2 min — nunca pasar link antes de verificar.
- Precios (planes de SG y servicios) se dejaron tal cual estaban: cambiarlos es decisión de Gastón.
- Rubros del hero con emojis: excepción aceptada por Gastón (el resto de la UI, cero emojis).
- Textos al público: con tildes y sin nombrar tecnología ni proveedores (regla de secreto de empresa 29/10).

## Checklist antes de entregar link
- [ ] `<title>` descriptivo y `<meta name="description">` propios por página
- [ ] OG tags con `og:image` absoluta en PNG + `canonical`
- [ ] `<html lang="es">`, un solo `<h1>`, `alt` en todas las imágenes
- [ ] 0 errores de consola · nada desborda a 390 px de ancho
- [ ] Build Pages `"built"` y el CSS servido como `text/css` antes de pasar el link
