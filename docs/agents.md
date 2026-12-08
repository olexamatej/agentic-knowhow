# Harnesses and agent instructions

A harness takes the task, assembles project context, calls the model, and runs permitted tools. The model can use a tool result to decide the next step. This is how an agent can locate code, edit it, and respond to a failed test. [How Pi works](https://docs.pi.dev/latest/how-pi-works)

1. The user supplies a goal and acceptance criteria.
2. The harness combines the task with project instructions and prior results.
3. The model responds or requests a tool call, such as reading a file or running a test.
4. The harness checks permissions, runs the action, and returns the result.
5. The loop continues until the task is done, a decision is needed, or a limit is reached.

## What goes where

| File or tool | Purpose |
| --- | --- |
| [`AGENTS.md`](../AGENTS.md) | Durable project instructions, including the test command. |
| [`CLAUDE.md`](../CLAUDE.md) | Imports shared instructions into Claude Code sessions. |
| [`SKILL.md`](../.agents/skills/tdd/SKILL.md) | Reusable workflow with optional references or scripts. |
| Prompt | Goal, constraints, and acceptance criteria for this task. |
| [MCP](workflows.md#mcp) | Tools or resources supplied by another service. |

## Writing AGENTS.md

- Give exact commands and specify the working directory when it matters.
- Record agreements that are hard to infer from code, such as which data is suitable for testing or who owns a module.
- Link to detailed guides. In large repositories, put area-specific instructions in their directories when the harness supports it. [AGENTS.md format](https://agents.md/) · [Codex project instructions](https://learn.chatgpt.com/docs/agent-configuration/agents-md)
- Configure access and permissions in the harness or environment. The Markdown file supplies context to the model.

## Writing a skill

A skill has its own directory and a `SKILL.md` file with YAML front matter. The `name` identifies it and the `description` explains when to use it. The body describes the workflow. Depending on the harness, the full instructions are loaded when selected and supporting files are read as needed. [Agent Skills specification](https://agentskills.io/specification)

Compare `grill-me`, which calls `grilling`, with `tdd`, which has supporting files. [Skill catalog](skills.md) · [Harness setup](../README.md#harnesses)

## AgentSync

AgentSync synchronizes global instructions across tools and machines. In its web app, draft a shared template, connect a machine with **Add a Machine**, and preview the resulting instructions for a harness. It also supports selecting skills from public GitHub repositories at pinned revisions. A checkout of the workshop already contains its project instructions. [AgentSync](https://agentsync.krejzac.cz/) · [Source repository](https://github.com/Padi142/agentsync)

[Back to the workshop](../README.md)
