// Plays whole seeded games in each language and writes every text the player sees or hears, in order of first
// appearance, to <out>/<lang>.txt: the screens' visible text, accessible names (aria-label) and what the live region
// announces. It catches what a key-by-key review cannot: sentences the engine composes from templates and fillers,
// and texts read next to each other. The same seed takes the same path in every language (the choices follow the
// cards' order, which does not depend on the language), so the files can be read side by side.
//
//   node scripts/i18n-corpus.mjs <out dir> [langs, default en,fr,de,es,pl] [seeds, default 3,9]
//
// Builds the production bundle once (A11Y_URL skips it), then plays one game at a time (the machine is shared).
import fs from 'node:fs';
import path from 'node:path';
import { advance, freeze, loadPlaywright, newPage, startServer } from './a11y/lib.mjs';

const OUT = process.argv[2];
if (!OUT) throw new Error('usage: node scripts/i18n-corpus.mjs <out dir> [langs] [seeds]');
const LANGS = (process.argv[3] ?? 'en,fr,de,es,pl').split(',');
const SEEDS = (process.argv[4] ?? '3,9').split(',').map(Number);
fs.mkdirSync(OUT, { recursive: true });

const MODAL = '.overlay:not(.leaving):not([inert]) .modal';
const { chromium } = loadPlaywright();
const server = await startServer(Number(process.env.CORPUS_PORT ?? 5397));
const browser = await chromium.launch();

/** Every visible line, accessible name and announcement on the page now. */
const grab = (page) =>
  page.evaluate(() => {
    const out = [];
    // the live regions are recorded as they speak ([said]), not as screen text
    const live = [...document.querySelectorAll('.sr-live')];
    live.forEach((r) => (r.style.display = 'none'));
    for (const l of document.body.innerText.split('\n')) if (l.trim()) out.push(l.trim());
    live.forEach((r) => (r.style.display = ''));
    for (const el of document.querySelectorAll('[aria-label]')) {
      const a = el.getAttribute('aria-label')?.trim();
      if (a) out.push(`[name] ${a}`);
    }
    for (const s of window.__said ?? []) out.push(`[said] ${s}`);
    window.__said = [];
    return out;
  });

try {
  for (const lang of LANGS) {
    const seen = new Set();
    const lines = [];
    const keep = (ls, mark) => {
      for (const l of ls) {
        if (seen.has(l)) continue;
        seen.add(l);
        lines.push(l);
      }
      if (mark) lines.push(mark);
    };
    for (const seed of SEEDS) {
      const { page, errors } = await newPage(browser, {
        reducedMotion: 'reduce',
      });
      // what the live region says (it is emptied once read, so record each change)
      await page.addInitScript(() => {
        window.__said = [];
        new window.MutationObserver((ms) => {
          for (const m of ms) {
            if (!(m.target.nodeType === 1 ? m.target : m.target.parentElement)?.closest?.('.sr-live')) continue;
            for (const n of m.addedNodes) {
              const t = n.textContent?.trim();
              if (t && !window.__said.includes(t)) window.__said.push(t);
            }
          }
        }).observe(document, {
          subtree: true,
          childList: true,
          characterData: true,
        });
      });
      await page.goto(`${server.url}?seed=${seed}&lang=${lang}&notutorial`);
      await freeze(page);
      await advance(page, 400);
      keep(await grab(page), `--- ${lang} seed ${seed}: start`);
      // through the introduction by its main button (Enter could land on a link that has the focus)
      for (let k = 0; k < 6; k++) {
        const next = await page.$(`${MODAL} [data-primary]`);
        if (!next) break;
        await next.click();
        await advance(page, 300);
        keep(await grab(page));
      }
      const has = (s) => page.evaluate((x) => !!document.querySelector(x), s);
      let round = 0;
      for (let i = 0; i < 3000; i++) {
        if (await has('.ending-page')) {
          // the ending: every fold opened
          await page.evaluate(() => document.querySelectorAll('.ending-page details').forEach((d) => (d.open = true)));
          keep(await grab(page), `--- ${lang} seed ${seed}: ending`);
          break;
        }
        const c = await page.evaluate((m) => document.querySelector(m)?.className ?? '', MODAL);
        if (c) {
          keep(await grab(page));
          if (c.includes('breaking')) {
            const ch = await page.$(`${MODAL} .choice`);
            if (ch) await ch.click();
            else await page.keyboard.press('Enter');
          } else if (c.includes('request')) {
            // open Learn more, look at the right answer, then take it
            await page.evaluate(
              (m) => document.querySelectorAll(`${m} details`).forEach((d) => (d.open = true)),
              MODAL,
            );
            keep(await grab(page));
            if (await has(`${MODAL} .req-card.asking`)) {
              await page.keyboard.press('ArrowRight');
              await advance(page, 100);
              keep(await grab(page));
              await page.keyboard.press('ArrowRight');
              await advance(page, 500);
            }
            keep(await grab(page));
            if (await has(`${MODAL} .req-card.answered`)) await page.keyboard.press('Enter');
          } else await page.keyboard.press(c.includes('postcard') || c.includes('coach') ? 'Enter' : 'Escape');
        } else if (await has('#decide:not([hidden])')) {
          round++;
          keep(await grab(page), `--- ${lang} seed ${seed}: decisions ${round}`);
          // the first card's Details, then play the first two cards that can be played
          const det = await page.$('#decide .pc-wrap [data-details]');
          if (det) {
            await det.click();
            await advance(page, 200);
            keep(await grab(page));
            await page.keyboard.press('Escape');
            await advance(page, 200);
          }
          for (let n = 0; n < 2; n++) {
            const card = (
              await page.$$(
                '#decide .pc-wrap:not(.locked):not(.sel) .pcard:not([disabled]):not([aria-disabled="true"])',
              )
            )[0];
            if (!card) break;
            await card.click();
            await advance(page, 100);
            keep(await grab(page));
          }
          const ok = await page.$('#dec-ok:not([disabled])');
          if (ok) await ok.click();
          else await page.click('#decide [data-action="none"]');
        } else if (await has('.dock:not([hidden]) [data-go="decide"]')) {
          keep(await grab(page));
          await page.click('.dock [data-go="decide"]');
        } else if (await has('.dock:not([hidden]) [data-go="next"]')) {
          keep(await grab(page));
          await page.click('.dock [data-go="next"]');
        } else keep(await grab(page));
        await advance(page, 400);
      }
      if (errors.length) lines.push(`--- errors: ${errors.join(' | ')}`);
      await page.close();
    }
    fs.writeFileSync(path.join(OUT, `${lang}.txt`), lines.join('\n') + '\n');
    console.log(`${lang}: ${lines.length} lines`);
  }
} finally {
  await browser.close();
  server.stop();
}
