# The Slippery Slope of Vibe Coding

Verča just wants a CSV.

![Verča slides from browser chat to coding agents and finally checks their progress on her phone](assets/verca-slope.webp)

### Speaker notes

Follow Verča as she adds CSV export to a reporting app. She starts with a browser tab and ends up directing a team of agents from a tram.

## Verča opens ChatGPT in her browser

### Level · Browser chat

![ChatGPT in a browser with a conversation and a message composer](assets/chatgpt.webp)

She pastes the suggested fix into her editor. The CSV still has 20 of 35 rows.

### Speaker notes

The first CSV only includes the visible page. Verča copies the failing test back into chat. A plain chat can explain code and propose changes. You supply details such as which files are related, what is already modified, and what error you got. ChatGPT Projects can add shared files and instructions. Here the baseline is a browser chat without a connected repository or a local agent. [File uploads](https://help.openai.com/en/articles/8555545-uploading-files-and-audio-to-chatgpt) · [ChatGPT Projects](https://help.openai.com/en/articles/10169521-projects-in-chatgpt) · [Screenshot from OpenAI](https://chatgpt.com/overview/)

## Model, provider, harness

| Component | Role |
| --- | --- |
| Model | Proposes an answer or a tool call |
| Provider | Hosts the model and meters usage |
| Harness | Supplies context and runs permitted tools |

### Speaker notes

For a local terminal tool, Python must be available where the harness runs the command. The model generates text or tool calls from the input it receives. Changing the provider won’t install Python in your checkout. [How Pi works](https://docs.pi.dev/latest/how-pi-works)

## Verča opens a harness

### Level · Local agent

The agent writes a test for all 35 rows, runs it in her checkout and fixes the export.

> ![An orange tabby sniffing the camera lens](assets/cat-nose.webp)
> *pic: unrelated*

### Speaker notes

Her report has 35 matching rows, with 20 on the first page. The agent can test that all 35 reach the CSV without asking her to paste the output. The model proposes each action. The harness executes it when permissions allow and returns the output. A failed test gives the model evidence for the next edit. The same tools can read a notes vault or a folder of logs. [How Pi works](https://docs.pi.dev/latest/how-pi-works)

## Codex

![OpenAI Codex running a coding session in a terminal](assets/codex.webp)

OpenAI’s coding agent in the terminal.

### Speaker notes

The screenshot is the Codex terminal interface. The workflow begins with a coding task in a project workspace. Local Codex can inspect the working tree and use permitted tools. Cloud tasks run in a configured remote environment. [Codex CLI](https://learn.chatgpt.com/docs/cli) · [Screenshot from OpenAI](https://openai.com/index/unlocking-the-codex-harness/)

## Claude Code

![Claude Code welcome screen running in a terminal](assets/claude-code.webp)

Anthropic’s coding agent with skills, hooks and subagents.

### Speaker notes

The terminal session can inspect, edit and test a change. Later we’ll set a model and read-only tools for a Claude Code subagent. [Claude Code overview](https://code.claude.com/docs/en/overview) · [Screenshot from Anthropic](https://claude.com/product/claude-code)

## OpenCode

![OpenCode terminal interface with a prompt and selected provider and model](assets/opencode.webp)

Switch providers and models in one terminal.

### Speaker notes

Point out the selected model in the terminal. OpenCode exposes a provider catalog and supports custom endpoints. The provider supplies the model, while OpenCode runs the coding workflow. [OpenCode providers](https://opencode.ai/docs/providers/) · [Screenshot from OpenCode](https://opencode.ai/terminal)

## Pi

![Pi terminal with a conversation, tool results, prompt, and context usage footer](assets/pi.webp)

A small core you can extend with skills and packages.

### Speaker notes

Pi leaves more of the workflow to your setup. A small core can be extended with skills, TypeScript extensions, prompt templates, and packages. That makes it useful when you want to assemble the harness around your own workflow. [Pi documentation](https://docs.pi.dev/latest) · [Screenshot from Pi](https://docs.pi.dev/latest/usage)

## Hermes Agent

![Hermes Desktop interface with conversation history, tools, and a chat session](assets/hermes.webp)

An assistant for ongoing tasks across files and apps.

### Speaker notes

Hermes can run tasks on your PC when configured with a local backend, or use a backend such as Docker or SSH. The process permissions, enabled tools, and connected accounts determine what it can access. That can include several folders and apps. Its design emphasizes ongoing assistance, which is why it looks different from a minimal Pi session. [Hermes capabilities and backends](https://hermesagent.com/docs) · [Screenshot from Nous Research](https://hermesagent.com/)

## Google Antigravity CLI

Run `agy` in the repo root. Project skills become slash commands.

```text
/skills
/grilling Review the CSV export plan.
```

### Speaker notes

Show how `/grilling` maps to `.agents/skills/grilling/SKILL.md`. This skill helps settle design decisions before implementation. [CLI setup](https://antigravity.google/docs/getting-started/?tab=cli) · [Antigravity skills](https://antigravity.google/docs/skills/)

## Using a ChatGPT account

### Level · Model choice

| Client | Sign in |
| --- | --- |
| Codex CLI | `codex login` → ChatGPT |
| OpenCode v2 | `/connect` → OpenAI → ChatGPT |

OpenAI API keys use separate billing.

### Speaker notes

Complete sign-in off the projector. The account and workspace determine access. An OpenAI API key uses separate API billing. In OpenCode use `/models` after connecting. Show the selected account and model. The guide in `docs/providers.md` also covers Pi and Hermes. [Codex authentication](https://learn.chatgpt.com/docs/auth?surface=cli) · [OpenCode providers](https://opencode.ai/docs/providers/#chatgpt)

## MetaCentrum · e-INFRA CZ

![CERIT-SC service monitor showing available models, queue lengths and uptime](assets/e-infra-status.webp)

[llm.ai.e-infra.cz/status/](https://llm.ai.e-infra.cz/status/)

### Speaker notes

With an eligible account, create a personal key in [Chat AI](https://chat.ai.e-infra.cz) off the projector. Check the queue and uptime, then use GET /v1/models for the IDs your account can access. The screenshot is a snapshot from December 12, 2026. [CERIT-SC API](https://docs.cerit.io/en/docs/ai-as-a-service/ai-api) · [Status page](https://llm.ai.e-infra.cz/status/)

## My OpenCode config

OpenCode v1 · `~/.config/opencode/opencode.json`

```json
{
  "provider": {
    "einfra": {
      "npm": "@ai-sdk/openai-compatible",
      "options": { "baseURL": "https://llm.ai.e-infra.cz/v1" },
      "models": { "glm-5.3": { "id": "glm-5.3", "name": "GLM 5.3" } }
    }
  }
}
```

### Speaker notes

This excerpt shows one model. I removed the credential. The full five-model examples for Pi and OpenCode v1 are in `docs/examples/`. OpenCode v2 uses a different schema. Use the v2 example in `docs/providers.md` for this repository. [OpenCode migration](https://opencode.ai/docs/migrate-v1/) · [CERIT-SC integrations](https://docs.cerit.io/en/docs/ai-as-a-service/llm-integration)

## Terminal-Bench 4.1

![Terminal-Bench 4.1 ranks Copilot Fusion at 71.2%, GPT-6.3 Astra at 68.2%, and Opus 5.5 and Fable 5.2 at 65.8%](assets/benchmark-terminal-bench-4-1.webp)

[December 12, 2026 · All effort levels](https://www.tbench.ai/?efforts=all&version=4.1)

### Speaker notes

The score is the share of tasks resolved. Read the model, effort, agent and uncertainty together. Opus 5.5 and Fable 5.2 both reached 65.8% in Claude Code, with different reported token counts and costs. The costs shown are totals for those benchmark runs. [Live leaderboard](https://www.tbench.ai/?efforts=all&version=4.1)

## Code Arena · React

![Selected Code Arena React ratings. Claude Opus 5.5 scored 1,870, GPT-6.2 Sol 1,762, and Kimi K3.1 Pro 1,695.](assets/benchmark-code-arena-react.webp)

[December 4, 2026 · Human preference votes](https://arena.ai/leaderboard/code/webdev/react)

### Speaker notes

People compare two generated React apps and vote for the one they prefer. Functionality, usability, and design can all affect those votes. [Code Arena methodology](https://arena.ai/blog/code-arena)

## Verča tries a second model

1. Start both runs at the same commit.
2. Give each model the same two-page export task.
3. Compare the tests, diff and time spent correcting it.

### Speaker notes

Use benchmarks for the shortlist. Both runs should export 35 rows while respecting filters and access checks. Compare how each model asks for context, scopes its edits, and verifies the result. Those are preferences I care about when I pick a model.

## Reasoning effort

| Effort | Example |
| --- | --- |
| Low | Rename a label and update its test |
| Medium | Add a CSV option to a report |
| High | Trace a mismatch between export and report filters |

More effort can take more time and tokens.

### Speaker notes

Effort controls the reasoning requested. “Thinking” can refer to a mode or a displayed summary. Settings vary by model. On models that offer xhigh or max, reserve those for stubborn problems. Compare runs with the same prompt and tools. [OpenAI reasoning](https://developers.openai.com/api/docs/guides/reasoning) · [Claude thinking summaries](https://platform.claude.com/docs/en/build-with-claude/extended-thinking)

## Personal and project rules

### Level · Rules & skills

| Scope | Where to put it |
| --- | --- |
| Personal · Codex | `~/.codex/AGENTS.md` |
| Personal · Claude Code | `~/.claude/CLAUDE.md` |
| Project | `AGENTS.md` in the repo root |
| One task | The prompt or `PLAN.md` |

### Speaker notes

Keep language and response preferences in your personal file. Put the team’s test command in the repository. This workshop’s `CLAUDE.md` imports `@AGENTS.md` so both clients share the same rules. [Codex instruction discovery](https://learn.chatgpt.com/docs/agent-configuration/agents-md) · [Claude Code memory](https://code.claude.com/docs/en/memory)

## Keep AGENTS.md short

Codex loads project instructions before it starts work.

**Example** · A 5,000-token guide in a 100,000-token window takes up **5%** before the agent reads your code.

Cached input can cost less. It still takes up space.

### Speaker notes

A long export guide would follow Verča into an unrelated task like renaming a button. Its tokens can count again on subsequent calls that carry the instructions forward. The example uses illustrative token counts. Codex caps combined project instructions at 32 KiB by default, measured in bytes. [Codex instruction discovery](https://learn.chatgpt.com/docs/agent-configuration/agents-md#how-codex-discovers-guidance) · [Prompt caching](https://developers.openai.com/api/docs/guides/prompt-caching)

## What belongs in AGENTS.md

Keep rules that apply across tasks and are easy to miss.

```markdown
# Workshop repo

- Keep live exercises in demo/. Use fictional data.
- Use only the Python standard library.
- After behavior changes, run this from the repo root.
  python3 -m unittest discover -s demo -v
```

### Speaker notes

Show the workshop’s actual AGENTS.md. Point to the project boundary, data rule, dependency constraint and exact verification command. Leave personal preferences in the user’s settings and one-off requirements in the task prompt. [AGENTS.md format](https://agents.md/)

## AGENTS.md and on-demand guides

Put the condition and path in `AGENTS.md`. Keep the full procedure in the guide.

```markdown
- When editing slides, read presentation/README.md first.
- When adding a model provider, follow docs/providers.md.
```

A slide edit needs the presentation guide. The provider guide stays out of context.

### Speaker notes

These are real paths in this workshop. The plain-text reference tells the agent when to open a file. It does not automatically import its contents. For directory-specific rules, Codex also checks nested AGENTS.md files along the path from the project root to the working directory. [Codex project instructions](https://learn.chatgpt.com/docs/agent-configuration/agents-md)

## AgentSync

![AgentSync preview of one instruction template rendered for a selected computer and harness](assets/agentsync.webp)

[Sync personal instructions and skills across machines](https://agentsync.krejzac.cz/)

### Speaker notes

Point out the paths under each harness and the machine selector on the right. One template can adapt to a computer’s operating system or editor. [AgentSync screenshot](https://agentsync.krejzac.cz/) · [Source and setup](https://github.com/Padi142/agentsync)

## Skills

A skill saves a process you would otherwise explain every time.

| Skill | Repeated task |
| --- | --- |
| `grilling` | Settle design decisions before coding |
| `tdd` | Reproduce a bug with a failing test |
| `project-review` | Apply a rubric to each submission |

### Speaker notes

The first two are included in this repository. The next slide shows a custom example for a class that starts every project from the same template. The skill description helps the harness decide when to load the instructions. [Skill specification](https://agentskills.io/specification)

## A project review skill

`.agents/skills/project-review/SKILL.md`

```markdown
---
name: project-review
description: Review a submission against the starter project.
---
Compare with the supplied starter commit.
Skip unchanged template code. Check student edits and tests.
For each finding, give file:line, impact and a failing example.
```

### Speaker notes

This is an example skill. Give it a trusted starter revision and the grading rubric. A student can change a file supplied by the template, so compare the changes before deciding what to ignore. The output format makes reviews easier to compare. [Agent Skills specification](https://agentskills.io/specification)

## Plugins

Verča shares her review skill, a reviewer subagent and an issue tracker connection in one plugin.

> ![A tuxedo cat sitting upright in an armchair](assets/cat-chair.webp)
> *pic: unrelated*

### Speaker notes

A skill explains how to review. A subagent can do the review in a separate context. An MCP server can fetch the issue. A plugin lets a team distribute these pieces together. [Claude Code plugin components](https://code.claude.com/docs/en/plugins/components)

## Workspaces, trust and access

### Level · Worktrees

| Setting | Controls |
| --- | --- |
| Workspace | Starting folder or checkout |
| Project trust | Which project settings can load |
| Permissions | Which actions need approval |
| Sandbox | Files and network the process can reach |

### Speaker notes

The workspace gives the agent a starting point. The sandbox enforces access limits. A container can isolate the process by mounting only the relevant checkout and limiting network access. The exact controls depend on the harness. [Pi project trust](https://docs.pi.dev/latest/security) · [Docker bind mounts](https://docs.docker.com/engine/storage/bind-mounts/)

## Give the agent a worktree

![Terminal creating a separate Git worktree for demo/export, listing both folders and checking the new branch](assets/worktree.webp)

Verča gives the agent `../export` and keeps working in her original checkout.

### Speaker notes

Create a separate checkout with `git worktree add -b demo/export ../export HEAD`. Open the new folder in the harness. It starts at the current commit without your uncommitted edits. Both worktrees share Git history. Restrict write permissions separately if the original folder must be off limits. Screenshot from a local workshop clone. [Git worktree](https://git-scm.com/docs/git-worktree)

## When to plan

**One clear fix** · Edit it and run the relevant test.

**CSV export** · Agree on rows, filters and permissions before changing the query and UI.

### Speaker notes

A plan makes open decisions, dependencies, and verification visible before the agent touches files. A rename in one file can start with an edit. CSV export crosses the UI, data, and access rules, so it benefits from a plan. The `grilling` skill can surface the decisions the plan depends on.

## A plan in Markdown

![PLAN.md open in Vim showing the scope and four tasks for CSV export](assets/plan.webp)

Verča saves the scope and checks in `PLAN.md` so another agent can pick them up.

### Speaker notes

This example lives in `docs/examples/PLAN.md`. The scope covers every matching page and keeps access checks in place. The checklist names the work and the test cases. Share the file with the implementing agent. Screenshot from a local Vim session.

## Verča delegates the lookup

### Level · Subagents

1. The lead agent reads `PLAN.md`.
2. A smaller model finds the filter and permission checks.
3. The lead agent reuses them and tests the export.

### Speaker notes

You can also hand the plan to a different implementation model. In Claude Code, a subagent runs with its own context and returns findings to the parent. Use a cheaper model for a bounded lookup. Keep judgment calls and the final check with the lead. [Claude Code subagents](https://code.claude.com/docs/en/sub-agents)

## Set the subagent model

`.claude/agents/report-scout.md`

```markdown
---
name: report-scout
description: Locate report filters and access checks.
model: haiku
tools: Read, Grep, Glob
---
Return the relevant functions and file:line references.
```

### Speaker notes

This Claude Code example explicitly selects Haiku for read-only exploration. The main session can use a larger model. Choose a model available to your account. Ask the parent to use report-scout to trace the report query before implementing the plan. [Subagent configuration and model selection](https://code.claude.com/docs/en/sub-agents)

## Parallel review

> Run two read-only subagents in parallel. One checks the CSV diff against `PLAN.md`. The other checks the user guide against the new behavior. Combine their findings with file and line references.

### Speaker notes

Both reviewers need the actual change. Give them the same diff or commit. A separate worktree at HEAD cannot see uncommitted edits elsewhere. Keep short sequential work in one session, since every subagent uses its own tokens. [Claude Code delegation](https://code.claude.com/docs/en/sub-agents)

## T3 Code

![T3 Code desktop with a project and thread sidebar and an active agent session](assets/t3-code.webp)

Manage agent threads and inspect changes side by side.

### Speaker notes

The screenshot shows agents and threads inside one T3 Code workspace. T3 Code coordinates the coding harnesses you connect, such as Codex, Claude Code, or OpenCode. [T3 Code product page and screenshot](https://t3.codes/)

## Herdr

![Herdr terminal with the workshop source on the left and a passing test run on the right](assets/herdr.webp)

One terminal workspace. Separate panes for code and checks.

### Speaker notes

This is a local Herdr terminal session running the workshop code. Start the agent in a pane and keep the tests visible alongside it. The sidebar can also show the state of supported agents. [Herdr agent tracking](https://herdr.dev/tui/docs/agents/)

## Rex

![Rex terminal workspace with a session sidebar and split panes](assets/rex.webp)

Keep terminal sessions available across reconnects.

### Speaker notes

Rex groups terminal sessions, while T3 Code brings agent threads and changes into a graphical view. Herdr is another terminal-first option with agent status. The agent still runs in whichever harness you started. [Rex concepts](https://www.superlogical.com/rex/docs/what-is-rex) · [Screenshot from Superlogical](https://www.superlogical.com/rex)

## Reviewing an agent’s changes

| Check | Where to look |
| --- | --- |
| Agreed scope | Original prompt or `PLAN.md` → Scope |
| Changed files | `git status --short` |
| Changed lines | `git diff HEAD` |
| Behavior | Rerun the checks from the plan |

### Speaker notes

Scope is what you agreed to change. In the example, exporting all pages is in scope. Changing who can see a report is outside it. Run the commands in the agent’s worktree. Inspect untracked files separately. For committed work, compare the branch with its base, for example `git diff master...HEAD`. [Git diff](https://git-scm.com/docs/git-diff) · [Git status](https://git-scm.com/docs/git-status)

## The context window

Instructions, history, file excerpts and tool results share a budget with the model’s response.

```text
In use       ████████████████░░░░   80k / 100k
```

### Speaker notes

The example numbers are illustrative. A folder may be accessible even though the model only receives selected files. In Pi the footer shows context usage separately from accumulated usage. A short new message can still carry a long history into the next request. [Pi terminal usage](https://docs.pi.dev/latest/usage) · [Pi sessions and context](https://docs.pi.dev/latest/sessions)

## Token use on the next call

OpenAI API · History counts again when carried forward.

```text
Existing context       80,000
New input               + 500
                       ──────
Input tokens           80,500
```

Cache hits can lower the price. Output is billed separately.

### Speaker notes

This is one OpenAI API request with no other changes. The 80k represents active input. An empty 80k window incurs no such charge. Prior inputs count even with previous_response_id. Cached reads can be cheaper and cache writes may have a separate rate. Check usage.input_tokens and usage.input_tokens_details.cached_tokens. A task may make several model calls as tools return results. A ChatGPT subscription has its own usage rules. [Conversation state](https://developers.openai.com/api/docs/guides/conversation-state) · [Prompt caching](https://developers.openai.com/api/docs/guides/prompt-caching) · [Account access](https://learn.chatgpt.com/docs/auth?surface=cli)

## Reuse the prompt cache

Verča keeps related tasks in one session. The unchanged start of each request can be reused.

```text
80,000 cached × 0.10  +  500 new  =  8,500
```

At a 10% cache read rate, 80,500 input tokens cost as much as 8,500 uncached ones.

### Speaker notes

Keep shared instructions and tools stable. Append the new request while the cached prefix is still available. A hit requires a matching prefix and an existing entry. This example assumes a 10% read rate, 500 ordinary input tokens and no new cache writes. It excludes the earlier write and output. Rates and expiry vary. Check the actual cache read count in your usage report. [OpenAI prompt caching](https://developers.openai.com/api/docs/guides/prompt-caching) · [Anthropic cache pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)

## Compaction has a cost

`/compact` reads the history and generates a summary.

```text
Before       ████████████████░░░░  80k
After        ████░░░░░░░░░░░░░░░░  20k
```

A short follow-up can be cheaper with a cache hit. Compact when you need room.

### Speaker notes

Summarizing a long thread can be expensive. Replacing older messages can also break the cached match from that point onward. Later calls may benefit from the smaller context. Keep the decisions, changed files and next check. For unrelated work, start a fresh session. [Claude Code costs](https://code.claude.com/docs/en/costs) [Pi compaction](https://docs.pi.dev/latest/compaction)

## MCP in practice

### Level · Integrations

**Model Context Protocol** connects an agent to tools and data.

> Use `openaiDeveloperDocs` to find where Codex looks for project skills. Cite the page, then list the skills in this checkout.

### Speaker notes

Use the setup in `docs/workflows.md` and check `/mcp` in Codex. The docs server supplies the discovery rule. The harness reads the files locally. [MCP introduction](https://modelcontextprotocol.io/docs/getting-started/intro) · [OpenAI Docs MCP](https://learn.chatgpt.com/learn/docs-mcp)

## Working beyond code

- **Obsidian** · A vault of linked Markdown notes
- **Overleaf** · LaTeX files in a checkout or export
- **Zed** · An agent alongside the editor

### Speaker notes

MCP is a connection protocol. Obsidian and Overleaf can also supply ordinary files the harness reads directly. Zed is where you can show the agent alongside the editor. [MCP introduction](https://modelcontextprotocol.io/docs/getting-started/intro) · [Obsidian storage](https://help.obsidian.md/Files+and+folders/How+Obsidian+stores+data) · [Overleaf Git](https://docs.overleaf.com/integrations-and-add-ons/git-integration-and-github-synchronization/git-integration) · [Zed external agents](https://zed.dev/docs/ai/external-agents)

## A knowledge graph for project notes

![Example graph with the CSV export plan linked to notes on filter behavior, access rules, UI flow, and the release checklist](assets/project-notes-graph.webp)

Follow links from the CSV plan to past decisions.

### Speaker notes

Each node is a Markdown note and each line represents a link. The example uses a small set of explicit links. Show the local graph for one note and ask the harness what decisions the linked notes contain. [Obsidian Graph view](https://obsidian.md/help/plugins/graph)

## Cucklinux experience — Omarchy

- **Code** · Zed and the local harness
- **Reference** · Browser and documentation
- **Review** · Agent sessions, tests and diffs

### Speaker notes

This is my desktop setup. Omarchy workspaces organize my windows. Each coding agent has its own project workspace and access permissions. [Omarchy workspaces](https://omarchy.org/manual/navigation/)

## Verča leaves her desk

### Level · Remote control

1. Run `/remote-control` in the active Claude Code session.
2. Open **Code** in the Claude mobile app and select the session.
3. Watch the subagents work and send follow-ups.

The computer stays on and Claude Code keeps running.

### Speaker notes

Verča leaves her computer awake and connected while the tests run. Her phone shows the same conversation and subagent progress. The checkout and tools stay on her computer. Remote Control requires an eligible account and may need organization approval. The CLI status panel can also show a QR code. [Claude Code Remote Control](https://code.claude.com/docs/en/remote-control)

## Verča on the tram

**Agent** · All 35 rows exported. Tests passed.

> ![An upside-down tabby spilling out of a cardboard box](assets/cat-box.webp)
> *pic: unrelated*

### Speaker notes

Verča started by copying code between tabs. Now she gets the test results on the tram. She finally has her CSV.

## Models and context

| Term | What it means |
| --- | --- |
| Model | Generates answers and requests tool calls |
| Provider | Hosts the model and meters usage |
| Harness | Supplies context and runs permitted tools |
| Reasoning effort | How much reasoning the model should use |
| Context window | Token budget for one request and its response |
| Prompt cache | Reuses a matching prefix at a lower input price |
| Compaction | Spends tokens now to shorten later requests |

### Speaker notes

Verča’s 80,500-token request can cost less when the cache matches. It still occupies the same space. Compaction creates room by replacing older messages with a summary. For a model comparison, keep the prompt, harness and starting commit fixed.

## From rules to review

| Term | How Verča uses it |
| --- | --- |
| AGENTS.md | Keep shared rules short and link to detailed guides |
| Skill | Reuse a process such as TDD or code review |
| Plugin | Package skills, agents and integrations |
| MCP | Connect the agent to external tools and data |
| Git worktree | Give the agent a separate checkout |
| PLAN.md | Agree on export scope and acceptance tests |
| Subagent | Delegate a lookup or run reviews in parallel |
| Diff and tests | Inspect edits and verify all 35 rows export |

### Speaker notes

Project trust controls which settings load. Permissions and sandboxing limit actions and access. A worktree separates edits. For the review, compare the actual diff with the plan and rerun the tests. The smaller model can trace filters while the lead handles implementation.

## Tool cheat sheet

| Task | Tools from the workshop |
| --- | --- |
| Start in a browser | ChatGPT |
| Work in a repo | Codex, Claude Code, OpenCode, Pi, Antigravity |
| Run ongoing tasks | Hermes Agent |
| Connect a model | ChatGPT sign-in, API key, e-INFRA CZ |
| Compare models | Terminal-Bench, Code Arena |
| Sync instructions | AgentSync |
| Manage sessions | T3 Code, Herdr, Rex |
| Follow work on mobile | Claude Code Remote Control |

### Speaker notes

Verča started with ChatGPT in a browser and finished by checking a local session from her phone. Zed puts the agent next to the code, Obsidian links project notes, Overleaf supplies LaTeX files and Omarchy organizes the desktop. The repository has setup guides for each harness.
