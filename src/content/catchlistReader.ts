import type { CatchlistEntry, CatchlistSnapshot } from '../shared/catchlist';

/**
 * Reads the game's Weekly Catchlist page (READ-ONLY, no requests). Structure checked live 2026-11-29:
 *   section.catchlist-page > … table.catchlist-table > tbody > tr
 *     th > span.catchlist-identity > img.pokemon-sprite[alt="<name>"] + span (button "<name>" | "<name>" + small.catchlist-dex-status)
 *     td.catchlist-cell-ball > .catchlist-ball > button.item-info-link[aria-label="Item: <ball>. View item information"] (+ small hint)
 *     td.catchlist-cell-status > span.catchlist-status(.catchlist-status-complete) "To catch" / "Caught"
 * The page is a view of the app at "/", so it is found by its markup, not the URL.
 */
export const CATCHLIST_SEL = {
  table: '.catchlist-page table.catchlist-table, table.catchlist-table',
  row: 'tbody tr',
  sprite: '.catchlist-identity img[alt]',
  nameButton: '.catchlist-identity button',
  ball: '.catchlist-cell-ball .item-info-link',
  done: '.catchlist-status-complete',
};

const clean = (s: string | null | undefined) => (s ?? '').replace(/\s+/g, ' ').trim();

function nameOf(row: Element): string {
  const alt = clean(row.querySelector(CATCHLIST_SEL.sprite)?.getAttribute('alt'));
  if (alt) return alt;
  const btn = clean(row.querySelector(CATCHLIST_SEL.nameButton)?.textContent);
  if (btn) return btn;
  // "Entei" + <small>No Dex entry</small>: the first text node only.
  const span = row.querySelector('.catchlist-identity > span');
  return clean(span?.firstChild?.nodeType === 3 ? span.firstChild.textContent : '');
}

function ballOf(row: Element): string {
  const link = row.querySelector(CATCHLIST_SEL.ball);
  return clean(link?.getAttribute('aria-label')?.match(/^Item:\s*(.+?)\.\s/)?.[1]) || clean(link?.querySelector('span')?.textContent);
}

/** Null when the Catchlist page is not open or the table has no rows yet. */
export function readCatchlist(doc: ParentNode, now = Date.now()): CatchlistSnapshot | null {
  const table = doc.querySelector(CATCHLIST_SEL.table);
  if (!table) return null;
  const entries: CatchlistEntry[] = [];
  for (const row of table.querySelectorAll(CATCHLIST_SEL.row)) {
    const name = nameOf(row);
    const ball = ballOf(row);
    if (name && ball) entries.push({ name, ball, done: !!row.querySelector(CATCHLIST_SEL.done) });
  }
  return entries.length ? { v: 1, at: now, entries } : null;
}

/** Same list in any sort order gives the same signature (the table can be sorted by any column). */
export const catchlistSig = (s: CatchlistSnapshot | null) =>
  s ? s.entries.map((e) => `${e.name}|${e.ball}|${e.done ? 1 : 0}`).sort().join(';') : 'none';
