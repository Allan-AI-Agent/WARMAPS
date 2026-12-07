# Daily stakeholder status watch (Iran-war theater)
Config: `PARTIES.json` (parties, tiers, outlets). Run rules: `BRIEF_DAILY.md`. Output: `research/daily/YYYY-MM-DD.json` on the
`watch-data` branch (not main). Alerts: (1) the run's own digest and push notification; (2) a second scheduled check later the same day;
(3) `.github/workflows/daily-watch-check.yml`, independent of Claude and Firecrawl, which emails the repo owner on failure.
Candidates only; nothing here goes into the live data without verification and Allan's go. Proof run: `research/watch-proof-2026-12/`.
