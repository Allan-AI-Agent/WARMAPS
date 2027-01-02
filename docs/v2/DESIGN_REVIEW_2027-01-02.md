---
title: WARMAPS v2 — design review before slice S1
version: v0.2 (real satellite tiles checked; 3.5 rewritten)
date: 2027-01-02 (Iran-war Day 309)
author: Claude, for Allan Sanceau
status: DRAFT. Recommendations only. Nothing here is ruled until Allan answers section 1
reviewed at: main 8eb878c; prototype proto-f1c-3; live v1 v01.09.04 (714 events, latest Day 300)
---

# 1. Decisions for Allan (one word each; "all as recommended" answers every one)

| # | Question | Answer with | Recommended | Why, in short |
|---|---|---|---|---|
| 1 | Which brief does the third theme follow? | Cheery / Gunmetal | **Cheery** | It is your later brief (Dec 7). The mid-tone steel you described on Dec 4 leaves too little contrast for four war colours; it has to go darker to pass, which moves it back toward Ops (section 5) |
| 2 | Adopt the layout package in section 3 (seven fixes)? | Yes / No | **Yes** | All seven problems reproduce or are confirmed in code. Most come from the spec, so S1 would rebuild them if it followed the documents as written |
| 3 | Put the satellite map in S1, as the opening map? | Yes / No | **Yes** | You ruled satellite the default on Dec 7, but the S1 scope still ships only the dark map. Checked on real tiles: it works once two mark faults are fixed (3.5). S1 gets a two-way switch, Satellite or Dark; the sliders wait for S2 |
| 4 | Build the fixes straight into S1, with no further prototype round? | Yes / No | **Yes** | The fixes are measurable, and S1 is itself the thing you will test. Another prototype would be built twice |
| 5 | Accept the defaults for the six unclear event dates? | Yes / No | **Yes** | They keep every event where v1 shows it today, and can be changed later in one file (ARCHITECTURE 7.1) |
| 6 | Start S1 once this is merged? | Go / Wait | **Go** | No open ruling blocks S1 after 1 to 5. Opus, High effort, with a separate Haiku 5.5 checker |

If you answer only one, answer **2**.

**Staying as they are unless you say otherwise:** decisions 6 and 9 remain provisional. S1 uses answer A for both;
each is one setting and can change later without touching data.

---

# 2. Bottom line

- **The design is sound; the top layer of the layout is not.** The slot system, the four looks, the timeline and the
  data model held up. The failures are in things that float over the map or assume a wide screen.
- **S1 can be built next**, if its session first applies the corrections in section 6. Two of those would otherwise
  stop it or send it wrong: the acceptance numbers are for 600 events, not 714, and "Ops" now names a different file.
- **Nothing has changed on main since Dec 30** (still `8eb878c`), and the live site answers as v01.09.04.
- **Not settled here:** lone self-claims, many-sided events, and whether a denial removes a flag. They need their own
  deliberation before flags (S2) and the enrichment pass. They do not touch S1 (section 7).

**How this was checked.** The prototype was run in a headless browser at 18 screen sizes, and the main fixes were
tried on a scratch copy. MEASURED = a number from those runs. CODE = read in the source. OPINION = my judgment.
The satellite map was then checked with real tiles:
at 1280 x 720 and 360 x 660 on screen, and by measuring the tiles at all 714 v1 event positions. Limits: the
prototype holds sample data, drawing was in software, the layout sizes in section 3 were measured with blank tiles,
and **no device was touched**.

---

# 3. The seven layout problems and the fix for each

| # | Problem | What I found | Fix |
|---|---|---|---|
| 1 | Top bar overflows at about 915 px | **Reproduced.** At 915 x 581 (touch) the bar needs 887 px and has 843. With a mouse it is worse: 1,253 px needed, 859 available at 915 wide, and still too wide at 1,024. The bar scrolls sideways with its scrollbar hidden, so the buttons just vanish | **Collapse by measured width, never by device class** (3.1) |
| 2 | Fire tablet: "L...", search gone, full screen clipped | **Same fault as 1, plus two others.** At 915 x 581 the lens button reads "L..." and the last button is cut off; at 800 x 1100 it reads "Len...". Search is hidden by rule on every tablet and under 1,500 px. True full screen exists only inside clean view | Lens never shortens with dots. Search and full screen become buttons that always have a place (3.1) |
| 3 | Legend covers about a quarter of the map | **Reproduced.** 340 x 301 px: 31% of the stage at 915 x 581, 20% at 1280 x 581, 15% at 1280 x 720, 8% on a large PC, where it opens by itself. It also covers the record switches | **The legend opens in a panel slot, never over the map** (3.2) |
| 4 | Event card labels cut off | **Reproduced on 12 of 12 sample cards** at six of the seven sizes tested. Three parts are cut: title, chip row, status line. The status line names who is missing, so cutting it hides what the charter most wants shown | Wrap, do not cut (3.3) |
| 5 | Ship marks pile on event marks in the Gulf | **Reproduced.** Ships are drawn above events and nothing separates them. Ships took the tap meant for 2 to 4 events at every size tested | **Events on top, always** (3.4) |
| 6 | City labels sit on markers | **Reproduced on real tiles, and worse than cosmetic.** Label images are on the top layer, as DESIGN_SYSTEM 4.1 orders. A white city dot inside a solid mark makes it **look like a ring, which is the Fog mark** (seen at Shiraz and Esfahan) | Labels go under every mark (3.5) |
| 7 | 13 icons may not fit the phone-landscape rail | **Confirmed.** 4 controls + 9 panels = 13 x 48 px = 624 px. The screen has about 300. Today only Events and More survive beside the four controls | A fixed six-place rail (3.6) |

