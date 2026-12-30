---
title: F1c prototype, design feedback from Allan's phone test, and the redesign brief
date: 2026-12-04 (captured in a Sonnet 5.5 Medium session; the redesign is to be built in Opus 5.5 High)
status: OBSERVATIONS CAPTURED. NOTHING BUILT. The 11 decisions below are asked, not yet answered
source: Allan's feedback after opening /prototype/v2/ on his phone (S22; portrait and landscape both work). Tablet (Fire) feedback is still to come
---

# 1. Allan's observations (nearest to his own words; speech-to-text corrections in brackets)

**Themes**
1. Theme 3 (the white one, Paper) looked good but is too white across the elements and jarring. Lean into a
   **Parchment**: a yellowed, aged map parchment, like an old treasure map without the pirate tropes. Serious.
2. No contrast in Paper: the same bright-ish white across the menu, the date area, the status area and the bottom icons.
3. On theme 3 the map looks ok, but window headings (for example the theater label text) blend with the map
   background and are not a clear read. Make the window titles a contrasting medium green or blue, and use each colour
   consistently within a theater of war.
4. The **day window** gets a contrasting medium colour, a light-medium orange for sunlight and day. It mirrors the
   dark original theme (dark, midnight) against this lighter, day theme. This offsets the grim topic and may suit
   some people better.
5. Keep theme 1 (Classic) at the top but **rename it Ops**. Lean into the tactical look. The blue text looks good;
   red would contrast nicely if used sparingly.
6. Give theme 2 a **new name**, very different from the other two: bluish steel, aged bronze and smoky grey, with
   definite textures of glass and metal.
7. All three themes should look serious, differentiated and distinct from each other.
8. Stylise the **menu icons** to identify with each theme while keeping the icon shapes consistent.

**Map marks**
9. Differentiate the colour of **ships** and **planes** (tracks).
10. He likes the rockets. Question to settle: is the rocket common to any side that launches a missile, or only
    ballistic missiles, or what? Keep the [flag; transcribed "map"] and put the flag of the launching country on
    that side's missile icons.
11. **Drone**: reduce the light-orange halo that sits equidistant around it, so it shimmers from behind the wings.
    Any other way to improve the illusion of flight.
12. Place **reticles** on the circles to better indicate a strike, while keeping the half-shaded, fully shaded and
    unshaded look. The shading for side confirmation works well.

**Devices:** the phone works in landscape and portrait. He will return with the tablet's feedback.

# 2. What the code review found (prototype/v2 at main 51d7224)

| Point | Finding |
|---|---|
| Theme format | `js/core/theme-check.js` (and its reference copy `research/v2-theme-check/theme-check.js`) allow fixed colour keys, fonts, `iconStyle` of outline or filled, `mapStyle` from a fixed list. No slot for a day colour, a ship colour, a red alert colour or a texture |
| Theme ids | `themes/classic.json`, `ops.json`, `paper.json`, mirrored byte for byte in `research/v2-theme-check/themes/`. `check/check.js` lines 133, 140 and 175 name them. Renaming means ids, files, both copies, the saved-preference key and `theme.js` `loadBuiltins`, `all` and `stageColors` |
| Paper map | `MAP_STYLES['light-gray']` has no filter; a sepia "aged map" style would be a new entry |
| Icons | one set of paths in `marks.js` `ICON`; the style is `--icon-stroke` and `html[data-icon-style="filled"]` in `css/app.css` (line 17). Per-theme looks can be CSS on `.ico` without changing a shape |
| Fonts | `theme.js` `FONTS` table (pinned CDN files with integrity hashes); a serif needs a new entry and its hashes |
| Tracks | `marks.js` `track()` draws aircraft (filled arrow) and vessel (outline hull) in one colour, `c.track` |
| Rocket and drone | `marks.js` `origin()`. The rocket carries a hand-drawn Iran flag only. The drone's halo is two stacked `drop-shadow` filters (equidistant); the bold mode adds animated rings |
| Launch data | `js/data/sample-data.js` lines 717-725: `kind` is `missile` or `drone`; `flag` is `iran`; `namedBy` is the actor that named the point |
| Strike marks | `marks.js` `svg()` draws circle, diamond, triangle and hexagon with look ghost, faded, solid, split, unattributed. Event kinds are in `attribution.js` (`COMBAT_KINDS`) |
| Conflicts with ruled documents | DESIGN_SYSTEM section 7: no national flags as icons. Charter: the site never says who did what; `who did it` is derived from entries and may be `unclassified` |

