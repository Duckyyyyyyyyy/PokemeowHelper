// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { catchlistSig, readCatchlist } from '../src/content/catchlistReader';

const html = readFileSync(resolve(__dirname, 'fixtures/catchlist/catchlist-week.reconstructed.html'), 'utf8');
const load = (markup: string) => {
  document.body.innerHTML = markup;
  return document;
};

describe('Catchlist page reader (rebuilt from the live page, 2026-11-29)', () => {
  it('reads each target with its required ball and progress', () => {
    const snap = readCatchlist(load(html), 7)!;
    expect(snap.at).toBe(7);
    expect(snap.entries).toHaveLength(7);
    expect(snap.entries[0]).toEqual({ name: 'Hoothoot', ball: 'Jet Ball', done: false });
    expect(snap.entries).toContainEqual({ name: 'Yamask', ball: 'Poké Ball', done: true });
  });

  it('keeps the hint and the "No Dex entry" tag out of the names', () => {
    const e = readCatchlist(load(html))!.entries;
    expect(e).toContainEqual({ name: 'Beartic', ball: 'Timer Ball', done: false });
    expect(e).toContainEqual({ name: 'Entei', ball: 'Leaden Ball', done: false });
    expect(e).toContainEqual({ name: 'Nidoran♂', ball: 'Friend Ball', done: false });
  });

  it('falls back to the visible text when the attributes are missing', () => {
    const bare = html.replace(/ alt="[^"]*"/g, '').replace(/ aria-label="Item: [^"]*"/g, '');
    const e = readCatchlist(load(bare))!.entries;
    expect(e).toContainEqual({ name: 'Entei', ball: 'Leaden Ball', done: false });
    expect(e).toContainEqual({ name: 'Beartic', ball: 'Timer Ball', done: false });
  });

  it('returns null off the Catchlist page or with no rows', () => {
    expect(readCatchlist(load('<main class="main-content"><h1>Overview</h1></main>'))).toBeNull();
    expect(readCatchlist(load(html.replace(/<tbody>[\s\S]*<\/tbody>/, '<tbody></tbody>')))).toBeNull();
  });

  it('gives the same signature in any sort order', () => {
    const a = readCatchlist(load(html))!;
    const b = { ...a, at: 99, entries: [...a.entries].reverse() };
    expect(catchlistSig(b)).toBe(catchlistSig(a));
    expect(catchlistSig({ ...a, entries: a.entries.map((x) => (x.name === 'Hoothoot' ? { ...x, done: true } : x)) })).not.toBe(catchlistSig(a));
  });
});
