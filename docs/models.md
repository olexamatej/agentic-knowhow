# Models and reasoning

A **model** processes input tokens and generates output, such as text or a tool call. A **provider** hosts the model and handles authentication, quotas, and billing. A **harness** builds the context, runs permitted tools, and returns their results to the model. The outcome depends on all three. [How Pi works](https://docs.pi.dev/latest/how-pi-works)

## Browser chat and repository agents

A browser chat works with the text, attachments, and tools available in its session. A local coding agent can inspect multiple files, edit the working tree, and verify a change with tests. A web product can also run an agent, for example in a cloud checkout. When comparing sessions, check where they run, what they can read, and which actions they can take. [Local Codex CLI](https://learn.chatgpt.com/docs/cli) · [Antigravity remote agents](https://antigravity.google/docs/remote-agents/)

## Reasoning and thinking

- **Reasoning** is the model's work on a problem. Some providers let you set its effort or budget.
- **Thinking** can be the name of a mode, a model variant, or a displayed account of some reasoning. Judge the result against the task and its checks.
- **Reasoning effort** settings such as `low` and `high` depend on the model, provider, and harness. Record the exact configuration in comparisons. Higher effort can increase latency and token use. [OpenAI reasoning](https://developers.openai.com/api/docs/guides/reasoning) · [Anthropic extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking)

Try a fast setting for a rename or a familiar codebase. For an elusive bug or a cross-module change, give the agent a reproducible case and compare the diff or number of retries at higher effort.

## Reading benchmarks

| Source | When to use it |
| --- | --- |
| [SWE-bench](https://www.swebench.com/) | Fixing real issues in existing repositories. Record the benchmark variant, such as Verified. |
| [Terminal-Bench](https://www.tbench.ai/) | Tasks that involve shell and tool use. Read the benchmark version, harness, and effort alongside the score. |
| [Code Arena React](https://arena.ai/leaderboard/code/webdev/react) | Human preferences on generated React apps. Compare models within the same category. |
| [Artificial Analysis](https://artificialanalysis.ai/methodology) | Comparing quality, speed, and cost. Check the methodology and provider. |

Match the benchmark version, attempts, available tools, time budget, and reasoning settings. For a team evaluation, add representative tasks with known outcomes and record test results, elapsed time, human interventions, and cost or usage. [Demo comparison](../demo/README.md#compare)

## Troubleshooting Claude

1. For repeated errors, check service status. For rejected requests, identify the account, provider, and limit involved. [Claude status](https://status.claude.com/) · [Anthropic API rate limits](https://platform.claude.com/docs/en/api/rate-limits)
2. If the agent stops following project instructions, check `/memory`, the current directory, and instruction imports. Compact a long session or start a fresh one with the task, current diff, and test status. [Claude Code memory](https://code.claude.com/docs/en/memory)
3. Reproduce suspected quality changes with a small task and the same model, effort, and tools. Save the CLI version, exact prompt, and test results. Try a fresh session to see whether it reproduces there.

Anthropic's April 2026 report identified several causes of a Claude Code quality regression, including a change to default effort and a bug affecting reasoning when resuming sessions. Record the client version and whether the session was new or resumed. [Anthropic postmortem](https://www.anthropic.com/research/april-23-postmortem)

[Back to the workshop](../README.md)
