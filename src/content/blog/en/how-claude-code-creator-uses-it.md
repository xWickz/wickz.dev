---
key: claude-code-creator-tips
title: "How the creator of Claude Code uses it today"
description: "Boris Cherny shared how he uses Claude Code now. The 5 tips that work on small projects, plus a CLAUDE.md and a skill to copy."
h1: "How the creator of Claude Code uses it today"
published: 2026-12-24
faqs:
  - q: What's the difference between CLAUDE.md and a skill?
    a: "CLAUDE.md loads in every session, so it holds the rules that always apply. A skill loads when it's needed, so it holds procedures, like the steps to test your app."
  - q: How long should a CLAUDE.md be?
    a: "The docs recommend under 200 lines. A longer file uses more context, and Claude follows the instructions less reliably."
---

The creator of Claude Code barely uses the terminal anymore. Crazy, right? And he left us a Christmas present: [a thread on X](https://x.com/bcherny/status/2135821781680509089) with 12 tips on how he works today.

These days he mostly uses Projects: he gives Claude a big task, and Claude splits it between several agents. I don't work at Anthropic and I don't have his team, so here are the 5 you can actually use in your own projects.

## 1. Make Claude check its own work

Boris says this might be the one tip that's as relevant today as it was a year ago.

If Claude can't open your app, "done" only means it wrote the code. If it can open it, click around and read the console, it finds its own mistakes before you do.

He recommends creating a skill called `verify` with the instructions. There's one at the end of this post.

## 2. Ask for the result

With older models you had to spell out every step. Now he asks for things the way he'd ask a coworker.

Instead of this:

> Open every component, find the images, list them in a file, check how big they are and tell me which ones to change.

Try this:

> The home page takes too long to load on mobile. Find the cause, fix it and show me the before and after measurements.

The second one doesn't say how to do it. It says what the problem is and how to tell when it's solved.

## 3. Give it the full context

Boris asks himself: what context would Claude have needed to do this better?

Sometimes it's missing a tool, and that's where an MCP comes in. Other times it's missing something that only exists in your head: who the product is for, how it should look, what data needs protecting. He's experimenting with keeping that in the repo, in three files:

- `docs/PRODUCT.md`
- `docs/DESIGN.md`
- `docs/SECURITY.md`

You don't need all three today. Start with the one that answers whatever you keep repeating to Claude.

## 4. Stop approving every command

He uses auto mode for everything. A second model reviews the actions and decides which ones go through, so you don't have to hit "yes" every two minutes. You switch modes with `Shift+Tab`.

You still need limits. I like to write down what can't happen without asking me first: publishing, deleting data or touching production.

## 5. Ask for something bigger

This is his last tip, and he says it's the one people get wrong the most: we keep asking for tasks sized for older models.

Next time, ask for a bigger version. Instead of "fix this test", try "fix every failing test and find the cause". If it can't do it, try again in a couple of months.

I got to try this on a PHP CRM: I set up three subagents, one on the VPS, one on the security audit and one getting the project ready to deploy. I did review the VPS work myself, though.

## A present: a CLAUDE.md and a skill to copy and paste

This is my version, not Boris's. Change what's in brackets and delete what you don't use.

`CLAUDE.md`, in the project root:

```markdown
# [Project name]

[What it is and who it's for, in one sentence.]

## Commands
- Dev: [pnpm dev]
- Build: [pnpm build]
- Tests: [pnpm test]

## How to work
- I give you the goal; you choose the steps.
- If you're missing something that changes the solution, ask. If not, pick the simplest option and tell me which one it was.
- Fix the cause of the problem, not just the symptom.
- Don't add dependencies without explaining why they're needed.

## Before you say "done"
- Use the `verify` skill.
- Tell me what you tested, what happened and what you couldn't test.

## Ask me before you
- Push, publish or deploy.
- Delete data or run migrations.
- Touch production, payments or credentials.

## Context (read it when the task touches it)
- Product and users: docs/PRODUCT.md
- Design: docs/DESIGN.md
- Security: docs/SECURITY.md
```

`.claude/skills/verify/SKILL.md`:

```markdown
---
name: verify
description: Checks in the running app that a change works. Use it after changing code and before calling a task done.
---

1. Start the app with [pnpm dev] and wait for it to respond at [http://localhost:3000].
2. Open the affected screen and do what a user would do.
3. Also try a case that should fail: an empty field, invalid data or no session.
4. If something visual changed, check it on mobile (375 px) and desktop.
5. Read the console and the server logs. A new error counts as a failure.
6. If something fails, fix it and go back to step 1.
7. Only stop the processes you started.

When you finish, say what you tested, what you saw and what you couldn't check.
A successful build doesn't count as a test.
```

---

If it's a website, you can add one more check: [audit your site at audit.wickz.dev](https://audit.wickz.dev/?utm_source=blog&utm_campaign=how-claude-code-creator-uses-it).
