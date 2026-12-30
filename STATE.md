# WARMAPS — STATE OF RECORD

**Last updated:** 2026-12-30 (MST), **Day 306** (watch-restart prep: Firecrawl REST fallback in the brief, check workflow, restart steps in research/watch/README.md; nothing switched on. Earlier the same day, v01.09.04: charter wording on the live stats, ship and launch popups, PR #19 merged on Allan's word after he read the before and after wording; see "STATUS 2026-11-14: v01.09.04". Before that, 2026-12-29, Day 305: status only, restart after the Dec 7 stall, see "STATUS 2026-12-29" below; the live app is unchanged. Before that, 2026-12-04 04:10, Day 280: prototype proto-f1c-3: globe drawing-ratio fix and Allan's six-run Fire tablet results, branch `proto/f1c-3-globe-ratio`; the live app is unchanged. Earlier the same day: proto-f1c-2, globe diagnostics and an edge-smoothing test switch, PR #21 merged as `5b42f53`. Before that, 2026-11-16, Day 262: v2 prototype self-reviewed at five form factors, session F1c sitting 2; the live app is unchanged. Earlier the same day: prototype built, sitting 1. Before that, 2026-11-15, Day 261: v2 design documents: themes, detail levels and screen size written in, session F1b-2; documents only. Before that, 2026-11-14: rewritten under the editorial charter, session F1b-1). Version: **v01.09.04**. Events: **714** (IDs 1-714), latest event **Day 300 (Dec 24 2026)**.
**Verified by:** static validation + faked-clock behavioral test, run by an independent
validator agent and re-run by the lead session (see "Validation evidence"). **Verified on-device 2026-11-02 (Day 248)** by Allan's Trap 12 cold read after merge (see below).
**Update rule:** rewrite this file at every push. Trust it over memory, project
instructions, or Drive documents. If they disagree, this file wins.

## STATUS 2026-12-29 (Day 305): RESTART AFTER THE DEC 7 STALL
No code or data was merged between Dec 7 (`ba98c19`, PR #27) and Dec 30. Live: **v01.09.03, 714 events, latest Day 300 (Dec 24)**, since PR #28 merged 2026-12-30 (`1a0d545`).

- **Backfill Days 255-300 merged 2026-12-30 on Allan's ask (PR #28):** 114 events, IDs 601-714 (Nov 9 - Dec 24),
  researched and checked on 2026-12-24 (79 pass, 35 fixed, 0 dropped; 69 fog); audit trail in
  `research/backfill-days255-300/`. Allan's phone cold read is still to do.
- **PR #19 (v01.09.04, charter wording) merged 2026-12-30** on Allan's word. Allan's phone cold read the same day: badge
  v01.09.04, timeline last day 306, both as computed (deployed 03:42 MST). He did not read the ship or launch popups.
  Allan's cold read of the backfill on 2026-12-30: badge v01.09.03, timeline last day 306, both as computed.
  Old PR #1 is still open; Allan to close it or say why not.
- **Daily stakeholder watch has never saved a file.** No `watch-data` branch exists. Cause (VERIFIED from the run
  logs and the routine settings, 2026-12-24): the scheduled runs had no repository attached, so the git proxy
  refused every push with 403 ("not in this session's authorised repository set"). It was never a token problem.
  Both watch routines (06:43 status watch, 11:17 check) were **paused 2026-12-24 on Allan's yes**. Fix (option A,
  recommended): recreate the 06:43 routine from a session that has this repo attached with push, fire it once, and
  confirm `research/daily/<date>.json` lands on `watch-data`; then turn both routines back on. Not done yet.
- **Blind spot (fixed 2026-12-30, watch-prep PR):** `.github/workflows/daily-watch-check.yml` stayed green while `watch-data`
  was missing. It now fails on a missing branch while `research/watch/ACTIVE` exists on main; add that file when the watch
  routines are switched back on (adding it earlier would send a failure email every day while the watch is paused).
- **Firecrawl:** Allan's API key exists (created 2026-10-04); he set its credit limit to **600 a month** on
  2026-12-28. `research/watch/BRIEF_DAILY.md` v2 (2026-12-30) calls the REST API (`/v2/scrape`, proxy basic, cap 20
  pages a run). The key is not yet stored as a network secret for `api.firecrawl.dev`; Allan enters it only in the
  secure card or the environment settings. Restart steps: `research/watch/README.md`.
- **GEV spike weekly reminder: retired 2026-12-28 by Allan** (paused, not deleted). The globe work now lives in v2
  (slice S5; Nov 9 ruling: copy selected GEV parts into this repo, not a fork).
- **Credentials:** Allan removed his fine-grained GitHub token on 2026-12-28. Sessions push through the linked
  GitHub connection (PR #28 was pushed that way). Never ask Allan for a token.
- **Still working:** the nightly news intake (GitHub Actions) commits to `intake-data` daily.
- **Next, in order:** (1) a Claude Code session, Opus 5.6 High, for the watch fix, the check workflow and the
  Firecrawl key; the paste-ready prompt is in Allan's status doc of 2026-12-24 (rev Dec 29). (2) v2 slice S1 from
  `docs/v2/SESSION_PROMPT_S1_shell.md`. Cutover (S8) only on Allan's word.

### Trap 12 cold read, 2026-11-02 (Day 248): PASSED
PR #2 merged as `4ab6e46`. The live site served the new `index.html` (same sha256) within ~40 s
of the merge, checked by fetching the live page. Allan then opened the live site on his phone in
a fresh tab and read the values **without being told them first**:

| Check | Allan reported | Computed beforehand | Result |
|---|---|---|---|
| Version badge | v01.09.03 (leading zero confirmed) | v01.09.03 | match |
| Timeline last day | 248 | 248 (Nov 2 2026; Feb 28 = Day 1; same in 4 TZs) | match |

This also closes v01.09.02's open item "confirm badge text on a cold load".

## RULING 2026-11-12 12:59 (Allan): EDITORIAL CHARTER — ATTRIBUTION, NOT VERIFICATION
**This charter wins over every design document, session prompt and review. Only Allan's written ruling changes it.**

WARMAPS is a journalistic record. It reports who said what, when, and where it was published, from every side, and
lets readers judge. It never rules on whether a claim is true. In Allan's words (2026-11-12): "It's a journalistic
operation, not a government spin operation." Grading claims as true puts the site in the role of judge; that has
never been the intent.

1. Every claim names who made it; every denial names who denied it. Each has its source, ideally a link.
2. Sources come from all participants and everyone affected: governments and their oppositions, warring parties,
   arms suppliers and neighbours. Exile or opposition media never stands in for a side.
3. "Claimed by" (who said it) is kept separate from "carried by" (who repeated it). Repetition is not corroboration.
4. Fog of war: if a directly involved side hasn't been heard from, or only one side's account exists, the record
   says fog and names the missing side.
5. What we do check: that the claim was really made, by whom, and that the source says what we say it says. That
   checks the record is authentic, not that the claim is true.
6. Allan's own views appear only clearly labelled as his, separate from the record.
7. No field, badge, colour or score grades truth. Changing this needs Allan's written ruling.
8. A dispute, or a "disinformation" label, is itself a claim. It is recorded like any other claim: who says it,
   with their source. The site never calls anything disinformation on its own authority.

- **Supersedes:** the "flagged for ... detected disinformation" exception in the 2026-09-28 figures policy. Figures
  still use the latest available number; a disputed figure shows who disputes it, with their source (rule 8).
- **How to read older text:** "claim status" in the 2026-11-10 sourcing rule below means attribution status
  (claimed, denied, acknowledged, carried by), not a truth grade.
- **Known conflicts in the v2 design: RESOLVED 2026-11-14 (session F1b-1).** The five design documents were
  rewritten around attribution and their banners removed: `ARCHITECTURE_v1.md` v1.2 (no `claimStatus`, no link
  confidence, no tripwire `confirmed`, no independence test), `DESIGN_SYSTEM_v1.md` v1.1, `LAYOUT_ENGINE_SPEC_v1.md`
  v1.1, `RELEASE_PLAN_v1.md` v1.2, `F1_DECISIONS_FOR_ALLAN.md` v1.2. Charter check result: see the F1b-1 status
  line below and `docs/v2/F1_PROGRESS.md`.
- **Resolved for the stats, ship and launch popups by v01.09.04 (PR #19, merged 2026-12-30); about 20 other wordings remain (see the v01.09.04 status). Previously: the live v1 site.** It shows truth grades (naval assets
  "Verified / Unverified", the stat label "Confirmed Dead (Iran Military)", the launch-origin value from
  `originKnown`). Allan ruled 2026-11-13 that the stats wording be updated; see OPEN ITEMS.
- **Copy for other AIs:** Drive `WARMAPS/_RULES/_WARMAPS_EDITORIAL_CHARTER_v1.0.md` (id `1lwpZUu_Qc9GTTtwqCa3W5xZ8Gmr2-Xne`).
  Change this section first; then re-issue the Drive copy as a new version so the two never differ.
- **Drift is a known failure:** `KNOWN_FAILURES.md` F-010. **Enforced by a test:** the v2 validator rejects
  truth-grade fields and values (`docs/v2/SESSION_PROMPT_S1_shell.md`). **Every v2 session ends with a charter
  check** (`docs/v2/V2_SESSION_COMMON.md`).

## STATUS 2026-11-14: v01.09.04 — v1 WORDING UNDER THE EDITORIAL CHARTER (PR #19, merged 2026-12-30 on Allan's word)
Ruled by Allan 2026-11-13 (stats wording) and 2026-11-14 (option B: also the naval and launch popups). **No event data changed.**
The editorial charter itself is in STATE.md on branch `v2/f1-architecture` (ruled 2026-11-12).
- Stat label "Confirmed Dead (Iran Military)" -> "Iran Military Dead (Hengaw, Mar 18)" (the 4,800+ figure is Hengaw's, per event text). The figure is stale; the stat-box refresh in OPEN ITEMS is separate.
- Naval popups: the "Verified / Unverified" line and the grey/red marker colouring by a verified flag are removed; markers colour by side and damage/withdrawn status; the popup shows the source string already on all 36 position records. "UNVERIFIED DMG" -> "DAMAGE REPORTED, SEE SOURCE".
- Launch popups: the CONFIDENCE row (from `originKnown`) -> "ORIGIN BASIS" (location per event sources / approximate location / not stated).
- `warmaps-data.js`: seven naval source/note strings reworded to attribution ("confirmed" -> "reported"; the Ford rumour note without its "treat as unverified" instruction). The `verified` flags stay in the data, unused by the display.
- **Not changed (outside the ruling):** about 20 other "confirmed"/"verified" wordings in v1: missile-base popup notes, Help text "multi-source verified", "Iranian Ships Destroyed", "Targets Struck".
- Validators: validate.js PASS, test-timeline.js PASS. **Cold read by Allan needed after merge (Trap 12):** read the badge (expect v01.09.04), open one ship popup and one launch popup.

## RULING 2026-11-10 11:18 (Allan): SOURCING AND ACCESS RULE v2 (replaces "never bypass blocks")
WARMAPS is a journalistic endeavor and follows ethical-journalism practice: get the information and get it out,
from all sides, without putting a thumb on the scale; Allan's own opinion, when given, is clearly labelled as his.
- **Balance:** keep sources from all sides, including propaganda, **attributed and labelled** ("Iranian state media
  claims...", "IDF says...") with claim status and fog flag. Drop a source only for demonstrated fabrication/deception
  or because it does not work, never for its side. Balance is an honest effort to capture wide, including different
  framings; not a forced symmetry.
- **Allowed:** same fact via other outlets, wires, official releases, OSINT/satellite; official RSS/APIs; public
  archives (e.g. Wayback); Allan reading with his own subscription and citing; honest bot identity + robots.txt
  respected in the automated intake.
- **Never:** defeating paywalls or logins or using anyone else's credentials; hammering a site that blocks us;
  leaked/stolen material without verification and clear labelling.
- **Identity, three tiers:**
  - GREEN: honest bot that identifies itself (the nightly intake). Standard.
  - YELLOW (grey, case by case): an agent driving a real browser for Allan on public pages at human pace, no login
    bypass, no bulk scraping. Before use: check the site's terms on automated access, volume, login, and whether
    another source suffices; give Allan the risk-vs-reward read; **Allan decides.**
  - RED (off): a script disguised as an ordinary browser/person to get past a bot block.
- **When a source blocks us:** do not fight the block; cover the event from other sources and note the gap.
- **Where the line is unclear or broad enough to be accused of crossing in hindsight:** say so before acting, with
  the analysis and Claude's take; Allan decides. Off-limits always: illegal, ban/account-loss risk, license
  infringement, false attribution, clearly bad risk/reward. Claude's own tool guardrails are not routed around.
## STATUS 2026-11-11: v2 F1 PART A (design documents) + SCHEMA DRY RUN — PR #17, DRAFT, NOT MERGED
Branch `v2/f1-architecture`. **Documents only; `index.html` and `warmaps-data.js` unchanged; version stays v01.09.03.**
- `docs/v2/ARCHITECTURE_v1.md` — event schema v2 (REV B), links, watchlist, actors, theater config, timeline engine, migration, app architecture.
- `docs/v2/DESIGN_SYSTEM_v1.md`, `docs/v2/LAYOUT_ENGINE_SPEC_v1.md`, `docs/v2/RELEASE_PLAN_v1.md`.
- `docs/v2/F1_DECISIONS_FOR_ALLAN.md` — **decisions 1-5 and 7 ruled 2026-11-14; 6 and 9 are PROVISIONAL (confirm after the prototype); 8 (default theme) was added 2026-11-15 and is OPEN**. Charter-check rulings a-e are in the same file. Nothing in these documents is ruled until he answers.
- `docs/v2/F1_PROGRESS.md` — resume file. **Part B (prototype at `prototype/v2/`) not started; starts on Allan's "continue with Part B".**
- Validators run before each push: `validate.js` PASS, `test-timeline.js` PASS.
- **2026-11-11 dry run (F1 step 1):** all 600 events run through the proposed schema by throwaway scripts in
  `research/v2-schema-dryrun/` (`REPORT.md` there). v1.0 failed (50 schema failures, a biased link-confidence rule,
  a timeline unusable on a phone); `ARCHITECTURE_v1.md` is now **v1.1**: 600/600 pass, text byte-identical, start
  dates match v1, 34/34 rule tests pass. The dry-run numbers are the acceptance test for the slice-1 migration.
- **v1 data findings from the dry run, NOT fixed (v1 untouched):** 60 events (ids 109-297) carry a "Day N" in their
  `time` text one lower than the computed day; 6 events have stale day text mid-string (ids 126, 287, 288, 289, 294,
  296); type `platform` (ids 320, 329) has no marker colour entry; 28 events have no source recorded.
- **Next steps, each in a fresh chat from a prompt file, each on Allan's go with model and effort:** see
  `docs/v2/V2_SESSION_COMMON.md` (read first by every v2 session) and the `docs/v2/SESSION_PROMPT_*` files: R1
  independent schema review (Opus), F1b theme amendments (Fable), F1c prototype (Fable), S1 slice 1 (Opus, blocked
  on decisions 1-3), E1 backfill pass 3 and enrichment (Sonnet).
- **2026-11-12 Direction for fog, lenses, timeline, detail levels and screen size (Allan, 14:05, "Okay, let's go"):**
  written into `docs/v2/V2_SESSION_COMMON.md` section 3b. PROVISIONAL rulings, to confirm after the prototype: map
  opens on the last 7 days (widen to any range); one-sided claims stay standard size until another side is on record;
  look-again checks at 1, 3, 7, 30 days. F1b is split: F1b-1 (attribution, fog, lenses; Fable High) then F1b-2
  (themes, detail levels, screen size; Fable Medium), then the F1c prototype.
- **2026-11-12 Editorial charter ruled (Allan, 12:59):** attribution, not verification (section above). Written into
  the common brief, KNOWN_FAILURES F-010, the S1/F1b/F1c/E1 prompts and banners on the v2 design documents. F1b now
  also rewrites the truth-grading parts of the architecture and design system under it.
- **2026-11-11 R1 independent schema review (Opus 5.5) DONE:** `research/v2-schema-review/REVIEW.md`. Bottom line: ready for
  slice 1 after four document fixes (M1 ID tombstones instead of continuity, M2 re-baselined acceptance numbers: fog 127,
  M3 plain-text and URL rule for repo data, M4 `origin` shape). Link, watchlist and claim/source rules need revision
  before S3/S4/S7. Nothing ruled yet; F1b applies what Allan accepts.
- **Data gap confirmed by Allan 2026-11-11:** Days 57-140 (25 Apr to 17 Jul) are thin, 84 events with empty runs up
  to 20 days. Backfill pass 3 is later work (E1 prompt).
- **2026-11-13/14 F1b-1 (attribution, fog and lenses) DONE.** Rulings by Allan 2026-11-13: R1 fixes **M1-M4
  accepted** (M4 as a claimant on each entry); an independent Sonnet 5.5 charter checker authorised; the live v1
  stats wording to be updated (OPEN ITEMS). Written: ARCHITECTURE v1.2 (dated entries per happening, `claimedBy`
  apart from carriers, four derived looks, links and watchlist without grades, lenses, 7-day window, As known
  then, tombstones), DESIGN_SYSTEM v1.1, LAYOUT_ENGINE_SPEC v1.1, RELEASE_PLAN v1.2 (Track P added),
  F1_DECISIONS v1.2 (decisions 5 and 6 reworded, decision 9 added). Dry run re-baselined: 600/600 pass; 127 events
  carry a v1 fog marker and draw as ghosts, 473 are "not yet attributed"; charter test 0 hits.
  **Charter check 2026-11-14 (self-check plus independent Sonnet 5.5 checker): nothing found that grades truth (0 violations). 13 risks and notes were reported and are NOT yet fixed; list in `docs/v2/F1_PROGRESS.md`.**
- **RULED by Allan 2026-11-14 (as recommended): decisions 1-3 of `F1_DECISIONS_FOR_ALLAN.md`.** (1) No build step: plain files. (2) v1's `warmaps-data.js` stays the Iran data master until cutover; v2 files are generated from it plus a sidecar. (3) Event IDs `IR-00001` style, old number kept as `legacyId`. This unblocks slice S1 on its decisions; S1 still needs the other gates in `SESSION_PROMPT_S1_shell.md`. Decisions 4-7 and 9 remain open.
- **RULED by Allan 2026-11-14 ("as recommended"): decisions 4, 5, 7 = A; 6 and 9 = A, PROVISIONAL until he has tried the prototype; charter-check items a, b, c decided (S1 record shapes must carry a `schemaVersion` and a migration script), d to be confirmed after the prototype, e no change; v1 wording follow-up PR later.** Details and the hard-to-reverse list: `F1_DECISIONS_FOR_ALLAN.md`.
- **F1b-2 DONE 2026-11-15 (documents only; v1 untouched).** `DESIGN_SYSTEM_v1.md` v1.2 (fixed grammar and theme-set
  skin; theme contract; three built-in themes, Classic, Ops and Paper, each passing 86 computed checks in
  `research/v2-theme-check/`; map styles; what each detail level changes), `ARCHITECTURE_v1.md` v1.3 (Lite / Standard
  / Full budgets in one config file, the automatic pick, the rule that detail never changes what can be reached and
  its tests; `theme`, `mapStyle`, `detailLevel` store keys; theme validator), `LAYOUT_ENGINE_SPEC_v1.md` v1.2 (clean
  view, declutter by screen pixels, phone landscape with 2D or globe, Settings, theme studio, Help and tour),
  `RELEASE_PLAN_v1.md` v1.3, `F1_DECISIONS_FOR_ALLAN.md` v1.3. **Found:** the earlier theater colours failed a
  colour-vision check they had been described as meeting; re-tuned in all three themes. Share Tech Mono has no
  Cyrillic (checked). **Charter check 2026-11-15 (self-check plus independent Sonnet 5.5 checker): nothing added grades truth, after one fix** (clean view could hide that Fog was off; fixed). Three points left for Allan on the prototype (item d1-d3). Table: `docs/v2/F1_PROGRESS.md`, section "F1b-2 close-out".
- **F1c sitting 1 DONE 2026-11-16 (prototype only; v1 untouched).** `prototype/v2/` is built and pushed on
  `v2/f1-architecture`: sample data only, stamped; check script 5,532 pass; headless functional pass 38 of 38. Not yet
  reviewed at the five form factors, not seen on a real device or over real map tiles. Document problems found:
  `prototype/v2/NOTES_FOR_F2.md`. Charter check: nothing added grades truth. Detail: `docs/v2/F1_PROGRESS.md`.
- **F1c sitting 2 DONE 2026-11-16 (prototype only; v1 untouched).** Self-review at five form factors, headless:
  all 28 acceptance checks pass where a script can test them (four in part), seven failures fixed (48 px touch
  targets, controls pushed off screen, clean view and Back, a keyline, 200% text). `prototype/v2/REVIEW.md`. Not seen
  on a real device or over real map tiles. Allan's author credit with the name wave and his rocket and drone
  launch-origin icons (a "Launch origins" layer) are in the prototype; what the documents need for them: `NOTES_FOR_F2.md` D. Charter check: nothing added grades truth.
- **Fire tablet tested 2026-12-04 (Allan; prototype only, v1 untouched).** 2D 56 fps; globe 3 to 14 fps. Leading
  cause INFERRED: the globe's default anti-aliasing (4x MSAA plus browser AA, VERIFIED in Cesium 1.146) and WebGL
  errors on that path in the Mali driver (OBSERVED in chrome://gpu). **proto-f1c-2** on branch
  `proto/f1c-2-globe-diagnostics` adds a test switch and better About numbers. `prototype/v2/DEVICE_TESTS.md`.
  Charter check: nothing added grades truth. **PR #21 merged 2026-12-04 02:25 MST as `5b42f53`; live prototype
  confirmed serving proto-f1c-2 by Allan.**
- **Fire tablet six-run test 2026-12-04 02:50-03:30 MST (Allan, proto-f1c-2) and proto-f1c-3.** Results in
  `DEVICE_TESTS.md` 2b. Smoothing off roughly doubles globe fps at every level (Lite 16 to 37, Standard 8 to 14,
  Full 7 to 14; OBSERVED). A prototype bug made every level draw 2.25 times the spec's pixels on a ratio-1.5 screen
  (VERIFIED: the globe library multiplies `resolutionScale` by the device ratio). WebGL errors do not follow
  smoothing or fps (OBSERVED; earlier guess not confirmed). **proto-f1c-3** on branch `proto/f1c-3-globe-ratio`
  fixes the ratio (`js/views/view3d.js`); checks: globe-diag 34 pass, functional/checks2/origins ALL OK, check.js
  5,532, validate and test-timeline PASS; independent Haiku check PASS (minor points fixed). Charter check: nothing
  added grades truth.
- **Next:** Allan merges the proto-f1c-3 PR, then runs `DEVICE_TESTS.md` section 4 on the Fire (Lite and Standard,
  smoothing default and off: four pastes). If Standard off reaches about 20+ fps, F2 sets smoothing off on
  coarse-pointer devices at Lite and Standard (`NOTES_FOR_F2.md` E1, E5). The S22 is still to be tried
  (`REVIEW.md` section 7), on proto-f1c-3 or later. Decision 8 is open; the three
  2026-11-12 rulings, decisions 6 and 9 and item d stay PROVISIONAL until Allan has tried the prototype.
- KEY FIELDS table below corrected 2026-11-14 (it had said 385 events / Day 170).

## RULINGS 2026-11-09 18:03 (Allan) — queued for after the weekly reset (Fable gets tonight's allowance)
1. Iran military dead stat box: **keep 1,937+**; next research pass looks for a first-hand US/Israeli figure.
2. Key Strikes: **add all 25 candidates** (pass-1 milestones 349, 367, 374 + the 22 pass-2 milestones), each with a tier.
   The panel is a scrolling list with no hard cap; v2's design adds filtering by tier/theater.
3. 45 older day labels (ids 112-122, 238-295): **fix** (relabel `time` from the date; display-only).
4. Globe: **copy** selected God's Eye View parts into `globe/` (MIT notice kept, upstream commit pinned), not a fork.
5. Ship/plane history storage: **GitHub data branch first (5C)**, no card, no bill possible; move to R2 or OSIRIS when it
   reaches a few GB (~a year+). Watch: GitHub can auto-disable scheduled workflows in public repos after 60 days without
   repository activity, and scheduled runs can be delayed at busy times.
6. Old GitHub PAT: **revoked** by Allan (no longer used; pushes go through the Claude GitHub app).

## RULING 2026-11-09 (Allan): Russia-Ukraine scope = LEAN, backfill retained
Lean first load: milestones only 2022-2024 (~60), weekly 2025 (~50), daily from Feb 28 2026 (~250-300), ~350-400 events total.
**Backfill to the full design (monthly 2022-2024 detail, daily 2025) is retained as a planned, open capability**, not dropped:
the schema, timeline engine and research pipeline must support adding it later without rework.

## STATUS 2026-11-09: NIGHTLY INTAKE + VALIDATION AUTOMATED (GitHub Actions)
- `.github/workflows/intake.yml`: daily 6:17 AM MST, runs `intake/warmaps_intake.py` (37 feeds, keyword sort, no AI) and stores
  raw output on the **`intake-data` branch** (`raw/YYYY/MM/DD/`), off `main` so it never deploys or bloats the site.
- `.github/workflows/validate.yml`: runs `validate.js` + `test-timeline.js` on every PR to main and every push to main.
- Sandbox test 2026-11-09 16:56 MST: 1,542 entries read, 321 kept (iran-war 87, russia-ukraine 142, east-asia 44, caribbean 7,
  global 41). Refused our honest bot (skipped, not bypassed): UN News (robots.txt), CENTCOM, Mondoweiss, Efecto Cocuyo (robots 403), Arab News (403).
- NOT yet built: daily candidate-event drafting from intake (Claude task) and the phone approval page.

## STATUS 2026-11-09: BACKFILL PASS 2, Days 171-254 (Aug 17 - Nov 8 2026) — data only

Branch `data/backfill-171-254`, PR to `main`. Authorized by Allan 2026-11-08 ("I authorize the merge and ... bringing the data up to speed").
No code change to `index.html`; version stays v01.09.03.

**What shipped**
- `warmaps-data.js`: **215 events, IDs 386-600**, Days 171-254 (216 researched; 1 dropped as a duplicate in the final check, and IDs renumbered to stay continuous). Scope per the 2026-09-29 ruling: US+Israel vs Iran plus Lebanon/Hezbollah, Gaza/West Bank, Houthis, Iraq, Saudi Arabia/GCC, Hormuz/Red Sea shipping, diplomacy.
- Tiers (research pass): 22 milestone, 78 major, 116 standard. Tiers are NOT yet a schema field; they live in the research files.
- **93 events carry `FOG OF WAR:`** in `misc` (party claims, single-source, conflicting accounts, or supported only by a search snippet / headline).
- Coordinates: researcher-assigned; sea and region events use representative points.
- `tools/test-timeline.js`: expectations now derive from the data (timeline end = max(today, latest event); wrong-clock floor = latest event day, parsed independently). The old fixed "latest = 170" broke as soon as real data passed Nov 2.

**How it was produced (Trap 12 / independence)**
1. Four research agents (one per ~3-week block) built the events from web sources only (shared brief: sources required, latest figures, provenance noted, no bypassing blocks).
2. Four separate verifier agents that did not write the events checked **every milestone and major event plus a random 25% of standard events: 129 of 216 (60%)** against sources: 90 PASS, 39 FIX, 0 DROP. Fixes applied: 9 dates, 11 casualty figures, 12 text corrections, 20 fog flags, 2 cities, 1 country, 1 coordinate pair, 2 source replacements. PASS items the verifier could only support via search snippets were also set to fog.
3. Second pass (same day): the remaining 87 standard events were also verified: 81 PASS, 5 FIX, 1 DROP (duplicate). **All 215 published events have now been independently checked.** ISW and GlobalSecurity pages were partly unreadable to the verifier; claims resting on headlines or snippets only were set to fog.
- Many outlets (AP, Reuters, ISW, Al Jazeera live blogs) refused automated fetch; verifiers used other outlets or search results and did not bypass blocks. GlobalSecurity pages were read via Firecrawl where WebFetch was refused.

**Validation (lead session, both exit 0):** `validate.js` PASS (syntax, tags unchanged 9/9 11/11 466/466, IDs 1-600 continuous, all 260 events with id >= 342 match their dates, backticks unchanged); `test-timeline.js` PASS in 4 time zones.

**Research files (scratchpad, to be filed to Drive _RESEARCH):** per-block JSON with tiers, sources and verifier verdicts.

**Stat boxes refreshed 2026-11-09 (PR "stat boxes"), per the Sep 28 latest-figure ruling:**
targets struck 13,000+ (CENTCOM, Apr 7); Iran naval assets hit 155+ (CENTCOM, Apr 7); US 21 + IDF 40 = 61 dead (Pentagon Oct 15; IDF Aug 5);
Iran missiles + drones ~5,200+ (through Mar 25); Iran civilian dead 1,701+ (HRANA, Apr 7); Lebanon dead (all) 4,383 (Health Ministry, Sep 10);
Israel civilian 26 (Ynet/JINSA, Aug 5); US aircraft lost or damaged 81 (CRS, Oct 5). Each value carries a source comment in warmaps-data.js.
**Unchanged, for Allan:** Iran military dead 1,937+ (only alternatives: IDF claim 6,000+ via Wikipedia, or HRANA 1,221); US bases/ISR sites 40+,
Iran aircraft 51, Iran naval vessels 27 (no newer figures found). Several totals stop in March-April although strikes resumed Jul 7.
US wounded 865 (Pentagon, Oct 15) found; not shown in any stat box.

**NOT done in this pass (open)**
- Key Strikes panel: no new IDs added (editorial call for Allan; candidates = the 22 milestones).
- The 45 older day-label warnings (ids 112-122, 238-295): still awaiting Allan's OK.

---

## STATUS: DYNAMIC TIMELINE END + PASS-1 BACKFILL (Days 152-170)

### Built 2026-11-02, Claude Code cloud session, branch `v01.09.03`

**Context:** the build was staged on 2026-09-28 (Drive recipe
`STAGED_BUILD_v01.09.03_rebuild-recipe_(2026-09-28).md`, id `126dhHXq4PwVS3OstjdnAj5AbiK8BLd9d`)
but never pushed: that chat had no GitHub write path. The static `maxDay` 220 cap was passed on
Oct 5 (Day 220), so from then until this merge the live timeline could not reach today (F-002
manifesting). This session first fixed GitHub access: Claude was linked to Allan's old GitHub
account `sanceau`, which has no rights on the repo. Allan relinked Claude to `Allan-AI-Agent`,
and the session now pushes directly, with no PAT pasted into a chat.

**What shipped, in commit order (branch `v01.09.03`, PR to `main`):**
1. `p0-access-check` branch, commit `7c9820c` — empty `tools/.p0-access-check`. Proved push
   access (P0). Throwaway branch; not merged.
2. `index.html` (`bd5a669`) — dynamic timeline end, applied **exactly** from the Drive recipe.
   Result sha256 `d4e4b1e105533e09b944e417305adc84959e82019632a6bcc18bd5e5c3907287`, 310,138
   bytes: **matches the recipe's expected hash byte for byte.** Base was main at sha256
   `bdf6361f...a0d`, 308,634 bytes, also matching the recipe.
   - Version bumped in all 4 Rule-8 locations (title, `#wm-version` div, `versionFull`,
     hover-IIFE fallback).
   - New `setDynamicTimelineEnd()` IIFE, run right after `strikeDays` is built. It sets the
     `#tl-min` / `#tl-max` max attributes to the larger of `warDayNow()` and the latest event
     day, so (a) today is always reachable, and (b) a wrong device clock cannot hide data.
     Exposes `window.WARMAPS_TIMELINE_END`. Wrapped in try/catch, so on failure the static HTML
     attributes remain as the fallback.
   - `WARMAPS_CONFIG.maxDay` is documented in-file as NOT READ by any code (it never was: every
     consumer reads the slider attribute). Kept only for theater-config parity.
   - **This retires Trap 1 / F-002's recurring re-bump.** The static slider attributes (220)
     are now only a fallback.
3. `warmaps-data.js` (`c5e0968`) — **44 events, IDs 342-385**, from Drive
   `WARMAPS_RESEARCH_Days152-170_backfill-pass1_(2026-09-28).md` (id
   `1LfNlb0cC1NsXeJvZ6PYS0iSkxQX2OE_K`).
   - Day numbers computed in code from each date (Feb 28 2026 = Day 1). They match the brief's
     own headers.
   - Inserted on the `const strikes = [` anchor (F-004), with a check that the anchor is the
     terminator of that array.
   - Existing schema kept. The brief's REV B fields (`dateISO`, `origin`, `claimStatus`, `tier`)
     were **not** added; they wait for the schema migration and stay in the Drive brief.
   - The 11 fog-of-war items (342, 345, 352, 357, 363, 364, 366, 371, 375, 381, 385) carry an
     inline `FOG OF WAR:` caveat in `misc`, the same workaround as v01.09.02.
   - **Coordinates are Claude-assigned approximations** of each named place; the brief gave
     none. Sea and region events use representative points.
   - The brief's 3 "milestone" events (349 Trump cancels the energy campaign, 367 Mecca Joint
     Defence Agreement, 374 high-command rebuild) were **not** added to `keyStrikeIds`. That is
     an editorial call for Allan.
4. `tools/` (`92cb64e`) — reusable validators, written by an independent agent that did not
   write the edits:
   - `node tools/validate.js . <baseline-index.html>` checks syntax, tag balance against the
     baseline, event-ID continuity, 'Day N' vs date, and backtick count (Trap 4).
   - `node tools/test-timeline.js .` extracts the real `parseWarDay` / `warDayNow` /
     `setDynamicTimelineEnd` code from index.html and runs it under faked clocks in 4 time zones.
   - **Run both before every push.** Get the baseline with `git show main:index.html`.

### Validation evidence (independent agent; re-run by the lead session, both exit 0)
- `node --check` equivalent: warmaps-data.js plus all **9** inline script blocks — PASS.
- Tag balance: style 9/9, script 11/11, div 466/466, **unchanged** from v01.09.02 — PASS.
- Event IDs **1-385** continuous, no gaps, no duplicates — PASS.
- 'Day N' vs date: all 44 new events match — PASS.
- Backticks in index.html: 82, unchanged from baseline — PASS.
- Mutation test: the validators correctly FAILED on deliberately broken copies (syntax error,
  extra div, bad id, wrong day, added backtick, floor removed).
- Faked-clock behavioral test (real code, TZ = UTC, Phoenix, New York, Tehran, identical
  results): today's date, Feb 28 2027, and a wrong clock of Mar 1 2026 — **all three PASS**,
  including the wrong-clock case being floored to the latest event day: Nov 2 2026 -> 248,
  Feb 28 2027 -> 366, wrong clock Mar 1 2026 -> 170 (latest event day). Printed by
  `node tools/test-timeline.js .`.

### New finding: pre-existing day-label drift (NOT introduced by this build)
The validator found **45 older events whose `time: 'Day N'` label is one lower than their date
implies**: ids 112-122 (which look like a Feb 28 = Day 0 convention) and 238-295. Example: id 238
says Day 65, but its date, May 4, is Day 66. This affects only the display label; the timeline
places events by `parseWarDay(date)`, not by `time`. It was already on main and is **not fixed
here**. Open item below.

## PRIOR STATUS: v01.09.02 — BACKFILL DAYS 137-153 + maxDay/no-store fixes

### v01.09.02 (built 2026-09-17, Day 202)

**Context:** session opened via Catch Me Up in a fresh chat. Allan supplied a GitHub PAT to
unblock STATE.md access (session had none at start). Screenshot from Allan's phone showed
v01.09.01 live with Day 202 unreachable on the Day -30->180 timeline (F-002 manifesting) and
two undiagnosed layout collisions (header text overlap; IRAN MISSILE WAVES card overlapping
AIRSPACE STATUS). Allan asked to complete the ready-to-insert backfill now, defer new
research to a fresh chat after usage window reset.

**What shipped, in commit order:**
1. `warmaps-data.js` (`4369c900`) — inserted 44 events, IDs 298-341, from
   `WARMAPS_RESEARCH_Days136-152` (Drive id `1TH8U7Qzdt4Hx_vqFYrXpHRrvld3Ad6cs`), with
   **ERRATUM-001's day correction applied** (brief's stated day +1 in every case — verified
   programmatically against `warStart = Feb 28 2026` for 5 spot-check dates, all matched the
   erratum's corrected table exactly). Result: events now span **Day 137 (Jul 14) through
   Day 153 (Jul 30)**, not 136-152 as the brief's uncorrected table said. Array anchored on
   `const strikes = [` per Rule 4/F-004; insertion point verified unique before editing.
2. `index.html` (`ea6dffb6`) — `maxDay` 180 -> 220 in BOTH locations (config line 1929 +
   slider attrs lines 1755/1756), per F-002. 220 chosen as today (Day 202) + ~18-day buffer,
   not exactly 202 — **Claude's assumption, not confirmed with Allan**; revisit if a tighter
   or dynamic scheme is preferred.
3. `_headers` (`6b543207`, **new file**) — Cloudflare Pages headers file, `Cache-Control:
   no-store` on `/` and `/index.html`. This is the Trap 12a fix ("FIX PENDING" in the prior
   STATE.md). **Not yet confirmed effective** — Cloudflare Pages must pick up the new file on
   its next deploy from this push; no on-device test has happened yet.
4. `index.html` (`77006bf9`) — version bumped v01.09.01 -> **v01.09.02** in all 4 Rule-8
   locations (title, `#wm-version` div, `versionFull` config, version-hover IIFE fallback).
   Bumped because index.html's maxDay values changed; leaving the badge stale would have
   recreated F-003. Three unrelated code-comment mentions of v01.09.01 (lines documenting
   when `warDayNow()` was introduced) were deliberately left untouched — historical markers,
   not display strings.

**Validation performed (all before each push, per the standing rule):**
`node --check` on `warmaps-data.js` (pass) and on all 9 inline script blocks of `index.html`
(pass, both before and after the version bump) · style/script/div tag balance 9/9, 11/11,
466/466 · event ID continuity 1-341, zero gaps, zero duplicates (programmatic check, not
eyeballed).

**Total events: 341** (was 297). **Latest event: Day 153 (Jul 30, 2026)**, was Day 136.

### Schema note (v01.09.02 session)
The event object schema (see any entry in `warmaps-data.js`) has **no working `fogOfWar`
field** — confirmed again this session (matches the prior "referenced 0 times in
index.html" finding). The 7 fog-of-war-flagged events from the brief (IDs 301, 306, 310,
316, 320, 321, 329) were written with the caveat **inline in the `misc` field as plain
text**, matching how existing disputed/unconfirmed events in the file already handle this
(e.g. id 289's Trump quote, id 292's disputed vessel routing). This is a workaround, not a
fix — the underlying `fogOfWar` field gap is still open (see below).

### v01.09.02 partial on-device check — 2026-09-18, Day 203

Performed under Trap 12 discipline in a separate chat: Allan was asked to read the missile-wave
badge and the AI Intelligence panel **without being told the expected value first**. He reported
**Day 203** from both. Claude had independently derived Day 203 beforehand (Feb 28 2026 = Day 1)
and held that number until after Allan's report, per Trap 12. Match confirmed.

**What this DOES verify:** the two on-screen day-number displays agree with each other and with
an independent calculation, on the live v01.09.02 deploy, on this date. The Sep 11 "194 vs
expected 195/196" scare (see Trap 12's origin) does not recur here — no priming occurred this
time.

**What this does NOT verify (still open, unchanged from prior NEXT list):**
- The version BADGE TEXT itself (whether it displays the string "v01.09.02") — not read/reported.
- Whether the `_headers` no-store fix is actually effective — no hard-refresh-vs-stale-cache test
  was performed this check.
- The two layout collisions (header text overlap; IRAN MISSILE WAVES card overlapping AIRSPACE
  STATUS) — not looked at.

A full on-device session (all three remaining items) is still required before this line of NEXT
can be closed.


## PRIOR STATUS: v01.09.01 — DAY-NUMBER CALCULATION UNIFIED

### v01.09.01 (built 2026-09-10/11, Days 195-196; verified on device 2026-09-15, Day 200)
Closed the day-number inconsistency. It was a **duplication** defect, not an arithmetic one:
three independent implementations of "what war day is it", two of which used `Math.floor`
over a timestamp still carrying a time-of-day component while `parseWarDay` used `Math.round`
over local midnight. Those disagree by one day under DST — Feb 28 is standard time, Aug 30 is
daylight, so the wall-clock interval is one hour short of a whole number of days.

- New `warDayNow()` beside `parseWarDay`, sharing the same `warStart` const. Single source of truth.
- AI-summary fallback (was line 4720) and missile-wave badge (was line 4789) now both call it.
- Removed two inline `new Date(2026,1,28)` epoch literals.
- Removed `Math.max(1, ...)` clamps that made pre-war days unrenderable now that minDay is -30.
- Verified identical output in Phoenix, Denver, New York, London, Tehran, UTC and Sydney:
  Feb 28 = Day 1, Aug 30 = Day 184, Sep 15 = Day 200, Jan 29 = Day -29.

**Residual, deliberately not fixed:** `showTlTip` still declares a third epoch literal, but it
is the inverse mapping (day to date) and uses calendar-based `setDate`, which is DST-safe.
Cosmetic duplication only.

## PRIOR STATUS: v01.09.00 — PHASE-ISOLATED INIT SHIPPED

Milestone series opened. Hosting migrated to Cloudflare Workers/Pages; GitHub Pages unpublished.

### v01.08.20 -> v01.09.00 (2026-08-31 / 09-01)
- **v01.08.20** CARTO basemap retired (API-key policy change) -> Esri World Dark Gray, no key
- **v01.08.21** tile-only CSS filter to restore near-black ground the palette was designed for
- **v01.08.22** full-screen toggle as a Leaflet control, 44px on touch
- **v01.09.00** phase-isolated init completed — 10 subsystem guards + on-screen init health
  summary (amber banner naming failed subsystems; guards previously logged to console only,
  invisible on a device with no dev tools)

### IMPORTANT CORRECTION — what phase isolation does and does not fix
F-001 has **two variants** and they need different defences:

| Variant | Prevented by | Caught by |
|---|---|---|
| **Parse error** (the 2026-08-31 SyntaxError) | validate-before-push | red error banner |
| **Runtime exception** | — | phase isolation; app survives, amber banner |

`try/catch` cannot catch a SyntaxError, because the script block never executes.


## KEY FIELDS

| Field | Value |
|---|---|
| version | **v01.09.03** (main `4ab6e46`, PR #2). Badge and timeline end verified on-device 2026-11-02 |
| repo | `Allan-AI-Agent/WARMAPS` branch `main` (PUBLIC). **One repo for all theaters** (ruling 2026-11-02): Russia-Ukraine folds into this repo later; no other repos |
| live | https://warmaps.allan-ai-agent.workers.dev/ (Cloudflare Pages/Workers) |
| GitHub access | Claude account linked to GitHub `Allan-AI-Agent` (relinked 2026-11-02; was `sanceau`). Cloud sessions push directly; no PAT needed |
| index.html | 310,138 bytes, sha256 `d4e4b1e1...7287` (was 308,634) |
| warmaps-data.js | 633,262 bytes (measured 2026-11-14; was 418,656 at 385 events) |
| events | **600**, IDs 1-600 (dry run 2026-11-14: 600 parsed, no schema failures) |
| latest event | 2026-11-08 = **Day 254** |
| timeline end | **Dynamic** (`setDynamicTimelineEnd`). Static fallback in HTML: -30 / 220. `WARMAPS_CONFIG.maxDay` is not read |
| validators | `tools/validate.js`, `tools/test-timeline.js` |

## PERMANENT TRAPS (violating these has cost days)

1. **[UPDATED 2026-11-02] Timeline end is now dynamic.** `setDynamicTimelineEnd()` sets the
   slider max at load from `warDayNow()`, floored at the latest event day. **Do not re-bump
   maxDay for new events.** If the timeline ever stops short of today, the IIFE failed: check
   the console for "[WarMaps] dynamic timeline end failed". The old two-places rule (config +
   `#tl-min`/`#tl-max` attributes) applies only to the static fallback.
2. **Never append into an existing `<style>` or `<script>`.** This file contains the literal
   text `</style>` inside a JS string, so block boundaries cannot be detected reliably.
   New CSS goes in its own element.
3. **Never write literal markup tag text inside a CSS comment.** The parser closes the
   element there and dumps the rest as page text.
4. **No backticks in comments.** They caused `SyntaxError: Unexpected identifier`.
5. **Blank panels + dead clock + placeholder timeline + blank AUTHOR = a JS exception**,
   not a cache problem. Check the error banner first.
6. **Validate BEFORE pushing, never after.** Tag balance + `node --check` on every build.
7. **No service worker** without a version-check-and-force-update mechanism.
8. **URL is case-sensitive:** `/WARMAPS/` not `/warmaps/`.
9. **Day 1 = Feb 28, 2026** is canonical, matching the app and GlobalSecurity.org.
10. **TDZ rule** and **`_rebuildOriginIcons` mirror rule** still apply (see handoff doc).
11. **War-day math lives in ONE place: `warDayNow()` / `parseWarDay`.** Never recompute it
    inline. Never use `Math.floor` on a timestamp carrying a time-of-day component, and never
    re-declare the `new Date(2026,1,28)` epoch.
12. **NEVER STATE THE EXPECTED VALUE BEFORE ASKING FOR A VERIFICATION.** Give the instruction
    ("read the badge and tell me what it says"), take the raw reading, THEN compare.
    (a) **On-device checks require a HARD REFRESH.** The `_headers` no-store fix shipped this
    session should make this less necessary going forward, but is itself unverified — treat
    hard-refresh as still required until that's confirmed.
    (b) **In a non-DST timezone the day number cannot distinguish some build pairs** — use
    the VERSION BADGE as the discriminator, not the day number, when in doubt.
13. **Verify the date from the clock at the start of every session.** Never infer the date
    from context or memory.
14. **[NEW, from this session]** A research brief's stated day numbers are not automatically
    trustworthy even after an erratum exists for a prior brief — this session verified the
    Days 136-152 brief's numbers programmatically against `warStart` before trusting them,
    rather than assuming the erratum's "+1" rule transfers correctly by inspection alone.
    Worth keeping as practice for future backfill briefs.


## OPEN ITEMS

- **[DONE: PR #19, merged 2026-12-30; cold read 2026-12-30: badge v01.09.04, Day 306; popups not read] Reword the live v1 stats under the charter.** Allan chose option B: the stat label, the naval Verified/Unverified line and colour split, and the launch CONFIDENCE row. About 20 other "confirmed"/"verified" wordings in v1 were left alone (listed in the PR's STATE.md status). Original note: His words: "We should include
  updating the live v1 site stats wording." A small v1 change on its own branch and PR (version bump, validators,
  cold read): the stat label "Confirmed Dead (Iran Military)" (`index.html` line 1666) and any stat label that
  grades, reworded to say who reports the figure and as of when. **Not done yet. Ask Allan first** whether the
  naval "Verified / Unverified" labels (lines 3187-3204) and the launch-origin value shown from `originKnown`
  (line 3508) go in the same PR; he named the stats wording only.

- **Still open from v01.09.02:** confirm the `_headers` no-store fix works (the cold read used
  a fresh tab, so it does not prove this), and look at the two layout collisions.
- **[NEW 2026-11-02] Timeline slider handles (OBSERVED by Allan on phone):** the drag circles
  are very large and sit below the track line. INFERRED: probably default range-input styling on
  Android Chrome, never custom-styled for touch. Undiagnosed; group with the layout collisions.
- **[DONE: Days 171-254 by pass 2, PR #6, 2026-11-09; Days 255-300 by PR #28, merged 2026-12-30] Backfill Day 171 (Aug 17) through today (Nov 2): about 11 weeks, not researched.** Pass 2 starts at
  Day 171. The brief already carries 3 items for it: *Minoan Dignity* overnight Aug 17-18; the
  *AMARA* seizure Aug 17 (likely milestone, verify); and the Iran-Oman temporary route (Aug 26).
  Chunk into 2-3 week passes. **No maxDay bump is needed any more.**
- **Re-check the 11 fog-of-war items** (342 ... 385), which the brief scheduled for "Oct 5 with
  pass 2". That date has passed; do it with pass 2.
- **[DONE: PR #8, 2026-11-09, latest sourced figures] Stat-box refresh** (`statPerspectives[]`), not touched. The pass-1 brief has a ready table:
  - US KIA 18.
  - US wounded: **687 (GlobalSecurity, as of Aug 7)**. Allan's ruling 2026-11-02: use the
    later-dated figure (the other was 624, CNN, Jul 26). Show the as-of date with it.
  - Israeli military KIA 32+.
  - Iran: HRANA 3,636; Foundation of Martyrs 3,468.
  - Lebanon 4,219+.
  - Brent path to $79.47 (Aug 4 low).
  - Hormuz transits 17% of normal (Aug 15).
- **`fogOfWar` field** is still schema-absent. Events carry inline `FOG OF WAR:` text (32 occurrences in
  warmaps-data.js after pass 1, which added 11). A real field and UI marker are still needed.
- **Layout collisions** (header text overlap; IRAN MISSILE WAVES card over AIRSPACE STATUS):
  undiagnosed, carried from v01.09.02.
- **Day-label drift on 45 older events** (ids 112-122, 238-295; see the finding above). The
  fix is mechanical (recompute `time` from `date`), but changes the displayed labels. Allan to OK
  it first.
- **Key Strikes panel:** consider adding the 3 pass-1 milestones (349, 367, 374) to
  `keyStrikeIds`. Editorial call.
- **Context Cost & Session Hygiene process doc** (committed 2026-09-09): **still not written.**
  Carried a third time; flagged, not dropped.
- **v2 plan files on Drive:** not reviewed or reconciled with this file this session. Open.
- **[DONE: PR #4; STEP 4 checked 2026-12-29, it describes the linked-account flow] SESSION_BOOTSTRAP.md is stale** on push mechanics: STEP 4 still describes the PAT flow.
  Cloud sessions linked to `Allan-AI-Agent` now push directly. Update it next session.
- **`p0-access-check` branch** can be deleted after merge.

## NEXT

1. Layout pass: the two collisions plus the slider-handle issue, on a verified-fresh load.
2. Pass-2 backfill research (Day 171 onward), in a fresh session.
3. Stat-box refresh (US wounded decided: 687 as of Aug 7).

v01.09.0 remaining: snap-ins, pin-to-slot, side-by-side, mobile-usable layout, schema REV B
(`dateISO` + `claimStatus` + `origin` + `tier`), About/method panel, real `fogOfWar` field.
v02.00.0: steady state.
