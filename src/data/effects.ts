// Effects in words before deciding, numbers after (playtests of 26 Oct: players computed their moves from the exact
// numbers). Card faces, card details, the selection's preview on the gauges and request answers say which way a
// gauge moves and how much in words ("US–China cooperation: up a lot"); Influence stays a number (it is a resource).
// Once the player has decided, the feed, the gauges and the announcements show the numbers as before.
// The scale is TUNING.effectWords: ≤ little "a little", ≤ some "some", more "a lot".

import type { Change, GaugeKey, Impact, Move, ReqEffects } from '../engine/types';
import { GAUGE_LABEL } from './copy';
import { TUNING } from './tuning';

export type SizeWord = 'a little' | 'some' | 'a lot';

/** How big a move is, in words (its sign does not matter). */
export function sizeWord(n: number): SizeWord {
  const a = Math.abs(n);
  return a <= TUNING.effectWords.little ? 'a little' : a <= TUNING.effectWords.some ? 'some' : 'a lot';
}

/** "up a lot", "down a little". */
export const moveWord = (delta: number) => `${delta > 0 ? 'up' : 'down'} ${sizeWord(delta)}`;

/** "US–China cooperation: up a lot", "Social cohesion: down a little". */
export const moveText = (label: string, delta: number) => `${label}: ${moveWord(delta)}`;

/** The verified part of AI safety (the part that counts): "AI safety: verified part up some". */
export const verifiedMoveText = (delta: number) => `${GAUGE_LABEL.confidence}: verified part ${moveWord(delta)}`;

/** A preview line (before → after, public values) in words, for announcements before the player decides. */
export function impactWords(i: Impact): string {
  if (i.key === 'europeAi') return `Europe’s AI would turn ${i.after}`;
  const d = Number(i.after) - Number(i.before);
  if (i.key === 'margin') return verifiedMoveText(d);
  if (i.key === 'influence') return `Influence ${d > 0 ? '+' : '−'}${Math.abs(d)}`;
  return moveText(i.label, d);
}

/** Which way is good for the player on each gauge (AI progress rising brings takeoff closer). */
const GOOD_UP: Record<GaugeKey, 1 | -1> = { aiPower: -1, cooperation: 1, confidence: 1, cohesion: 1 };

/** A recorded change as a move in "What changed": a number with its sign (public values only). Changes saved before
 *  17 Nov carry no number: it is read from their text ("Social cohesion 58 → 55"). Null for what is not a move. */
export function changeMove(c: Change): Move | null {
  if (c.key === 'threat' || c.key === 'influence') return null;
  if (c.key === 'europeAi') return { key: 'europeAi', delta: 0, to: c.to ?? (/Open$/.test(c.text) ? 'open' : 'dependent'), tone: c.tone };
  const m = /(-?\d+) → (-?\d+)/.exec(c.text);
  const d = c.d ?? (m ? Number(m[2]) - Number(m[1]) : 0);
  if (!d) return null;
  return { key: c.key, delta: d, tone: (c.key === 'margin' ? Math.sign(d) : Math.sign(d) * GOOD_UP[c.key]) as -1 | 0 | 1 };
}

/** A planned delayed effect (a request answer's `later`) as moves, in public values only (never the hidden truth). */
export function plannedMoves(e: ReqEffects): Move[] {
  const out: Move[] = [];
  const add = (key: GaugeKey, d: number | undefined) => d && out.push({ key, delta: d, tone: (Math.sign(d) * GOOD_UP[key]) as -1 | 1 });
  add('aiPower', e.ai);
  add('cooperation', e.coop);
  add('confidence', e.conf);
  // a wider uncertainty lowers what is verified
  const low = (e.conf ?? 0) - (e.margin ?? 0);
  if (e.margin && low) out.push({ key: 'margin', delta: low, tone: low > 0 ? 1 : -1 });
  add('cohesion', e.cohesion);
  if (e.influence) out.push({ key: 'influence', delta: e.influence, tone: e.influence > 0 ? 1 : -1 });
  return out;
}
