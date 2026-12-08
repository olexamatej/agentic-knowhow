# Hermes Agent

Hermes Agent from Nous Research supports a terminal agent loop, multiple model providers, and optional gateway integrations. A local session is enough for the workshop.

## Install

Run the official installer on Linux or macOS.

```bash
curl -fsSL https://hermes-agent.nousresearch.com/install.sh | bash
hermes --version
```

Open a new terminal if needed. The documentation covers the native Windows installer and other options. [Hermes installation](https://hermesagent.com/docs/getting-started/installation)

## Set up a provider and model

Run `hermes setup` to connect a provider. Run `hermes model` to change the current provider or model. To use a ChatGPT account, select **ChatGPT or Codex Subscription** and complete OAuth. [Hermes providers](https://hermes-agent.nousresearch.com/docs/integrations/providers)

## Run the demo

Review the files in `.agents/skills/` from the repository root. Trust the checkout and open a session.

```bash
hermes skills trust
hermes chat
```

Use `/grilling` with the demo proposal. Use `/skill handoff` for Pocock's skill if your version has a built-in command with the same name. If `hermes skills trust` is unavailable, check your version and the project skills documentation. [Hermes project skills](https://hermesagent.com/docs/user-guide/features/skills#project-local-skills)

[Back to the workshop](../../README.md)
