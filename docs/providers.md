# Providers and model access

## ChatGPT account or API key

Signing in with ChatGPT uses your account or workspace's model availability and limits. OpenAI API keys use separate authentication and billing. Access through third-party clients depends on their OAuth support and your account settings. [Codex authentication](https://learn.chatgpt.com/docs/auth?surface=cli) · [ChatGPT and API billing](https://help.openai.com/en/articles/9039756-billing-settings-in-chatgpt-vs-platform)

| Harness | Connecting ChatGPT |
| --- | --- |
| [Codex](harnesses/codex.md#sign-in) | `codex login` → Sign in with ChatGPT |
| [OpenCode v2](harnesses/opencode.md#sign-in-and-select-a-model) | `/connect` → OpenAI → Sign in with ChatGPT |
| [Pi](harnesses/pi.md#sign-in-and-select-a-model) | `/login` → OpenAI ChatGPT Plus/Pro (Codex) |
| [Hermes](harnesses/hermes.md#set-up-a-provider-and-model) | `hermes model` → ChatGPT or Codex Subscription |

Complete the client's sign-in flow and choose from its current model list. Refer to environment variables by name in shared configuration and keep their values outside Git.

## MetaCentrum and e-INFRA CZ

CERIT-SC operates a web chat and an OpenAI-compatible API. Access requires an eligible account, for example a MetaCentrum or Masaryk University account. [Web chat](https://docs.cerit-sc.cz/en/docs/ai-as-a-service/chat-ai) · [API documentation](https://docs.cerit.io/en/docs/ai-as-a-service/ai-api)

1. Sign in to [Chat AI](https://chat.ai.e-infra.cz) and create a personal API key.
2. Use the base URL `https://llm.ai.e-infra.cz/v1`. Fetch your available models with `GET /v1/models` or check the [model status page](https://llm.ai.e-infra.cz/status/).
3. In the harness, configure a custom OpenAI-compatible endpoint with that URL, your key, and the exact model ID. Try a simple tool call to check whether the selected model supports it. [Model catalog](https://docs.cerit.io/en/docs/ai-as-a-service/llm-models)

With the key in `E_INFRA_API_TOKEN`, run this check.

```bash
curl -fsS https://llm.ai.e-infra.cz/v1/models \
  -H "Authorization: Bearer ${E_INFRA_API_TOKEN}"
```

### My e-INFRA configuration

The slides show a shortened version of my OpenCode setup. These files contain just the e-INFRA provider and all five configured models. I removed the API keys. Supply your own credentials privately and check the current model IDs before using them.

| Client | Example | Local file |
| --- | --- | --- |
| OpenCode v1 | [Provider settings](examples/opencode-v1.json) | `~/.config/opencode/opencode.json` |
| Pi | [Model settings](examples/pi-models.json) | `~/.pi/agent/models.json` |

Merge the provider with your existing configuration. The workshop uses OpenCode v2, which changed the provider schema. Use the v2 block below with that version. [OpenCode migration](https://opencode.ai/docs/migrate-v1/) · [Pi custom endpoints](https://docs.pi.dev/latest/models)

### OpenCode v2 example

Add the following `providers` object to your local [`opencode.json`](../opencode.json) and retain the existing `skills` key. The service documentation uses the `coder` alias. You can substitute an exact ID from the model list.

```json
{
  "providers": {
    "e-infra": {
      "name": "e-INFRA CZ",
      "env": ["E_INFRA_API_TOKEN"],
      "package": "@opencode/ai/providers/openai-compatible",
      "settings": {
        "baseURL": "https://llm.ai.e-infra.cz/v1"
      },
      "models": {
        "coder": {
          "name": "CERIT-SC Coder"
        }
      }
    }
  }
}
```

Launch OpenCode from the terminal that has the environment variable and select `e-infra/coder` with `/models`. CERIT-SC has separate instructions for other clients, including Hermes and Claude Code. [OpenCode v2 custom providers](https://opencode.ai/docs/providers/#custom) · [CERIT-SC integrations](https://docs.cerit.io/en/docs/ai-as-a-service/llm-integration)

[Back to the workshop](../README.md)
