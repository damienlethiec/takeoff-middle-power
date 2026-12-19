import { expect, it } from 'vitest';
import { playGame, thoughtful } from './helpers';
import { feed } from '../src/engine';
import { highlights, playtestLog } from '../src/engine/debrief';

it('replays the same decisions with the original news memory', () => {
  const a = playGame(9, thoughtful, ['lea_retrain']).final;
  expect(playGame(a.seed, thoughtful, a.recent).final).toEqual(a);
  const examples = highlights(feed(a));
  expect(examples.length).toBeGreaterThan(0);
  expect(examples.length).toBeLessThanOrEqual(3);
  expect(new Set(examples.map(c => c.choice)).size).toBe(examples.length);
  const log = playtestLog(a);
  expect(log.rounds).toHaveLength(a.history.length);
  expect(log.rounds.flatMap(r => r.effects).some(e => e.sourceId)).toBe(true);
  expect(log.rounds.flatMap(r => r.requests).some(q => q.id === 'lea_compute')).toBe(false);
  expect(log).not.toHaveProperty('seed');
});

import { fresh, play, nextRound } from './helpers';
import { endRound } from '../src/engine';

it.each([['flexicurity',6,4],['cyber_shield',2,1]] as const)('pays %s in two stages only in the pilot', (id, now, next) => {
  const s = fresh(1, {hand:[id], cohesion:50});
  expect(play(s,{id}).cohesion).toBe(50+now+next);
  const pilot = play({...s,investmentPilot:true},{id});
  expect(pilot.cohesion).toBe(50+now);
  const round = nextRound(endRound(pilot).state);
  expect(round.changes.find(c=>c.sourceId===id+'/')?.d).toBe(next);
  expect(play({...s,investmentPilot:true,round:10},{id}).requests.later).toHaveLength(0);
});
