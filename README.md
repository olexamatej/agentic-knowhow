# Agentic Know-how

A hands-on workshop on coding agents, from running tests to reviewing changes in a separate Git worktree.

## Presentation

```bash
./presentation/start.sh
```

Quartz builds the slides and opens them in your browser. [Requirements and controls](presentation/README.md)

Choose the [20-minute route or the full workshop](NOTES.md#presenter-routes). The [live demo](demo/README.md) includes prompts, a patch to review offline, and a comparison sheet for two agent runs.

## Optional Python exercise

Run from the repo root with Python 3. No agent account is needed for this part.

```bash
python3 -m unittest discover -s demo -v
python3 demo/registration.py '   '
```

The second command prints a blank line. [Decide what should happen](demo/README.md#plan) before asking the agent to edit anything.

## Harnesses

[Codex](docs/harnesses/codex.md) · [OpenCode](docs/harnesses/opencode.md) · [Pi](docs/harnesses/pi.md) · [Hermes](docs/harnesses/hermes.md) · [Antigravity CLI](docs/harnesses/agy.md) · [Claude Code](docs/harnesses/claude-code.md)

## Guides

- [Models, reasoning, and benchmarks](docs/models.md)
- [Harnesses, AGENTS.md, and AgentSync](docs/agents.md)
- [ChatGPT, MetaCentrum and example configs for OpenCode and Pi](docs/providers.md)
- [Example CSV export plan](docs/examples/PLAN.md)
- [MCP, T3 Code, Herdr, Rex, and multi-agent workflows](docs/workflows.md)
- [Matt Pocock’s skills](docs/skills.md)
- [Presentation notes](NOTES.md)
