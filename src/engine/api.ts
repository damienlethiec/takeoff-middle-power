// The engine's public API (v4, on v3's model). Pure functions: no DOM, no Math.random (the seeded RNG lives in
// state.rng). Every function returns a NEW state or a read-only view; none mutates its input.
//
// One round (six months), as the UI drives it:
//   s = startRound(s)        Influence arrives; AI capabilities rise at the hidden pace; cooperation and cohesion
//                            drift; the labs' reports raise what they claim about AI safety (what is verified does
//                            not move); AI 2027 milestones are reached in order; threats grow (public values only);
//                            maybe one event (s.event; v4: a second, s.eventNext, when a scenario event took the
//                            slot and the AI incident or bioweapon uplift is due: never more than two); headlines, voices, a leak every two or three rounds, maybe a
//                            friend's letter (letters(s): friend, mood, postcard); cards arrive.
//   If this round has a letter with postcard: true, the UI shows it full screen before the clock starts.
//   The UI plays the six months (about 8 s): feed(s) gives the round's items with their `at`; they appear in the
//   news feed and on the map as the clock passes them.
//   while s.event: the clock stops at event.at for its Breaking news screen →
//   s = resolveEvent(s, choice?)   (choice required when event.options is non-empty: silicon blackmail, the chip-tool
//                                   and open-model bans); resolving the first builds the round's second, if any, from
//                                   the state then, later in the six months (requests come before both)
//   while request(s): a character arrives at its `at`, the clock stops →
//   { state: s } = answerRequest(s, 'left' | 'right')   (the cost is in the answer, sometimes Influence)
//   The clock stops ("What changed" tops the feed); when the player asks for the decisions:
//     hand(s), advisor(s)    the hand and the chief of staff's one recommendation
//     preview(s, picks)      the selection's effect, in public values only (nothing committed), with
//                            outlookAfter: where the world would head
//   s = playCard(s, pick)    as many cards as Influence covers, each at most once a round; a diplomatic or external
//                            card may fail (s.played marks it `failed`: Influence spent, nothing else; the feed says why)
//   { state, outcome } = endRound(s)
//     'next'  → startRound again (no stop between rounds)
//     'ended' → the tipping point was reached this round, or the last round (TUNING.rounds, 10) is over; s.phase === 'ended'
//   ending(s)                the ending, its one-sentence explanation, the reveal and the debrief
//
// Always available: gauges(s), heading(s), threats(s), nextIncome(s), letters(s), feed(s), report(s) (this round's
// biggest changes), dateLabel(round).
// Friends back home (v4): FriendId 'lea' | 'mother' | 'malik', metadata in src/data/friends.ts (FRIENDS: name, label,
// city, lon, lat, region). Letters never move a gauge. In the feed a letter is kind 'lea' (historical name) with
// `friend`, `mood` and `postcard`; ending(s).friends holds one epilogue per friend.
// Hidden values (the true AI safety, the AI pace) appear only in ending(s), and in gauges(s) while an
// independent audit runs (by the player's choice).

import type {
  AdvisorView,
  CardView,
  EndingView,
  FeedRound,
  GameState,
  GaugeView,
  HeadingView,
  IncomeView,
  LetterView,
  Pick,
  PreviewView,
  ReportView,
  RequestOutcome,
  RequestView,
  Side,
  ThreatView,
} from './types';

export interface EngineApi {
  /** `recent`: ids seen in the player's last two games (see seen()), drawn less often in this one. */
  createInitialState(seed: number, opts?: { recent?: string[] }): GameState;
  startRound(state: GameState): GameState;
  resolveEvent(state: GameState, choice?: string): GameState;
  /** The next request to answer this round (it comes at its `at` while the clock runs), or null. */
  request(state: GameState): RequestView | null;
  /** Answer the next request: the cost is in the answer (a gauge, a threat, Europe's AI, sometimes Influence). */
  answerRequest(state: GameState, side: Side): { state: GameState; outcome: RequestOutcome };
  endRound(state: GameState): { state: GameState; outcome: 'next' | 'ended' };
  hand(state: GameState): CardView[];
  /** Diplomatic and external cards can fail (TUNING.failure): `assumeSuccess` plays one as if it worked, without drawing. */
  playCard(state: GameState, pick: Pick, opts?: { assumeSuccess?: boolean }): GameState;
  preview(state: GameState, picks: Pick[]): PreviewView;
  gauges(state: GameState): GaugeView[];
  heading(state: GameState): HeadingView;
  threats(state: GameState): ThreatView[];
  report(state: GameState): ReportView;
  advisor(state: GameState): AdvisorView;
  nextIncome(state: GameState): IncomeView;
  letters(state: GameState): LetterView[];
  ending(state: GameState): EndingView;
  /** The live feed: every round so far, the current one last; the UI reveals the current round's items at their `at`.
   *  Each round's `summary` is what the world did, `yours` the player's own choices and what they did (ChoiceLine). */
  feed(state: GameState): FeedRound[];
  /** The ids of this game's headlines, voices, social events, requests and letters: what the next games should
   *  repeat less (the UI keeps the last two games' in localStorage, key takeoff.recent). */
  seen(state: GameState): string[];
  /** "H1 2028" */
  dateLabel(round: number): string;
}
