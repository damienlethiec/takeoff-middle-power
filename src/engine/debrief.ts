import type { ChoiceLine, FeedRound, GameState } from './types';

// One illustration per category. Never estimate an unobserved alternative outcome.
export function highlights(rounds: FeedRound[]) {
  const all = rounds.flatMap(r => r.yours ?? []).reverse();
  const picked = new Map<string, ChoiceLine>();
  function take(match: (c: ChoiceLine) => boolean) {
    const c = all.find(x => !picked.has(x.choice) && match(x));
    if (c && picked.size < 3) picked.set(c.choice, { ...c, later: [] });
  }
  take(c => c.kind === 'later');
  take(c => c.now.some(m => m.key === 'protects' || m.key === 'confidence'));
  take(c => c.result === 'failed');
  for (const c of all) take(x => x === c && x.now.length > 0);
  return [...picked.values()].sort((a,b) => a.round - b.round);
}

export function playtestLog(s: GameState) {
  return { version: 1, ending: s.ending, rounds: s.history.map(r => ({
    round: r.round, cards: r.decisions, requests: r.requests.map(({id, side}) => ({id, side})),
    events: [r.event, r.event2].flatMap(e => e ? [{id:e.id, prepared:e.prepared, choice:e.choice}] : []),
    effects: r.changes.map(({key, d, sourceId, from}) => ({key, d, sourceId, origin: from?.round})),
    gauges: r.values,
  })) };
}
