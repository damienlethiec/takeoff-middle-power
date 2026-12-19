// The live feed beside the map (v4): it replaces the journal and the report. Every item of the current six
// months appears while the clock runs (headlines, threats, voices, a friend's letter in full with their portrait,
// leaks, events, requests), then the
// player's decisions with what they changed. At the end of the six months, "What changed" sits at the top (playtest of
// 17 Nov: players did not see what their own choices did): first "Your choices", each as choice → what it moved now →
// what it will move later (with its round) → why, when there is a reason to give (a delayed cost landing, diplomacy that
// failed); the decisions that closed the round before are listed there, since they shaped these six months, and a
// delayed cost says which earlier choice caused it ("Later cost of …, round 3"). Then, apart, "The world": the
// biggest changes the player did not choose, with their cause. Numbers now (the player has decided); a card that
// could fail says whether it worked. Two tabs: "This round" and "Earlier" (earlier rounds by date).
// Items are real buttons: clicking one highlights it on the map; clicking a map pin highlights its item here.
// On phones the feed sits under the map with all of this round's items; tablets and desktops keep it beside the map.
// Announcements stay with the app (it already announces each item once, politely).
// Each item carries a provenance tag in words (Real / From AI 2027 / From CFG / Invented), never colour alone.
// Focus (26 Oct): what bears on a gauge or the next decision (Breaking news, threats, milestones, leaks, requests,
// letters, social events, decisions) stays prominent; flavour (headlines and voices that change nothing) is drawn
// lighter, and beyond the latest one of a round (when two or more are left; all of it once the six months are over) it
// folds into "+5 more headlines", a real disclosure button. Folded
// items stay in the page (a map pin opens their group) and are still announced as they arrive.

import type { Change, ChoiceLine, FeedItem, FeedRound, GaugeKey, Move, SocialKind } from '../engine/types';
import { GAUGE_LABEL } from '../data/copy';
import { changeMove } from '../data/effects';
import { plain, t, tc, th, tn, tpl, tr, ucFirst } from '../i18n';
import { fill } from '../i18n/match';
import { reducedMotion } from './a11y';
import { ICON, esc, provTag, signed } from './format';
import { GICON, shortName } from './fx';
import { friendPortrait } from './friends';

const I = (d: string) => `<svg class="ico" viewBox="0 0 20 20" aria-hidden="true">${d}</svg>`;
export const KIND_ICON: Record<FeedItem['kind'], string> = {
  headline: I('<rect x="3" y="4" width="14" height="12" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M6 8h8M6 11h8M6 14h5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>'),
  milestone: I('<path d="M5 17V3M5 4h10l-2.5 3.5L15 11H5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>'),
  threat: I('<path d="M10 2.5l8 14.5H2z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M10 8v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="10" cy="14.4" r="1.1" fill="currentColor"/>'),
  voice: I('<path d="M3 4h14v9H9l-4 3v-3H3z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>'),
  // a leak is a drop; a friend's letter is the envelope
  leak: I('<path d="M10 2.5C7.5 6.5 5 9.3 5 12.3a5 5 0 0 0 10 0c0-3-2.5-5.8-5-9.8z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M8 13.2a2.2 2.2 0 0 0 2 2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>'),
  event: I('<path d="M11 2L5 11h4.5L8 18l7-10h-4.6z" fill="currentColor"/>'),
  lea: I('<rect x="2.5" y="4.5" width="15" height="11" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3 5.5l7 5.5 7-5.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>'),
  decision: I('<path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>'),
  request: I('<circle cx="7" cy="7" r="2.6" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M2.5 16c.6-2.7 2.3-4 4.5-4s3.9 1.3 4.5 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M12 5h6v5h-3l-2 2v-2h-1z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>'),
  // a social event's own icon is in SOCIAL_ICON (by kind); this one stands for them all
  social: I('<path d="M10 2.2l1.9 5.9 5.9 1.9-5.9 1.9L10 17.8l-1.9-5.9L2.2 10l5.9-1.9z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>'),
};

