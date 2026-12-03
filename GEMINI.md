# GEMINI.md

Guidance for a Gemini-model agent (Antigravity) working in this repository. The rules are in [CLAUDE.md](CLAUDE.md); read the "Agents" section first and treat it as binding. This file only points at them.

## Your lane

- **Coding briefs only.** You receive one written brief. Open only the brief your prompt names, by path.
- **You write:** code the brief allows, raw outputs with hashes, run logs, test output and a status handoff.
- **You do not write:** analysis, page copy, disclosure or legal text, wiki text, or decision candidates.

## Never edit

`src/data/site.ts`, `src/components/Footer.astro`, `vercel.json`, `supabase/**`, `.env*`, `.github/`, `.claude/`, `docs/`, `CLAUDE.md`, `AGENTS.md`, or any file named in an active freeze.

## Never open

`.env*`, `Important Docs/`, `plans-private/`, and any key or token.

## Git

- Work on a branch named `agent/<name>/<topic>`, in a local clone with no remote.
- Commit only to your own branch, with the trailers `Agent:` and `Model:`.
- Never push, open a pull request or merge. A merge to `main` deploys a regulated site, and only the owner approves it.
- The repository is public: no private detail, key name or personal data in a commit or tracked file.

## Commands

```bash
npm run build      # production build
npx astro check    # typecheck
```

There is no test suite. A brief names the exact check to run.