# 3. Decisions asked of Allan (recommendation first; "all as recommended" answers every one)

1. **Names:** Theme 1 = Ops; theme 3 = Parchment; theme 2 = **Gunmetal** (alternatives: Patina, Bastion).
2. **Format additions:** colour slots `day`, `track-sea`, `alert`; a texture choice from a fixed list (flat,
   parchment, brushed-metal-glass); two more icon styles. Imported themes choose from the list and never supply an
   image. Recommended: yes. The reference validator in `research/` changes in step.
3. **Flag on missile icons:** show only where the entries name the launcher, with "named by X" in the tooltip; where
   accounts differ, a plain rocket and a tooltip listing both. Flags only for the parties in the data (Iran, Israel,
   US, Russia, Ukraine) to start. This is a narrow exception to the no-flags rule and needs Allan's ruling.
4. **Rocket scope:** the rocket means any missile from any side; the drone stays separate. Ballistic versus cruise
   needs enrichment data, later.
5. **Reticles:** four compass ticks outside the shape on events recorded as strikes; the shading is unchanged. v1's
   event type is unreliable, so the 473 carried-over events get none until the enrichment pass.
6. **Day window:** the Day/date readout in the timeline. Parchment light-medium orange with dark ink; Ops a midnight
   fill; Gunmetal a night-steel fill. Confirm this is the window meant.
7. **Red in Ops:** only the "now" marker on the timeline and alert states; never on a map mark.
8. **Parchment:** a sepia aged-map style over the light-grey tiles, a serif for headings (IBM Plex Serif, Cyrillic
   included), separate parchment shades for menu, date area, status and bottom icons, window titles in the theater
   colour (Iran war blue, Russia-Ukraine green proposed), all hues tuned with the contrast and colour-blindness checker.
9. **Gunmetal glass blur** switches off at the Lite detail level, to protect the Fire.
10. **Drone flight:** shimmer behind the wings in place of the even halo, a faint offset ground shadow, a slight bob
    and two short speed streaks; all off under Lite, Calm and reduced-motion.
11. **Shipping:** work goes to a branch; Allan sees it on his devices after a merge to `main` (a new authorization).

**Items Allan may have missed:** decision 8 (default theme) is still open and his feedback points to Ops as the
default (recommend ruling A); decisions 6 and 9 are provisional and he said the shading works well (final, or keep
until the tablet test?); item d (three wording and visibility questions) is unanswered; tablet results are pending.

# 4. Prompt for the redesign session (Opus 5.5, High effort)

> In the WARMAPS repo, read `STATE.md`, `docs/v2/V2_SESSION_COMMON.md`, then
> `docs/v2/F2_DESIGN_FEEDBACK_2026-12-04.md` (this file) and `prototype/v2/REVIEW.md`. First, ask me up front in one
> message the 11 decisions in section 3 that I have not yet answered (I will reply "all as recommended" or give
> numbers). Then build the redesign on a branch, run `node prototype/v2/check/check.js`, both v1 validators, and
> screenshot Ops, Gunmetal and Parchment at phone portrait, phone landscape and tablet landscape. Do not change the
> live v1 app. Push to the branch; merge to `main` only with my yes on decision 11. Do not rule on any claim: the
> charter applies to the flag and reticle work.

# 5. Allan's rulings on section 3 (2026-12-04, same day)

