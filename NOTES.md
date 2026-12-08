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
| 11 · AGENTS.md | Keep project context and durable rules short. Link detailed Markdown guides and state what the agent must avoid. Some harnesses cap the instruction text they load. |
| 12 · Skills | The shortened grilling skill shows how the description selects a task and the body gives the procedure. |
| 13 · Plugins | The Claude Code review-kit example packages a reviewer subagent in an installable directory. |
| 14 · Workspaces and access | Workspace means the folder the agent starts in. Project trust controls what configuration it loads. Tool permissions and sandboxing control actions and access. |
| 15 · When to plan | Use a plan when requirements are unclear or the change spans components. A local change with a clear check can start directly. |
| 16 · Example plan | CSV export crosses the UI, data, and access rules. Reuse existing filters, add the endpoint and UI, then verify the exported rows. |
| 17 · Subagent definition | The review-kit agent defines its role and read/search tools in Markdown. The parent supplies the diff and approved plan. |
| 18 · Calling a subagent | An explicit Claude Code mention delegates the CSV review. The prompt specifies the input, what to check, and how to report findings. |
| 19 · Parallel work | A code reviewer and documentation reviewer can work independently. Separate Git worktrees isolate concurrent edits. |
| 20 · T3 Code | Show the graphical project and thread list. T3 Code coordinates the connected agents and displays their conversations and changes. |
| 21 · Herdr | Each agent has a terminal pane. The multiplexer groups panes and tracks the status of supported agents. |
| 22 · Rex | Show a terminal workspace with multiple sessions and split panes. The terminal server keeps sessions available. |
| 23 · Reviewing changes | Inspect the actual diff and the checks that ran. A concise summary helps navigate the work while the diff shows scope and behavior changes. |
| 24 · Context window | Show the illustrative 80k of 100k in use. Available files and what fits in a model request are separate. |
| 25 · Compaction | The example drops from 80k to 20k in active context. That is 60k fewer input tokens in the next request if other input stays the same. A long uncompacted history can contribute to usage repeatedly. |
| 26 · Integrations | MCP supplies remote or local tools. Obsidian and Overleaf can provide files. Zed puts an agent alongside the editor. |
| 27 · Omarchy | Desktop workspaces organize the windows I use. The project workspace gives each agent a place to work. |

## References

- [Models and reasoning](docs/models.md) · [ChatGPT file uploads](https://help.openai.com/en/articles/8555545-uploading-files-and-audio-to-chatgpt) · [ChatGPT Projects](https://help.openai.com/en/articles/10169521-projects-in-chatgpt)
- [Harnesses and instructions](docs/agents.md) · [Project trust in Pi](https://docs.pi.dev/latest/security) · [Docker bind mounts](https://docs.docker.com/engine/storage/bind-mounts/)
- [AGENTS.md format](https://agents.md/) · [Codex instruction discovery](https://learn.chatgpt.com/docs/agent-configuration/agents-md#how-codex-discovers-guidance)
- [Grilling skill](.agents/skills/grilling/SKILL.md) · [Skill catalog](docs/skills.md) · [Agent Skills specification](https://agentskills.io/specification)
- [MCP and multi-agent workflows](docs/workflows.md) · [Claude Code subagents](https://code.claude.com/docs/en/sub-agents) · [Pi compaction](https://docs.pi.dev/latest/compaction)
- [Omarchy workspaces](https://omarchy.org/manual/navigation/) · [Zed external agents](https://zed.dev/docs/ai/external-agents)
