// A request (v4, from the hybrid): a character arrives during the six months and the clock stops. The card is a
// dialog named after the character, with the request, a "Learn more" fact, and two answers that are real
// buttons whose names say what they move. Answer by clicking, by swiping the card, or with ← and → (the first
// press looks at an answer, the second takes it). Swiping is never the only way. Asking costs nothing:
// the cost is in the answer (sometimes Influence). Then the card turns over in place (27 Oct: the separate reaction
// window felt heavy): your answer, the character's reaction and what changed, in numbers, for a few seconds, then it
// closes by itself; a click, Enter or Continue closes it sooner, and a pointer resting on it holds it. Screen readers
// hear it politely; with reduced motion the content simply changes. The reaction stays in the news feed.

import type { AnswerView, RequestOutcome, RequestView, Side } from '../../engine/types';
import { announce, reducedMotion, tryFocus } from '../a11y';
import { sentences, stop, t, tc, th, tr } from '../../i18n';
import { GAUGE_LABEL } from '../../data/copy';
import type { Chip } from '../../engine/types';
import { basisRef, chips, esc, kbd, link, provTag } from '../format';
import type { Hidden } from '../fx';
import { glossed } from '../glossary';
import { openModal, wait } from '../modal';
import { isFriend, portrait } from '../portraits';

const safetyTag = () => t('ui.request.tagSafety', 'Real safety work');
const claimTag = () => t('ui.request.tagClaim', 'The lab’s own claim');
const noChange = () => t('ui.request.noChange', 'No visible change');
const charName = (v: RequestView) => tc(`character.${v.character.id}.name`, v.character.name);
const charRole = (v: RequestView) => tc(`character.${v.character.id}.role`, v.character.role);

/** A first game: when the gauge an answer's chip moves joins the dashboard, if it is not on it yet. */
function joinOfChip(c: Chip, hidden?: Hidden): string | undefined {
  if (!hidden) return undefined;
  const key =
    c.move?.key ?? (c.text.startsWith(GAUGE_LABEL.cooperation) ? 'cooperation' : c.text.startsWith(GAUGE_LABEL.cohesion) ? 'cohesion' : c.text.startsWith('Europe’s AI') ? 'europeAi' : undefined);
  return key === 'cooperation' || key === 'cohesion' || key === 'europeAi' ? hidden[key] : undefined;
}

/** A delayed cost names its round, as "What changed" will when it lands: "Later (round 5): Social cohesion: down a
 *  little" (the engine's chip says "Later: …"; the simulation's players read that). */
const withRound = (text: string, a: AnswerView) => (a.laterRound === null ? text : text.replace(/(^|, )Later: /, `$1Later (round ${a.laterRound}): `));
const laterChips = (a: AnswerView): Chip[] => a.chips.map((c) => ({ ...c, text: withRound(c.text, a) }));

/** An answer's effects in words, for its accessible name and the announcement when the player looks at it. */
function answerWords(a: AnswerView, hidden?: Hidden): string {
  const joins = [...new Set(a.chips.map((c) => joinOfChip(c, hidden)).filter((x): x is string => !!x))];
  const parts = [tr(withRound(a.words, a)), ...joins];
  if (a.world) parts.push(t('ui.request.worldWouldTurn', 'If takeoff happened now, the world would be: {world}', { world: tr(a.world) }));
  if (a.why) parts.push(t('ui.request.cost', 'Cost: {why}', { why: tr(a.why) }));
  if (a.tag === 'safety') parts.push(safetyTag());
  if (a.tag === 'claim') parts.push(claimTag());
  return sentences(...parts.map(stop));
}

function answerButton(a: AnswerView, hidden?: Hidden): string {
  const arrow = a.side === 'left' ? '←' : '→';
  const tag = a.tag === 'safety' ? `<span class="ans-tag safety">${esc(safetyTag())}</span>` : a.tag === 'claim' ? `<span class="ans-tag claim">${esc(claimTag())}</span>` : '';
  // named by its content: the label, then the effects in words (the chips are hidden from screen readers, which hear the words)
  const words = ` ${answerWords(a, hidden)}`;
  return `<button type="button" class="ans ans-${a.side}" data-side="${a.side}" aria-keyshortcuts="Arrow${a.side === 'left' ? 'Left' : 'Right'}">
    <span class="ans-top"><kbd aria-hidden="true">${arrow}</kbd><span class="ans-label">${esc(tr(a.label))}<span class="sr-only">.</span></span><span class="sr-only">${esc(words)}</span></span>
    <span class="ans-chips" aria-hidden="true">${a.chips.length ? chips(laterChips(a), false, (c) => joinOfChip(c, hidden)) : `<span class="chip flat">${esc(noChange())}</span>`}</span>
    ${a.world ? `<span class="ans-world" aria-hidden="true">${esc(t('ui.request.ifTipped', 'If takeoff happened now: {world}', { world: tr(a.world) }))}</span>` : ''}
    ${a.why ? `<span class="ans-why" aria-hidden="true">${th('ui.request.cost', 'Cost: {why}', { why: `<span class="ans-why-t">${esc(tr(a.why))}</span>` })}</span>` : ''}
    ${tag ? `<span aria-hidden="true">${tag}</span>` : ''}
  </button>`;
}

