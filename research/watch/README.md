# Daily stakeholder status watch (Iran-war theater)
Config: `PARTIES.json` (parties, tiers, outlets). Run rules: `BRIEF_DAILY.md`. Output: `research/daily/YYYY-MM-DD.json` on the
`watch-data` branch (not main). Alerts: (1) the run's own digest and push notification; (2) a second scheduled check later the same day;
(3) `.github/workflows/daily-watch-check.yml`, independent of Claude and Firecrawl, which emails the repo owner on failure.
Candidates only; nothing here goes into the live data without verification and Allan's go. Proof run: `research/watch-proof-2026-12/`.

## Restarting the watch (written 2026-12-30)
Both watch routines (06:43 status watch, 11:17 check) have been paused since 2026-12-24. Every scheduled run from Dec 8 had its push
refused (git proxy 403: the repo was not attached to the scheduled session), so `watch-data` has never existed. To restart:
1. **Firecrawl key (Allan):** the key exists in his Firecrawl account, limited to 600 credits a month. Store it as a network secret
   for host `api.firecrawl.dev` (header `Authorization`, prefix `Bearer`) in the environment the watch runs in, through the secure
   card a session opens or the environment's settings. Never in chat or in the repo. Also make sure `api.firecrawl.dev` is an
   allowed host there. Without the key the watch still runs on WebFetch alone.
2. **Repo access:** recreate the 06:43 routine so its runs have `Allan-AI-Agent/WARMAPS` attached with push, or fire it into one
   long-lived session that already has the repo. Fire it once and confirm `research/daily/<date>.json` lands on `watch-data`.
3. **Switch on:** add an empty file `research/watch/ACTIVE` to main (from then on the GitHub check fails if `watch-data` is missing),
   and turn the 11:17 check routine back on.
