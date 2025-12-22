# Repository Guidelines

## Project Structure & Module Organization

This repository is currently empty (no source, test, or asset directories are present). When you add code, keep the structure explicit and predictable. A common layout is `src/` for production code, `tests/` for automated tests, and `assets/` for static files (images, fixtures, or templates). If you introduce configuration files, keep them at the repo root (for example, `package.json`, `pyproject.toml`, or `Makefile`) so tooling is easy to discover.

## Build, Test, and Development Commands

No build or test commands are defined yet. Once you add tooling, document the primary commands here with short explanations. Example format:

```sh
npm run build   # compile production assets
npm test        # run the test suite
make dev        # start local development server
```

## Coding Style & Naming Conventions

No formatting or linting tools are configured yet. When adding them, standardize on one formatter and one linter per language, and record the canonical command (for example, `npm run lint` or `ruff check`). Use consistent indentation (2 or 4 spaces, not mixed) and keep file and directory names lowercase with hyphens or underscores, depending on the language conventions you adopt.

## Testing Guidelines

There is no test framework in place. When tests are introduced, keep test files colocated under `tests/` or alongside code (for example, `src/foo.test.ts`), and make sure the primary test command is deterministic and CI-friendly. Prefer descriptive test names that read as behavior, such as `creates_user_with_default_role`.

## Commit & Pull Request Guidelines

This directory is not currently a Git repository, so no commit history or conventions can be inferred. If you initialize Git, adopt a simple, consistent commit style (for example, `feat: add auth service` or `fix: handle empty input`). Pull requests should include a clear summary, testing notes, and any relevant screenshots or logs for UI or CLI changes.

## Security & Configuration Tips

Avoid committing secrets. If you add environment configuration, document required variables in a root-level `README.md` or `.env.example` and keep real secrets in a secure store.
