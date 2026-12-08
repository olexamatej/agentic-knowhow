# Pi

Pi is a terminal coding harness with multiple providers. It supports skills, prompt templates, and extensions.

## Install

Use the official installer on Linux or macOS.

```bash
curl -fsSL https://pi.dev/install.sh | sh
pi --version
```

With a supported Node.js version, you can also use `npm install -g --ignore-scripts @earendil-works/pi-coding-agent`. See the documentation for requirements and other options. [Pi documentation](https://docs.pi.dev/latest)

## Sign in and select a model

Run `pi`, enter `/login`, and select a provider. For a ChatGPT account, choose **OpenAI ChatGPT Plus/Pro (Codex)** if available. Use `/model` or `Ctrl+L` to select a model. Pi also supports API keys for providers that offer them. [Pi coding agent](https://github.com/earendil-works/pi/tree/main/packages/coding-agent)

## Run the demo

Run `pi` from the repository root and confirm project trust when prompted. Pi then discovers the project skills in `.agents/skills/`. Use `/skill:grilling` with the demo proposal. You can also load a particular skill with `pi --skill .agents/skills/grilling`. [Pi skills](https://docs.pi.dev/latest/skills) · [Project trust](https://docs.pi.dev/latest/security)

[Back to the workshop](../../README.md)