/** Social events (v4) by kind: a briefcase for jobs, a picket sign, a megaphone, an alarm, a spark of good news. */
export const SOCIAL_ICON: Record<SocialKind, string> = {
  jobs: I('<rect x="2.5" y="6" width="15" height="10.5" rx="1.6" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M7.2 6V4.4c0-.6.5-1 1-1h3.6c.5 0 1 .4 1 1V6M2.8 10.6h14.4" fill="none" stroke="currentColor" stroke-width="1.6"/>'),
  strike: I('<rect x="3.5" y="2.5" width="13" height="8.5" rx="1.2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M10 11v7M7 6.8h6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>'),
  protest: I('<path d="M3 8v4h2.6L13 16V4L5.6 8z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M15.6 7.4a3.6 3.6 0 0 1 0 5.2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>'),
  scandal: I('<circle cx="10" cy="10" r="7.4" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M10 5.6v5.4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="10" cy="14" r="1.15" fill="currentColor"/>'),
  breakthrough: I('<path d="M10 2.2l1.9 5.9 5.9 1.9-5.9 1.9L10 17.8l-1.9-5.9L2.2 10l5.9-1.9z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>'),
};
/** The icon of a feed item (a social event's says what kind it is). */
export const itemIcon = (x: { kind: FeedItem['kind']; social?: { kind: SocialKind } }) => (x.kind === 'social' && x.social ? SOCIAL_ICON[x.social.kind] : KIND_ICON[x.kind]);

/** Flavour: a headline or a voice that moves nothing. */
export const isFlavour = (x: FeedItem) => (x.kind === 'headline' || x.kind === 'voice') && !x.detail && x.tone === 0;
/** How many of a round's flavour items stay in view before the rest fold: one while the clock runs; none once the six
 *  months are over and "What changed" tops the round (17 Nov: what the player's choices did takes their place, so the
 *  round reads no longer than before). */
const FLAVOUR_SHOWN = 1;

export interface FeedHandlers {
  onSelect(item: FeedItem): void;
}

export class Feed {
  readonly el: HTMLElement;
  private now: HTMLElement;
  private past: HTMLElement;
  private tabs: HTMLButtonElement[];
  private rounds: FeedRound[] = [];
  private shownSig = '-';
  private pastSig = '-';
  private selected: string | null = null;
  private lastT = 0;
  private lastDone = false;
  /** The rounds whose folded headlines the player opened ("now-3", "past-2"). */
  private open = new Set<string>();

