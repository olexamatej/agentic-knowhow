# The Slippery Slope of Vibe Coding

## Presenter routes

- **Short workshop, about 20 minutes.** Use 01–06 for the agent loop, 18–24 for instructions and skills, 26–31 for worktrees and delegation, 36–40 for review and token use, then 45–46 for remote control and the ending. Jump to `#slide-47` for the three recap tables.
- **Full workshop.** Follow [Verča’s CSV export](presentation/content/index.md) from a browser tab to a tram ride. Follow Verča down the slide as she picks up each new capability. Select a numbered stop to jump to that level. Press **N** for speaker notes and sources. Use **F** to give screenshots more space.
- **Optional lab.** The [Python exercise](demo/README.md) runs separately. The [CSV plan](docs/examples/PLAN.md) is a design example for a reporting app.

[Build the deck](presentation/README.md) before presenting. The screenshots are embedded for offline use. For live examples, sign in privately and [prepare the documentation server](docs/workflows.md#mcp).

## Slide cues

| Slide | Talking point |
| --- | --- |
| 01 · Introduction | Verča wants a CSV of all 35 matching rows, split across two pages. |
| 02 · Browser chat | She pastes code into ChatGPT, applies the suggestion and gets only the 20 visible rows. |
| 03 · Model, provider, harness | The model proposes actions. The provider serves it. The harness executes permitted tools. |
| 04 · First harness | The agent can now write and run a test for all 35 rows, change the code and rerun it. |
| 05 · Codex | Point out the terminal session inside a local checkout. |
| 06 · Claude Code | Introduce the client used for the later subagent example. |
| 07 · OpenCode | Point out the provider and model selector. |
| 08 · Pi | Show the footer and mention extensions and reusable skills. |
| 09 · Hermes | Explain how the selected backend and accounts affect access across folders and apps. |
| 10 · Antigravity CLI | Show the mapping from a project skill to a slash command in [agy](docs/harnesses/agy.md). |
| 11 · ChatGPT account | [Sign-in paths](docs/providers.md) differ across clients. API billing is separate. |
| 12 · MetaCentrum | Show the [service monitor](https://llm.ai.e-infra.cz/status/), queue lengths and uptime. Use the API model list for exact IDs. |
| 13 · My OpenCode config | One model fits on screen. Show the key-free [OpenCode v1](docs/examples/opencode-v1.json) and [Pi](docs/examples/pi-models.json) files. The [v2 setup](docs/providers.md#opencode-v2-example) uses another schema. |
| 14 · Terminal-Bench 4.1 | The [December 12 snapshot](presentation/content/assets/benchmark-terminal-bench-4-1.webp) includes GPT-6.3 Astra in Codex. Compare the tied Opus and Fable runs on cost and token use. |
| 15 · Code Arena React | Human votes reflect functionality, usability and design preferences. |
| 16 · Second model | Verča compares two runs at the same commit using the [comparison sheet](demo/README.md#compare). |
| 17 · Effort | Separate the requested effort from a visible thinking summary. |
| 18 · Personal and project rules | Personal files hold preferences. Show how [CLAUDE.md](CLAUDE.md) imports [AGENTS.md](AGENTS.md) in this repo. |
| 19 · Keep AGENTS.md short | A 5k-token guide takes up 5% of a 100k context window even on a cache hit. |
| 20 · What belongs in AGENTS.md | Show the [workshop rules](AGENTS.md), the allowed edit area, the dependency constraint and the exact test command. |
| 21 · Conditional reading | In the root file, give a trigger and a path. A slide edit calls for [the presentation guide](presentation/README.md). Provider configuration calls for [the provider guide](docs/providers.md). |
| 22 · AgentSync | Point out the template, machine selector and the personal file paths in the [AgentSync](https://agentsync.krejzac.cz/) screenshot. |
| 23 · Skills | Compare a design interview, test-driven development and a repeated review process. |
| 24 · Project review | Supply the starter revision. Skip unchanged boilerplate and review edits even inside template files. Require evidence in a consistent format. |
| 25 · Plugins | A team can package the review workflow and its tools together. |
| 26 · Workspaces | Distinguish the starting folder, project trust, tool permissions and sandbox limits. |
| 27 · Worktrees | Point out the two branches at the same commit. Open the new folder in the harness. A worktree alone does not restrict file access. |
| 28 · Planning | A local fix can start with a test. An export spanning several components needs decisions about rows and permissions. |
| 29 · PLAN.md | Show [the plan](docs/examples/PLAN.md). Its Scope section defines the intended behavior. The tasks supply checks. |
| 30 · Delegation | Hand off a lookup from the plan. Keep the final implementation and verification with the lead. |
| 31 · Subagent model | In [Claude Code](https://code.claude.com/docs/en/sub-agents), assign Haiku to the read-only report scout. The parent can run a different model. |
| 32 · Parallel review | Supply the same diff to both reviewers and combine their findings. |
| 33 · T3 Code | Show project threads, the conversation and the review area. |
| 34 · Herdr | The terminal shows workshop code on the left and the test result on the right. |
| 35 · Rex | Show persistent sessions and panes. |
| 36 · Review | Find scope in the prompt or plan. Inspect status and diff in the correct worktree, then rerun the checks. |
| 37 · Context window | Distinguish capacity from the tokens currently in use. |
| 38 · Next call | If 80,000 tokens carry over and 500 are added, the request has 80,500 input tokens. Price depends on cache usage and the model. A task may require several calls. |
| 39 · Cache reuse | Follow up before the cache expires. The example uses a 10% read rate. The 8,500 figure expresses relative input cost, while the context still contains 80,500 tokens. |
| 40 · Compaction | Summarizing a large history uses tokens and may change which parts hit the cache. The shorter history can save input on later turns. |
| 41 · MCP | The docs server supplies a lookup rule. The local checkout supplies the actual skill list. |
| 42 · Other sources | Obsidian and Overleaf can supply local files. Zed hosts the editing session. |
| 43 · Knowledge graph | Follow the CSV plan’s links to decisions about access and filters. |
| 44 · Omarchy | Desktop workspaces organize windows. The agent works in a project folder with its own access rules. |
| 45 · Remote Control | Verča leaves Claude Code running on her computer and follows the same session in the [mobile app](docs/harnesses/claude-code.md#continue-on-a-phone). |
| 46 · Verča on the tram | Her first attempt exported 20 rows. She gets the result for all 35 on her phone. |
| 47 · Models and context | Distinguish the model, provider and harness. Cache hits reduce cost while compaction frees context. |
| 48 · From rules to review | Trace the export from repo instructions to a separate checkout, delegated work and verified results. |
| 49 · Tool cheat sheet | Match the tools to their jobs, from browser chat to remote control. |

## References

- [Claude Code Remote Control](https://code.claude.com/docs/en/remote-control) · [Claude Code costs](https://code.claude.com/docs/en/costs) · [Cache read and write rates](https://platform.claude.com/docs/en/build-with-claude/prompt-caching)
- [Models and reasoning](docs/models.md) · [Terminal-Bench 4.1](https://www.tbench.ai/?efforts=all&version=4.1) · [Code Arena React](https://arena.ai/leaderboard/code/webdev/react)
- [Harnesses and instructions](docs/agents.md) · [Codex instruction discovery](https://learn.chatgpt.com/docs/agent-configuration/agents-md) · [Claude Code memory](https://code.claude.com/docs/en/memory)
- [Skill catalog](docs/skills.md) · [Agent Skills specification](https://agentskills.io/specification) · [MCP and multi-agent workflows](docs/workflows.md)
- [Git worktrees](https://git-scm.com/docs/git-worktree) · [Conversation state](https://developers.openai.com/api/docs/guides/conversation-state) · [Prompt caching](https://developers.openai.com/api/docs/guides/prompt-caching) · [Pi compaction](https://docs.pi.dev/latest/compaction)
- [Obsidian Graph view](https://obsidian.md/help/plugins/graph) · [Omarchy workspaces](https://omarchy.org/manual/navigation/) · [Zed external agents](https://zed.dev/docs/ai/external-agents)
