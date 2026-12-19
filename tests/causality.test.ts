// @vitest-environment happy-dom
// Choice → effect (playtest of 17 Nov: only 6 of 13 players clearly felt their choices mattered). "What changed" lists
// the player's own choices first, each as choice → what it moved now → what it will move later (with its round) →
// why; a delayed cost says which earlier choice caused it when it lands; then, apart, what the world did. Cards that
// can fail say whether they worked. Public values only: the hidden truth and pace never show.

import { describe, expect, it } from 'vitest';
import { CARD_BY_ID } from '../src/data/cards';
import { REQUESTS } from '../src/data/requests';
import { answerRequest, endRound, feed, playCard, preview, request } from '../src/engine/index';
import type { FeedRound, GameState } from '../src/engine/types';
import { Feed } from '../src/ui/feed';
import { fresh, nextRound, play, playGame, thoughtful } from './helpers';

/** A state whose next request is `id` (the clock stopped for it). */
const asking = (s: GameState, id: string): GameState => ({ ...s, requests: { ...s.requests, pending: [{ id, at: 0.5 }], round: [...s.requests.round, { id, at: 0.5, side: null }] } });

const later = REQUESTS.flatMap((r) => (['left', 'right'] as const).filter((side) => r[side].later && Object.keys(r[side].later!.effects).some((k) => k !== 'truth')).map((side) => ({ r, side })));

describe('"What changed": the player’s own choices first', () => {
  it('a decision is listed in the next six months’ summary with what it moved, and a card that can fail says it worked', () => {
    const s = play(fresh(1, { cooperation: 50 }), { id: 'talks' });
    const next = nextRound(endRound(s).state);
    const round = feed(next).at(-1)!;
    const line = round.yours!.find((x) => x.kind === 'card' && x.choice === CARD_BY_ID.talks.name)!;
    expect(line).toBeTruthy();
    expect(line.round).toBe(s.round);
    expect(line.result).toBe('worked');
    expect(line.now.find((m) => m.key === 'cooperation')!.delta).toBeGreaterThan(0);
    // never with the world's changes
    expect(round.summary.some((c) => c.cause === CARD_BY_ID.talks.name)).toBe(false);
  });

  it('a card that always works says nothing about chance; its later Influence cost names its round', () => {
    const s = play(fresh(1), { id: 'ai_office' });
    const line = feed(nextRound(endRound(s).state)).at(-1)!.yours!.find((x) => x.choice === CARD_BY_ID.ai_office.name)!;
    expect(line.result).toBeNull();
    expect(line.later).toEqual([{ round: s.round + 1, moves: [{ key: 'influence', delta: -1, tone: -1 }] }]);
  });

  it('a failed card says it did not work, and why, in one plain sentence', () => {
    for (let seed = 1; seed <= 60; seed++) {
      const s = playCard(fresh(seed, { cooperation: 20 }), { id: 'talks' });
      if (!s.played.at(-1)!.failed) continue;
      const line = feed(nextRound(endRound(s).state)).at(-1)!.yours!.find((x) => x.kind === 'card')!;
      expect(line.result).toBe('failed');
      expect(line.now).toEqual([]);
      expect(line.why).toBe(CARD_BY_ID.talks.failure!.text);
      return;
    }
    throw new Error('no failed talks in 60 seeds');
  });

  it('a delayed cost: announced with its round when answered, and when it lands it says which choice caused it', () => {
    expect(later.length).toBeGreaterThan(3);
    for (const { r, side } of later) {
      let s = asking(fresh(2), r.id);
      const v = request(s)!;
      expect(v[side].laterRound).toBe(s.round + r[side].later!.rounds);
      const out = answerRequest(s, side);
      // the reaction's chip and note name the round
      expect(out.outcome.chips.some((c) => c.text.startsWith(`Later (round ${v[side].laterRound}): `))).toBe(true);
      expect(out.outcome.notes[0]).toBe(`In round ${v[side].laterRound}: ${r[side].later!.why}.`);
      s = out.state;
      const answered = feed(s).at(-1)!.yours!.find((x) => x.kind === 'request')!;
      expect(answered.later[0].round).toBe(v[side].laterRound);
      const from = s.round;
      while (s.round < from + r[side].later!.rounds) s = nextRound(endRound(s).state);
      const round = feed(s).at(-1)!;
      const landed = round.yours!.find((x) => x.kind === 'later')!;
      expect(landed, r.id).toBeTruthy();
      expect(landed.round).toBe(from);
      expect(landed.choice).toBe(answered.choice);
      expect(landed.why).toBe(r[side].later!.why);
      // it is not the world's doing
      expect(round.summary.some((c) => c.cause === r[side].later!.why)).toBe(false);
    }
  });

  it('the selection preview lists later costs by round and card, as the summary will', () => {
    const pv = preview(fresh(1), [{ id: 'ai_office' }]);
    expect(pv.later).toEqual([{ round: 2, influence: -1, card: CARD_BY_ID.ai_office.name }]);
    expect(pv.notes.join(' ')).not.toMatch(/next round/);
  });

  it('never shows the hidden truth or the pace: the same game with another truth reads the same', () => {
    for (const seed of [2, 5, 9]) {
      const g = playGame(seed, thoughtful).final;
      const a = feed({ ...g, confidence: { ...g.confidence, truth: 5 }, pace: 'slow' });
      const b = feed({ ...g, confidence: { ...g.confidence, truth: 95 }, pace: 'fast' });
      expect(a.map((r) => [r.yours, r.summary])).toEqual(b.map((r) => [r.yours, r.summary]));
      for (const r of a)
        for (const line of r.yours ?? []) {
          // the real safety is said in words, never as a number
          for (const m of [...line.now, ...line.later.flatMap((l) => l.moves)]) if (m.key === 'truth') expect(m.delta).toBe(0);
          expect(JSON.stringify(line)).not.toMatch(/"key":"truth","delta":[1-9]/);
        }
    }
  });
});

