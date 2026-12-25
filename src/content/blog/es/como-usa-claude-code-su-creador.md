---
key: claude-code-creator-tips
title: "Cómo usa Claude Code la persona que lo creó"
description: "Boris Cherny contó cómo usa Claude Code hoy. Los 5 consejos que sí aplican a proyectos pequeños, con un CLAUDE.md y un skill para copiar."
h1: "Cómo usa Claude Code la persona que lo creó"
published: 2026-12-24
faqs:
  - q: ¿Qué diferencia hay entre CLAUDE.md y un skill?
    a: "CLAUDE.md se carga en todas las sesiones, así que ahí van las reglas que aplican siempre. Un skill se carga cuando hace falta, así que ahí van los procedimientos, como los pasos para probar tu app."
  - q: ¿Cuánto debe medir un CLAUDE.md?
    a: "La documentación recomienda menos de 200 líneas. Si es más largo, gasta más contexto y Claude sigue peor las instrucciones."
---

El creador de Claude Code casi no usa la terminal, vaya locura. Y encima nos dejó un regalo de Navidad: [un hilo en X](https://x.com/bcherny/status/2135821781680509089) con 12 consejos sobre cómo trabaja hoy.

Ahora usa sobre todo Projects: le da una tarea grande a Claude, y Claude la reparte entre varios agentes. Yo no trabajo en Anthropic ni tengo su equipo, así que te traigo los 5 que sí puedes aplicar en tus proyectos.

## 1. Haz que Claude revise su propio trabajo

Según Boris, este quizás sea el único consejo que sigue tan vigente como hace un año.

Si Claude no puede abrir tu app, "listo" solo significa que escribió el código. Si puede abrirla, hacer clic y leer la consola, encuentra sus propios errores antes de que los encuentres tú.

Él recomienda crear un skill llamado `verify` con las instrucciones. Al final te dejo uno.

## 2. Pide el resultado

Con modelos anteriores había que explicar todo paso a paso. Ahora él pide las cosas como se las pediría a un compañero.

En vez de esto:

> Abre cada componente, busca las imágenes, anótalas en un archivo, revisa cuánto pesan y dime cuáles cambiar.

Esto:

> La home tarda mucho en cargar en el móvil. Encuentra la causa, arréglala y muéstrame la medición de antes y después.

El segundo no le dice cómo hacerlo, le dice qué problema hay y cómo saber si quedó resuelto.

## 3. Dale el contexto completo

Boris se hace esta pregunta: ¿qué contexto habría necesitado Claude para hacerlo mejor?

A veces falta una herramienta, y ahí entra un MCP. Otras veces falta algo que solo está en tu cabeza: para quién es el producto, cómo debe verse, qué datos hay que proteger. Él está probando a guardar eso en el repo, en tres archivos:

- `docs/PRODUCT.md`
- `docs/DESIGN.md`
- `docs/SECURITY.md`

No hace falta crear los tres hoy. Empieza por el que responda lo que más le repites a Claude.

## 4. Deja de aprobar cada comando

Él usa el modo auto para todo. Un segundo modelo revisa las acciones y decide cuáles pasan, así que no tienes que darle a "sí" cada dos minutos. Cambias de modo con `Shift+Tab`.

Eso no quita que haya límites. Yo prefiero dejar por escrito qué no se hace sin preguntarme: publicar, borrar datos o tocar producción.

## 5. Pídele en grande

Es su último consejo, y dice que es donde más gente se equivoca: seguimos pidiendo tareas del tamaño que aguantaban los modelos de antes.

La próxima vez, pide una versión más grande. En vez de "arregla este test", "arregla todos los que fallan y encuentra la causa". Si no puede, prueba otra vez en un par de meses.

A mí me tocó con un CRM en PHP: puse tres subagentes, uno con la VPS, otro con la auditoría de seguridad y otro preparando el proyecto para subirlo. Eso sí, la VPS la revisaba yo.

## Regalo: un CLAUDE.md y un skill para copiar y pegar

Es mi versión, no la de Boris. Cambia lo que está entre corchetes y borra lo que no uses.

`CLAUDE.md`, en la raíz del proyecto:

```markdown
# [Nombre del proyecto]

[Qué es y para quién, en una frase.]

## Comandos
- Desarrollo: [pnpm dev]
- Build: [pnpm build]
- Tests: [pnpm test]

## Cómo trabajar
- Te doy el objetivo; tú eliges los pasos.
- Si falta un dato que cambia la solución, pregunta. Si no, elige la opción más simple y dime cuál fue.
- Arregla la causa del problema, no solo el síntoma.
- No agregues dependencias sin explicar por qué hacen falta.

## Antes de decir "listo"
- Usa el skill `verify`.
- Dime qué probaste, qué resultado dio y qué no pudiste probar.

## Pregúntame antes de
- Hacer push, publicar o desplegar.
- Borrar datos o ejecutar migraciones.
- Tocar producción, pagos o credenciales.

## Contexto (léelo cuando la tarea lo toque)
- Producto y usuarios: docs/PRODUCT.md
- Diseño: docs/DESIGN.md
- Seguridad: docs/SECURITY.md
```

`.claude/skills/verify/SKILL.md`:

```markdown
---
name: verify
description: Comprueba en la app real que un cambio funciona. Úsalo después de cambiar código y antes de dar una tarea por terminada.
---

1. Levanta la app con [pnpm dev] y espera a que responda en [http://localhost:3000].
2. Abre la pantalla afectada y haz lo mismo que haría un usuario.
3. Prueba también un caso que deba fallar: campo vacío, dato inválido o sin sesión.
4. Si cambió algo visual, revísalo en móvil (375 px) y en escritorio.
5. Lee la consola y los logs del servidor. Un error nuevo cuenta como fallo.
6. Si algo falla, arréglalo y vuelve al paso 1.
7. Cierra solo los procesos que abriste tú.

Al terminar, di qué probaste, qué viste y qué no pudiste comprobar.
Que compile no cuenta como prueba.
```

---

Si es una web, puedes sumar otra comprobación: [audita tu sitio en audit.wickz.dev](https://audit.wickz.dev/?utm_source=blog&utm_campaign=como-usa-claude-code-su-creador).
