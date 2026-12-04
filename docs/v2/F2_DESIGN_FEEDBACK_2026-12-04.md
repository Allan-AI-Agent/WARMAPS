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
