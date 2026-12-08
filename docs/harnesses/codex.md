# OpenAI Codex

Codex CLI works on a local repository from the terminal. Permissions determine which files and commands a session can use.

## Install

Run the official installer on Linux, macOS, or WSL.

```bash
curl -fsSL https://chatgpt.com/codex/install.sh | sh
codex --version
```

The documentation covers the Windows installer and other installation methods. [Codex CLI documentation](https://learn.chatgpt.com/docs/cli)

## Sign in

Run `codex login` and select **Sign in with ChatGPT**. On a machine without a local browser, use `codex login --device-auth` when your account or workspace allows it. To use OpenAI API billing, sign in with your API key. [Authentication](https://learn.chatgpt.com/docs/auth?surface=cli)

## Run the demo

Run `codex` from the repository root. Codex loads project instructions from `AGENTS.md` and skills from `.agents/skills/`. Add `$grilling` to your prompt along with the proposal you want to discuss. [Project instructions](https://learn.chatgpt.com/docs/agent-configuration/agents-md) · [Local skills](https://learn.chatgpt.com/docs/build-skills#where-codex-loads-local-skills)

[Back to the workshop](../../README.md)