const KIND = (v: RequestView) =>
  v.kind === 'prepares' && v.threatName
    ? t('ui.request.kindThreat', 'About a growing threat: {threat}', { threat: tr(v.threatName) })
    : v.kind === 'followup'
      ? t('ui.request.kindFollowup', 'Follow-up to an earlier answer')
      : v.kind === 'opportunity'
        ? t('ui.request.kindOpportunity', 'Opportunity')
        : '';

/** Does either answer cost Influence? Then the card does not say the request is free (the answer's chip says what it costs). */
const costsInfluence = (v: RequestView) => [v.left, v.right].some((a) => a.chips.some((c) => c.move?.key === 'influence' && c.move.delta < 0));

function requestHtml(v: RequestView, date: string, hidden?: Hidden): string {
  const kind = KIND(v);
  // glossary terms: marked once on the card, in the request first
  const seen = new Set<string>();
  const basis =
    v.basis.kind === 'ai2027'
      ? t('ui.request.echoAi2027', 'This request echoes AI 2027:')
      : v.basis.kind === 'cfg'
        ? t('ui.request.echoCfg', 'This request echoes the CFG scenarios:')
        : v.basis.kind === 'e2031'
          ? t('ui.request.echoE2031', 'This request echoes the Europe 2031 scenario:')
          : v.basis.kind === 'game'
          ? t('ui.request.echoGame', 'This request echoes a device of the game:')
          : t('ui.request.echoReal', 'This request echoes the real world today:');
  return `<div class="req-card asking c-${v.character.id}" data-coach="request">
    <div class="req-top"><span class="dateline">${esc(date)} · ${esc(v.count > 1 ? t('ui.request.nOfCount', 'Request {index} of {count}', { index: v.index, count: v.count }) : t('ui.request.dateline', 'Request'))}</span>${kind ? `<span class="req-kind k-${v.kind}">${esc(kind)}</span>` : ''}</div>
    <div class="req-who">${portrait(v.character.id, 'worried')}<div><h2 id="req-name" tabindex="-1" data-autofocus>${esc(charName(v))}</h2><p class="req-role">${esc(charRole(v))} ${provTag(v.basis)}</p></div></div>
    <p class="req-text" id="req-text">${esc(t('ui.quote.open', '“'))}${glossed(v.text, seen)}${esc(t('ui.quote.close', '”'))}</p>
    ${costsInfluence(v) ? '' : `<p class="req-free">${esc(t('ui.request.free', 'Free of Influence: the cost is in the answer.'))}</p>`}
    <div class="req-answers" role="group" aria-label="${esc(t('ui.request.yourAnswer', 'Your answer'))}">${answerButton(v.left, hidden)}${answerButton(v.right, hidden)}</div>
    <details class="learn"><summary>${esc(t('ui.request.learnMore', 'Learn more'))}</summary><p>${glossed(v.learnMore.text, seen)}</p><p class="src">${esc(t('ui.fact.source', 'Source:'))} ${link(v.learnMore.source)}</p><p class="basis">${esc(basis)} <span lang="en">${esc(stop(basisRef(v.basis, true)))}</span></p></details>
    <p class="req-hint" aria-hidden="true">${th('ui.request.hint', 'Click an answer, swipe the card, or press {left} {right} (once to look, twice to answer).', { left: '<kbd>←</kbd>', right: '<kbd>→</kbd>' })}</p>
  </div>`;
}

/** How long the turned card stays before it closes by itself (a pointer resting on it holds it). */
const REACTION_MS = 4000;