## 3.1 Top bar: one rule for every width
The bar measures itself. If its contents do not fit, it takes the next step, in this order, and stops when they fit:

1. Everything shown. "No events yet" moves into the theater menu.
2. The four theater names become one button ("Iran war"), as on the phone.
3. The WM mark hides.
4. The lens button becomes its icon, with a dot when a lens is on.

- **Always present:** theater, lens, search, 2D/3D, Layers, full screen. Search is a magnifier that opens the Events
  panel with its search box ready. Clean view joins the bar in S2, as planned.
- **No label is ever cut with dots.** A lens name that does not fit reads "Lens on"; the banner carries the name.
- **Tried on the scratch copy, MEASURED:** with search and full screen added, it fits at all 11 tablet and PC sizes
  from 600 to 1,500 px. Only steps 1 and 2 were needed. At 915 px it uses 662 of 843 px.
- Phone portrait keeps its own bar: search is in the Events panel, full screen is under More.

## 3.2 Legend
- It becomes an ordinary panel: left or right slot on a tablet or PC, the Layers sheet on a phone (as now).
- The map shrinks beside it and nothing is covered. On tablet and PC the "Legend" button stays on the map, closed
  at first on every screen.
- The fixed wording and the footer "The marks show who has spoken, not what is true" are unchanged.

## 3.3 Event card
- Title: up to two lines, three in a side slot. Chips wrap. The status line wraps in full and is never shortened.
- The theater chip is dropped when only one theater is on; the mark and its colour already say it.
- The phone's first card height follows its content, up to 190 px (spec 96, prototype 132).
- **Tried, MEASURED:** cut cards fell from 12 of 12 to 0 on the phone and at 1280 x 720. With a two-line title,
  5 of 12 (915 px) and 3 of 12 (phone landscape) were still cut, hence three lines in a side slot. The three-line
  version itself was not run.
- **Cost:** on a phone the card needs about 138 px on a typical event and 188 px at worst, against a fixed 132 now.

## 3.4 Ships and events
- New order, bottom to top: map, **place names**, outlines, context layers, arcs, **tracks**, launch points, events,
  selection, event labels.
- Where tap areas overlap, the event wins. **Tried, MEASURED:** events blocked by a ship fell from 2-4 to 0.
- A ship is **never moved aside** to make room: it is a reported position, and shifting it would misstate it.
- This does not reach S1's screen: fleet positions arrive in S2 and live ships in S6. S1 only fixes the order.
- Real data: of v1's 16 ships, 7 sit within 24 px of a Nov-Dec event at zoom 4, and 2 at zoom 5 (MEASURED, last
  known positions). It is mainly a zoomed-out problem.

## 3.5 City labels, and marks on satellite
**Labels go under the marks.**
- This is a charter matter, not only tidiness: the look of a mark says who has spoken, and a city dot changes it.
- At v1's real event positions, white label or border ink falls inside the mark's area for 361 of 714 events at
  zoom 5, 259 at zoom 6 and 201 at zoom 8 (MEASURED, 22 px square). Cities are where the events are.
- **Tried:** with labels underneath, every mark and count read clean. A mark may now cover part of a name ("Tehran"
  lost its T). That is the right way round.
- The labels are pictures, so they cannot step aside. Our own place names that can are an S2 item.

**"Not yet attributed" marks need a dark backing on satellite.** This is a new finding, not on your list.
- This look is a flat see-through fill laid straight on the picture. Even at 62%, an Iran-war mark misses your 3.0
  contrast against the imagery around it at 88% of event places at zoom 5 and 71% at zoom 8 (MEASURED, default
  dimming).
- It is the look of **518 of the 714 events**, so it decides how S1 reads.
- Fix: a dark plate under the fill, as the outline looks already have under their line. By calculation the
  Iran-war mark then holds at least 3.9 against its own dark edge everywhere. Not drawn yet.
