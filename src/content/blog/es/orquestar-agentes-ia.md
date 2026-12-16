---
key: ai-agent-orchestration
title: "Orquestar agentes de IA: cómo dar el primer paso"
description: "Qué es orquestar agentes de IA, cómo se reparten el trabajo y un ejemplo con dos subagentes de Claude Code listo para copiar."
h1: "Orquestar agentes de IA: cómo dar el primer paso"
published: 2026-12-16
faqs:
  - q: ¿Necesito varios modelos de IA para orquestar agentes?
    a: No. Puedes usar un mismo modelo con instrucciones y responsabilidades distintas para cada agente.
  - q: ¿Cuándo no vale la pena usar varios agentes?
    a: "Cuando la tarea es corta o un solo agente ya la resuelve bien. Cada agente gasta sus propios tokens y añade otro punto donde algo puede fallar."
  - q: ¿Los agentes hablan directamente entre ellos?
    a: "Depende de la herramienta. En el esquema de este artículo no: cada uno le devuelve su resultado al orquestador, y este se lo pasa al siguiente."
---

Seguramente han notado que en las redes se habla mucho de aprender a orquestar agentes de IA porque es el "futuro". Sin embargo, no siempre explican cómo dar el primer paso.

A mí me tocó en un proyecto de CRM en PHP. Usé Antigravity y desplegué tres subagentes: uno configuraba la VPS, con mi revisión; otro hacía una auditoría de seguridad; y el tercero preparaba el proyecto para subirlo a la VPS y probarlo. Tres tareas distintas, cada una con su responsable.

## ¿Qué es orquestar?

Imagina que tienes un proyecto nuevo y necesitas investigar un problema, analizar la información y crear un informe. En lugar de hacerlo todo a mano, le asignas cada tarea a un agente especializado.

Orquestar es, básicamente, coordinar a esos agentes para que trabajen juntos y alcancen un objetivo común.

Y no necesitas 10 agentes ni 10 modelos distintos. Puedes usar un mismo modelo (por ejemplo, Claude) con instrucciones y responsabilidades diferentes para cada agente.

## ¿Cómo funciona?

Una arquitectura básica tiene estas piezas:

- **Usuario:** da la tarea y recibe el resultado.
- **Orquestador:** recibe el objetivo y reparte el trabajo.
- **Investigador:** recopila la información.
- **Analista:** procesa lo que encontró el investigador.
- **Revisor (opcional):** verifica la calidad del análisis.

![Esquema: el usuario le da la tarea al orquestador, que la reparte entre investigador, analista y revisor](/blog/agent-orchestration/roles-es.png)

El orquestador funciona como un director de equipo: decide quién hace qué, cuándo se ejecuta cada tarea y cómo se combinan los resultados.

## Un ejemplo básico

Quieres investigar un nicho de mercado y escribes esto:

> Investiga oportunidades de negocio relacionadas con IoT para pequeñas empresas.

Con dos agentes es suficiente:

1. **El investigador** busca información, identifica oportunidades y guarda las fuentes.
2. **El analista** recibe esas notas, evalúa las oportunidades y saca conclusiones.

Al final, el orquestador reúne todo y te entrega un informe.

![Flujo: el investigador entrega notas, el analista entrega conclusiones y el orquestador arma el informe final](/blog/agent-orchestration/handoff-es.png)

## Pruébalo en Claude Code

En Claude Code, un subagente es un archivo Markdown dentro de `.claude/agents/`, y el orquestador es la conversación principal. Crea estos dos:

`.claude/agents/investigador.md`

```markdown
---
name: investigador
description: Busca información en la web y recopila fuentes sobre un tema.
tools: WebSearch, WebFetch
---

Investiga el tema que te pidan. Devuelve una lista de hallazgos,
cada uno con el enlace a su fuente. No saques conclusiones.
Si no encuentras una fuente, dilo en lugar de inventarla.
```

`.claude/agents/analista.md`

```markdown
---
name: analista
description: Analiza las notas de una investigación y saca conclusiones.
tools: Read
---

Recibes notas con fuentes. Identifica tendencias, compara las
oportunidades y ordénalas de mejor a peor, explicando por qué.
Usa solo lo que está en las notas y señala lo que falte.
```

Después lo pides en la conversación:

```text
Usa el subagente investigador para buscar oportunidades de negocio
de IoT para pequeñas empresas. Luego pásale sus notas al subagente
analista y entrégame un informe de una página con las fuentes.
```

¡Felicidades! Ya tienes una orquestación básica de agentes de IA.

## Ventajas y desventajas

Suena muy bonito, pero tiene sus dos lados. Lo bueno:

- Automatiza tareas repetitivas.
- Divide un problema complejo en tareas más pequeñas.
- Cada agente tiene una responsabilidad clara.
- Varios agentes pueden trabajar en paralelo, siempre que sus tareas sean independientes.

![Comparación: tareas en fila, donde cada una espera a la anterior, y tareas en paralelo, que corren a la vez](/blog/agent-orchestration/parallel-es.png)

Lo que hay que cuidar:

- Cada agente gasta sus propios tokens, así que usar más agentes suele salir más caro.
- Pueden cometer errores o alucinar, y el error de uno le llega al siguiente.
- El sistema se vuelve más complejo.
- Alguien tiene que revisar el resultado. Por eso en el CRM la configuración de la VPS pasaba por mi revisión.

## Otras herramientas

- **[n8n](https://n8n.io/):** automatizaciones visuales que conectan diferentes servicios.
- **[LangGraph](https://www.langchain.com/langgraph):** flujos de agentes con estados y condiciones, en código.
- **[CrewAI](https://www.crewai.com/):** agentes organizados como equipos de trabajo.

En cuanto al modelo, GPT, Claude, Gemini o DeepSeek te sirven para aprender. Empieza con el que ya uses.

## ¿Por dónde recomiendo empezar?

1. Comprende qué son los LLM y los agentes de IA.
2. Aprende a usar la API de algún modelo.
3. Crea un agente con una responsabilidad específica.
4. Enséñale a usar herramientas (*tool calling*).
5. Conecta y coordina dos agentes.
6. Haz proyectos pequeños y sube la complejidad poco a poco.

No necesitas un sistema con 10 agentes desde el primer día. Empieza con uno, entiende cómo funciona y después experimenta con dos o más.

---

Si vas a probarlo en Claude Code, aquí te cuento [las 4 herramientas que uso a diario](/es/blog/herramientas-claude-code/).