/** The back of the card once answered: the answer, the reaction, what changed (numbers, now that it is decided). */
function outcomeHtml(v: RequestView, a: AnswerView, o: RequestOutcome, date: string, datelineId: string): string {
  return `<div class="req-top"><span class="dateline" id="${esc(datelineId)}">${esc(date)} · ${th('ui.request.answered', 'You answered: {label}', { label: `<b>${esc(tr(a.label))}</b>` })}</span></div>
    <div class="req-who">${portrait(v.character.id, isFriend(v.character.id) ? 'relieved' : 'hopeful')}<div><h2 id="req-name" tabindex="-1">${esc(charName(v))}</h2><p class="req-role">${esc(charRole(v))}</p></div></div>
    <p class="reaction" id="req-reaction">${esc(t('ui.quote.open', '“'))}${esc(tr(o.reaction))}${esc(t('ui.quote.close', '”'))}</p>
    <p class="pc-chips" aria-label="${esc(t('ui.request.whatChanged', 'What changed'))}">${o.chips.length ? chips(o.chips) : `<span class="chip flat">${esc(noChange())}</span>`}</p>
    ${o.notes.map((n) => `<p class="note-line">${esc(tr(n))}</p>`).join('')}
    <div class="req-after"><span class="req-timer" aria-hidden="true"><i></i></span><button type="button" class="btn-quiet small req-go" data-primary data-action="ok">${esc(t('ui.common.continue', 'Continue'))} ${kbd('enter')}</button></div>`;
}

/**
 * Drag the card sideways: past a few pixels it looks at that side, past the threshold it answers on release.
 * Pointer events only on the card body (buttons, links and Learn more keep their own clicks).
 */
function enableSwipe(card: HTMLElement, onLook: (side: Side | null) => void, onAnswer: (side: Side) => void) {
  let start: { x: number; id: number } | null = null;
  let dx = 0;
  const threshold = () => Math.min(140, card.clientWidth * 0.32);
  const reset = () => {
    card.style.translate = '';
    card.style.rotate = '';
    card.style.opacity = '';
    card.classList.remove('dragging');
  };
  card.addEventListener('pointerdown', (e) => {
    if (!card.classList.contains('asking') || (e.target as HTMLElement).closest('button, a, summary, details[open] p')) return;
    start = { x: e.clientX, id: e.pointerId };
    dx = 0;
  });
  card.addEventListener('pointermove', (e) => {
    if (!start || e.pointerId !== start.id) return;
    dx = e.clientX - start.x;
    if (Math.abs(dx) < 8) return;
    if (!card.classList.contains('dragging')) {
      card.classList.add('dragging');
      try {
        card.setPointerCapture(e.pointerId);
      } catch {
        /* the pointer may already be gone */
      }
    }
    onLook(Math.abs(dx) < 24 ? null : dx < 0 ? 'left' : 'right');
    if (reducedMotion()) card.style.opacity = String(1 - Math.min(0.5, Math.abs(dx) / (threshold() * 2)));
    else {
      card.style.translate = `${dx}px 0`;
      card.style.rotate = `${dx / 40}deg`;
    }
  });
  const end = (e: PointerEvent) => {
    if (!start || e.pointerId !== start.id) return;
    const was = card.classList.contains('dragging');
    start = null;
    reset();
    if (!was) return;
    if (Math.abs(dx) >= threshold()) onAnswer(dx < 0 ? 'left' : 'right');
    else onLook(null);
  };
  card.addEventListener('pointerup', end);
  card.addEventListener('pointercancel', end);
}

