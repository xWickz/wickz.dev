---
key: claude-code-tools
title: "4 herramientas que uso a diario con Claude Code"
description: "Los plugins y el MCP que más uso en Claude Code: ponytail, better-claude de midudev, un MCP para auditar webs y Claude in Chrome. Con cómo instalarlos."
h1: "4 herramientas que uso a diario con Claude Code"
published: 2026-12-05
faqs:
  - q: ¿Qué diferencia hay entre un skill, un plugin y un MCP?
    a: "Un skill es un archivo con instrucciones que Claude carga cuando le toca. Un plugin es un paquete que puede traer skills, comandos, hooks o cambios en la interfaz, y se instala con /plugin. Un MCP es un servidor que le da a Claude herramientas nuevas, como auditar una web o leer una base de datos."
  - q: ¿Son gratis?
    a: Las cuatro sí. Lo que necesitas es una cuenta de Claude con Claude Code. Claude in Chrome además pide un plan de pago (Pro, Max, Team o Enterprise) y no funciona si entras con una API key.
  - q: ¿Funcionan fuera de Claude Code, en Cursor o Codex?
    a: "Depende: ponytail tiene versión para Codex y otros agentes, y un MCP como site-audit funciona en cualquier cliente que acepte MCP por HTTP. Los plugins de better-claude y la integración con Chrome son específicos de Claude Code."
---

Uso Claude Code casi todos los días, para mis proyectos y para los de clientes. Al principio lo usaba tal cual venía, y funcionaba, pero había cosas que me repetía en cada sesión: "no agregues una librería para esto", "haz el commit bien", "revisa cómo se ve en el navegador". Con el tiempo fui instalando plugins y conectando herramientas, y hoy hay cuatro que no quito nunca. De todas formas la quinta es la más especial y es el **criterio propio**, a que si?

## 1. ponytail: menos código, menos sobreingeniería

[ponytail](https://github.com/DietrichGebert/ponytail) es un plugin que le pone a Claude la mentalidad de un senior perezoso, en el buen sentido. Antes de escribir código se hace unas preguntas en orden: ¿esto hace falta?, ¿ya existe en el proyecto?, ¿lo resuelve la librería estándar o el navegador?, ¿cabe en una línea? Solo si todo eso falla, escribe la solución mínima.

El resultado son diffs más cortos y menos dependencias. Ya no me encuentro con un date picker de npm donde bastaba un `<input type="date">`. Su propio benchmark habla de un 54% menos de código en promedio, sin quitar validaciones ni manejo de errores.

```text
/plugin marketplace add DietrichGebert/ponytail
/plugin install ponytail@ponytail
```

Son dos mensajes separados: primero uno y después el otro.

## 2. better-claude: los plugins de midudev

[better-claude](https://github.com/midudev/better-claude) es una colección de plugins de [midudev](https://midu.dev) para Claude Code. Los que más noto son estos:

- **commit:** escribes `/commit`, te pregunta si quieres commit y push, solo commit o una rama nueva, y separa tus cambios en commits con formato Conventional Commits, uno por grupo lógico. Corre con Haiku, así que es rápido y barato.
- **sub-meter:** muestra abajo a la derecha cuánto llevas usado de tu suscripción, en la ventana de 5 horas y en la semanal. Así sé cuándo bajar el ritmo antes de quedarme sin uso a mitad de una tarea.
- **image-preview:** pasas el mouse sobre un `[Image #1]` pegado y ves la imagen.

```text
/plugin marketplace add midudev/better-claude
/plugin install commit@better-claude
/plugin install sub-meter@better-claude
```

## 3. site-audit: auditar una web sin salir de la terminal

Este lo hice yo. Es un servidor MCP público y sin clave, con una herramienta, `audit_site`, que revisa una web: SEO básico, metadatos, Open Graph, encabezados de seguridad y si los bots de IA pueden leerla. Lo uso al terminar una página para no subirla con un `og:image` roto o sin `description`.

```bash
claude mcp add --transport http site-audit https://audit.wickz.dev/mcp
```

Después le pides "audita tusitio.com" y te devuelve una puntuación con los problemas y cómo arreglarlos. También se puede añadir en Claude (web o escritorio) como conector personalizado, o en Cursor como servidor HTTP, con la misma URL.

## 4. Claude in Chrome: que Claude vea lo que tú ves

[Claude in Chrome](https://code.claude.com/docs/en/chrome) es la extensión oficial que conecta Claude Code con tu navegador. Claude puede abrir pestañas, hacer clic, llenar formularios, leer la consola y sacar capturas, usando tu Chrome y tus sesiones.

Yo la uso para dos cosas: revisar cómo quedó un cambio en la página real, con errores de consola incluidos, y preparar publicaciones. Los posts de LinkedIn de mis artículos los preparo así: Claude deja todo listo y yo solo reviso y le doy a publicar.

Instalas la extensión desde la Chrome Web Store y luego:

```bash
claude --chrome
```

O dentro de una sesión, `/chrome`. Ahí también puedes dejarla activada por defecto. Los permisos por sitio se manejan desde la extensión, así que decides en qué páginas puede actuar.

## Crea tu propio skill

Si le explicas a Claude lo mismo cada semana, conviértelo en un skill. Es un archivo Markdown en `~/.claude/skills/<nombre>/SKILL.md`:

```markdown
---
name: formato-blog
description: Úsalo cuando escriba un artículo para mi blog.
---

- Entre 600 y 900 palabras, en primera persona.
- Sin "respuesta corta" al inicio: abre con una intro personal.
- Un solo snippet para copiar y un solo enlace al final.
```

Claude lee la `description` para saber cuándo cargarlo. Si la escribes clara, lo usa solo, sin que se lo pidas.

---

Si haces webs y quieres probar el MCP sin instalar nada, [audita tu sitio en audit.wickz.dev](https://audit.wickz.dev/?utm_source=blog&utm_campaign=herramientas-claude-code). Es la misma herramienta, desde el navegador.
