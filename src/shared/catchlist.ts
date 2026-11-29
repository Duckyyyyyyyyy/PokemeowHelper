/** This week's Catchlist, as read from the game's Catchlist page (chrome.storage.local "mdCatchlist"). */
export interface CatchlistEntry {
  /** Pokémon name as the page shows it ("Nidoran♂", "Entei"). */
  name: string;
  /** Required ball name as the page shows it ("Hisuian Heavy Ball"). */
  ball: string;
  /** Progress column says "Caught". */
  done: boolean;
}

export interface CatchlistSnapshot {
  v: 1;
  /** When the page was last read. */
  at: number;
  entries: CatchlistEntry[];
}