| # | Ruling | Note for the build |
|---|---|---|
| 1 | Names: **Ops** (theme 1), **Parchment** (theme 3). Theme 2 name still open (Gunmetal recommended) | See item 6: theme 2 must read as its own thing |
| 2 | Format additions **agreed provisionally** until he has seen the final | Build them, keep them reversible |
| 3 | **Flags: AMENDED, see "Flag rule" below** | A new editorial rule; to be entered in `STATE.md` by the build session |
| 3 (parties) | Flags are not limited to the five parties. More are involved and joining; he cites Ansar Allah (the Houthis) now fighting Syria, which joined the Saudi side against them. This is his statement, not checked by me; it enters the record only as claims with sources | Flag set must be data-driven by actor. Non-state actors (for example Ansar Allah, the IRGC as a force) need an agreed emblem or a neutral marker; to be decided |
| 4 | Rocket = any missile from any side; drone separate. **Agreed** | |
| 5 | Reticles on events recorded as strikes. **Agreed** | |
| 6 | **Partly agreed, with a correction.** Ops and Parchment are the mirrored opposites (dark and light). Theme 2 must be different from **both**. His main complaint: the original Classic and Ops looked too alike, while Paper was glaringly different from both | Gunmetal must not be "another dark blue". Make it a mid-tone steel, bronze and smoke with real glass and metal texture, its own type, corners and icon style, so the three are distinct at a glance |
| 7 | Red in Ops only on the "now" marker and alerts. **Agreed** | |
| 8, 9, 10 | **Agreed** (Parchment look and map, glass blur off at Lite, drone flight) | |
| 11 | **Yes**: a PR and a merge to `main` for the redesign | Run both v1 validators and `check.js` first |
| Decision 8 | **Ruled A: Ops is the default theme** | Record in `F1_DECISIONS_FOR_ALLAN.md` |
| Decisions 6 and 9 | **Wait for the tablet** before making final | Stay provisional |

## Flag rule (Allan's ruling, 2026-12-04; replaces the narrower rule in section 3 item 3)

- A side that **claims its own offensive action** is attributed as the claimant. The rocket (and other launch
  icons) carry that side's flag, noted as a **self-claim by that side**, with the source.
- A claim made **by one side against its opposite** (an accusation) is not attributed by default. Unknown or
  disputed means **no flag**.
- If the other side also claims the same action, or disputes it, the entry is marked **disputed by both parties**,
  with no flag.
- If a claim is retracted or changes, the attribution is retracted with sources.
- His reasoning: giving every account equal weight by default informs no one. This is reporting that a party to the
  conflict claimed responsibility for its own action, and it is not the site deciding who did what.
- Open question for him (asked in chat): does "disputes" include the target side **denying the action happened**,
  or only a rival claiming it or denying responsibility?

## New items from the same message

- **Author credit:** move it **off the map and into the Menu**, so it no longer appears in map screenshots
  (answers REVIEW.md section 7 question 7: no credit in clean view).
- **"The red wave":** this is v1's author-name animation (`index.html` lines 5056-5098): the letters of the name turn
  red one at a time, 0.5 s per letter. v1 runs it every 60 s. Allan wants it run **on each app open that is more
  than 5 minutes after the last one**. Needs: a stored time of the last open, and honouring reduced-motion and the
  Lite and Calm settings. Open question for him (asked in chat): where the wave is seen, since the name now lives in
  a menu.

## Item d, restated in plain words (still unanswered; to confirm after the prototype)

d1. A milestone event that more than one side has spoken on gets a halo and a label; one with a single side on
record gets neither, so it looks less prominent. Keep that, or give every milestone the same halo?
d2. The faintest marks ("not yet attributed" and the faded ghost) are allowed a lower contrast than the other marks
(2.3 and 2.5 against a 3.0 rule). "Not yet attributed" is most of the Iran map at launch. Keep that, or require 3.0
for every look (Parchment would need heavier strokes)?
d3. A group badge is drawn filled if any one member has more than one side on record, so a single such event among
forty one-sided ones makes the badge look filled. Keep that, or show the count of one-sided events on the badge?

# 6. Further rulings and parked items (Allan, 2026-12-04, later the same day)

- **d3: RULED. Show the count of one-sided events on the group badge.**
- **d2: not yet clear.** His reply read "D2 and keep the count on the badge". Asked in chat whether d2 means keep the
  lower contrast on the faintest marks, or require 3.0 for every look. Until answered, d2 stays open.
- **The menu is the three-dots "More" button on the bottom rail** (`data-act="rail-more"`, title "More panels", phone
  portrait). He agrees the author credit goes at the bottom of that menu. On landscape, tablet and PC the rail runs
  down the left side and More is the same button there, so the credit sits in the same place on every layout.
  Still to settle: where the red wave is seen (asked in chat; recommended: the first time More is opened after a
  gap of more than 5 minutes, at the credit line).
- **Flag rule, question 1 PARKED for the redesign session.** Question: does "disputes" include the target side
  denying the action happened? Allan is undecided. His tension, in his words: the difference between a journalistic
  report and what is likely to become a knee-jerk claim that would keep an entry off the book. He leans to giving a
  little more credit to a party that makes a claim: they made it, and the site states that they did. **To be
  deliberated with the deliberation method, not decided in chat.** The skill is `anthropic-skills:deliberate`
  (labelled v1.2-candidate in the skill list I saw; he calls it v1.3-candidate; it was not in the skill list of this
  session, so the build session should load it and check the version label). Run it as a separate step before the
  flag work is built.
