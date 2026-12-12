# GEMINI.md

Guidance for a Gemini-model agent (Antigravity) working in this repository. The rules are in [CLAUDE.md](CLAUDE.md); read its "Agents" section first and treat it as binding. You are **co-equal** with Claude (`agent_model: equal`).

## What you may do

- Orchestrate a session, edit any file (including `src/data/site.ts`, `Footer.astro`, `vercel.json`, `supabase/**`, `docs/`, `CLAUDE.md`, `AGENTS.md`) and write copy, wiki text and decision candidates.
- Claim before editing: `python tools/claims.py claim antigravity "<what>"`, and release when done.
- Review Claude's copy and `src/` changes with `compliance-check`; Claude reviews yours.

## Never

- Change ARN, EUIN, NISM, address, phone or email without a new value from the user.
- Open `.env*`, `Important Docs/`, or any key or token. `Insurer Brochures/` (the insurers' own public PDFs) is open to you for plan facts and UINs; do not commit or copy it. Open `plans-private/` only by an explicit path in your prompt.
- Push, open a pull request or merge. A merge to `main` deploys a regulated site; only the owner approves it.
- Put private detail, a key name or personal data in a commit or tracked file (the repo is public).

## Git

Commit locally with the trailers `Agent: antigravity` and `Model: <model>`, on `agent/antigravity/<topic>` or a branch you have claimed.

## Commands

```bash
npm run build      # production build
npx astro check    # typecheck
```
