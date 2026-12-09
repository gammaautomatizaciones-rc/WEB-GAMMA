# WEB-GAMMA — gammaautomatizaciones.com

## Qué es
Web oficial de GAMMA Automatizaciones. Landing pública orientada a Google Ads + WhatsApp.
Rediseñada completa el 07/12/2026 y **otra vez el 09/12/2026** (Gastón eligió entre 4 modelos el "tech claro" y lo pasó a su paleta): tema claro/oscuro por hora de Argentina, catálogo completo con precios en Servicios, Nosotros ampliado.

## Path y repo
- Local: `C:/Users/Gaston/Desktop/GAMMA/PROYECTOS/GAMMA WEB OFICIAL/WEB-GAMMA-main/` — **clon real con `.git`** desde el 07/12/2026 (antes era un ZIP; ver el CLAUDE.md de la carpeta padre).
- Repo: `https://github.com/gammaautomatizaciones-rc/WEB-GAMMA`
- Deploy: **GitHub Pages** → `gammaautomatizaciones.com` (CNAME en repo)
- Cuenta GitHub: `gammaautomatizaciones-rc`
- Token: `~/.claude/credenciales/key_github_gammaautomatizaciones-rc.md` (fine-grained `github_pat_…`). ⛔ `gh auth` está vencido: se pushea con el token en la URL.

## Stack
- HTML + CSS + JS vanilla. Sin frameworks, sin bundler, **sin librerías de CDN** (Lenis se sacó el 07/12 por la regla de animaciones del 25/10; el smooth scroll es `scroll-behavior` nativo).
- Fuente: **Plus Jakarta Sans** 500/600/700/800 (Google Fonts), la del modelo que aprobó Gastón (el brand kit dice Montserrat para el resto de GAMMA; cambiarla es una línea en cada `<head>` + `--font` en `css/base.css`). Marca: negro + amarillo `#FFEB3B` + blanco, grises zinc, ⛔ nunca azul. Tokens en `css/base.css` (claro) y `css/theme.css` (oscuro).
- Máx 150 líneas por archivo de CSS/JS (regla global). Los HTML son contenido y superan las 150: no se parten.

## Estructura (detalle y relaciones: `TREE.md`)
- CSS, **en este orden** (el orden importa por la cascada y las media queries): `base → nav → ui → anim → footer → index | paginas → theme → wsp-modal`. `index.css` solo en la portada; `paginas.css` en informacion/servicios/nosotros/contacto/404; el 404 carga solo `base, ui, paginas, theme`.
- JS: `js/site.js` (tema, menú, aparición, contadores, analítica) + `js/wsp-modal.js` en todas; `js/tour.js` solo en la portada; `js/contacto.js` solo en contacto. `js/servicios.js` está huérfano (carrusel viejo). `index.css` en la raíz del repo también es un archivo viejo sin uso.
- Iconos: Lucide como SVG inline en cada página (sin sprite). Las capturas del sistema van en `Images/sg-*.png`.
- El `<head>` de cada página lleva, antes de los CSS, un script en línea que pone `data-anim` y `data-theme` en `<html>` (así no parpadea al cargar).

| Archivo | Notas |
|---|---|
| `index.html` | hero con captura real; "Ideal para"; tour del sistema por pestañas (`#sistema`, datos en `data-*` de cada botón, lo mueve `js/tour.js`); catálogo con precios "desde"; planes de SG en la sección oscura; cifras; banner |
| `servicios.html` | **catálogo completo con precios**: Sistema (planes), Bots, Planillas (pago único), Herramientas, Web y publicidad, Automatizaciones + resultados. Metricool solo acá |
| `informacion.html` | misión/visión, propuesta de valor, problemas, beneficios |
| `quienes-somos.html` | historia (GAMMA la fundó Gastón solo), liderazgo (Gastón Omar Ruiz, fundador y CEO), cómo tratamos al cliente, datos, testimonios |
| `contacto.html` | formulario Formspree por fetch (`js/contacto.js`: ids `contact-form` / `form-status`, no se cambian) |
| `404.html` · `sitemap.xml` · `robots.txt` | |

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
- GAMMA Analytics: `https://gamma-analytics.gammasg.workers.dev` (`site: gammaautomatizaciones`; visitas, clics, scroll) desde `js/site.js` en todas las páginas. Nombre de cada clic: `data-track` > `id` > `sección:texto`. Se conservaron `nav-cta`, `wsp-float`, `btn-wsp-hero` y `btn-ver-sistema` para no cortar el historial.

## Animaciones
- Nivel en `<html data-anim="full|reduced|none">`: lo pone el script del `<head>` desde `localStorage.gamma_anim` o `prefers-reduced-motion` (`site.js` lo repone si falta). No hay selector visible (es una landing). Solo `transform`/`opacity`, nada infinito, sin blur.
- Patrones usados: aparición al scroll con `IntersectionObserver` (`[data-reveal]` → `.on`, retraso `--i` de hasta 6 pasos), contador de cifras (`data-count`), subrayado marcador amarillo (`.gr`).

## Tema claro / oscuro
- `<html data-theme="light|dark">` lo pone el script del `<head>` **según la hora de Argentina** (UTC-3 fijo, sin horario de verano): de 20:00 a 06:59 oscuro, de 07:00 a 19:59 claro. El botón de la barra (`.tt`) lo cambia y la elección se guarda en `sessionStorage.gamma_theme` (vale esa visita; la próxima vuelve a mandar la hora).
- El oscuro se define en `css/theme.css` redefiniendo los tokens de `base.css` (`--bg --bg2 --card --text --t2 --t3 --bd --ysoft --tagc --emph …`). ⛔ No poner colores fijos (`#fff`) en fondos de componentes: usar `var(--card)` o el tema oscuro los deja blancos.

## Gotchas conocidos
- `og:image` = `https://gammaautomatizaciones.com/Images/og.png` (1200×630, generada con Chrome headless desde un HTML; WhatsApp no renderiza SVG ni imágenes chicas).
- Las grillas usan `minmax(0, 1fr)`: con `1fr` pelado la fila de planes desbordaba el celular (visto 07/12).
- El primer build de Pages tarda 1-2 min — nunca pasar link antes de verificar.
- Precios publicados: los pone/cambia Gastón. Pendiente: **Consulta de CUITs** y **Recolector de Maps** salen "A consultar" hasta que diga el precio. Las media queries se reparten en varios CSS: el orden de carga es parte del diseño (ver HILO).
- Rubros del hero con emojis: excepción aceptada por Gastón (el resto de la UI, cero emojis).
- Textos al público: con tildes y sin nombrar tecnología ni proveedores (regla de secreto de empresa 29/10).

## Checklist antes de entregar link
- [ ] `<title>` descriptivo y `<meta name="description">` propios por página
- [ ] OG tags con `og:image` absoluta en PNG + `canonical`
- [ ] `<html lang="es">`, un solo `<h1>`, `alt` en todas las imágenes
- [ ] 0 errores de consola · nada desborda a 390 px de ancho
- [ ] Build Pages `"built"` y el CSS servido como `text/css` antes de pasar el link
