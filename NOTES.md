# The Slippery Slope of Vibe Coding

Talking points for the [slide deck](presentation/content/index.md). Start with the limits of plain browser chat, introduce the harness, then explain how tools and plugins extend what it can do.

| Slide | Talking point |
| --- | --- |
| 01 · Introduction | The progression starts with a model answering a chat message. Each later step gives it more useful context or a way to take action. |
| 02 · Limits of browser ChatGPT | An ordinary browser chat has no automatic access to the files, branch, diff, or terminal on your PC. You choose the input and handle verification. Projects and connected tools can provide additional context. |
| 03 · Why use a harness? | Give the agent a folder to work in. Repository code, a notes vault, or a folder of plain-text documents can all be useful inputs. |
| 04 · Tool calls | The model can request a file by path. The harness invokes the tool and returns the contents or error, so the model can decide what to do next. |
| 05 · Codex | OpenAI's coding agent works on a repository and can show what it changed. The screenshot shows the terminal client. |
| 06 · Claude Code | Anthropic's coding workflow supports skills, hooks, and custom subagents. The reviewer example later uses its plugin format. |
| 07 · OpenCode | The terminal interface lets you choose a provider and a model. Point to the selected model in the screenshot. |
| 08 · Pi | Pi starts with a minimal core. Skills, extensions, and packages let you assemble the workflow around it. |
| 09 · Hermes Agent | Hermes can work across permitted folders and apps on the configured machine. Memory, schedules, and messaging support ongoing tasks. A local, Docker, or SSH backend changes the environment it can reach. |
| 10 · What each tool gives you | Recap the starting workflow for all six tools. Folder access still depends on the harness, tools, and permissions. |
| 11 · Terminal-Bench 4.1 | The December 2026 leaderboard snapshot includes GPT-6.2 Sol, Kimi K3.1 Pro, Claude Opus 5.5, and other models. Read the harness and reasoning effort alongside each score. |
| 12 · Code Arena React | The December 4 snapshot rates models from votes on generated React apps. Use it to talk about where taste plays a role. |
| 13 · Picking a model | Use benchmarks for a shortlist. Try the same real task in the same harness. The final choice is mostly taste. |
| 14 · Reasoning effort | Use GPT-6.2 Sol to explain low through max. Higher effort can use more time and tokens. Try a higher setting when the task needs deeper investigation. |
| 15 · AGENTS.md | Keep project context and durable rules short. Link detailed Markdown guides and state what the agent must avoid. Some harnesses cap the instruction text they load. |
| 16 · Skills | The shortened grilling skill shows how the description selects a task and the body gives the procedure. |
| 17 · When a skill is worth it | Reuse a process you keep explaining. Matt Pocock’s grilling skill can challenge a CSV export plan by asking whether to export the current page or all matching rows. |
| 18 · What plugins can add | A plugin can package skills, subagents, MCP servers, or hooks. Feature Dev ships specialist subagents for code exploration, design, and review. |
| 19 · Example plugin | The sample Claude Code review-kit packages a reviewer subagent in an installable directory. |
| 20 · Workspaces and access | Workspace means the folder the agent starts in. Project trust controls what configuration it loads. Tool permissions and sandboxing control actions and access. |
| 21 · When to plan | Use a plan when requirements are unclear or the change spans components. A local change with a clear check can start directly. |
| 22 · Example plan | CSV export crosses the UI, data, and access rules. Reuse existing filters, add the endpoint and UI, then verify the exported rows. |
| 23 · Plan and build with different models | Use Astra at high effort to work out the decisions and write PLAN.md. Give Sol the plan, repo, and checks. Review the diff against the plan. |
| 24 · When to use subagents | Delegate independent tasks, specialist reviews, or large investigations. Keep short sequential work in one session. |
| 25 · Asking for parallel subagents | The prompt explicitly asks for two agents, each with a read-only task and a reporting format. The parent waits and summarizes both results. |
| 26 · Subagent definition | The review-kit agent defines its role and read/search tools in Markdown. The parent supplies the diff and approved plan. |
| 27 · Calling a named subagent | An explicit Claude Code mention delegates the CSV review. The prompt specifies the input, what to check, and how to report findings. |
| 28 · T3 Code | Show the graphical project and thread list. T3 Code coordinates the connected agents and displays their conversations and changes. |
| 29 · Herdr | Each agent has a terminal pane. The multiplexer groups panes and tracks the status of supported agents. |
| 30 · Rex | Show a terminal workspace with multiple sessions and split panes. The terminal server keeps sessions available. |
| 31 · Reviewing changes | Inspect the actual diff and the checks that ran. A concise summary helps navigate the work while the diff shows scope and behavior changes. |
| 32 · Context window | Show the illustrative 80k of 100k in use. Available files and what fits in a model request are separate. |
| 33 · Compaction | The example drops from 80k to 20k in active context. That is 60k fewer input tokens in the next request if other input stays the same. A long uncompacted history can contribute to usage repeatedly. |
| 34 · Integrations | MCP supplies remote or local tools. Obsidian and Overleaf can provide files. Zed puts an agent alongside the editor. |
| 35 · Knowledge graph | Show how Obsidian’s local graph connects a plan to its decisions. The agent can follow the same links in the Markdown files. |
| 36 · Omarchy | Desktop workspaces organize the windows I use. The project workspace gives each agent a place to work. |

## References

- [Models and reasoning](docs/models.md) · [ChatGPT file uploads](https://help.openai.com/en/articles/8555545-uploading-files-and-audio-to-chatgpt) · [ChatGPT Projects](https://help.openai.com/en/articles/10169521-projects-in-chatgpt)
- [Terminal-Bench 4.1 leaderboard](https://www.tbench.ai/?efforts=all&version=4.1) · [Code Arena React leaderboard](https://arena.ai/leaderboard/code/webdev/react)
- [Harnesses and instructions](docs/agents.md) · [Project trust in Pi](https://docs.pi.dev/latest/security) · [Docker bind mounts](https://docs.docker.com/engine/storage/bind-mounts/)
- [AGENTS.md format](https://agents.md/) · [Codex instruction discovery](https://learn.chatgpt.com/docs/agent-configuration/agents-md#how-codex-discovers-guidance)
- [Grilling skill](.agents/skills/grilling/SKILL.md) · [Skill catalog](docs/skills.md) · [Agent Skills specification](https://agentskills.io/specification)
- [MCP and multi-agent workflows](docs/workflows.md) · [Claude Code subagents](https://code.claude.com/docs/en/sub-agents) · [Pi compaction](https://docs.pi.dev/latest/compaction)
- [Feature Dev plugin](https://claude.com/plugins/feature-dev) · [Obsidian Graph view](https://obsidian.md/help/plugins/graph)
- [Omarchy workspaces](https://omarchy.org/manual/navigation/) · [Zed external agents](https://zed.dev/docs/ai/external-agents)