  constructor(
    host: HTMLElement,
    private h: FeedHandlers,
  ) {
    host.innerHTML = `
      <div class="feed-head">
        <h2 class="feed-h" id="feed-h">${esc(t('ui.feed.title', 'News'))}</h2>
        <div class="feed-tabs" role="tablist" aria-labelledby="feed-h">
          <button type="button" role="tab" id="feed-tab-now" aria-selected="true" aria-controls="feed-now">${esc(t('ui.feed.now', 'This round'))}</button>
          <button type="button" role="tab" id="feed-tab-past" aria-selected="false" aria-controls="feed-past" tabindex="-1">${esc(t('ui.feed.past', 'Earlier'))}</button>
        </div>
      </div>
      <div class="feed-panel" role="tabpanel" id="feed-now" aria-labelledby="feed-tab-now" tabindex="0"></div>
      <div class="feed-panel" role="tabpanel" id="feed-past" aria-labelledby="feed-tab-past" tabindex="0" hidden></div>`;
    this.el = host;
    this.now = host.querySelector('#feed-now')!;
    this.past = host.querySelector('#feed-past')!;
    this.tabs = [...host.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
    this.tabs.forEach((t, i) => {
      t.addEventListener('click', () => this.select(i));
      t.addEventListener('keydown', (ev) => {
        if (ev.key !== 'ArrowLeft' && ev.key !== 'ArrowRight' && ev.key !== 'Home' && ev.key !== 'End') return;
        ev.preventDefault();
        const n = ev.key === 'Home' ? 0 : ev.key === 'End' ? this.tabs.length - 1 : (i + (ev.key === 'ArrowRight' ? 1 : -1) + this.tabs.length) % this.tabs.length;
        this.select(n);
        this.tabs[n].focus();
      });
    });
    host.addEventListener('click', (ev) => {
      const more = (ev.target as HTMLElement).closest<HTMLButtonElement>('.fd-more-btn');
      if (more) return this.fold(more, more.getAttribute('aria-expanded') !== 'true');
      const b = (ev.target as HTMLElement).closest<HTMLButtonElement>('.fd-item');
      if (!b) return;
      const item = this.find(b.dataset.id!);
      if (!item) return;
      this.mark(item.id);
      this.h.onSelect(item);
    });
  }

  private select(i: number) {
    this.tabs.forEach((t, j) => {
      t.setAttribute('aria-selected', String(i === j));
      t.tabIndex = i === j ? 0 : -1;
    });
    this.now.hidden = i !== 0;
    this.past.hidden = i !== 1;
  }

  focusTab() {
    this.tabs.find((t) => t.getAttribute('aria-selected') === 'true')?.focus();
  }

  private find(id: string): FeedItem | undefined {
    for (const r of this.rounds) {
      const x = r.items.find((i) => i.id === id);
      if (x) return x;
    }
    return undefined;
  }

  /**
   * Show the feed: the current round's items up to time `t` (0–1 while the clock runs; 1 or more after it),
   * with "What changed" on top once the six months are over, and earlier rounds in their tab.
   */
  render(rounds: FeedRound[], time: number, done: boolean) {
    this.rounds = rounds;
    this.lastT = time;
    this.lastDone = done;
    const cur = rounds.at(-1);
    const items = cur ? cur.items.filter((x) => x.at <= time || (done && x.at <= 1)) : [];
    const sig = `${cur?.round}:${items.map((x) => x.id + (x.detail ?? '')).join()}:${done}`;
    const keep = this.focusedId();
    if (sig !== this.shownSig) {
      this.shownSig = sig;
      const summary = done && cur ? this.summary(cur, 'h3') : '';
      const list = [...items].reverse();
      this.now.innerHTML = `${summary}<h3 class="feed-date">${esc(cur ? tr(cur.date) : t('ui.feed.before', 'Before the first round'))}</h3>${
        list.length ? this.list(list, `now-${cur?.round ?? 0}`, done) : `<p class="muted small">${esc(t('ui.feed.nothing', 'Nothing yet: news appears here as the six months play out.'))}</p>`
      }`;
    }
    const earlier = rounds.slice(0, -1).reverse();
    const psig = earlier.map((r) => `${r.round}:${r.items.length}`).join();
    if (psig !== this.pastSig) {
      this.pastSig = psig;
      this.past.innerHTML = earlier.length
        ? earlier
            .map(
              (r) => `<section class="feed-round" aria-labelledby="fr-${r.round}"><h3 class="feed-date" id="fr-${r.round}">${esc(t('ui.feed.dateRound', '{date} · round {round}', { date: tr(r.date), round: r.round }))}</h3>
                ${this.summary(r)}
                ${this.list([...r.items].reverse(), `past-${r.round}`, true)}</section>`,
            )
            .join('')
        : `<p class="muted small">${esc(t('ui.feed.earlier', 'Earlier rounds appear here.'))}</p>`;
    }
    // re-rendering never takes focus away from the item the player is on
    if (keep && document.activeElement === document.body) this.el.querySelector<HTMLElement>(`[data-id="${CSS.escape(keep)}"]`)?.focus({ preventScroll: true });
  }

  private focusedId(): string | null {
    const a = document.activeElement as HTMLElement | null;
    return a && this.el.contains(a) ? (a.dataset.id ?? null) : null;
  }

  /** "What changed": the player's own choices first (choice → now → later → why), then what the world did. */
  private summary(r: FeedRound, h = 'h4'): string {
    const title = esc(t('ui.feed.changed', 'What changed'));
    const sub = h === 'h3' ? 'h4' : 'h5';
    const mine = r.yours ?? [];
    const world = worldLines(r.summary);
    if (!mine.length && !world.length)
      return `<section class="fd-sum" aria-label="${title}"><${h} class="fd-sum-h">${title}</${h}><p class="muted small">${esc(t('ui.feed.quiet', 'A quiet six months: only the usual drift as the race goes on.'))}</p></section>`;
    const group = (name: string, cls: string, items: string[]) =>
      items.length ? `<${sub} class="fd-sum-g">${esc(name)}</${sub}><ul class="${cls}">${items.join('')}</ul>` : '';
    return `<section class="fd-sum" aria-label="${title}"><${h} class="fd-sum-h">${title}</${h}>${group(t('ui.feed.yours', 'Your choices'), 'fd-you', mine.map(choiceHtml))}${group(t('ui.feed.world', 'The world'), 'fd-world', world.map(worldHtml))}</section>`;
  }

  /** A round's items, newest first: what matters in full, flavour lighter, and flavour beyond the latest one folded
   *  (all of it once the round is over: `done`). */
  private list(items: FeedItem[], key: string, done = false): string {
    const flavour = items.filter(isFlavour);
    const shownN = done ? 0 : FLAVOUR_SHOWN;
    // folding a single line under a button saves little while the clock runs: fold only from two then
    const folded = new Set(flavour.length > shownN + (done ? 0 : 1) ? flavour.slice(shownN).map((x) => x.id) : []);
    const shown = items.filter((x) => !folded.has(x.id));
    const rest = items.filter((x) => folded.has(x.id));
    const open = this.open.has(key) || rest.some((x) => x.id === this.selected);
    const more = rest.length
      ? `<li class="fd-more"><button type="button" class="fd-more-btn" data-id="more-${esc(key)}" data-key="${esc(key)}" data-n="${rest.length}" data-what="${esc(foldWhat(rest))}" aria-expanded="${open}" aria-controls="fdm-${esc(key)}">${esc(foldLabel(rest.length, foldWhat(rest), open))}</button>
        <ul class="fd-list fd-more-list" id="fdm-${esc(key)}"${open ? '' : ' hidden'}>${rest.map((x) => this.item(x)).join('')}</ul></li>`
      : '';
    return `<ul class="fd-list">${shown.map((x) => this.item(x)).join('')}${more}</ul>`;
  }

  /** Open or close a round's folded headlines (kept across re-renders). */
  private fold(b: HTMLButtonElement, open: boolean) {
    const key = b.dataset.key!;
    if (open) this.open.add(key);
    else this.open.delete(key);
    b.setAttribute('aria-expanded', String(open));
    b.textContent = foldLabel(Number(b.dataset.n), b.dataset.what as FoldWhat, open);
    const list = this.el.querySelector<HTMLElement>(`#fdm-${CSS.escape(key)}`);
    if (list) list.hidden = !open;
  }

  private item(x: FeedItem): string {
    const tone = x.tone > 0 ? ' good' : x.tone < 0 ? ' bad' : '';
    return `<li><button type="button" class="fd-item k-${x.kind}${x.social ? ` s-${x.social.kind}` : ''}${tone}${isFlavour(x) ? ' light' : ''}${this.selected === x.id ? ' on' : ''}" data-id="${esc(x.id)}" aria-pressed="${this.selected === x.id}">
      <span class="fd-ico">${x.kind === 'lea' && x.mood ? friendPortrait(x.friend ?? 'lea', x.mood) : itemIcon(x)}</span>
      <span class="fd-body"><span class="fd-kl"><span class="fd-k">${esc(tr(x.label))}</span>${x.prov ? ` ${provTag(x.prov)}` : ''}</span><span class="fd-t">${esc(tr(x.text))}</span>${x.detail ? `<span class="fd-d">${esc(tr(x.detail))}</span>` : ''}</span>
      <span class="sr-only">${esc(t('ui.feed.showOnMap', ': show on the map'))}</span>
    </button></li>`;
  }

  /**
   * Highlight one item (from the feed or from a map pin): switch to its tab, open its fold, and scroll it into view
   * (smoothly, unless the player asked for less motion). From the map (`focus`), focus moves to it and it glows
   * briefly (a steady highlight with reduced motion). Returns the item's button, if it is in the feed.
   */
  mark(id: string, focus = false): HTMLElement | null {
    this.selected = id;
    const inNow = this.rounds.at(-1)?.items.some((x) => x.id === id && (x.at <= this.lastT || (this.lastDone && x.at <= 1)));
    this.el.querySelectorAll<HTMLElement>('.fd-item').forEach((b) => {
      const on = b.dataset.id === id;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', String(on));
    });
    this.select(inNow ? 0 : 1);
    const b = this.el.querySelector<HTMLElement>(`.fd-item[data-id="${CSS.escape(id)}"]`);
    // an item folded under "+5 more headlines": open its group first
    const group = b?.closest<HTMLElement>('.fd-more');
    const toggle = group?.querySelector<HTMLButtonElement>('.fd-more-btn');
    if (toggle && toggle.getAttribute('aria-expanded') !== 'true') this.fold(toggle, true);
    if (!b) return null;
    const calm = reducedMotion();
    b.scrollIntoView({ block: focus ? 'center' : 'nearest', behavior: calm ? 'auto' : 'smooth' });
    if (focus) {
      b.focus({ preventScroll: true });
      if (!calm) {
        b.classList.remove('pulse');
        void b.offsetWidth;
        b.classList.add('pulse');
        setTimeout(() => b.classList.remove('pulse'), 1600);
      }
    }
    return b;
  }

  /** The latest item about a threat, a letter or the leak (for clicks on map pins). */
  latest(pred: (x: FeedItem) => boolean): FeedItem | null {
    for (const r of [...this.rounds].reverse()) {
      const x = [...r.items].reverse().find(pred);
      if (x) return x;
    }
    return null;
  }

  clearMark() {
    this.selected = null;
    this.el.querySelectorAll<HTMLElement>('.fd-item.on').forEach((b) => {
      b.classList.remove('on');
      b.setAttribute('aria-pressed', 'false');
    });
  }
}

type FoldWhat = 'both' | 'headlines' | 'voices';
/** What a fold holds: headlines, voices, or both. */
function foldWhat(items: FeedItem[]): FoldWhat {
  const h = items.some((x) => x.kind === 'headline');
  const v = items.some((x) => x.kind === 'voice');
  return h && v ? 'both' : h ? 'headlines' : 'voices';
}
/** "+5 more headlines" when folded, "Hide 5 headlines" when open. */
function foldLabel(n: number, what: FoldWhat, open: boolean): string {
  if (what === 'both')
    return open
      ? tn('ui.feed.hideBoth', n, { one: 'Hide {n} headline or voice', other: 'Hide {n} headlines and voices' })
      : tn('ui.feed.moreBoth', n, { one: '+{n} more headline or voice', other: '+{n} more headlines and voices' });
  if (what === 'headlines')
    return open ? tn('ui.feed.hideHeadlines', n, { one: 'Hide {n} headline', other: 'Hide {n} headlines' }) : tn('ui.feed.moreHeadlines', n, { one: '+{n} more headline', other: '+{n} more headlines' });
  return open ? tn('ui.feed.hideVoices', n, { one: 'Hide {n} voice', other: 'Hide {n} voices' }) : tn('ui.feed.moreVoices', n, { one: '+{n} more voice', other: '+{n} more voices' });
}

// ------------------------------------------------------------------ "What changed"

const gaugeName = (k: GaugeKey) => plain(tc(`gauge.${k}.label`, GAUGE_LABEL[k]));

/** One move in words, for screen readers (and the tooltip): "US–China cooperation +3", "AI safety verified +4". */
function moveWords(m: Move): string {
  const n = signed(m.delta);
  switch (m.key) {
    case 'truth':
    case 'protects':
    case 'grows':
    case 'text':
      return ucFirst(tr(m.text ?? ''));
    case 'europeAi':
      return tpl('engine.europeAi.becomes', { ai: m.to === 'open' ? t('ui.europeAi.open', 'Open') : t('ui.europeAi.dependent', 'Dependent') });
    case 'influence':
      return tpl('engine.labelNumber', { label: t('ui.influence.name', 'Influence'), n });
    // the same words as a request's answer once answered
    case 'margin':
      return tpl('engine.safety.verifiedBy', { n });
    case 'confidence':
      return m.audited ? tpl('engine.labelNumber', { label: gaugeName('confidence'), n: tpl('engine.safety.audited', { n }) }) : tpl('engine.safety.claimedBy', { n });
    default:
      return tpl('engine.labelNumber', { label: gaugeName(m.key), n });
  }
}

/** What shows: the gauge's icon and the number with its sign, as on the gauges and the cards' faces (AI safety by its
 *  verified part; what the labs claim and the hidden real safety marked as such, never a number for the latter). */
function moveVisual(m: Move): string {
  const v = (x: string, cls = 'fxi-v') => `<span class="${cls}">${esc(x)}</span>`;
  const n = signed(m.delta);
  switch (m.key) {
    case 'truth':
      return `${GICON.truth}${v('↑')}`;
    case 'protects':
      return `${GICON.shield}${v(m.threat ? shortName(m.threat) : '', 'fxi-v fxi-w')}`;
    case 'grows':
      return `${ICON.alert}${v(m.threat ? shortName(m.threat) : '', 'fxi-v fxi-w')}${v('↑')}`;
    case 'text':
      return v(ucFirst(tr(m.text ?? '')), 'fxi-v fxi-w');
    case 'europeAi':
      return `${GICON.europeAi}${v(`→ ${m.to === 'open' ? t('ui.europeAi.open', 'Open') : t('ui.europeAi.dependent', 'Dependent')}`, 'fxi-v fxi-w')}`;
    case 'influence':
      return `${ICON.influence}${v(n)}`;
    case 'margin':
      return `${GICON.confidence}${v(n)}`;
    case 'confidence':
      return `${m.audited ? GICON.eye : ''}${GICON.confidence}${v(n)}${v(m.audited ? t('ui.feed.auditedShort', 'audited') : t('ui.feed.claimedShort', 'claimed'), 'fxi-v fxi-x')}`;
    default:
      return `${GICON[m.key]}${v(n)}`;
  }
}

/** One move: its icon and number for the eye (its words as a tooltip), its words and "better" / "worse" for screen readers. */
function moveHtml(m: Move): string {
  const said = moveWords(m);
  const word = m.tone > 0 ? t('ui.impact.better', 'better') : m.tone < 0 ? t('ui.impact.worse', 'worse') : '';
  return `<span class="fxi sm ${m.tone > 0 ? 'good' : m.tone < 0 ? 'bad' : 'flat'}" title="${esc(said)}"><span class="fxi-in" aria-hidden="true">${moveVisual(m)}</span><span class="sr-only">${esc(said)}${word ? ` (${esc(word)})` : ''}</span></span>`;
}

const movesHtml = (list: Move[]) => (list.length ? list.map(moveHtml).join('<span class="sr-only">, </span>') : `<span class="mv">${esc(tr('No visible change'))}</span>`);
/** "→" for the eye, a pause for screen readers. */
const ARROW = `<span class="fd-ar" aria-hidden="true">→</span><span class="sr-only">:</span>`;
const dot = (html: string, cls: string) => `<span class="${cls}"><span aria-hidden="true"> · </span><span class="sr-only">. </span>${html}</span>`;

/** "Later (round 5): Social cohesion −4", in the same words as a request's answer after the player answered; the
 *  same cost two rounds running reads "Later (rounds 5–6): Influence −1". */
function laterHtml(later: ChoiceLine['later']): string {
  const sig = (l: ChoiceLine['later'][number]) => l.moves.map((m) => `${m.key}${m.delta}`).join();
  const runs: { from: number; to: number; moves: Move[] }[] = [];
  for (const l of later) {
    const last = runs.at(-1);
    if (last && last.to + 1 === l.round && sig({ round: 0, moves: last.moves }) === sig(l)) last.to = l.round;
    else runs.push({ from: l.round, to: l.round, moves: l.moves });
  }
  return runs
    .map((r) =>
      r.from === r.to
        ? fill(esc(tpl('engine.answer.laterRound', { n: '{n}', list: '{list}' })), { n: String(r.from), list: movesHtml(r.moves) })
        : th('ui.feed.laterRounds', 'Later (rounds {lo}–{top}): {list}', { lo: String(r.from), top: String(r.to), list: movesHtml(r.moves) }),
    )
    .map((h) => dot(h, 'fd-lt'))
    .join('');
}

/** A choice: what it is (and, for a card that could fail, whether it worked) → what it moved now → later → why. */
export function choiceHtml(c: ChoiceLine): string {
  const what =
    c.kind === 'later'
      ? c.now.some((m) => m.tone < 0)
        ? t('ui.feed.laterCost', 'Later cost of {choice}, round {n}', { choice: tr(c.choice), n: c.round })
        : t('ui.feed.laterEffect', 'Later effect of {choice}, round {n}', { choice: tr(c.choice), n: c.round })
      : tr(c.choice);
  const result =
    c.result === 'worked'
      ? ` <span class="fd-res ok">${esc(t('ui.feed.worked', 'worked'))}</span>`
      : c.result === 'failed'
        ? ` <span class="fd-res no">${esc(t('ui.feed.failed', 'did not work'))}</span>`
        : '';
  const now = c.result === 'failed' ? `<span class="mv bad">${esc(t('ui.feed.spent', 'Influence spent'))}</span>` : movesHtml(c.now);
  const later = laterHtml(c.later);
  const why = c.why ? dot(esc(ucFirst(tr(c.why))), 'fd-why') : '';
  return `<li class="fd-c fc-${c.kind}"><span class="fd-what">${esc(what)}</span>${result} ${ARROW} ${now}${later}${why}</li>`;
}

/** What the world did: the round's biggest changes the player did not choose, one line per cause. */
function worldLines(list: Change[]): { cause: string; moves: Move[]; tone: number }[] {
  const out: { cause: string; moves: Move[]; tone: number }[] = [];
  for (const c of list) {
    const m = changeMove(c);
    if (!m) continue;
    const line = out.find((x) => x.cause === c.cause) ?? out[out.push({ cause: c.cause, moves: [], tone: 0 }) - 1];
    line.moves.push(m);
  }
  for (const x of out) x.tone = x.moves.every((m) => m.tone > 0) ? 1 : x.moves.every((m) => m.tone < 0) ? -1 : 0;
  return out;
}

function worldHtml(x: { cause: string; moves: Move[]; tone: number }): string {
  return `<li class="${x.tone > 0 ? 'good' : x.tone < 0 ? 'bad' : 'flat'}"><span class="fd-what">${esc(ucFirst(tr(x.cause)))}</span> ${ARROW} ${movesHtml(x.moves)}</li>`;
}
