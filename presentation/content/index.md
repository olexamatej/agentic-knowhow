# The Slippery Slope of Vibe Coding

Browser chat, project context, and what coding agents add.

### Speaker notes

The starting point is an ordinary browser chat. Each step adds a capability, from reading a file to making a change or delegating work.

## Limits of browser ChatGPT

![ChatGPT in a browser with a conversation and a message composer](assets/chatgpt.webp)

- Plain chat starts with your messages and attachments.
- Local files, Git changes, and terminal output need to be shared or connected.
- You apply and verify suggested changes in your own workspace.

### Speaker notes

A plain chat can explain code and propose changes. You supply details such as which files are related, what is already modified, and what error you got. ChatGPT Projects can add shared files and instructions. Here the baseline is a browser chat without a connected repository or a local agent. [File uploads](https://help.openai.com/en/articles/8555545-uploading-files-and-audio-to-chatgpt) · [ChatGPT Projects](https://help.openai.com/en/articles/10169521-projects-in-chatgpt) · [Screenshot from OpenAI](https://chatgpt.com/overview/)

## Why use a harness?

- It gives the agent direct access to a folder, subject to permissions.
- In a repository, that means source files, project instructions, and the current diff.
- The same setup works for organizing notes, comparing documents, or summarizing logs.

### Speaker notes

Open a repo, a notes vault, or a folder of plain-text documents. The harness lets the agent find and read the files it needs through tools. It sends the relevant context to the model as the task progresses. [How Pi works](https://docs.pi.dev/latest/how-pi-works)

## How a harness runs a tool

1. The model requests a tool call and supplies arguments, such as a file path.
2. The harness invokes the tool if permissions allow it.
3. The harness returns the result so the model can decide what to do next.

### Speaker notes

A file read returns contents. A search returns matches. Returning the result closes the loop. The model can answer from what it learned or request another action. Which actions are available depends on which tools the harness exposes. [How Pi works](https://docs.pi.dev/latest/how-pi-works)

## Codex

![OpenAI Codex running a coding session in a terminal](assets/codex.webp)

- OpenAI's coding agent for working in a repository.
- Reads and changes files, runs checks, and reports what changed.
- Available in the terminal, editor, desktop app, and cloud.

### Speaker notes

The screenshot is the Codex terminal interface. The workflow begins with a coding task in a project workspace. Local Codex can inspect the working tree and use permitted tools. Cloud tasks run in a configured remote environment. [Codex CLI](https://learn.chatgpt.com/docs/cli) · [Screenshot from OpenAI](https://openai.com/index/unlocking-the-codex-harness/)

## Claude Code

![Claude Code welcome screen running in a terminal](assets/claude-code.webp)

- Anthropic's coding agent, shown here in the terminal.
- Project instructions, skills, hooks, and custom subagents shape how it works.
- A team can package a reviewer or a workflow as a plugin.

### Speaker notes

Codex and Claude Code both work on repositories and can inspect, edit, and verify a change. The later plugin and subagent slides use Claude Code's extension format as a concrete example. [Claude Code overview](https://code.claude.com/docs/en/overview) · [Screenshot from Anthropic](https://claude.com/product/claude-code)

## OpenCode

![OpenCode terminal interface with a prompt and selected provider and model](assets/opencode.webp)

- Open-source coding agent with a choice of model providers.
- One interface for switching between different models.
- Project settings can define tools, permissions, and integrations.

### Speaker notes

Point out the selected model in the terminal. OpenCode exposes a provider catalog and supports custom endpoints. The provider supplies the model, while OpenCode runs the coding workflow. [OpenCode providers](https://opencode.ai/docs/providers/) · [Screenshot from OpenCode](https://opencode.ai/terminal)

## Pi

![Pi terminal with a conversation, tool results, prompt, and context usage footer](assets/pi.webp)

- Minimal terminal harness with a small core.
- Pick a model provider and add the skills or extensions you need.
- The transcript and footer make tool calls and context usage visible.

### Speaker notes

Pi leaves more of the workflow to your setup. A small core can be extended with skills, TypeScript extensions, prompt templates, and packages. That makes it useful when you want to assemble the harness around your own workflow. [Pi documentation](https://docs.pi.dev/latest) · [Screenshot from Pi](https://docs.pi.dev/latest/usage)

## Hermes Agent

![Hermes Desktop interface with conversation history, tools, and a chat session](assets/hermes.webp)

- General-purpose assistant for tasks across files, apps, and projects.
- A local backend can work across folders its process can access.
- Memory, scheduled tasks, and messaging integrations support ongoing work.

### Speaker notes

Hermes can run tasks on your PC when configured with a local backend, or use a backend such as Docker or SSH. The process permissions, enabled tools, and connected accounts determine what it can access. That can include several folders and apps. Its design emphasizes ongoing assistance, which is why it looks different from a minimal Pi session. [Hermes capabilities and backends](https://hermesagent.com/docs) · [Screenshot from Nous Research](https://hermesagent.com/)

## What each tool gives you

| Tool | Starting point |
| --- | --- |
| ChatGPT GUI | A conversation with files you share |
| Codex | OpenAI's agent working on a code change |
| Claude Code | Anthropic's coding agent with project workflows |
| OpenCode | A coding agent with multiple provider options |
| Pi | A minimal terminal harness you can extend |
| Hermes Agent | An ongoing assistant across folders and apps |

### Speaker notes

Several harnesses can run on the same machine and read local folders. Their starting workflows are the useful distinction. Actual access depends on the environment, permissions, and tools you enable.

## Terminal-Bench 4.1

![Selected Terminal-Bench 4.1 results. Claude Opus 5.5 resolved 65.8%, GPT-6.2 Sol 61.5%, and Kimi K3.1 Pro 59.7%.](assets/benchmark-terminal-bench-4-1.webp)

Selected runs as of December 8, 2026. [Terminal-Bench leaderboard](https://www.tbench.ai/?efforts=all&version=4.1)

### Speaker notes

The score is the share of terminal tasks resolved. Read the model, harness, and effort together. For example, Kimi ran in Claude Code for this result. The lines show the leaderboard’s reported uncertainty.

## Code Arena · React

![Selected Code Arena React ratings. Claude Opus 5.5 scored 1,870, GPT-6.2 Sol 1,762, and Kimi K3.1 Pro 1,695.](assets/benchmark-code-arena-react.webp)

Selected ratings from December 4, 2026. [Code Arena React leaderboard](https://arena.ai/leaderboard/code/webdev/react)

### Speaker notes

People compare two generated React apps and vote for the one they prefer. Functionality, usability, and design can all affect those votes. [Code Arena methodology](https://arena.ai/blog/code-arena)

## How I pick a model

1. Use benchmarks to make a shortlist.
2. Try the same real task with each model in the same harness.
3. Go with the one whose questions, diffs, and follow-ups feel right.

The final choice is mostly taste. The vibe matters when you work with it every day.

### Speaker notes

For example, try an ambiguous feature request or a bug in your own project. Compare how each model asks for context, scopes its edits, and verifies the result. Those are preferences I care about when I pick a model.

## Reasoning effort

Higher effort gives the same model more room to think.

| GPT-6.2 Sol | When I’d try it |
| --- | --- |
| `low` | Rename a label and update its test. |
| `medium` | Add a CSV option using an existing pattern. |
| `high` | Trace why export and report filters disagree. |
| `xhigh` or `max` | Diagnose a stubborn bug with several plausible causes. |

### Speaker notes

Higher effort can take longer and use more tokens. Keep the task, model, and harness the same when comparing levels. [OpenAI’s effort settings](https://developers.openai.com/api/docs/guides/deployment-checklist#set-up-reasoningeffort)

## AGENTS.md

Give the agent short project context, rules, and links to deeper docs.

```markdown
# Project instructions

- This repo is a coding-agent workshop.
- Live demo changes belong in demo/.
- Do not use real customer data.
- For details, read [Agent guide](docs/agents.md).
```

### Speaker notes

Put the durable instructions near the top. In a complex project, link architecture notes or a runbook and say when to read each one. Include explicit prohibitions such as “Do not edit generated files.” Use permissions or a sandbox to enforce access boundaries. Codex caps combined project instructions at 32 KiB by default, configurable via `project_doc_max_bytes`. [AGENTS.md format](https://agents.md/) · [Codex instruction discovery](https://learn.chatgpt.com/docs/agent-configuration/agents-md#how-codex-discovers-guidance)

## Skills

A skill gives the model a reusable procedure. Here is a shortened version of `grilling/SKILL.md`.

```markdown
---
name: grilling
description: Challenge a plan before implementation.
---
Ask about the unresolved decisions.
Recommend an answer and wait for a reply.
```

### Speaker notes

The description says when the skill applies. The body describes the process. Skills can also link to reference files. A direct request such as “Use the grilling skill to review this plan” gives the harness an explicit starting point. [Agent Skills specification](https://agentskills.io/specification)

## When a skill is worth it

Save a skill when you keep giving the agent the same process, such as challenging a feature brief before coding.

> Use Matt Pocock’s `grilling` skill on my CSV export plan. Start by asking what the export should include.

The agent might ask whether the CSV should include all matching rows or just the current page, recommend an answer, and wait for your decision.

### Speaker notes

Pocock's skill groups questions whose prerequisites are settled, recommends answers, and waits before opening the next round. The same process applies to the next ambiguous feature. [Upstream `grilling` skill](https://github.com/mattpocock/skills/tree/9169c92c5e536f285f006f878095963b4afc675e/skills/productivity/grilling)

## What plugins can add

A plugin bundles capabilities you can install and share.

- **Skills** give the agent a repeatable workflow.
- **Subagents** take on a role such as reviewing a diff.
- **MCP servers** expose tools such as looking up a GitHub issue.
- **Hooks** run on events such as a file edit.

**Feature Dev** includes subagents for exploring, designing, and reviewing changes.

### Speaker notes

Feature Dev shows how one bundle can supply several related specialists. The GitHub plugin is an example of a tool integration. [Feature Dev plugin](https://claude.com/plugins/feature-dev) · [Claude Code plugin components](https://code.claude.com/docs/en/plugins/components)

## Example plugin with a subagent

This sample Claude Code plugin bundles a review subagent.

```text
review-kit/
├── .claude-plugin/plugin.json
└── agents/diff-reviewer.md
```

The enabled plugin exposes `review-kit:diff-reviewer`.

### Speaker notes

The manifest names the plugin `review-kit`. The agent file defines the reviewer's instructions and can limit its tools. This is an example of a plugin layout. Other plugins can package skills or connect tools through MCP. [Claude Code plugin components](https://code.claude.com/docs/en/plugins/components)

## Workspaces, trust, and access

| Setting | What it controls |
| --- | --- |
| Workspace | Which folder or checkout the agent starts in |
| Project trust | Which project settings or extensions can load |
| Permissions | Which actions the harness allows or asks you to approve |
| Sandbox | Which files and network destinations the process can reach |

### Speaker notes

The workspace gives the agent a starting point. The sandbox enforces access limits. A container can isolate the process by mounting only the relevant checkout and limiting network access. The exact controls depend on the harness. [Pi project trust](https://docs.pi.dev/latest/security) · [Docker bind mounts](https://docs.docker.com/engine/storage/bind-mounts/)

## When to ask for a plan

| Shape of the change | Starting point |
| --- | --- |
| Clear, local change with an obvious check | Make the change and verify it |
| Unclear requirements or multiple affected components | Inspect the code and agree on a plan first |

### Speaker notes

A plan makes open decisions, dependencies, and verification visible before the agent touches files. A rename in one file can start with an edit. CSV export crosses the UI, data, and access rules, so it benefits from a plan. The `grilling` skill can surface the decisions the plan depends on.

## What a plan looks like

**Example task** · Add CSV export to a reporting app.

1. Reuse the report's active filters and permission checks.
2. Add the export endpoint, then connect it to the report page.
3. Verify that exported rows match the filtered report and respect access rules.

### Speaker notes

The plan states where to reuse existing behavior, orders the work, and defines what counts as success. If the requirements are ambiguous, settle whether the CSV includes all matching results or only the visible page before editing.

## Plan with one model, build with another

1. **Plan with GPT-6.2 Astra (high).** Agree on export scope and permissions. Save the plan in `PLAN.md`.
2. **Build with GPT-6.2 Sol (medium).** Give it the plan and repo. Ask it to implement and run the checks.
3. **Review the diff** against the plan.

### Speaker notes

Use the more capable model to settle decisions. A clear plan makes implementation easier to hand off. Try “Read PLAN.md, implement the export, run the listed checks, and flag anything that needs a new decision.” [OpenAI model comparison](https://developers.openai.com/api/docs/models#flagship-models)

## When subagents help

A subagent handles one assigned task in its own context and reports back.

- **Independent work** can run in parallel, such as reviewing a diff and checking its docs.
- **Focused review** gives a specialist the diff, the plan, and a clear checklist.
- **Large investigations** can return a short summary to the main conversation.

### Speaker notes

Keep small, sequential tasks in one session. Extra agents use their own tokens and the parent has to brief them and check their results. [When to use subagents in Claude Code](https://code.claude.com/docs/en/sub-agents#choose-between-subagents-and-main-conversation)

## Asking for parallel subagents

> Use two read-only subagents in parallel. Have one check the CSV diff against the plan and the other check how the user guide explains export filters. Ask both for findings with file and line references. Wait for both, then summarize.

Give each subagent a clear task, its inputs, and the output you want.

### Speaker notes

This plain-language prompt works in harnesses that support delegation. Each agent can start with the supplied artifacts. The parent combines their findings. For concurrent edits, use separate Git worktrees. [Git worktrees](https://git-scm.com/docs/git-worktree)

## What a subagent definition looks like

`review-kit/agents/diff-reviewer.md`

```markdown
---
name: diff-reviewer
description: Review report changes for regressions.
tools: Read, Grep, Glob
---
Review the supplied diff against the plan.
Report findings with file and line references.
```

### Speaker notes

This is the agent file from the plugin example. The parent supplies the diff and plan, and the reviewer can read and search the relevant files. Its own instructions and allowed tools match the narrower review task. [Claude Code subagent configuration](https://code.claude.com/docs/en/sub-agents)

## Calling a named subagent

**Example prompt in Claude Code**

> @agent-review-kit:diff-reviewer Review the CSV export diff against the plan. Check filters and access rules. Return findings with file and line references.

The parent agent delegates the task. The reviewer works in its own context and returns findings.

### Speaker notes

The example assumes the review plugin is enabled. The mention selects the reviewer for one task. The brief identifies the input, what to look for, and the expected output. The parent can use those findings to request a fix or complete the review. [Explicit subagent invocation](https://code.claude.com/docs/en/sub-agents#invoke-subagents-explicitly)

## T3 Code

![T3 Code desktop with a project and thread sidebar and an active agent session](assets/t3-code.webp)

- Graphical workspace for coordinating coding agents.
- Switch between project threads and see what each agent is doing.
- Inspect changes alongside the conversation.

### Speaker notes

The screenshot shows agents and threads inside one T3 Code workspace. T3 Code coordinates the coding harnesses you connect, such as Codex, Claude Code, or OpenCode. [T3 Code product page and screenshot](https://t3.codes/)

## Herdr

![Herdr terminal multiplexer with a workspace sidebar and multiple panes](assets/herdr.webp)

- Terminal multiplexer with separate panes for running agents.
- Switch between workspaces and see which agents need attention.
- Keep your terminal view while several sessions continue working.

### Speaker notes

Each agent still runs in a real terminal pane. Herdr recognizes supported agents and shows their state in the workspace list. [Herdr agent tracking](https://herdr.dev/tui/docs/agents/) · [Screenshot from the Herdr showcase](https://herdr.dev/)

## Rex

![Rex terminal workspace with a session sidebar and split panes](assets/rex.webp)

- Terminal workspace built around sessions, windows, and split panes.
- Keep long-running agent sessions available through its terminal server.
- Open the session you need and continue in that terminal.

### Speaker notes

Rex groups terminal sessions, while T3 Code brings agent threads and changes into a graphical view. Herdr is another terminal-first option with agent status. The agent still runs in whichever harness you started. [Rex concepts](https://www.superlogical.com/rex/docs/what-is-rex) · [Screenshot from Superlogical](https://www.superlogical.com/rex)

## Reviewing an agent's changes

- **Scope** defines the files or behavior the agent may change.
- **The diff** shows which lines actually changed.
- **Verification** shows which checks ran, what passed, and what still needs review.

### Speaker notes

A useful handoff identifies the affected behavior and the main files. A review focuses on the actual patch, unrelated changes, and the evidence the agent provides for its claims. The diff and the agent's summary tell different parts of the story.

## The context window

The context window is the token budget for a model request. Instructions, chat history, file excerpts, and tool results all take up space.

```text
Example      80k / 100k tokens in context
             ████████████████░░░░
```

Some of the remaining space is needed for the response.

### Speaker notes

The example numbers are illustrative. A folder may be accessible even though the model only receives selected files. In Pi the footer shows context usage separately from accumulated usage. A short new message can still carry a long history into the next request. [Pi terminal usage](https://docs.pi.dev/latest/usage) · [Pi sessions and context](https://docs.pi.dev/latest/sessions)

## Compaction saves room

Compaction summarizes older turns so later requests carry less history.

```text
Example      Tokens in active context
Before       ████████████████░░░░  80k
After        ████░░░░░░░░░░░░░░░░  20k
```

That is **60k fewer input tokens** in the next request in this example. Without compaction, the long context can keep contributing to input usage on later turns.

### Speaker notes

Pi supports manual `/compact` and automatic compaction. Preserve key decisions, changed files, and the next step when summarizing. Compaction frees space for future requests. The summary itself may use tokens, and actual billing depends on the provider and prompt caching. [Pi compaction](https://docs.pi.dev/latest/compaction)

## Connecting more sources

- **MCP** connects tools from other apps and services.
- **Obsidian** gives the harness a folder of Markdown notes.
- **Overleaf** gives it LaTeX files through a local checkout or export.
- **Zed** puts an agent next to your editor.

### Speaker notes

MCP is a connection protocol. Obsidian and Overleaf can also supply ordinary files the harness reads directly. Zed is where you can show the agent alongside the editor. [MCP introduction](https://modelcontextprotocol.io/docs/getting-started/intro) · [Obsidian storage](https://help.obsidian.md/Files+and+folders/How+Obsidian+stores+data) · [Overleaf Git](https://docs.overleaf.com/integrations-and-add-ons/git-integration-and-github-synchronization/git-integration) · [Zed external agents](https://zed.dev/docs/ai/external-agents)

## A knowledge graph for project notes

![Example graph with the CSV export plan linked to notes on filter behavior, access rules, UI flow, and the release checklist](assets/project-notes-graph.webp)

- Use Obsidian’s local graph to see the notes linked to a plan.
- Ask the agent to read the plan and follow its links for context.

### Speaker notes

Each node is a Markdown note and each line represents a link. The example uses a small set of explicit links. Show the local graph for one note and ask the harness what decisions the linked notes contain. [Obsidian Graph view](https://obsidian.md/help/plugins/graph)

## Cucklinux experience — Omarchy

- **Coding workspace** · Zed and the local harness.
- **Reference workspace** · Browser and documentation.
- **Terminal or T3 Code** · Agent sessions, changed files, and diffs.

### Speaker notes

This is my desktop setup. Omarchy workspaces organize my windows. Each coding agent has its own project workspace and access permissions. [Omarchy workspaces](https://omarchy.org/manual/navigation/)
