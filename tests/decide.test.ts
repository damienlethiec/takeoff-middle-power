// @vitest-environment happy-dom
// The decisions panel: the ASML lever's two asks show as two cards of their own; selecting one locks the other for
// the round and says why in words; Confirm plays the engine's one card with the chosen ask.

import { describe, expect, it } from 'vitest';
import { engine } from '../src/engine';
import { showDecision } from '../src/ui/screens/decide';
import { fresh } from './helpers';

describe('the ASML lever in the hand', () => {
  it('shows two cards; one of them a round; Confirm plays the chosen ask', async () => {
    const s = fresh(1, { hand: ['asml'], arrivals: {} });
    const host = document.createElement('div');
    document.body.appendChild(host);
    const done = showDecision(engine, s, 'H1 2027', { host, onPreview: () => {} });
    const safety = () => host.querySelector<HTMLButtonElement>('.pcard[data-card="asml:safety"]')!;
    const access = () => host.querySelector<HTMLButtonElement>('.pcard[data-card="asml:access"]')!;
    expect(safety().textContent).toContain('Trade chip machines for safety tests');
    expect(access().textContent).toContain('Trade chip machines for AI access');
    expect(host.querySelector('[data-details="asml:access"]')!.getAttribute('aria-label')).toBe('Details: Trade chip machines for AI access');
    // no radio button left anywhere
    expect(host.querySelector('input[type="radio"]')).toBeNull();
    safety().click();
    await Promise.resolve();
    expect(safety().getAttribute('aria-pressed')).toBe('true');
    // the other ask is locked, and says why in words (named by its accessible description)
    const wrap = access().closest('.pc-wrap')!;
    expect(wrap.classList.contains('locked')).toBe(true);
    const why = host.querySelector(`#${access().getAttribute('aria-describedby')}`)!;
    expect(why.textContent).toBe('Uses the same ASML lever as “Trade chip machines for safety tests”: one of the two a round.');
    access().click();
    await Promise.resolve();
    expect(access().getAttribute('aria-pressed')).toBe('false');
    // removing the first frees the second
    safety().click();
    await Promise.resolve();
    expect(access().closest('.pc-wrap')!.classList.contains('locked')).toBe(false);
    access().click();
    await Promise.resolve();
    host.querySelector<HTMLButtonElement>('#dec-ok')!.click();
    const r = await done;
    expect(r).toEqual({ kind: 'play', picks: [{ id: 'asml', option: 'access' }] });
    host.remove();
  });
});

describe('a first game: effects on a gauge not on the dashboard yet', () => {
  it('show dimmed, say when the gauge joins (tooltip, screen readers, Details) and still apply', async () => {
    const s = fresh(1);
    const host = document.createElement('div');
    document.body.appendChild(host);
    const hidden = { cohesion: 'Social cohesion: joins your dashboard in round 3' };
    const done = showDecision(engine, s, 'H1 2027', { host, onPreview: () => {}, hidden: () => hidden });
    const talks = host.querySelector<HTMLButtonElement>('.pcard[data-card="talks"]')!;
    const dim = [...talks.querySelectorAll<HTMLElement>('.fxi.hid')];
    expect(dim).toHaveLength(1);
    expect(dim[0].getAttribute('title')).toBe('Social cohesion: down a little (Social cohesion: joins your dashboard in round 3)');
    expect(dim[0].querySelector('.sr-only')!.textContent).toContain('joins your dashboard in round 3');
    // US–China cooperation is on the dashboard: its effect shows as usual
    expect(talks.querySelectorAll('.fxi:not(.hid)').length).toBeGreaterThan(0);
    expect(talks.textContent).not.toMatch(/joins your dashboard.*US–China/);
    // the effect still applies: confirming plays the card as usual
    talks.click();
    await Promise.resolve();
    host.querySelector<HTMLButtonElement>('#dec-ok')!.click();
    expect(await done).toEqual({ kind: 'play', picks: [{ id: 'talks' }] });
    host.remove();
  });
});

it('updates advice after selecting and removing cards without spending Influence', async () => {
  const s = fresh();
  const host = document.createElement('div');
  document.body.appendChild(host);
  const done = showDecision(engine, s, 'H1 2027', { host, onPreview: () => {} });
  const advice = () => host.querySelector('.dk-adv-m p')!.textContent;
  const first = advice();
  const pick = host.querySelector<HTMLButtonElement>('.rec .pcard')!.dataset.card;
  const toggle = () => host.querySelector<HTMLButtonElement>(`[data-card="${pick}"]`)!.click();
  toggle();
  await Promise.resolve();
  expect(advice()).not.toBe(first);
  expect(host.querySelector('.rec .pcard')?.getAttribute('aria-pressed')).toBe('false');
  expect(host.querySelector('.dk-adv')!.textContent).toContain(advice());
  toggle();
  await Promise.resolve();
  expect(advice()).toBe(first);
  expect(s.influence).toBe(10);
  toggle();
  host.querySelector<HTMLButtonElement>('#dec-ok')!.click();
  await done;
  host.remove();
});
