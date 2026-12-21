// 指定した言語で全20図を通しで遊び、エラーとはみ出しを調べる。node play.js ja en ...
const { chromium } = require('playwright');
const langs = process.argv.slice(2);
(async () => {
  const b = await chromium.launch();
  for (const lang of langs) {
    const ctx = await b.newContext({ viewport: { width: 360, height: 640 }, isMobile: true, hasTouch: true });
    const m = await ctx.newPage(); const errs = []; m.on('pageerror', e => errs.push(e.message)); m.on('console', c => { if (c.type() === 'error') errs.push(c.text()); });
    await m.goto('http://localhost:8765/index.html'); await m.waitForTimeout(500);
    await m.evaluate(l => { localStorage.clear(); localStorage.setItem('ukiyoe-shokunin-lang', l); }, lang); await m.reload(); await m.waitForTimeout(1200);
    const over = [];
    const check = async (tag) => { const r = await m.evaluate(() => { const bad = []; const vw = document.documentElement.clientWidth; if (document.documentElement.scrollWidth > vw + 1) bad.push('page-hscroll ' + document.documentElement.scrollWidth);
      document.querySelectorAll('.screen.active button, .screen.active .stagebar, .topbar button, #toast, .screen.active h2, .screen.active p').forEach(e => { if (!e.offsetParent) return; const rc = e.getBoundingClientRect(); if (e.scrollWidth > e.clientWidth + 2 || rc.right > vw + 1 || rc.left < -1) bad.push((e.id || e.className || e.tagName) + ':' + (e.textContent || '').trim().slice(0, 30)); });
      const sb = document.querySelector('#stagebar'); if (sb && sb.offsetParent && sb.scrollWidth > sb.clientWidth + 2) bad.push('stagebar ' + sb.textContent); return bad; }); if (r.length) over.push(tag + ' => ' + r.join(' | ')); };
    await check('title');
    await m.evaluate(() => document.querySelector('#btn-howto').click()); await m.waitForTimeout(300); await check('howto');
    const res = [];
    for (let s = 0; s < 20; s++) {
      await m.evaluate(i => window.UKIYOE._debug.startStage(i), s); await m.waitForTimeout(s ? 900 : 1600); if (s === 0) await check('intro');
      await m.click('#b-go'); await m.waitForTimeout(250); if (s === 0) await check('pick');
      for (let k = 0; k < 30; k++) {
        const ph = await m.evaluate(() => window.UKIYOE._debug.P.phase); if (ph !== 'pick') break;
        await m.evaluate(() => { const D = window.UKIYOE._debug; D.pickBlock(D.P.expect); }); await m.waitForTimeout(60);
        if (s === 0 && k === 0) await check('rub');
        await m.evaluate(() => { const D = window.UKIYOE._debug; D.P.cov.fill(1.2); D.finishRub(); }); await m.waitForTimeout(80);
      }
      await m.waitForTimeout(400); res.push(await m.evaluate(() => window.UKIYOE._debug.P.phase)); if (s === 0 || s === 19) await check('clear' + s);
    }
    // ゲームオーバー
    await m.evaluate(() => window.UKIYOE._debug.startStage(5)); await m.waitForTimeout(900); await m.click('#b-go'); await m.waitForTimeout(250);
    await m.evaluate(() => { const D = window.UKIYOE._debug; const P = D.P; const w = P.order.find(k => k !== P.expect && !P.picked.includes(k)); D.pickBlock(w); P.cov.fill(1.2); D.finishRub(); }); await m.waitForTimeout(2500); await check('over');
    await m.evaluate(() => document.querySelector('#btn-home').click()); await m.waitForTimeout(800);
    await m.evaluate(() => document.querySelector('#btn-zukan2').click()); await m.waitForTimeout(800); await check('zukan');
    await m.evaluate(() => document.querySelector('#btn-gallery').click()); await m.waitForTimeout(500); await check('gallery');
    const meta = await m.evaluate(() => ({ lang: document.documentElement.lang, dir: document.documentElement.dir, title: document.title }));
    console.log(lang, JSON.stringify(meta), 'phases', [...new Set(res)].join(','), 'errors', errs.slice(0, 3), '\n  overflow:', over.length ? '\n   ' + over.join('\n   ') : 'none');
    await ctx.close();
  }
  await b.close();
})();
