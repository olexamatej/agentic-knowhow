# Live demo

Normalize a workshop participant’s name. Run from the repo root with Python 3.

```bash
python3 -m unittest discover -s demo -v
python3 demo/registration.py '  Ada   Lovelace  '
```

The CLI prints `Ada Lovelace`. Start your agent with this prompt.

> Read AGENTS.md, run the tests, and explain what the code does. Keep the files as they are for now.

## Plan

Use [`grilling`](../.agents/skills/grilling/SKILL.md) with the syntax for your [harness](../README.md#harnesses).

> Use grilling to walk through how registration should handle blank names. Keep this to a design discussion.

## Implement

Create a branch with `git switch -c demo/blank-name` and use [`tdd`](../.agents/skills/tdd/SKILL.md).

> Use tdd to make normalize_name raise ValueError for empty or whitespace-only input. Start with a failing test of the public function on whitespace-only input, then make the smallest change that passes.

Review `git diff -- demo/` and rerun the tests.

## Compare

Repeat the task in two clean checkouts. Change one variable at a time and record test results, elapsed time, interventions, and token use if available. Use [`handoff`](../.agents/skills/handoff/SKILL.md) to carry work into a new session.