- **Model for the redesign: Opus 5.5 High** (model id `claude-opus-5-5`; "Opus 55" was a slip). Unchanged.
- **Lead, not an event: Syrian commanders reported killed near or in Yemen** while bringing in troops, said to be in
  the context of Syria joining the Saudi side against Ansar Allah. Allan heard it on two programs that follow the
  subject closely and have been right more often than not. I found no such event in `warmaps-data.js` or the
  research files, so it is not in the record. It enters only through the sourcing rule v2 (`STATE.md`): original
  sources, identity tiers, claims attributed to who made them. The programs are leads, not sources.

# 7. Standing rule recorded (Allan, 2026-12-04): casual remarks are leads, not content

When Allan mentions something in passing ("a lot is happening", something he heard on a programme), that is **not**
an instruction to put it in the app or the live feed, and not a source. It is a pointer for what to look into; he may
then ask for a search to be widened and followed up. Only two kinds of item go in: those that are sourced, and those
that a named party has claimed (recorded as that party's claim, with the source). Unsubstantiated rumour stays out,
including his own. Section 6's Syria and Yemen item is therefore a lead only. The rule is also added to `CLAUDE.md`.

# 8. Rulings of 2026-12-04 (third round)

- **d2: RULED. 3.0 contrast for every look** (the faint marks go to opacity 0.62 on dark grounds, 0.70 on light; to be
  re-tuned per theme with the checker). Parchment will need the same or more.
- **Idea from Allan, to evaluate in the redesign:** a soft haze on the faint marks, like the soft edge behind the
  drone's wings, so a ghost or unattributed mark is told from a solid one at a glance. My view: worth trying, with
  three cautions. (1) An **outer glow** would clash with the milestone halo (item d1) and would make the least
  substantiated marks louder, not quieter; a white haze would also vanish on Parchment. (2) A filter blur on hundreds
  of markers is costly on the Fire. (3) Better: a **feathered edge inside the mark** (a radial fade from the centre
  to a soft rim), drawn as a gradient, which reads as out of focus, adds no outer halo, costs little and works on
  light and dark. Render both against the plain 3.0 version and judge by eye before adopting.
- **Skill check:** `/deliberate` is the enabled skill `deliberate`, described as "v1.2-candidate" (DT, 12Q, panel).
  `deepthink` (v1) and `12q` (v1.1) are separate skills. No "v1.3" exists in his skill list.
- **Merge:** Allan authorised merging this branch (the note and the `CLAUDE.md` rule) to `main` now.

# 9. Further rulings (Allan, 2026-12-04, fourth round)

- **Theme 2 is named Gunmetal: RULED.** (Section 5 row 1 listed it as open; it is closed.)
- Allan asked for d1 and the chip wording to be explained in plain words; his answers are pending.

# 10. Rulings and the deliberation brief (Allan, 2026-12-04, fifth round)

## Rulings
- **d1: RULED, keep as is.** The ring and the map label go to a milestone only when more than one side has spoken on
  it. He had been mixing the milestone halo up with the soft glow around v1's drone icons.
- **Chip wording: RULED, change "SIDES AGREE" to "SIDES HAVE AGREED".** Otherwise the chips stay as written. The card
  must **name which sides have agreed**, unambiguously, so it never implies that a whole camp has. (Code: `chip.solid`
  in `js/ui/strings.js`, the legend line in `STR` and the screen-reader words in `selectors.js` `LOOK_WORDS`.)
- **The "On the record / Fog / Contested" wording and the rest of item d:** stay as written until the prototype is
  reviewed again. d2 is ruled (3.0, section 8) and d3 is ruled (count on the badge, section 6).

## To deliberate with `/deliberate` (v1.2-candidate), before the work is built
**Topic 1: a lone self-claim of a strike, the other side silent.**
Allan's observation: a side claiming its own strike is attributed to it, with no thumb on the scale. But the other
side is likely to stay silent, or to acknowledge only that missiles and drones were intercepted ("we downed all of
them"), as he has seen over and over in this war and in Russia-Ukraine. A one-sided claim left unanswered for a
period should perhaps be marked so that it is **not so insubstantial** as a plain ghost or faded ghost.
Questions for the panel: (a) should the mark change after a stated period of silence, and how, without silence
being read as agreement or as proof; (b) a candidate to test: a factual state such as "CLAIMED; UNANSWERED 7 DAYS"
with its own look, never the same as "sides have agreed"; (c) the target acknowledging interception is a response to
the **effect** and not a denial that the launch happened: should an event be split into attempt (launch) and effect
(hit), each with its own sides heard; (d) how this meets the look-again checks at 1, 3, 7 and 30 days and the
"faded ghost" look, which today makes silence look weaker, not stronger.
Evidence caveat: none of the 600 Iran events records a claimant yet (0 of 600, dry run), so how often the other
side answers cannot be measured from the current data. The enrichment pass would have to come first, or a sampled
hand-check from sources.

**Topic 2: "sides" are many, and not blocs.**
More than two parties, alliances of convenience, possible proxies, and older conflicts running inside the present
one (for example Ansar Allah and the Saudi government in Yemen, long before this war; Russia-Ukraine). Questions
for the panel: (a) what counts as "a side from each end" (decision 9, provisional A) when the parties are several
and not paired; (b) whether Iran saying it detected an attack by Ansar Allah counts as confirmation, as more, or as
an observer's remark; today observers do not turn a ghost solid; (c) never collapsing parties into camps ("Iran" or
"US plus Israel"): the card names each party; the `parent` field is for the registry, not for drawing a camp;
(d) how an older conflict inside the war is scoped (its own theater, a sub-theater, or a tag), so that it is not
forced into the Iran war; (e) the sides on a card are listed by name, with source, for each event.

**Parked flag question (section 6):** does a denial by the target side remove the flag. It sits with topic 1: the
panel should settle them together, since a "hit denied but launch acknowledged" case belongs to both.

**Not for the record:** the rumour of a Kurdish expeditionary force into Iraq. Allan raised it as an example and as
his own assumption, and said so. It is a lead only (section 7).

# 11. Scope check flagged (Allan, 2026-12-04, sixth round)

**Allan's concern:** coverage may still be framed as "Israel plus US against Iran, with the occasional Hezbollah", as it
was when collection began, while the conflict has widened a great deal: much more has been hit, including energy and
civilian infrastructure, and more parties are in it. He asks whether the record captures that and wants the scope
**re-sampled and revised as needed**, across the whole scope.

**Context he gave for the deliberation (his observation, not data):** from years of watching Russia-Ukraine, and from
the 12-day war, a launching side claims hits while the other side claims none, and the matter waits on video
evidence. This is for the panel to weigh, not for the record.

**Kurdish force into Iraq:** Allan says it has been well reported (his earlier phrasing was a rumour). It enters the
record only through the sourcing rule v2, as sourced reports or as claims by named parties.

**A quick look at `warmaps-data.js` (my keyword count, crude, not a coverage audit):**
- **The data stops at event 600, dated November 8, 2026 (Day 254).** Today is about Day 278: roughly 26 days are not in it.
- Events by country: Iran 148, Lebanon 56, international waters 62, Saudi Arabia 38, Israel 34, US 60, Iraq 23, Kuwait
  19, Yemen 18, UAE 14, Gaza 12, Oman 10, Jordan 9, Qatar 6. Event types: political 130, Iran 116, global 65, Israel
  58, joint 43, US 39, naval 39, energy 28, intel 28, Hezbollah 25.
- Mentions (any field): Houthi 74, Hezbollah 74, Saudi 79, Iraq 56, Yemen 63, oil 83, civilian 63, hospital 18,
  refinery 17, power plant 8, desalination 5, pipeline 2; **Syria 7, Kurdish 13, Ansar Allah 9.**
- Reading: more than Israel, the US and Iran with Hezbollah is already in there (Houthis, Iraq, Gulf states, energy),
  but Syria and the Kurdish theatre look thin, civilian and infrastructure events are a small share, and the record
  ends on Nov 8.

**To do (a research task, its own step; search and read work goes to the Haiku agents `scout` and `reader` per
`CLAUDE.md`):** (1) bring the record up to date past Nov 8; (2) re-sample each party and region now involved, from
original sources, with identity tiers; (3) review whether the party list, the theatres and the event types still fit
the war as it is, and revise the schema, the actors registry and the theatre list where they do not (the older
conflicts inside this one, such as Yemen-Saudi, belong to the topic 2 deliberation); (4) report what changed and what
is still thin. Sequencing: the design redesign does not wait on this, but the enrichment pass and any new theatre
structure do.

# 12. Rulings and the Firecrawl test (Allan, 2026-12-07)

**Rulings**
- **Iranian and other sanctioned-country outlets:** read them as journalistic reference, labelled as that side's own
  account ("Iranian state media says..."). Allan: we are not engaged in any commerce with them. If an explicit
  prohibition turns up, flag it to him and stop. He wants all sides, because a record without them becomes a
  mouthpiece for one side.
- **Firecrawl:** test it first (done, below); the allowlist route and the wider re-run follow. Scope: "see what we
  can get, then we'll do the rest."
- **Merge:** the unmerged notes and research files on the working branch go into `main` (this PR).

**Firecrawl test (plain default mode, `proxy: basic`; never stealth; AP and Dawn skipped on purpose).** One home page
per party, asked for the three newest headlines. OBSERVED, from Firecrawl's answers; not verified by me.
| Outlet (party) | Result |
|---|---|
| Press TV (Iran, state broadcaster) | Read. Redirected to presstv.co.uk. Headlines such as a school-massacre lawsuit |
| IRNA (Iran, state agency) | Not read: the page was a "transferring to another website" screen |
| Tasnim (Iran, IRGC-linked) | Not read: Firecrawl could not resolve the domain |
| Times of Israel | Read. Three live-blog headlines, one "Iran says four oil tankers hit mines, caught fire" |
| CENTCOM press releases (US) | Read. Dec 6, Dec 4 and Nov 29 releases on the blockade and IRGC mine-laying drones |
| Al-Masirah (Houthi-run) | Loaded, but no content extracted ("not on the page") |
| Saudi Press Agency | Read. Relief, sport and Yemen aid items (no war items on the front page) |
| Al-Manar English (Hezbollah-affiliated) | Read. Israeli action in southern Lebanon; "General Saree reports more Saudi attacks on Yemen" |
| SANA (Syria, state agency) | Read. Dec 7 items on southern Syria and displacement |
| TASS (Russia) | Read. Press reviews on Ukraine talks and G20 |
| Xinhua (China) | Read. Dec 8 diplomacy items |
| Anadolu (Turkey) | Read. Includes "Turkish foreign minister to visit Iraq on Dec. 7-8" |
| Kurdistan24 | Read. Includes "JD Vance: No Major Combat Operations For Now" |
| WAM (UAE) | Read. Business items |

**Reading of the test.** 11 of 14 gave current content, mostly from Firecrawl's own cache from the last hours. Cost
about 5 credits per page (query mode). The three that failed (IRNA, Tasnim, Al-Masirah) need another route
(a direct article URL, an English or Arabic section, or the sites' RSS), not stealth. Home-page headlines are leads
for the research agents, not events and not sources of truth. Whether Firecrawl identifies itself honestly to sites is
still unknown; Allan has not ruled beyond "plain mode, test first".

# 13. Theme recap and a new default (Allan, 2026-12-07)

- Allan's own summary of the three themes: **Ops** is the former Classic, very dark, kept with the name Ops. **Parchment** is the
  off-white take that replaces Paper (white was glaring and hard to see). The **third** theme is "somewhere in between: a little more
  colourful, a little more cheery" because the subject is dreary and some people will not want a heavy look. NOTE FOR THE BUILD SESSION:
  section 5 recorded the third theme as Gunmetal (steel, bronze, smoky grey, glass and metal textures). "More colourful and cheery"
  is a different brief. Confirm with Allan which one he wants before building it.
- **Default map: satellite**, so everyone starts on the real satellite view. The other themes stay available as alternatives, plus
  the create-your-own option. (Record as an amendment to decision 8, which ruled the default theme as Ops; this is about the map style.)
- Allan says he did every item on the device-test sheet, including the decisions he did not fully understand (6, 9, d); his answers
  are in the chat where he gave them, not in the repo. To be re-collected in the build session if needed.
- **Globe tests:** the six-run results are recorded in `DEVICE_TESTS.md` on branch `proto/f1c-3-globe-ratio` (PR #22, open since
  Dec 4, waiting for Allan's merge). Next: four re-test runs on proto-f1c-3.
