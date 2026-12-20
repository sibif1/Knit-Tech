# Instructions for Claude (read this first in every session)

## Start of every session
1. Read `HANDOFF.md` in this repo before doing anything else. It holds the current state,
   decisions already made, open questions and next steps. Don't redo or re-ask what it settles.
2. Check that the branch you're on matches what `HANDOFF.md` says is current; if pull requests
   it lists have merged since, work from `main`.

## End of every task (standing rule from the owner)
After finishing any task in this repo, before telling the user you're done:
1. Update `HANDOFF.md`:
   - add a dated entry at the TOP of the "Work log" (newest first): what changed, why,
     branch / PR link, and what was verified vs. not verified;
   - rewrite "Current state", "Open questions for the owner" and "Next steps" so they're true now;
   - keep it short: link to commits, PRs and files instead of copying their content.
2. Commit `HANDOFF.md` with the work (or as its own commit) and push to the working branch.
3. Never put secrets in it: no passwords, API keys, tokens, database connection strings or
   personal emails. Name where a secret lives instead.

## Related projects (all owned by Hi-Tech International Trade Fair India Pvt Ltd)
| Repo | What it is |
|---|---|
| `sibif1/Knit-Tech` | Static single-page site for the Knit-Tech trade fair |
| `sibif1/hi-tech-international-trade-fair` | Public Hi-Tech corporate website + admin (Next.js 14 + Supabase, on Vercel) |
| `sibif1/HTEP-Claude` | HTEP-Orion: internal operations software (FastAPI + static frontend, runs locally) |
| `sibif1/tac-trial` | TAC 2027 work (TAC Desk) |

Each repo keeps its own `HANDOFF.md`. When a task touches more than one repo, update each one.
