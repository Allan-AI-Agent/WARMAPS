// WARMAPS v2 PROTOTYPE — checks for the proto-f1c-2 globe diagnostics and the proto-f1c-3 drawing-ratio fix (not part of the page).
// The globe test result is kept apart from hand movement; the About numbers show the graphics chip, what the globe
// draws with and WebGL errors; the edge-smoothing test switch really turns MSAA and browser anti-aliasing off.
// Headless Chromium draws with a software renderer, so frame rates here say nothing about any real device.
const { start } = require('./run.js');
let pass = 0, fail = 0;
const ok = (c, msg) => { if (c) pass++; else { fail++; console.log('FAIL ' + msg); } };
(async () => {
  const s = await start({ viewport: { width: 1280, height: 760 }, touch: true, fresh: true });
  const ev = x => s.page.evaluate(x);
  await s.open('');
  ok(await ev("WM.app.store.get().globeAA") === 'default', 'switch starts at library default');
  ok(await ev("WM.detail.APP_VERSION") === 'proto-f1c-3', 'version is proto-f1c-3');
  await ev("WM.app.setView('3d')"); await s.page.waitForTimeout(9000);
  let d = await ev("WM.app.view.diag()");
  ok(d && d.aa === 'default' && d.ctxAA === true, 'default: browser anti-aliasing on (' + JSON.stringify(d && { ctxAA: d.ctxAA, msaa: d.msaa }) + ')');
  ok(d && (d.msaa === 4 || d.msaa === 1), 'default: MSAA reported (' + (d && d.msaa) + ')');
  ok(d && d.w > 0 && d.h > 0, 'drawing buffer size reported');
  // the test result is stored; a hand movement afterwards does not overwrite it
  await ev("WM.app.fpsTest('3d')"); await s.page.waitForTimeout(16000);
  let f = await ev("WM.app.store.get().fps");
  ok(typeof f.d3 === 'number' && Array.isArray(f.d3Runs) && f.d3Runs.length === 1, 'globe test stored with its run list (' + JSON.stringify(f.d3Runs) + ')');
  ok(f.d3Cond === 'standard|default|' + (await ev("WM.app.store.get().mapStyle")) || /\|default\|/.test(f.d3Cond), 'test condition recorded (' + f.d3Cond + ')');
  ok(f.d3Diag && f.d3Diag.err && typeof f.d3Diag.err.checks === 'number', 'diagnostics saved with the test');
  const d3 = f.d3;
  await ev("WM.app.view.setCamera({ lat: 10, lng: 20, zoomEq: 3 }, true)"); await s.page.waitForTimeout(6000);
  f = await ev("WM.app.store.get().fps");
  ok(f.d3 === d3, 'hand movement does not overwrite the test result');
  await ev("WM.app.fpsTest('3d')"); await s.page.waitForTimeout(16000);
  f = await ev("WM.app.store.get().fps");
  ok(f.d3Runs.length === 2, 'second run appended under the same conditions');
  // About numbers
  await ev("WM.layout.open ? WM.layout.open('settings') : null"); await s.page.waitForTimeout(1500);
  const rows = await ev("[...document.querySelectorAll('#about-tbl tr')].map(r => r.cells[0].textContent + ': ' + r.cells[1].textContent)");
  for (const k of ['Graphics chip', 'Globe test', 'Globe by hand', 'Globe drawing', 'WebGL errors', '2D test']) ok(rows.some(r => r.startsWith(k + ':')), 'About row: ' + k);
  ok(rows.some(r => /^Versions: app proto-f1c-3/.test(r)), 'About shows proto-f1c-3');
  console.log(rows.filter(r => /Graphics|Globe|WebGL/.test(r)).join('\n'));
  // the switch: off turns MSAA and browser anti-aliasing off, reopens the globe, and is remembered
  await ev("WM.app.setGlobeAA('off')"); await s.page.waitForTimeout(10000);
  d = await ev("WM.app.view.kind === '3d' ? WM.app.view.diag() : null");
  ok(d && d.aa === 'off' && d.ctxAA === false && (d.msaa === 1 || d.msaa == null) && d.fxaa === false, 'off: no MSAA, no browser AA, no FXAA (' + JSON.stringify(d && { ctxAA: d.ctxAA, msaa: d.msaa, fxaa: d.fxaa }) + ')');
  ok(await ev("localStorage.getItem('wm2proto.globeAA.v1')") === '"off"' || await ev("localStorage.getItem('wm2proto.globeAA.v1')") === 'off', 'off is remembered on this device');
  await ev("WM.app.fpsTest('3d')"); await s.page.waitForTimeout(16000);
  f = await ev("WM.app.store.get().fps");
  ok(f.d3Runs.length === 1 && /\|off\|/.test(f.d3Cond), 'changing the switch starts a new run list (' + f.d3Cond + ')');
  await ev("WM.app.setGlobeAA('default')"); await s.page.waitForTimeout(10000);
  d = await ev("WM.app.view.diag()");
  ok(d && d.aa === 'default' && d.ctxAA === true, 'back to library default');
  // the address flag
  await s.open('&aa=off');
  ok(await ev("WM.app.store.get().globeAA") === 'off', 'address flag ?aa=off sets the switch');
  await s.open('&aa=default');
  ok(await ev("WM.app.store.get().globeAA") === 'default', 'address flag ?aa=default sets it back');
  const errs = s.errors.filter(e => !/favicon|ERR_|tile/i.test(e));
  ok(!errs.length, 'no page errors: ' + errs.slice(0, 4).join(' | '));
  await s.close();
  // proto-f1c-3: on a ratio-1.5 screen (the Fire HD 10 Plus) the globe draws at the spec ratio, not 1.5 times it.
  // Spec: Lite 1.0, Standard 1.5, Full the device's own ratio up to 2.0. Before the fix every level drew device-ratio times too much each way.
  for (const dsf of [1.5, 3]) {
    const t = await start({ viewport: { width: 1280, height: 632 }, touch: true, fresh: true, dsf });
    const tv = x => t.page.evaluate(x);
    await t.open('');
    await tv("WM.app.setView('3d')"); await t.page.waitForTimeout(9000);
    for (const [lvl, want] of [['lite', 1], ['standard', 1.5], ['full', Math.min(dsf, 2)]]) {
      await tv(`WM.app.setDetail('${lvl}')`); await t.page.waitForTimeout(3000);
      const g = await tv("(() => { const d = WM.app.view.diag(), c = document.querySelector('.cesium-widget canvas'); return { d, cw: c ? c.clientWidth : 0 }; })()");
      const r = g.d && g.cw ? g.d.w / g.cw : 0;
      ok(!!g.d && Math.abs(r - want) < 0.02, `ratio ${dsf} screen, ${lvl}: draws at ${r.toFixed(2)} x layout width, want ${want} (buffer ${g.d && g.d.w}, canvas ${g.cw})`);
    }
    await tv("WM.layout.open && WM.layout.open('settings')"); await t.page.waitForTimeout(1500);
    const about = await tv("([...document.querySelectorAll('#about-tbl tr')].map(r => r.cells[0].textContent + ': ' + r.cells[1].textContent).find(r => r.startsWith('Globe drawing')) || '')");
    ok(/at ratio [\d.]+ \(target [\d.]+\)/.test(about), `About shows drawing ratio and target (${about.slice(0, 90)})`);
    const terrs = t.errors.filter(e => !/favicon|ERR_|tile/i.test(e));
    ok(!terrs.length, `no page errors at ratio ${dsf}: ` + terrs.slice(0, 4).join(' | '));
    await t.close();
  }
  console.log(`globe-diag: ${pass} pass, ${fail} fail`); process.exit(fail ? 1 : 0);
})();
