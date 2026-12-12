# Live demo

A participant enters three spaces and gets a blank workshop badge. Can we catch the bug, review a proposed fix, and decide when registration is ready?

Run the commands from the repository root in Bash with Python 3. The starting program deliberately accepts blank names. You can run the checks and review the sample patch offline.

## Reproduce

```bash
python3 -m unittest discover -s demo -v
python3 demo/registration.py '  Ada   Lovelace  '
python3 demo/registration.py '   '
echo $?
```

Both tests pass. The first registration prints `Ada Lovelace`. The second prints a blank line and exits with status `0`. Ask the room what the tests actually covered.

> Read AGENTS.md, run the tests, and explain what the code does. Keep the files as they are for now.

## Plan

Use [`grilling`](../.agents/skills/grilling/SKILL.md) with the syntax for your [harness](../README.md#harnesses).

> Use grilling to walk through how registration should handle blank names. Keep this to a design discussion.

Agree on examples before editing. Start with the Python function. Save the command-line error message for a second task.

| Input to `normalize_name` | Expected result |
| --- | --- |
| `""` | Raise `ValueError` |
| `"   "` or `"\t"` | Raise `ValueError` |
| `"  Zoë\t  Vela  "` | Return `"Zoë Vela"` |

## Implement

Create a branch with `git switch -c demo/blank-name` and use [`tdd`](../.agents/skills/tdd/SKILL.md).

> Use tdd to make normalize_name raise ValueError for empty or whitespace-only input. Start with a failing test of the public function on whitespace-only input, then make the smallest change that passes. Cover the empty string too. Preserve case, accents and whitespace normalization. Only edit demo/registration.py and demo/test_registration.py. Leave the CLI error handling for later. Show the failing assertion and the final test run.

## Review

First review this **sample patch**. Imagine the agent added a test for `""` and the suite now passes three tests. Which input would you try next?

```diff
 def normalize_name(name: str) -> str:
     """Collapse whitespace in a workshop participant's name."""
+    if not name:
+        raise ValueError("Name is required")
     return " ".join(name.split())
```

<details>
<summary>Reveal the counterexample</summary>

A tab is a nonempty string, so the guard lets it through. Splitting it produces no words and joining them returns `""`. A test that expects `ValueError` for `"\t"` catches this patch.

</details>

Now inspect the live change. Check `git status` for new files and unrelated edits. Use `git diff -- demo/` to isolate unstaged changes. [Git diff](https://git-scm.com/docs/git-diff) with `HEAD` includes staged and unstaged changes to tracked files.

```bash
git status --short
git diff HEAD -- demo/
python3 -m unittest discover -s demo -v
```

Try an independent check against the current checkout. It should fail on the starting program and the sample patch, then pass after the intended fix.

```bash
python3 - <<'PY'
from demo.registration import normalize_name

for value in ("\t", "   ", ""):
    try:
        result = normalize_name(value)
    except ValueError:
        continue
    raise SystemExit(f"Expected ValueError for {value!r}, got {result!r}")

result = normalize_name("  Zoë\t  Vela  ")
if result != "Zoë Vela":
    raise SystemExit(f"Unexpected badge text {result!r}")
print("All four examples passed.")
PY
```

## Hand off the CLI

Run `python3 demo/registration.py '   '` after the function fix. A traceback means the function rejected the input and the CLI still needs work. Ask the room whether they would ship that experience.

> Use the [handoff skill](../.agents/skills/handoff/SKILL.md) to prepare a fresh session for the CLI task. Include the agreed behavior, the checks you ran, and what the participant still sees.

Open a fresh session in the same checkout and give it the temporary handoff path. Verify the branch and diff before continuing.

> Read the handoff and reproduce the CLI error. For blank names, print a short error on stderr, leave stdout empty and exit with status 2. Keep tracebacks out of the participant’s output. Preserve successful registrations and the function’s ValueError. Add a CLI test, run the suite, and show both outcomes. Keep edits in demo/.

The existing parser supports [argparse error reporting](https://docs.python.org/3/library/argparse.html#argparse.ArgumentParser.error). Run each example and read its exit status immediately afterward.

```bash
python3 demo/registration.py '   '
echo $?  # 2
python3 demo/registration.py '  Zoë   Vela  '
echo $?  # 0
python3 -m unittest discover -s demo -v
```

## Compare

Repeat just the [implementation task](#implement) in two clean checkouts at the same commit, in fresh sessions. Use the same prompt and change one variable, such as reasoning effort. Run the independent check yourself in both checkouts. Mark unavailable measurements as unknown.

| Run | Model, harness, effort | Suite and four examples | Time | Human corrections | Tokens |
| --- | --- | --- | --- | --- | --- |
| A | | | | | |
| B | | | | | |

Which run would you accept, and what evidence changed your mind? One pair of runs can uncover a missed case. Repeat across more tasks before picking a default.

[Back to the workshop](../README.md)
