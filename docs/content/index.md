---
layout: norn-landing.webc
permalink: /index.html
anchors: true
---

## How it works

Keep your real values in a root `~/.env` once:

```sh
# ~/.env
DATABASE_URL=postgres://localhost:5432/mydb
STRIPE_SECRET_KEY=sk_test_...
```

Then, in any project, envoy makes five stops:

1. Finds every `.env.example` under the project root, skipping `node_modules`.
2. Skips any example that already has a `.env` beside it, unless you pass `--force`.
3. Checks git: it blocks a `.env` that git tracks & warns about one that no `.gitignore` covers.
4. Fills each `KEY=VALUE` line from `~/.env`, or keeps the example value when the key is missing.
5. Writes the result to `.env` beside the example.

Try it once without installing anything:

```sh
npx @allons-y/envoy
```

## Guard your commits

`envoy --check` is read-only. It scans the files staged for commit, or every tracked file when nothing is staged, & fails when one holds a value from your `~/.env`. A clean run exits zero & prints nothing, so it fits a pre-commit hook or a CI step.

```text
⚠ Possible secret detected in .env.example:
  STRIPE_SECRET_KEY contains a value matching your local ~/.env
```

Only exact, full matches count, & placeholders such as `changeme` or `<your-key>` are ignored. Without a `~/.env`, envoy warns when a key that looks secret, such as `*_TOKEN`, holds a value that isn't a placeholder.

## Options

| Flag            | Alias | What it does                                      |
| --------------- | ----- | ------------------------------------------------- |
| `--force`       | `-f`  | Overwrite existing `.env` files                   |
| `--dry-run`     | `-n`  | Show what would be written, without writing       |
| `--root <path>` | `-r`  | Read a different root env file (default `~/.env`) |
| `--dir <path>`  | `-d`  | Scan another directory (default: the current one) |
| `--skip-audit`  | `-s`  | Skip the git safety checks                        |
| `--check`       | `-c`  | Check tracked files for leaked secrets            |

Publishing a package? Pair the `postinstall` hook with [`pinst`](https://github.com/typicode/pinst) so it doesn't run for the people who install yours. The [README](https://github.com/allonsy-studio/envoy#readme) covers that, the MCP setup, & every check in detail.
