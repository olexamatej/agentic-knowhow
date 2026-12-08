# Integrations and multi-agent workflows

## GUI and terminal

| Tool | What to show |
| --- | --- |
| [T3 Code](https://t3.codes/) | Open this checkout, choose an installed and authenticated harness, and inspect its diff when the task finishes. [Supported tools and installers](https://github.com/pingdotgg/t3code) |
| [Herdr](https://herdr.dev/) | Run the agent in one pane and tests in another. Observe the session state in the terminal multiplexer. [Agent integrations](https://herdr.dev/tui/docs/agents/) |
| [Rex](https://www.superlogical.com/rex/docs/what-is-rex) | Organize terminal tools into panes and sessions. Rex includes a skill for managing panes and tabs. [Agent integration](https://www.superlogical.com/rex/docs/automate/agent-skill) |

A single agent session and a separate pane for `git diff` and tests are enough for the workshop. Check the project, branch, and account before using an IDE or GitHub integration so you can tell where edits and pull requests will land.

## MCP

**Model Context Protocol** gives agents access to tools, resources, and prompt templates from a server. A harness can launch a local MCP server over standard input and output or connect to a remote one over Streamable HTTP. A GitHub server can expose issues and pull requests. A documentation server provides references. [Introduction to MCP](https://modelcontextprotocol.io/docs/getting-started/intro)

Add the public OpenAI documentation server to your Codex CLI configuration for the demo.

```bash
codex mcp add openaiDeveloperDocs --url https://developers.openai.com/mcp
codex mcp list
```

Open a new session, run `/mcp`, and ask “Use openaiDeveloperDocs to find where Codex discovers project skills. Cite the source.” If you added the server for the demo, remove it with `codex mcp remove openaiDeveloperDocs`. For authenticated servers, choose permissions that match the operations you need. [OpenAI Docs MCP](https://learn.chatgpt.com/learn/docs-mcp) · [MCP in Codex](https://learn.chatgpt.com/docs/extend/mcp?surface=cli)

## Multi-agent workflows

Parallelize tasks that produce independent results. For example, one agent can edit a function while another reviews the design against the acceptance criteria with read access. Review the finished diff after implementation. A harness with delegation can assign work to a subagent. You can also run separate sessions.

1. Give each agent a scope, an input, and an expected output. Ask reviewers to cite the file, the behavior, and the reason for each finding.
2. Use separate worktrees when agents edit concurrently. This command creates a new branch at the current `HEAD` in a neighboring folder. Give a reviewer a particular diff or commit when reviewing work in progress.
3. Check the final diff and run tests in the worktree that contains the combined changes. [Git worktree](https://git-scm.com/docs/git-worktree)

```bash
git worktree add -b demo/second-agent ../agentic-knowhow-second HEAD
```

[Back to the workshop](../README.md)
