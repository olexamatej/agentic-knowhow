# Claude Code

Claude Code is Anthropic's terminal coding agent. A session has its own model selection, permissions, and project context.

## Install

Run the official installer on Linux, macOS, or WSL.

```bash
curl -fsSL https://claude.ai/install.sh | bash
claude --version
```

The documentation covers other installation options, including native Windows. [Claude Code documentation](https://code.claude.com/docs/en/overview)

## Sign in and run the demo

1. Run `claude` from the repository root and sign in with an account that has Claude Code access. Use `/login` to switch accounts in an existing session.
2. Select an available model with `/model`.
3. `CLAUDE.md` loads the shared project instructions through `@AGENTS.md`. [Project instructions](https://code.claude.com/docs/en/memory)

Ask Claude to read `.agents/skills/grilling/SKILL.md` and apply it to the demo proposal. To make it available as a native project slash command, copy the entire `grilling` folder into `.claude/skills/`. [Claude Code skills](https://code.claude.com/docs/en/skills)

For outages, limits, or changes in behavior, see the [troubleshooting guide](../models.md#troubleshooting-claude).

## Continue on a phone

In an active Claude Code terminal session, run `/remote-control` and confirm the connection. In the Claude mobile app, open **Code** using the same account and select the session. Watch the tests run, follow subagent progress and send follow-up messages.

Keep the computer awake, connected and running Claude Code. The files and tools stay on that machine. Remote Control requires an eligible subscription and may need organization approval. [Setup and access requirements](https://code.claude.com/docs/en/remote-control)

[Back to the workshop](../../README.md)
