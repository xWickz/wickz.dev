---
key: ai-agent-orchestration
title: "AI agent orchestration: how to take the first step"
description: "What orchestrating AI agents means, how they split the work, and a copy-paste example with two Claude Code subagents."
h1: "AI agent orchestration: how to take the first step"
published: 2026-12-16
faqs:
  - q: Do I need several AI models to orchestrate agents?
    a: No. You can use a single model and give each agent its own instructions and responsibilities.
  - q: When are multiple agents not worth it?
    a: "When the task is short or a single agent already handles it well. Every agent spends its own tokens and adds one more place where something can go wrong."
  - q: Do the agents talk to each other directly?
    a: "It depends on the tool. In the setup from this article they don't: each one returns its result to the orchestrator, which passes it on to the next."
---

You've probably noticed how much people on social media talk about learning to orchestrate AI agents because it's "the future". What they don't always explain is how to take the first step.

I got my first taste of it on a PHP CRM project. I used Antigravity and launched three subagents: one configured the VPS, with me reviewing its work; another ran a security audit; and the third got the project ready to deploy to the VPS and tested it. Three different jobs, each with its own owner.

## What does orchestrating mean?

Say you have a new project and you need to research a problem, analyze what you find and write a report. Instead of doing it all by hand, you give each task to a specialized agent.

Orchestrating is simply coordinating those agents so they work together toward a shared goal.

And you don't need 10 agents or 10 different models. You can use a single model (Claude, for example) and give each agent different instructions and responsibilities.

## How does it work?

A basic setup has these pieces:

- **User:** hands over the task and gets the result.
- **Orchestrator:** takes the goal and splits up the work.
- **Researcher:** gathers the information.
- **Analyst:** makes sense of what the researcher found.
- **Reviewer (optional):** checks the quality of the analysis.

![Diagram: the user gives the task to the orchestrator, which splits it between researcher, analyst and reviewer](/blog/agent-orchestration/roles-en.png)

Think of the orchestrator as a team lead: it decides who does what, when each task runs and how the results come together.

## A basic example

You want to research a market niche, so you write:

> Find IoT business opportunities for small businesses.

Two agents are enough:

1. **The researcher** looks for information, spots opportunities and keeps the sources.
2. **The analyst** takes those notes, weighs the opportunities and draws conclusions.

Finally, the orchestrator puts everything together and hands you a report.

![Flow: the researcher delivers notes, the analyst delivers findings and the orchestrator writes the final report](/blog/agent-orchestration/handoff-en.png)

## Try it in Claude Code

In Claude Code, a subagent is a Markdown file inside `.claude/agents/`, and the orchestrator is your main conversation. Create these two:

`.claude/agents/researcher.md`

```markdown
---
name: researcher
description: Searches the web and gathers sources on a topic.
tools: WebSearch, WebFetch
---

Research the topic you are given. Return a list of findings,
each with a link to its source. Don't draw conclusions.
If you can't find a source, say so instead of making one up.
```

`.claude/agents/analyst.md`

```markdown
---
name: analyst
description: Analyzes research notes and draws conclusions.
tools: Read
---

You receive notes with sources. Identify trends, compare the
opportunities and rank them from best to worst, explaining why.
Use only what is in the notes and point out what is missing.
```

Then ask for it in the conversation:

```text
Use the researcher subagent to find IoT business opportunities for
small businesses. Then pass its notes to the analyst subagent and
give me a one-page report with the sources.
```

Congratulations! You now have a basic AI agent orchestration.

## Pros and cons

It sounds great, but there are two sides to it. The good:

- It automates repetitive tasks.
- It breaks a complex problem into smaller tasks.
- Each agent has one clear responsibility.
- Several agents can work in parallel, as long as their tasks are independent.

![Comparison: tasks in sequence, where each waits for the one before, and tasks in parallel, running at the same time](/blog/agent-orchestration/parallel-en.png)

What to watch out for:

- Every agent spends its own tokens, so more agents usually means a bigger bill.
- Agents can make mistakes or hallucinate, and one agent's mistake gets passed on to the next.
- The system gets more complex.
- Someone has to check the result. That's why I reviewed the VPS configuration on the CRM project.

## Other tools

- **[n8n](https://n8n.io/):** visual automations that connect different services.
- **[LangGraph](https://www.langchain.com/langgraph):** agent workflows with state and conditions, in code.
- **[CrewAI](https://www.crewai.com/):** agents organized as teams.

As for the model, GPT, Claude, Gemini and DeepSeek are all fine for learning. Start with the one you already use.

## Where should you start?

1. Understand what LLMs and AI agents are.
2. Learn to use the API of one model.
3. Build one agent with a specific responsibility.
4. Teach it to use tools (*tool calling*).
5. Connect and coordinate two agents.
6. Build small projects and add complexity little by little.

You don't need a 10-agent system on day one. Start with one, understand how it works, then experiment with two or more.

---

If you're going to try this in Claude Code, here are [the 4 tools I use every day](/en/blog/claude-code-tools-i-use/).