- With the same backing, the Caribbean pink reaches only 2.8 to 3.0 in Ops. It needs a slightly lighter pink or a
  stronger opacity on imagery before that theater has events. It does not touch S1.

## 3.6 Phone-landscape rail (300 px high)

| Place | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| Item | Theater | 2D/3D | Layers | Events | The open panel, or Key events | More |

- Six places x 48 px + a 6 px divider = 294 px, so it fits at 300 (arithmetic, not run on a device).
- **More** opens the side sheet as a grid with names under the icons: the other panels, search, full screen, Help.
  Every item is at most two taps away, and nothing depends on recognising an unlabelled icon.
- In S1 place 5 is empty, because Events is the only panel.

---

# 4. The deliberation

**Proposal.** Keep the architecture. Apply the package above. Build S1 in Ops over satellite. Third theme: the
cheerful brief, in S2.

**Devil's advocate.**
1. This adds work to the slice that is meant to be the thinnest.
2. Satellite was placed in S2 for a reason: most marks fail the contrast rule on it today, and no one has checked the
   provider's terms for a wider public.
3. Collapsing the theater names hides the feature that makes v2 different from v1.
4. A legend in a panel gets opened less, and this site depends on people understanding its marks.
5. Cards that wrap take map from the smallest screen.
6. Skipping a prototype round removes your chance to say no before the real build.
7. "Cheery" is the wrong tone for a record of people being killed.

**Advocate.**
1. Most of the package is layout S1 must write anyway. Writing it wrong and repairing it in S2 costs more.
2. The fault has a small, known fix (3.5). v1 already uses the same imagery layer, and the terms check is already owed for the dark map from the same provider.
3. The names stay in full wherever they fit, for example on a screen 1,280 px wide. Elsewhere they are one tap away.
4. A legend covering 31% of the map and the record switches gets closed at once. In a panel it can stay open.
5. A card 6 px taller on a typical event, and 56 px at worst, buys the line that says who has not been heard.
6. S1 lives at `/v2/` beside an untouched v1 and can be undone by reverting one pull request.
7. The colour goes into bars, buttons and panels. Event marks keep the same shapes, sizes and looks.

**Judge.**

| Objection | Ruling |
|---|---|
| 1 Scope | **Partly upheld.** Clean view, sliders, themes, own place names and Help stay out of S1 |
| 2 Satellite | **Upheld as a condition.** S1 must include the dark outline, the halo and the new backing plate for marks on imagery, and the terms check must be written down before you share the link beyond your testers. If marks read badly on your phone, S1 opens on the dark map instead |
| 3 Theaters | Overruled; only one theater has events in S1 |
| 4 Legend | Overruled. The button stays on the map, and the card chip explains each mark in words |
| 5 Card height | Overruled, with the 190 px cap |
| 6 No prototype | Overruled, on condition that S1 passes the checks in section 6 before you are asked to look |
| 7 Tone | **Upheld as a limit:** no playful shapes, no decoration, no bright colour on a mark because of its look |

**Summary.** The objections change the edges, not the direction. What would change my mind: satellite marks that
cannot be read on your phone in daylight, or S1 needing more than two sessions.

---

# 5. Third theme: recommend the cheerful one

**Your two briefs differ.** Dec 4: Gunmetal, a mid-tone steel, bronze and smoke. Dec 7: "somewhere in between: a
little more colourful, a little more cheery".

| | Gunmetal | Cheery |
|---|---|---|
| Distinct from Ops and Parchment | Only if it stays a true mid-tone | Yes: deep teal with a warm gold accent |
| Passes the contrast rules | **Not as a mid-grey.** `#4A535C` is too light to count as a dark theme. In a search of 40,000 colour sets, none gave four war colours that were readable and distinct at your 3.0 rule. A search is not proof, but the best set reached only 76% of the required margin. Darker steels do pass (`#333B43` narrowly, `#22282E` with room), but each step down looks more like Ops | **Yes.** The palette below passes all 86 checks, and its faintest mark is 3.29 against your 3.0 |
| On the Fire | Glass blur is off at Lite, so it loses part of its character there | Colour costs nothing to draw |
| New machinery | Textures need an addition to the theme format | None |
| Gives you a new choice | A second sober theme | The one thing missing: a lighter mood |
| Risk | Dull | Wrong tone if pushed too far |

**Working name: Meridian** (OPINION; change it freely). Starting colours, for S2 to refine on your devices:

| Role | Colour | Role | Colour |
|---|---|---|---|
| Ground | `#0A2A31` | Main text | `#FFF8EA` |
| Panels | `#10404A` | Second text | `#CFE6E2` |
| Raised | `#17505B` | Muted text | `#A9CBC9` |
| Control outline | `#7FB3B8` | Accent | `#FFC857` |
| Iran war | `#FFB52E` | Russia-Ukraine | `#6CB8FF` |
| East Asia | `#9BFFD0` | Caribbean | `#FF85A8` |

