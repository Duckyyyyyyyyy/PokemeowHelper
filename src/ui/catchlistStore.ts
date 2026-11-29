import { signal } from '@preact/signals';
import type { CatchlistSnapshot } from '../shared/catchlist';
import { isExtension } from './store';
import { wild } from './wildStore';

/** This week's Catchlist, read by the content script whenever you open the game's Catchlist page (key "mdCatchlist"). */
export const catchlist = signal<CatchlistSnapshot | null>(null);
const KEY = 'mdCatchlist';

export function initCatchlist() {
  if (!isExtension || !chrome.storage?.local) return;
  chrome.storage.local.get(KEY).then((r) => (catchlist.value = (r[KEY] as CatchlistSnapshot | undefined) ?? null)).catch(() => {});
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === 'local' && KEY in changes) catchlist.value = (changes[KEY].newValue as CatchlistSnapshot | undefined) ?? null;
  });
}

/** Dev harness only: the trimmed Catchlist page fixture plus the Doduo card with the Catchlist marker. */
export async function loadSampleCatchlist() {
  if (!import.meta.env.DEV) return;
  const [{ default: list }, { default: card }, { readCatchlist }, { readWild }] = await Promise.all([
    import('../../tests/fixtures/catchlist/catchlist-week.reconstructed.html?raw'),
    import('../../tests/fixtures/explore/doduo-catchlist.reconstructed.html?raw'),
    import('../content/catchlistReader'),
    import('../content/wildReader'),
  ]);
  const parse = (html: string) => new DOMParser().parseFromString(html, 'text/html');
  catchlist.value = readCatchlist(parse(list));
  wild.value = readWild(parse(card));
}
