// @vitest-environment happy-dom
// Rendering helpers: everything reaching innerHTML is escaped, links are http(s) only, gains and losses carry words.

import { describe, expect, it } from 'vitest';
import { chips, englishText, esc, factBox, impactLine, link, provTag } from '../src/ui/format';
import { useCatalog } from '../src/i18n';
import pl from '../src/i18n/pl.json';
import { friendPortrait } from '../src/ui/friends';

describe('rendering helpers', () => {
  it('escapes HTML', () => {
    expect(esc('<img src=x onerror=alert(1)>"\'&')).toBe('&lt;img src=x onerror=alert(1)&gt;&quot;&#39;&amp;');
    expect(esc(undefined)).toBe('');
  });
  it('renders only http(s) links, opening safely in a new tab', () => {
    expect(link({ label: 'ok', url: 'https://example.org' })).toContain('rel="noopener noreferrer"');
    expect(link({ label: 'bad', url: 'javascript:alert(1)' })).toBe('bad');
    const box = document.createElement('div');
    box.innerHTML = factBox({ text: '<b>x</b>', source: { label: 'L', url: 'https://a.b' } });
    expect(box.querySelector('b')).toBeNull();
    expect(box.querySelector('a')!.getAttribute('target')).toBe('_blank');
  });
  it('never conveys gains and losses by colour alone', () => {
    const d = document.createElement('div');
    d.innerHTML = chips([
      { text: 'US–China cooperation +8', tone: 'up' },
      { text: 'Social cohesion −2', tone: 'down' },
    ]);
    expect(d.textContent).toContain('Plus: US–China cooperation +8');
    expect(d.textContent).toContain('Minus: Social cohesion −2');
    d.innerHTML = impactLine({ key: 'cohesion', label: 'Social cohesion', before: '60', after: '55', tone: -1 });
    expect(d.textContent).toMatch(/Social cohesion 60 → 55\s*worse/);
  });
  it('a friend’s portrait is decorative unless named', () => {
    expect(friendPortrait('lea', 'hopeful')).toContain('aria-hidden="true"');
    expect(friendPortrait('lea', 'worried', 'Léa, worried')).toContain('role="img" aria-label="Léa, worried"');
  });
  it('each friend has a face of their own, one per mood, named only when asked', () => {
    const moods = ['hopeful', 'worried', 'relieved', 'sad'] as const;
    const friends = ['lea', 'mother', 'malik'] as const;
    const all = friends.flatMap((f) => moods.map((m) => friendPortrait(f, m)));
    expect(new Set(all).size).toBe(12);
    for (const svg of all) expect(svg).toContain('aria-hidden="true"');
    expect(friendPortrait('malik', 'sad', 'Malik, "sad" & <tired>')).toContain('aria-label="Malik, &quot;sad&quot; &amp; &lt;tired>"');
  });
  it('marks the English that stays English (basis references, their tooltip) in another language', () => {
    const basis = { kind: 'ai2027' as const, ref: 'AI 2027, Late 2026: AI Takes Some Jobs' };
    expect(englishText('Late 2026')).toBe('<span lang="en">Late 2026</span>');
    expect(provTag(basis)).toContain('title="AI 2027, Late 2026: AI Takes Some Jobs"');
    useCatalog('pl', pl);
    try {
      expect(englishText('Late 2026')).toBe('<span lang="en">Late 2026</span> <span class="in-en">(po angielsku)</span>');
      expect(provTag(basis)).toContain('title="AI 2027, Late 2026: AI Takes Some Jobs (po angielsku)"');
    } finally {
      useCatalog('en', {});
    }
  });
});
