---
title: WARMAPS v2 prototype — device tests
version: v1.1
date: 2026-12-04 (MST); v1.1 04:00 MST, six-run results and proto-f1c-3
author: Claude (Opus 5.5) for Allan Sanceau, from Allan's test reports in chat
status: OPEN — two causes found and measured; proto-f1c-3 fixes one; four re-test runs defined in section 4
---

# Bottom line

- **2D map: ready on the Fire tablet.** 56 to 60 frames/s (OBSERVED).
- **Globe: two causes found, both measured on the tablet (2026-12-04, proto-f1c-2, six settings x three runs).**
  1. **Edge smoothing roughly halves the frame rate** at every detail level (OBSERVED: off/default = 2.3x Lite,
     1.7x Standard, 2.0x Full). Lite with smoothing off: 37 fps, fluid.
  2. **Drawing-ratio bug: every level drew 2.25 times the pixels the spec calls for** on this ratio-1.5 screen
     (VERIFIED in code, in the globe library's source and on the device). The globe library multiplies its
     `resolutionScale` by the device ratio; the prototype set it to the target ratio itself. Full drew exactly what
     Standard drew (1912 x 983), as the bug predicts. **proto-f1c-3 fixes it.**
- **Not the cause:** the WebGL `INVALID_OPERATION` errors. They stay at 20 to 35% of checks with smoothing on or off
  (OBSERVED), so the earlier guess that they come from the multisample path is not confirmed. Logged for F2.
- **Next:** Allan re-tests Lite and Standard on proto-f1c-3, smoothing default and off (section 4). Prediction
  (INFERRED from pixel scaling): Standard off about 28 to 33 fps, which would pass the 20 fps rule.

# 1. Device

| Item | Value |
|---|---|
| Tablet | Amazon Fire HD 10 Plus (2021), model KFTRPWI; Fire OS 7 (Android 9); Chrome 138 |
| Graphics | ARM Mali-G72 MP3, OpenGL ES 3.2, driver r14p0. WebGL and WebGL2: hardware accelerated (not software) |
| Screen | 1280 x 800 CSS px at ratio 1.5 (1920 x 1200 physical); browser reports 4 GB memory |
| Chrome workarounds applied | `use_virtualized_gl_contexts` (Mali flush ordering), MSAA capped at 4, texture size capped at 4096 |

# 2. Results 2026-12-04, build proto-f1c-1 (satellite map, globe)

| Run | Detail | Globe scale | Stage | Pixels drawn (as computed then; see note) | Globe fps | fps x Mpx |
|---|---|---|---|---|---|---|
| 1 | Full (sliders max) | 1.5 (capped by the screen) | 850 x 605 (bar hidden) | 1.16 M | 3 | 3.5 |
| 2 | Standard, motion Calm | 1.5 | 850 x 437 | 0.84 M | 6 | 5.0 |
| 3 | Standard, motion Standard | 1.5 | 850 x 437 | 0.84 M | 5 | 4.2 |
| 4 | Lite | 1.0 | 850 x 437 | 0.37 M | 14 | 5.2 |

Notes:
- 2D was 56 fps in all four; draw test 60 (the screen's ceiling); auto pick Standard because of the 4 GB hint.
- Frame rate tracks pixel count (fps x Mpx roughly constant), so drawing work per pixel is the limit (INFERRED).
  4 to 5 Mpx/s is far below what this chip should fill, which points to an expensive or failing path.
- On a ratio-1.5 screen Full and Standard draw the globe at the same scale: Full adds nothing visible here.
- **Correction (v1.1):** the "Pixels drawn" column was computed from the intended scale, not measured. proto-f1c-2
  measured the real drawing buffer and found every level drawing 2.25 times that (section 2b). The same code ran in
  proto-f1c-1, so these runs drew about 0.84 M (Lite) and 1.88 M (Standard), and the fps x Mpx column is about
  2.25 times too low (INFERRED).
- Weak points of these numbers: in proto-f1c-1 the "Globe frame rate" line was overwritten by any hand movement, so a
  number may be a pan rather than the test; run 1 had a taller stage; one run each. The satellite sliders and the
  Motion setting do not affect drawing cost.

# 2b. Results 2026-12-04, build proto-f1c-2 (satellite map, globe; Allan, 02:50 to 03:30 MST)

Fire HD 10 Plus, landscape, browser bar showing: stage 850 x 437 CSS px, device ratio 1.5, graphics Mali-G72 MP3,
WebGL 2, Chrome 138. Globe test pressed three times per setting without touching the globe; numbers copied from About.

| Detail | Smoothing | Globe test (3 runs) | By hand | Drawing buffer | Ratio drawn (spec) | WebGL errors |
|---|---|---|---|---|---|---|
| Lite | default (MSAA 4, browser AA on) | 16, 16, 17 | 16 | 1275 x 655 (0.84 M) | 1.5 (1.0) | 15 of 62 (24%) |
| Lite | off (MSAA 1, browser AA off) | 36, 37, 37 | 32 | 1275 x 655 (0.84 M) | 1.5 (1.0) | 5 of 24 (21%) |
| Standard | default | 8, 8, 8 | 8 | 1912 x 983 (1.88 M) | 2.25 (1.5) | 14 of 47 (30%) |
| Standard | off | 13, 14, 14 | 12 | 1912 x 983 (1.88 M) | 2.25 (1.5) | 13 of 38 (34%) |
| Full | default | 7, 7, 7 | 6 | 1912 x 983 (1.88 M) | 2.25 (1.5) | 44 of 69 (64%) |
| Full | off | 14, 14, 14 | 13 | 1912 x 983 (1.88 M) | 2.25 (1.5) | 10 of 43 (23%) |

What the numbers say:
- **Steady.** Three runs within 1 fps of each other in every setting (OBSERVED). The proto-f1c-1 spread of 3 to 14
  was mostly test method (hand movement, tiles still loading).
- **Smoothing costs about half the frame rate** at every level (OBSERVED). On a tile-based Mali GPU 4x MSAA is
  normally close to free; that it costs this much here suggests the driver takes a slow path (SPECULATION).
- **Pixels drawn set most of the rest.** Lite to Standard is 2.24 times the pixels: fps fell to 0.5 times with
  smoothing on and 0.37 times with it off (pixels alone predict 0.45), so this chip is limited by filling pixels
  (INFERRED, strong), and Standard's atmosphere and night shading cost about a fifth more with smoothing off
  (INFERRED). Predicted 14 to 17 fps for Standard off before the run; measured 13 to 14.
- **The drawing ratio was wrong at every level** (VERIFIED): 1912 / 850 = 2.25 where the spec
  (`ARCHITECTURE_v1.md`, detail-level table: Lite 1.0, Standard 1.5, Full the device's ratio up to 2.0) gives 1.5;
  Lite drew at 1.5 where the spec gives 1.0. Cause in section 3b.
- **WebGL errors do not follow smoothing or frame rate** (OBSERVED): 21 to 34% of checks with either setting, one
  spike at Full with smoothing on. First-frame times 0.1 to 0.9 s (the 0.9 s was the first run; INFERRED tile cache).

# 3. What proto-f1c-2 changes (prototype only; live site untouched)

| Change | Why |
|---|---|
| Globe test waits up to 8 s for tiles to load, then turns the globe at a fixed speed (not per frame) | Tile loading no longer pollutes the test; slow devices do the same work as fast ones |
| Test result and hand movement are separate rows; the last three results under the same conditions are listed | Results can be trusted and repeated |
| About numbers add: graphics chip, globe drawing size and anti-aliasing in use, WebGL error count | The cause can be read from the copied numbers |
| "Globe edge smoothing" switch: Library default / Off (also `?aa=off`) | Tests the anti-aliasing cause directly |
| A note under "Re-test this device" saying it does not test the globe | The two buttons were confused |

Headless checks: `check/headless/globe-diag.js` (24 pass). Existing suites still pass. Headless uses a software
renderer, so its frame rates mean nothing for real devices.

# 3b. What proto-f1c-3 changes (prototype only; live site untouched)

| Change | Why |
|---|---|
| `js/views/view3d.js`: `resolutionScale = min(deviceRatio, globeScale) / deviceRatio` (was without the division) | The globe library draws at device ratio x `resolutionScale` when `useBrowserRecommendedResolution` is off (VERIFIED in `@cesium/engine` 1.146, `CesiumWidget.js` `configurePixelRatio`). `globeScale` in the detail table is the target ratio itself |
| Icon sharpness factor reads the real drawing ratio | Without this, Standard's icons would drop to 1x after the fix; with it they stay at 2x, as before (icon sizes unchanged) |
| About, "Globe drawing": `at ratio R (target T)` instead of `at scale S` | Shows the drawn ratio next to the spec ratio, so this class of bug is visible in one copied line |
| Version `proto-f1c-3` | Re-test numbers can be told apart from proto-f1c-2 |

Effect on this tablet (ratio 1.5, stage 850 x 437): Lite draws 850 x 437 (0.37 M, was 0.84 M); Standard and Full
draw 1275 x 655 (0.84 M, was 1.88 M). Known limit (not new): the device ratio is read when the globe opens or the
detail level changes, so a browser zoom that changes it takes effect at the next change. On a ratio-3 phone the old code drew Full at 6.0 where the spec gives 2.0 (nine
times the pixels); the S22 test should run on proto-f1c-3 or later.

Headless checks: `globe-diag.js` 34 pass (24 before, plus drawing ratio at every level on simulated ratio-1.5 and
ratio-3 screens, and the new About text). functional, checks2, origins: ALL OK; `check.js` 5,532 pass;
`validate.js` and `test-timeline.js` PASS. Headless uses a software renderer: its frame rates mean nothing for devices.

# 4. Next test run on the tablet (proto-f1c-3; browser bar showing; same orientation)

1. Open the prototype, Settings, check the Versions row says `proto-f1c-3`. If it says f1c-2, refresh.
2. Satellite map. Leave the satellite sliders and Motion as they are.
3. For **Lite** and **Standard**, smoothing **Library default** then **Off** (four settings): open 3D, wait about
   10 s without touching, press **Run the globe test** three times (do not touch the globe), then **Copy these
   numbers** and paste them into the chat. Full is skipped: on a ratio-1.5 screen the spec gives it the same drawing
   ratio as Standard.
4. Check the "Globe drawing" row reads `at ratio 1 (target 1)` for Lite and `at ratio 1.5 (target 1.5)` for Standard.
5. Look at Lite on the globe by eye: it now draws below the screen's own ratio, so edges are softer. Is it acceptable?

Predictions, written before the run (INFERRED from the measured pixel scaling, allowing for Standard's atmosphere
and night shading): Standard off about 28 to 33 fps, Standard default about 14 to 16; Lite off 50 or more, Lite
default about 30 to 35.

Decision rule (unchanged): if Off lifts Standard to about 20+ fps, F2 sets anti-aliasing off (or 2x) on coarse-pointer
devices at Lite and Standard (`NOTES_FOR_F2.md` E1). If it does not, the next suspects are tile loading and the two
imagery layers. Earlier test protocol (proto-f1c-2, six settings): done, results in section 2b.

# 5. Not this file's question

Remote desktop from the tablet to the new PC (arriving about 2026-12-15) runs the globe on the PC. That helps Allan
but not other visitors on tablets, so the tablet result stays a design input.