Others: hairline `#2C6A75`, link `#FFF27A`, track `#B8C4D6`, compare `#C9B8FF` and `#E3C3B0`, error `#FF9A5C`,
success `#5BD69A`, focus, selection and lens white. Soft corners, filled icons, panel opacity 0.94. Seen only in the headless browser, at 1280 x 720 and 360 x 660.

**A consequence of the satellite default:** every theme now opens over the same picture, so themes differ mostly in
their bars and panels. That favours a theme whose difference is colour in the panels. Gunmetal's steel and bronze
accents could still be made later in the theme studio, as a darker variant.

---

# 6. What the S1 session must correct first

This review changes no existing file. Once it is merged and answered, S1 applies these as its first commit:

| # | Document says | Should say | Why it matters |
|---|---|---|---|
| 1 | 600 events; 127 ghost, 473 not yet attributed | **714 events; 196 ghost, 518 not yet attributed**; 1,520 sources; still 6 unclear dates; 0 charter-test hits | S1's acceptance test would fail on correct work. MEASURED by re-running the dry run on a copy |
| 2 | The dry run is the test oracle | It **crashes on today's data**: its "today" is fixed at 2026-11-13, so later events break it. Set the date from the data | Otherwise S1 may hunt for a fault in its own code |
| 3 | Themes Classic, Ops, Paper; S1 ships Classic "until ruled" | Themes **Ops (the former Classic)**, **Parchment**, and the third. S1 ships Ops | Trap: a file `ops.json` already exists and is the **old, quieter** theme. The new Ops is `classic.json`, renamed. Retire the old file |
| 4 | Faint marks at 60% and 55% | 62% on dark grounds, 70% on light, and a 3.0 minimum for every look | Your ruling d2. At 62% the new Ops passes; its lowest is 3.13 |
| 5 | Chip "SIDES AGREE" | "SIDES HAVE AGREED", with the sides named on the card | Your ruling of Dec 4 |
| 6 | Group badge filled or outlined | Also show the count of one-sided events | Your ruling d3 |
| 7 | Author credit on the map | At the foot of the More menu | Your ruling of Dec 4. That note assumes every layout has a More button; the prototype draws none on tablet or PC (CODE), so S1 adds one to the rail there |
| 8 | S1 map: dark only | Satellite and dark (if decision 3 is Yes) | |
| 9 | Phone timeline 64 px, card 96 px, slim timeline 44 px | About 130, up to 190, and 48 px | The specified sizes do not hold their own contents (MEASURED, and already in `prototype/v2/NOTES_FOR_F2.md` A1, A4, A7) |
| 10 | Labels and tracks above events | The order in 3.4 | Problems 5 and 6 |
| 11 | "Not yet attributed" mark: flat fill, no keyline | On imagery, a dark plate under the fill | Without it most of these 518 marks miss your 3.0 rule (3.5) |
| 12 | S1 prompt asks for your go and shows you the dates | Already answered by decisions 5 and 6 | So S1 can run unattended |

**Extra checks for S1** (added to the layout list, run before you are asked to look):
1. At every width from 320 to 1,920 px in steps of 20, the top bar never scrolls and no control is off screen.
2. No label ends in dots in the top bar, chips or status line. Test with the longest real title (96 characters).
3. Opening the legend covers 0% of the map on tablet and PC.
4. At 780 x 300 the whole rail is visible.
5. A tap on an event never selects anything else drawn over it.
6. On real satellite tiles (`server.arcgisonline.com`, reachable from this workspace), every look holds 3.0 against its
   own dark edge at every event position. Then your phone, in daylight.

**Size of the work (OPINION):** these corrections do not change S1's one-to-two-session budget by themselves;
satellite is the item most likely to push it toward two.

---

# 7. Left for later, on purpose

| Item | When | Note |
|---|---|---|
| Lone self-claims; many sides; does a denial remove a flag | A separate deliberation, before flags (S2) and enrichment | The Dec 4 note said how often the other side answers could not be measured. It now can, in part: the research file for Days 255-300 names a claimant on all 114 events, a denial on 17, and a missing side on 70 |
| Those 114 events as real attributed entries | First batch of the enrichment pass | The file has names as free text. They need the actor list (S2) first, so S1 should not guess |
| Parchment, the third theme, clean view, map sliders, flags, reticles, drone flight | S2 | As planned |
| Side by side views, globe | S5 | The Fire re-test on proto-f1c-3 is still to come; it does not affect S1 |
| Provider terms for the map tiles | Before sharing beyond testers | Owed since the release plan; not done here |

**Charter check: nothing added here grades truth.** The package shows more of who has spoken and who is missing. The
third theme changes no mark's shape, size or look.
