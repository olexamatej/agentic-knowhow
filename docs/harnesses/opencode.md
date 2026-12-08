# OpenCode

OpenCode is a terminal agent with multiple providers and models. This guide and the project `opencode.json` target OpenCode **v2**.

## Install

Run the official installer on Linux or macOS.

```bash
curl -fsSL https://opencode.ai/v2/install | bash
opencode --version
```

The official documentation also covers npm installation and native Windows builds. Follow the migration guide when upgrading an existing v1 configuration. [Installation](https://opencode.ai/docs/) · [v1 migration](https://opencode.ai/docs/migrate-v1/)

## Sign in and select a model

1. Run `opencode` from the repository root.
2. Enter `/connect` and select a provider. For ChatGPT, choose **OpenAI → Sign in with ChatGPT**.
3. Use `/models` to select an available model. [OpenCode providers](https://opencode.ai/docs/providers/#chatgpt)

## Run the demo

The project [`opencode.json`](../../opencode.json) adds `.agents/skills/` to the OpenCode v2 skill sources. Select `@grilling` in the prompt and add the [demo proposal](../../demo/README.md#plan). [OpenCode skill discovery](https://opencode.ai/docs/skills/)

[Back to the workshop](../../README.md)
