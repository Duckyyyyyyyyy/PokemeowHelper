/**
 * The wild encounter card on the game's Explore page, as read by the content script
 * (chrome.storage.local "mdWild"). Plain JSON. Shape learned from a live encounter
 * (Doduo, Grasslands 3) on 2026-11-18.
 */
import type { BattleMove, RosterMon } from './battle';

export interface WildBall {
  name: string;
  count: number;
}

export interface WildLead {
  name: string;
  level?: number;
  hp?: number;
  maxHp?: number;
  item?: string;
  gender?: 'M' | 'F';
}

export interface WildSnapshot {
  v: 1;
  at: number;
  /** wild-encounter data-view: "intro" before Battle, something else once the battle runs. */
  view: string;
  /** Map section from the page title, e.g. "Grasslands 3". */
  map?: string;
  name: string;
  gender?: 'M' | 'F';
  level?: number;
  /** Rarity tag text: Common, Rare, Extremely Rare, Legendary, Shiny… */
  rarity?: string;
  shiny: boolean;
  item?: string;
  /** Pokédex icon: registered as obtained (true) / not yet (false). */
  registered?: boolean;
  /**
   * On this week's Catchlist: the card shows a .catchlist-target-button next to the name in
   * "A wild X appeared!". Undefined when the announcement is not on the card.
   */
  catchlist?: boolean;
  /** Required Catchlist ball, from the marker's dialog while it is open (the card itself does not show it). */
  catchlistBall?: string;
  /** "[in box: N]" – currently owned, including team and reserved. */
  inBox?: number;
  hp?: number;
  maxHp?: number;
  /** HP % from the health bar when no numbers are shown. */
  hpPct?: number;
  /** Status code: par, brn, psn, tox, slp, frz. */
  status?: string;
  /** Quick-catch slots with their bag counts. */
  balls: WildBall[];
  lead?: WildLead;
  /** Your team: switch cards in the wild battle, or the Explore team panel before it (lead first). */
  party?: RosterMon[];
  /** Last Pokémon you sent out per the battle log ("Go, Slaking!"), when the log shows it. */
  sentOut?: string;
  /** Your active Pokémon's move buttons, once the battle runs. */
  moves?: BattleMove[];
}
