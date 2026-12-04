---
title: WARMAPS v2 prototype — device tests
version: v1.0
date: 2026-12-04 (MST)
author: Claude (Opus 5.5) for Allan Sanceau, from Allan's test reports in chat
status: OPEN — Fire tablet globe not usable yet; next test run defined below
---

# Bottom line

- **2D map: ready on the Fire tablet.** 56 frames/s in every run (OBSERVED).
- **Globe: not usable on the Fire tablet yet.** 3 to 14 frames/s (OBSERVED). Smooth needs about 30.
- **Leading cause (INFERRED, test switch built to settle it):** the globe draws with anti-aliasing twice over, and
  that path throws WebGL errors on this tablet's Mali-G72 driver. The globe library (Cesium 1.146) defaults to
  4x MSAA on WebGL2 **and** requests browser anti-aliasing (VERIFIED in its source). The tablet's `chrome://gpu`
  log shows hundreds of `INVALID_OPERATION` errors on `glFramebufferTexture2DMultisample`, the multisample call,
  plus `glTexImage2D` and `glBufferData` (OBSERVED).
- **proto-f1c-2 adds** a "Globe edge smoothing" test switch (Settings, Detail; or `?aa=off`) and better About
  numbers. Next: Allan runs the protocol below with the switch on and off.

# 1. Device

| Item | Value |
|---|---|
| Tablet | Amazon Fire HD 10 Plus (2021), model KFTRPWI; Fire OS 7 (Android 9); Chrome 138 |
| Graphics | ARM Mali-G72 MP3, OpenGL ES 3.2, driver r14p0. WebGL and WebGL2: hardware accelerated (not software) |
| Screen | 1280 x 800 CSS px at ratio 1.5 (1920 x 1200 physical); browser reports 4 GB memory |
| Chrome workarounds applied | `use_virtualized_gl_contexts` (Mali flush ordering), MSAA capped at 4, texture size capped at 4096 |

# 2. Results 2026-12-04, build proto-f1c-1 (satellite map, globe)

| Run | Detail | Globe scale | Stage | Pixels drawn | Globe fps | fps x Mpx |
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
- Weak points of these numbers: in proto-f1c-1 the "Globe frame rate" line was overwritten by any hand movement, so a
  number may be a pan rather than the test; run 1 had a taller stage; one run each. The satellite sliders and the
  Motion setting do not affect drawing cost.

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

# 4. Next test run on the tablet (browser bar showing; same orientation)

1. Open the prototype, Settings, check the Versions row says `proto-f1c-2`.
2. Satellite map. Leave the satellite sliders and Motion as they are.
3. For each of Lite, Standard, Full, and for smoothing **Library default** then **Off**:
   open 3D, wait about 10 s without touching, press **Run the globe test** three times (do not touch the globe),
   then **Copy these numbers** and paste them into the chat.
4. Look at the "WebGL errors" row: errors with smoothing on and none with it off would confirm the cause.

What would change the plan: if Off lifts Standard to about 20+ fps, F2 sets anti-aliasing off (or 2x) on coarse-pointer
devices at Lite and Standard. If it does not, the next suspects are tile loading and the two imagery layers.

# 5. Not this file's question

Remote desktop from the tablet to the new PC (arriving about 2026-12-15) runs the globe on the PC. That helps Allan
but not other visitors on tablets, so the tablet result stays a design input.