describe('the feed draws them', () => {
  const round: FeedRound = {
    round: 3,
    date: 'H1 2028',
    items: [],
    summary: [{ round: 3, key: 'cooperation', text: 'US–China cooperation 52 → 46', cause: 'Theft of an AI model cut short', tone: -1, d: -6 }],
    yours: [
      { kind: 'card', choice: 'Host US–China talks', round: 2, result: 'worked', now: [{ key: 'cooperation', delta: 3, tone: 1 }], later: [], why: null },
      { kind: 'later', choice: 'Léa: “Push to speed it up”', round: 1, result: null, now: [{ key: 'cohesion', delta: -2, tone: -1 }], later: [], why: 'Other programmes are cut to pay for it' },
      { kind: 'card', choice: 'Help workers learn new jobs', round: 2, result: null, now: [], later: [3, 4].map((r) => ({ round: r, moves: [{ key: 'influence' as const, delta: -1, tone: -1 as const }] })), why: null },
    ],
  };

  it('your choices, then the world, in reading order, with words for screen readers', () => {
    const host = document.createElement('div');
    document.body.append(host);
    const feed = new Feed(host, { onSelect: () => {} });
    feed.render([round], 1, true);
    const sum = host.querySelector<HTMLElement>('#feed-now .fd-sum')!;
    expect([...sum.querySelectorAll('h4')].map((h) => h.textContent)).toEqual(['Your choices', 'The world']);
    // what a screen reader hears (the icons and arrows are hidden from it), and what the eye sees
    const heard = (li: Element) => {
      const c = li.cloneNode(true) as Element;
      c.querySelectorAll('[aria-hidden="true"]').forEach((x) => x.remove());
      return c.textContent!.replace(/\s+/g, ' ').trim();
    };
    const lines = [...sum.querySelectorAll('li')].map(heard);
    expect(lines[0]).toBe('Host US–China talks worked : US–China cooperation +3 (better)');
    expect(lines[1]).toBe('Later cost of Léa: “Push to speed it up”, round 1 : Social cohesion −2 (worse). Other programmes are cut to pay for it');
    // the same cost two rounds running reads as one
    expect(lines[2]).toMatch(/Later \(rounds 3–4\): Influence −1 \(worse\)$/);
    expect(lines[3]).toBe('Theft of an AI model cut short : US–China cooperation −6 (worse)');
    // the eye: the gauge's icon and the number with its sign, as on the cards' faces
    expect(sum.querySelector('li .fxi.good .fxi-v')!.textContent).toBe('+3');
    host.remove();
  });
});
