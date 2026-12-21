const { chromium } = require('playwright');
const codes = process.argv.slice(2);
(async () => {
  const b = await chromium.launch();
  for (const code of codes) { const OUT = __dirname + '/raw/' + code + '_';
  const ctx = await b.newContext({ viewport: { width: 432, height: 768 }, deviceScaleFactor: 2.5, isMobile: true, hasTouch: true, locale: 'en-US' });
  const m = await ctx.newPage(); const errs = []; m.on('pageerror', e => errs.push(e.message));
  await m.goto('http://localhost:8765/index.html'); await m.waitForTimeout(800);
  await m.evaluate(l => { localStorage.clear(); localStorage.setItem('ukiyoe-shokunin-lang', l); }, code); await m.reload(); await m.evaluate(() => document.fonts.ready); await m.waitForTimeout(2000);
  await m.evaluate(() => { window.UKIYOE.total = 1240; window.UKIYOE._debug.startStage(13); }); await m.waitForTimeout(2500);
  await m.click('#b-go'); await m.waitForTimeout(600);
  const printNext = async () => { await m.evaluate(() => { const D = window.UKIYOE._debug; D.pickBlock(D.P.expect); D.P.cov.fill(1.2); D.finishRub(); }); await m.waitForTimeout(500); };
  await printNext(); await printNext(); await m.waitForTimeout(2200);
  for (let i = 0; i < 4; i++) { const ok = await m.evaluate(() => { const P = window.UKIYOE._debug.P; const cs = P.order.filter(k => !P.picked.includes(k)); return window.UKIYOE.st.blocks[cs[P.view]].region?.label === 5; }); if (ok) break; await m.click('#b-next2'); await m.waitForTimeout(400); }
  await m.waitForTimeout(500); await m.screenshot({ path: OUT + '2.png' });
  await printNext(); await printNext();
  await m.evaluate(() => { const D = window.UKIYOE._debug; D.pickBlock(D.P.expect); }); await m.waitForTimeout(600);
  await m.evaluate(() => { const P = window.UKIYOE._debug.P, W = 60; for (let i = 0; i < P.cov.length; i++) { const x = i % W, y = (i / W) | 0; if (x + y * 0.6 < 48) P.cov[i] = 1.1; } P.dirty = true; });
  await m.waitForTimeout(600); await m.screenshot({ path: OUT + '3.png' });
  await m.evaluate(() => { const D = window.UKIYOE._debug; D.P.cov.fill(1.2); D.finishRub(); });
  await m.waitForTimeout(700); await m.screenshot({ path: OUT + '1.png' });
  await m.evaluate(() => { window.UKIYOE.total = 2980; window.UKIYOE._debug.startStage(19); }); await m.waitForTimeout(2500);
  await m.screenshot({ path: OUT + '4.png' });
  await m.evaluate(() => { const z = {}; window.UKIYOE._debug.STAGES.forEach((d, i) => { if (i < 18) z[d.id] = { best: 100, count: 1, date: '' }; }); localStorage.setItem('ukiyoe-shokunin-zukan', JSON.stringify(z)); });
  await m.reload(); await m.waitForTimeout(1200); await m.evaluate(() => document.querySelector('#btn-zukan2').click()); await m.waitForTimeout(1500);
  await m.screenshot({ path: OUT + '5.png' });
  console.log(code, 'errors', errs); await ctx.close(); }
  await b.close();
})();
