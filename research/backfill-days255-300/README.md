# Backfill records (Days 255-300, Nov 9 - Dec 24 2026)

Audit trail for PR #28 (event IDs 601-714). Data in `warmaps-data.js` is the published form;
these files keep what the v1 schema cannot yet hold (tier, claimedBy / deniedBy / carriedBy, missing sides,
full source list with publish dates, checker verdicts).

- `RESEARCH_BRIEF.md` — the rules the research agents followed (attribution, not verification).
- `CHECK_BRIEF.md` — the rules the independent checker agents followed.
- `candidates_days255-300.json` — all 114 events as researched and checked: `cid`, `day`, `tier`
  (7 milestone, 60 major, 47 standard), `fog`, `claimedBy`, `deniedBy`, `carriedBy`, `missingSides`,
  `sources`, and the checker's `check` (PASS / FIX) with `checkNote`. FIX corrections are already applied.
- `verdict_1..4.json` — checker verdicts.

Coverage: every one of the 114 events was checked against its sources by an agent that did not write it:
79 PASS, 35 FIX, 0 DROP. 69 carry a fog flag. Research and checks ran on 2026-12-24 in a Claude Duet
session; Haiku was not available there, so the helpers ran on a larger model.

How the v1 fields were filled: `misc` = fog line (when flagged), the summary, Claimed by / Denied by /
Carried by, any "Not heard from" sides, notes, then `Source:` outlet + link. `weaponCap` = N/A;
`launchOrigin` = N/A for statements, otherwise "Not stated in sources". Events are sorted by date, then
research order. Converted by script, not by hand.

Not the "pass 3" in `docs/v2/SESSION_PROMPT_E1_backfill3_enrichment.md`: that one covers the thin stretch,
Days 57-140, and is still open. Version: `index.html` is untouched, so the badge stays v01.09.03, as with
pass 2 (PR #6). PR #19 (v01.09.04) is still open; whether a data-only change gets its own version number is
Allan's call.