/** Show a request; resolves once the player has answered and read the reaction. */
/** `onOpen` runs once the card is on screen (the tutorial's tip about requests, stacked over it and anchored to it). */
export async function showRequest(v: RequestView, date: string, answer: (side: Side) => RequestOutcome, onOpen?: () => Promise<void>, hidden?: Hidden): Promise<Side> {
  const m = openModal(requestHtml(v, date, hidden), { cls: 'request', overlayCls: 'req-ov', describedBy: '#req-text', keep: true });
  const card = () => m.el.querySelector<HTMLElement>('.req-card')!;
  let chosen: Side | null = null;
  let done!: (s: Side) => void;
  const finished = new Promise<Side>((r) => (done = r));

  const look = (side: Side | null, focus: boolean) => {
    const c = card();
    c.classList.toggle('look-left', side === 'left');
    c.classList.toggle('look-right', side === 'right');
    if (focus && side) tryFocus(c.querySelector(`.ans-${side}`));
  };

  /** Close the turned card: now, or by itself after REACTION_MS (held while a pointer rests on it). */
  let closeTimer: ReturnType<typeof setTimeout> | null = null;
  let left = REACTION_MS;
  let since = 0;
  const closeNow = () => m.el.querySelector<HTMLButtonElement>('[data-primary]')?.click();
  const hold = (on: boolean) => {
    const c = card();
    if (!c.classList.contains('answered')) return;
    if (on && closeTimer) {
      clearTimeout(closeTimer);
      closeTimer = null;
      left = Math.max(400, left - (Date.now() - since));
    } else if (!on && !closeTimer) {
      since = Date.now();
      closeTimer = setTimeout(closeNow, left);
    }
    c.classList.toggle('held', on);
  };

  const choose = async (side: Side) => {
    if (chosen) return;
    chosen = side;
    const a = v[side];
    const outcome = answer(side);
    const c = card();
    const datelineId = c.querySelector<HTMLElement>('.dateline')?.id || 'req-dateline';
    // the card turns over toward the side answered (with reduced motion, the content simply changes)
    const motion = !reducedMotion();
    if (motion) {
      c.classList.add(`turn-${side}`);
      await wait(170);
    }
    c.classList.remove('asking', 'look-left', 'look-right', `turn-${side}`, 'dragging');
    c.classList.add('answered', ...(motion ? [`turned-${side}`] : []));
    c.innerHTML = outcomeHtml(v, a, outcome, date, datelineId);
    c.style.setProperty('--reaction-ms', `${REACTION_MS}ms`);
    tryFocus(m.el.querySelector('[data-primary]'));
    // a delayed cost says "Later (round 5):" itself, so it takes no Plus / Minus before it
    const moved = outcome.chips.length
      ? outcome.chips.map((x) => (/^Later[: ]/.test(x.text) ? tr(x.text) : `${x.tone === 'up' ? t('ui.chip.plus', 'Plus:') : t('ui.chip.minus', 'Minus:')} ${tr(x.text)}`)).join(', ')
      : noChange();
    announce(t('ui.request.sayAnswered', 'You answered {label}. {name}: {reaction} {moved}.', { label: tr(a.label), name: charName(v), reaction: tr(outcome.reaction), moved }));
    since = Date.now();
    closeTimer = setTimeout(closeNow, REACTION_MS);
    // A pointer resting on the card holds it, but only a deliberate one: the mouse is already over the card when
    // the player clicks an answer, and the turn moves the card under it, so the hold starts only on a real move
    // made a moment after the card turned (otherwise the countdown stalled at its start).
    const armedAt = Date.now() + 600;
    c.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'mouse' && Date.now() >= armedAt && !c.classList.contains('held')) hold(true);
    });
    c.addEventListener('pointerleave', (e) => e.pointerType === 'mouse' && hold(false));
  };

  m.el.addEventListener('click', (e) => {
    const tg = e.target as HTMLElement;
    const b = tg.closest<HTMLElement>('.ans');
    if (b && !chosen) void choose(b.dataset.side as Side);
    // the turned card: a click or tap anywhere on it closes it (Continue does the same, for the keyboard)
    else if (chosen && tg.closest('.req-card.answered') && !tg.closest('button, a')) closeNow();
  });
  m.el.addEventListener('keydown', (e) => {
    if (chosen || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') || e.altKey || e.ctrlKey || e.metaKey) return;
    const a = document.activeElement as HTMLElement | null;
    if (a && (/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) || a.closest('.gl-term'))) return;
    e.preventDefault();
    const side: Side = e.key === 'ArrowLeft' ? 'left' : 'right';
    if (a?.matches(`.ans-${side}`)) void choose(side);
    else {
      look(side, true);
      announce(
        side === 'left'
          ? t('ui.request.sayLookLeft', '{label}. {words}. Press left again to answer.', { label: tr(v[side].label), words: tr(withRound(v[side].words, v[side])) })
          : t('ui.request.sayLookRight', '{label}. {words}. Press right again to answer.', { label: tr(v[side].label), words: tr(withRound(v[side].words, v[side])) }),
      );
    }
  });
  enableSwipe(card(), (s) => look(s, false), (s) => void choose(s));
  announce(t('ui.request.sayArrives', '{name} has a request. {role}. The clock is stopped.', { name: charName(v), role: charRole(v) }));
  // after focus has moved into the card (openModal does it on the next frame)
  if (onOpen) requestAnimationFrame(() => requestAnimationFrame(() => void onOpen()));

  void m.result.then(() => {
    if (closeTimer) clearTimeout(closeTimer);
    m.close();
    done(chosen!);
  });
  return finished;
}
