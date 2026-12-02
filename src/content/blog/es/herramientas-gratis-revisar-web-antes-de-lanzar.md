---
key: launch-check-tools
title: "15 herramientas gratis para revisar tu web antes de lanzarla"
description: "Velocidad, seguridad, vista previa de enlaces, accesibilidad y correo: 15 herramientas gratis para revisar un sitio antes de publicarlo."
h1: "15 herramientas gratis para revisar tu web antes de lanzarla"
published: 2026-12-02
faqs:
  - q: ¿Tengo que usar las 15 antes de cada lanzamiento?
    a: No. Para un sitio pequeño, PageSpeed Insights, SSL Labs, opengraph.xyz, WAVE y un revisor de enlaces rotos cubren casi todo lo que suele fallar. Usa el resto cuando algo se vea raro o el sitio tenga login, pagos o un formulario de contacto.
  - q: ¿De verdad son gratis?
    a: Sí, todas tienen una versión gratis que funciona desde el navegador sin pagar. Algunas te piden registrarte para más análisis o para guardar el historial, pero los chequeos de este artículo funcionan sin cuenta.
  - q: ¿Puedo revisar mi sitio en localhost?
    a: La mayoría necesita una URL pública, porque sus servidores tienen que llegar a tu sitio. Usa un enlace de preview de Vercel o Netlify. WAVE tiene una extensión para el navegador, y Lighthouse en las DevTools de Chrome funciona en localhost.
  - q: ¿Qué arreglo primero?
    a: "Lo que se rompe para los usuarios reales: que http no redirija a https, enlaces rotos, que no salga la imagen al compartir el enlace y que los correos del formulario lleguen a spam. Pasar de 92 a 98 en PageSpeed puede esperar."
---

Cuando voy a lanzar un nuevo proyecto o algo experimental que quiero que vea el público o cuando trabajo con clientes a veces se me pasa por encima uno que otro detalle, así que he ido recopilando herramientas o consejos que he visto para los sitios web que me han hecho una gran ayuda. Les comparto algunos de ellos.

## Tres chequeos desde la terminal

Antes de abrir cualquier herramienta, corro esto. Te dice si `http://` redirige a `https://`, qué headers de seguridad envías y si tienes imagen de vista previa:

```bash
SITE=ejemplo.com

# 1. http:// debería responder 301 o 308 y apuntar a https://
curl -sI "http://$SITE" | head -n 3

# 2. Los headers de seguridad que envías (si sale vacío, no envías ninguno)
curl -sI "https://$SITE" | grep -iE "strict-transport|content-security|x-frame|x-content-type|referrer-policy|permissions-policy"

# 3. Tu imagen de vista previa
curl -sL "https://$SITE" | grep -o '<meta[^>]*og:image[^>]*>'
```

Si alguno de los tres sale vacío, ya sabes por dónde empezar.

¿Prefieres no usar la terminal? Hice [audit.wickz.dev](https://audit.wickz.dev/es/?utm_source=blog&utm_campaign=launch-check-tools) justo para esto: pegas la dirección de tu sitio y en unos segundos te da un informe de SEO, IA, velocidad y seguridad, gratis y sin registrarte.

## Velocidad

1. **[PageSpeed Insights](https://pagespeed.web.dev/).** El informe de Google sobre tiempo de carga y Core Web Vitals. Mira primero la pestaña de móvil, que es de donde vienen la mayoría de las visitas.
2. **[WebPageTest](https://www.webpagetest.org/).** Más lento que PageSpeed, pero te muestra una cascada con cada archivo que carga tu página, así ves cuál es el que frena todo.
3. **[Squoosh](https://squoosh.app/).** Comprime imágenes en el navegador y las convierte a WebP o AVIF. Una foto de portada de 3 MB es la razón más común de que una página se sienta lenta.

## Seguridad

4. **[SSL Labs](https://www.ssllabs.com/ssltest/).** Le pone nota a tu HTTPS, de A+ a F. En Vercel o Netlify normalmente sacas una A sin hacer nada; en tu propio servidor detecta protocolos viejos.
5. **[Security Headers](https://securityheaders.com/).** Le pone nota a los headers de tu respuesta y te dice cuáles faltan.
6. **[Mozilla Observatory](https://developer.mozilla.org/es/observatory).** Parecido a Security Headers pero más estricto, y explica cada problema con enlaces a la documentación de MDN.

## Vista previa de enlaces y buscadores

7. **[opengraph.xyz](https://www.opengraph.xyz/).** Te enseña cómo se ve tu enlace al compartirlo en X, LinkedIn, Facebook y otras, y qué etiquetas faltan.
8. **[Prueba de resultados enriquecidos](https://search.google.com/test/rich-results?hl=es).** Revisa tus datos estructurados (FAQ, artículo, producto) y muestra lo que Google puede leer de ellos.
9. **[Revisor de RealFaviconGenerator](https://realfavicongenerator.net/favicon-checker).** Te dice si tu favicon funciona en todos los dispositivos, incluido el ícono que usa el iPhone cuando alguien guarda tu sitio en la pantalla de inicio.

## Calidad y accesibilidad

10. **[WAVE](https://wave.webaim.org/).** Marca los problemas de accesibilidad encima de tu página: imágenes sin texto alternativo, poco contraste, botones sin etiqueta.
11. **[W3C Nu HTML Checker](https://validator.w3.org/nu/).** Encuentra HTML roto, como un `<div>` dentro de un `<p>` o IDs repetidos. Algunas advertencias son ruido, pero los errores vale la pena mirarlos.
12. **[Dead Link Checker](https://www.deadlinkchecker.com/).** Recorre tu sitio y lista cada enlace que devuelve 404 o error.
13. **[Can I use](https://caniuse.com/).** Antes de usar esa propiedad nueva de CSS, revisa qué navegadores la soportan.
14. **[Responsively App](https://responsively.app/).** Un navegador de escritorio gratis que muestra tu sitio en varios tamaños de pantalla a la vez. Más rápido que andar cambiando el tamaño de la ventana.

## Correo

15. **[MXToolbox](https://mxtoolbox.com/SuperTool.aspx).** Si tu sitio envía correos (un formulario de contacto, un registro), revisa aquí los registros SPF, DKIM y DMARC de tu dominio. Sin ellos, esos correos se van a spam y nunca te enteras.

## Cómo uso la lista

No paso las 15 cada vez. Para una landing o un portafolio son los chequeos con curl, PageSpeed, opengraph.xyz, WAVE y Dead Link Checker, unos diez minutos en total. Las de seguridad y correo entran cuando el sitio tiene login, formulario o pagos.

Arregla primero lo que se rompe para la gente: redirecciones, enlaces rotos, vistas previas y spam. Pasar de 92 a 98 puede esperar a después del lanzamiento.

## Más herramientas como estas

En collections.dev, mi sitio de guías cortas para devs, tengo otra lista de herramientas gratis para el día a día: JSON, regex, colores, íconos e imágenes. [Guárdala en favoritos](https://collections.wickz.dev/articles/herramientas-gratis-devs?utm_source=blog&utm_campaign=launch-check-tools).
