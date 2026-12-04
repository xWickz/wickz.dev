---
key: claude-code-tools
title: "4 tools I use every day with Claude Code"
description: "The plugins and MCP I use most in Claude Code: ponytail, midudev's better-claude, an MCP to audit websites and Claude in Chrome. Plus how to install them."
h1: "4 tools I use every day with Claude Code"
published: 2026-12-05
faqs:
  - q: What's the difference between a skill, a plugin and an MCP?
    a: "A skill is a file with instructions that Claude loads when it's relevant. A plugin is a package that can bring skills, commands, hooks or UI changes, and you install it with /plugin. An MCP is a server that gives Claude new tools, like auditing a website or reading a database."
  - q: Are they free?
    a: All four are. What you need is a Claude account with Claude Code. Claude in Chrome also requires a paid plan (Pro, Max, Team or Enterprise) and doesn't work if you sign in with an API key.
  - q: Do they work outside Claude Code, in Cursor or Codex?
    a: "It depends: ponytail has a version for Codex and other agents, and an MCP like site-audit works in any client that supports MCP over HTTP. The better-claude plugins and the Chrome integration are specific to Claude Code."
---

I use Claude Code almost every day, for my own projects and for clients. At first I used it as it came, and it worked, but there were things I kept repeating every session: "don't add a library for this", "make the commit properly", "check how it looks in the browser". Over time I installed plugins and connected tools, and today there are four I never remove. That said, the fifth one is the most important: **your own judgment**, right?

## 1. ponytail: less code, less over-engineering

[ponytail](https://github.com/DietrichGebert/ponytail) is a plugin that gives Claude the mindset of a lazy senior dev, in the good sense. Before writing code it asks itself a few questions in order: does this need to exist?, is it already in the project?, does the standard library or the browser solve it?, can it be one line? Only if all of that fails does it write the minimal solution.

The result is shorter diffs and fewer dependencies. I no longer find an npm date picker where an `<input type="date">` was enough. Its own benchmark reports about 54% less code on average, without dropping validation or error handling.

```text
/plugin marketplace add DietrichGebert/ponytail
/plugin install ponytail@ponytail
```

Send them as two separate messages: one first, then the other.

## 2. better-claude: midudev's plugins

[better-claude](https://github.com/midudev/better-claude) is a collection of Claude Code plugins by [midudev](https://midu.dev). The ones I notice most:

- **commit:** you type `/commit`, it asks whether you want commit and push, commit only or a new branch, and splits your changes into Conventional Commits, one per logical group. It runs on Haiku, so it's fast and cheap.
- **sub-meter:** shows at the bottom right how much of your subscription you've used, in the 5-hour window and the weekly one. That way I know when to slow down before running out in the middle of a task.
- **image-preview:** hover over a pasted `[Image #1]` and you see the image.

```text
/plugin marketplace add midudev/better-claude
/plugin install commit@better-claude
/plugin install sub-meter@better-claude
```

## 3. site-audit: audit a website without leaving the terminal

I built this one. It's a public MCP server with no key, with one tool, `audit_site`, that checks a website: basic SEO, metadata, Open Graph, security headers and whether AI bots can read it. I use it when I finish a page so I don't ship it with a broken `og:image` or no `description`.

```bash
claude mcp add --transport http site-audit https://audit.wickz.dev/mcp
```

Then ask it to "audit yoursite.com" and it returns a score with the issues and how to fix them. You can also add it in Claude (web or desktop) as a custom connector, or in Cursor as an HTTP server, with the same URL.

## 4. Claude in Chrome: let Claude see what you see

[Claude in Chrome](https://code.claude.com/docs/en/chrome) is the official extension that connects Claude Code to your browser. Claude can open tabs, click, fill forms, read the console and take screenshots, using your Chrome and your sessions.

I use it for two things: checking how a change looks on the real page, console errors included, and preparing posts. That's how I prepare the LinkedIn posts for my articles: Claude gets everything ready and I just review and hit publish.

Install the extension from the Chrome Web Store and then:

```bash
claude --chrome
```

Or, inside a session, `/chrome`. There you can also turn it on by default. Per-site permissions are managed from the extension, so you decide which pages it can act on.

## Create your own skill

If you explain the same thing to Claude every week, turn it into a skill. It's a Markdown file at `~/.claude/skills/<name>/SKILL.md`:

```markdown
---
name: blog-format
description: Use it when I write an article for my blog.
---

- 600 to 900 words, first person.
- No "short answer" at the top: open with a personal intro.
- One snippet to copy and one link at the end.
```

Claude reads the `description` to know when to load it. Write it clearly and it uses it on its own, without you asking.

---

If you build websites and want to try the MCP without installing anything, [audit your site at audit.wickz.dev](https://audit.wickz.dev/?utm_source=blog&utm_campaign=claude-code-tools). It's the same tool, in the browser.
