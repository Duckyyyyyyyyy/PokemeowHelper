# MeowRPGAdvisor: Plan

Current version: **0.18.1** · Details and history: `docs/archive/PLAN-v1.md` (Vietnamese; grep, don't read whole)
Legend: ✅ done · 🔶 code done, not checked in a real battle · ⏳ ongoing · ⬜ planned

## ⏳ Ongoing

- 🔶 **Train tab (released in 0.17.0, not checked in the real game)**: a new HUD tab, Team / Box views. Each Pokémon gets a role (Fast attacker, Bulky attacker, Physical wall, Special wall: auto from base stats, a guess, or your pick in `md-ev-roles`) and shows its EVs against that spread: Done, Grind, Reset first (lower only what is past 510), EVs unknown, Later (under Lv 25), plus a nature warning. Tap a name for the Build card: roles side by side, stats at the fight's level, Speed and hits taken against the Prep NPC, "Lean" (fewest Spe EVs to pass one foe), roles scored on tap against League rematches / Rivals / Battle Tower, and where to farm. Prep → Team → EVs links to it. Farm view: the box's needs grouped by stat (who battles, who holds Exp. Share), shopping list against the bag (`md-ev-farm` ticks). Also: **Speed order** ladder in Prep → Team (ghost rungs = a few Spe EVs pass the next foe), **Battle Debrief** after a won/lost battle (content script keeps it in `mdLastBattle`; knockouts, "hit first" with the Spe EVs that would have moved first; singles only), **Best session now** in Wild → Maps (hunt catches, Farm EVs, EXP). Engines `evRoles.ts`, `debrief.ts`, `route.ts`. Prototypes: `docs/design/ev-trainer-prototypes.html`.

- 🔶 **Hunt & Grind for an NPC** (Prep step 3): wild Pokémon to catch and train, hunt list (`mdHunt`), Explore marker, wild CATCH rule, Battle link. Released in 0.13.0, not checked in the real game yet. Spec: `docs/design/hunt-and-grind-spec.md`.
- 🔶 **World Boss**: per-spawn move picker, lobby reader, counter team (Prep). Released in 0.13.0, not checked in a real raid yet.
  - World Boss 2 (2026-11 wiki rules, WS1): 10M HP fallback (Eternamax 100M), 125x with a cap per action by effectiveness (50k / 25k / 12.5k; Eternamax 350k / 175k / 87.5k, changelog 2026-11-22), Max Barrier, drain cut by phase, Encore/Leech Seed/Salt Cure fail, very heavy, boss boost cap, Eternamax Overdrive, loot tiers in Prep.
  - Gap resolved: Battle and Prep share one rule (`bossRules`/`bossAttackDs` in worldBoss.ts: Max Moves only for GMAX/Eternamax, 55%/70% cut). The Battle tab cuts every row: threat, likely moves, the 2–3-turn plan and switch-ins (`foeHitMult` in lookahead.ts).
  - Lobby Next card confirmed live (2026-11-23); the details dialog fixture is still unverified. Archive: "World Boss".

- 🔶 **Battle advice (0.16.0)**, measured in simulated battles, not checked in a real battle. Handoff: switch-scoring. Harness: `scripts/audit/README.md` (Showdown engine as the judge; paired battles, 480 per row, SE about 2 points). It compares versions; the win rates are not the real game's.
  - Released: opponent HP from the bar, Truant, sure KO with better accuracy, a drain-move crash, switch scoring (`leaf()` plays the rest of the battle out), Revive judged by the lookahead, Sturdy / Focus Sash, lead ties, note when an NPC may heal.
  - 0.16.0 minus 0.15.1, no bag: 6v6 +7.3 ± 2.2, 4v4 +6.9 ± 2.2, 6v6 with the old heal rule +10.0 ± 2.0. With bag: +3.1 ± 2.0, +6.3 ± 2.0, +9.4 ± 2.0. (Measured before Sturdy, which changes nothing: between −0.2 and +0.4, ± 0.4.) No bag, 6v6: 56.7 against 49.4 for 0.15.1 and 48.3 for "strongest move, never switch".
  - Revive alone: +2.3 ± 1.4, +0.8 ± 1.3, +1.0 ± 1.2.
  - **NPC medicine in the scores was left out** (user's choice, 2026-11-26): the search played the heal out and counted what was left. If NPCs heal as the user reported: +1.7 ± 0.8 with bag, −1.0 ± 0.9 without (4 runs each). If they only heal at 25% HP or less: −2.4 ± 1.2 and −2.0 ± 1.2 (2 runs each). Only the note stayed. Look at it again once the real heal rule is known.
  - Not done: weather, terrain, screens, Tailwind, Trick Room and hazards in singles damage (`makeField('singles')` is empty; hazards and screens looked worst in the first audit); Struggle sometimes above a switch; Sitrus Berry's heal in the turn advice; Sturdy in Doubles; KO chance and move text assume no heal. One switch-loop battle in a few hundred still ends unfinished.

## ⬜ Planned (in order)

0. **Game update catch-up (Nov 14–21 changes, Battle Simulator)**: Plan with workstreams and models: `docs/design/game-update-2026-11-plan.md`. Done in 0.13.0: Phase A (rules digest, data refresh, simulator export) and World Boss 2. Battle reader re-check (WS0) done on the League and Doubles saves, plus a wild battle, Rain and Misty Terrain read live 2026-11-22; World Boss still needed. Friendship (WS4) released in 0.14.0 🔶: box sync keeps `friendship`, the lookahead plays out the 1-HP survival, crit ×2 and −10 accuracy at 255, Battle tab note. Next: simulator golden tests (needs OK), then field effects → NPC AI.
1. 🔶 **Grind levels, grind plan and EVs** (Prep → Team, released in 0.15.0): per member "Grind levels" (wins at its level, every 5 levels, each evolution and the fight's level, best moves by then), "Make a grind plan" (fewest levels to answer the rest), "EVs" (best common 252/252 spread vs this NPC, what to raise/lower, where to farm: vitamins, Power items, wild Pokémon, NPC battles). EV yields come from Sync (schema 7). Community EV training accounts (Player Battles, one per stat) listed with the user's OK; unverified.
2. Later: Triples.

## 🔍 Needs real-game check

Claude reads the page through Claude in Chrome and the user plays. Tick an item or remove it when confirmed.

- [ ] Opponent HP bar (2026-11-25): max 100 / now 57 / "57% HP" was read live on a Brock rematch, but the fixture is reconstructed (`brock-rematch-hp-bar.reconstructed.html`). Not seen: 0% without a fainted badge, Doubles bars, how the game rounds
- [ ] 0.16.0 in a real battle: switch scoring, Revive advice, the note "X may use Full Restore on Y now", a Sturdy row ("leaves it at 1 HP"). Sturdy itself was seen live 2026-11-25 (a full-HP Golem endured a hit that would KO)
- [ ] NPC heal rule (guess, from the user's report 2026-11-25): under about 50% HP, "could be lower, maybe 30-40", when at risk of a KO, usually. Note the HP, the item and whether your hit could KO each time it is seen
- [ ] Focus Sash (mainline rule, never seen): survives one hit from full HP, not a move with several hits
- [ ] Truant: the alternation (moved T1, loafed T2, moved T3) was seen live 2026-11-25. Guesses: it restarts on switch-in, flinch/sleep turns are not tracked, an NPC's Truant uses the same rule. Not modelled: one-turn projection text ("wins the 1v1"), item rows, Doubles, Prep
- [ ] World Boss lobby: the Next card was confirmed live 2026-11-23 (`next-card.live.html`: "GMAX Melmetal", build and moves shown in the card, name matched to the wiki's "Gigantamax Melmetal"). Still unverified: the details dialog (`lobby.unverified.html`), Eternamax naming on the card, a staff-summoned card, and the battle `kind`/boss name
- [ ] World Boss in a real raid: Max Moves only for GMAX/Eternamax (name test), barrier ramp (straight line 20%→100% is a guess), order 125x → Overdrive → barrier → cap, Overdrive stacked on top of the normal stage boost, drain cut phases (75%/40% HP), loot tiers, the cap by effectiveness (type chart only: -ate abilities and Freeze-Dry not counted; the fixed-damage move list is a guess)
- [ ] Battle Frontier battle: `data-kind`, Brain name, Gen III damage vs Calc check
- [ ] Battle Tower: opponent name, fainted roster, reserve PP
- [ ] Doubles build in a live battle: status badges, the Switch/Bag command tabs, and the screen while you pick a replacement after one of yours faints (fainted badge on one card: guessed from the singles save). The real save `tate-liza-doubles-turn4.html` (2026-11-22) confirms actives, stat tags, moves, and fainting and switch-in as log lines
- [ ] Support-move scoring (4a) and lookahead (4d) guesses: sleep turns, crit 1/24, flinch, confusion
- [ ] Wild battle screen: a status condition (`.encounter-condition`) and the Catchlist marker. Confirmed live 2026-11-22 (`tests/fixtures/explore/wild-battle-palpitoad.html`): name, level, HP numbers, lead, moves and PP, `data-view="menu"` in battle
- [ ] Weekly Catchlist required ball (released in 0.18.0): the Encounter view advises only the required ball when the card shows the 🎯 marker. Ball from the marker's dialog (read while open, kept for the encounter) or the Catchlist page (`catchlistReader.ts`, `mdCatchlist`; fixture `catchlist-week.reconstructed.html` rebuilt from live cells, Entei's ball and the Doduo row made up). Confirmed live 2026-11-29 (Roselia): the marker button on the intro card, its dialog ("Catch it with a Premier Ball", "Resets Monday at 00:00 UTC", `catchlist-target-dialog.live.html`)., and the marker still on the card in the battle view (`data-view="menu"`). Not seen: the card's spelling of Nidoran♂/♀ (if it is "Nidoran" plus a gender icon it still resolves to Nidoran♀), the panel itself on a live card
- [ ] In-battle Items panel markup (`battle-items-panel.reconstructed.html`)
- [ ] Hunt & Grind reachable maps (guess): map ids from the encounter card title, the Tips gate table (`GATE_TIP` in hunt.ts) and the region-order guess; Surf, rods and the Safari Ticket known only from ticked Tips or the Bag page (the Bag reader skips the key pocket, so they usually show "needs …?")
- [ ] Hunt list on a live wild encounter: CATCH with "On your hunt list for <NPC>" and the Explore "hunt:" marker
- [ ] Battle tab "Hunt for a counter →" link (shows when nothing rates 45+ vs a known NPC; not seen in a live battle)
- [ ] Replace the Brock fixture (`brock-turn3.reconstructed.html`) with a real Ctrl+S save (real Gym save `shauntal-forced-switch.html` added 2026-11-22, but it is a forced switch: no move buttons)
- [ ] 2026-11 reader changes (WS0) not seen live yet: a weather or terrain turn count, if the game ever shows one (Rain and Misty Terrain confirmed live 2026-11-22, `field-rain.live.html` / `field-misty.live.html`: button text "Rain" / "Misty terrain", no turns shown); stat tags read from the multiplier text when no label (accuracy/evasion table); greyed-out moves (`data-unavailable`); Belly Drum / Anger Point "maximized" wording; numbers with commas in the log; ±N% chips and crit-stage tags (ignored); silhouette rows for unrevealed NPC Pokémon in the opponent roster; revealed-ability and item-boost log lines; the Healing / PP tabs with the bag panel open
- [ ] World Boss battle reader (added 2026-11-23 from a live copy, `tests/fixtures/worldboss/raid-turn1.live.html`, GMAX Rillaboom): reads the boss panel (name "GMAX X" → wiki "Gigantamax X", shared HP in 1% steps, status, stat tags), your side, moves, switch cards and the log ("World Boss X appeared!" = boss side); damage checks are skipped. Not yet seen: your Pokémon fainted / forced switch in a raid, the Healing/PP tabs, greyed-out moves during the cooldown, an Eternamax raid, the shield (`data-shield`) and phase (`data-phase`, not read)
- [ ] Friendship (WS4) in a real battle: survive-at-1-HP and crit ×2 at 255. The box field `friendship` (0–255) is confirmed in the real /api/collection response (2026-11-22). Guesses: survival never rolls when already at 1 HP and can trigger more than once per battle; "−10 accuracy" is 10 points off before stages (not ×0.9) and never-miss moves are unaffected; Battle Frontier has no Friendship (not mentioned by the guide); the gate reads the arena `data-kind` (only "gym" confirmed: league/elite/champion/rival/tower/mega/chamber/wild and player/world-boss are guessed values) or the matched NPC category; unknown kind = no effects. Doubles advice does not model it

- [ ] EV advice (2026-11-23): the spreads are scored at the Pokémon's current level; EVs from NPC battles are the sum of species yields (golden-tested on Brock's rematch vs the user's League sheet); a Power item holder gets +8 per knockout it takes part in (guess: "if it knocks out all" assumes it earns EXP from each); Battle Tower and Mega Chamber battles are assumed to give EVs (the wiki only names World Bosses, Frontier, PvP and Quick catch as giving none); wild spots list maps only, not exact parts or time of day
- [ ] Train tab: the auto role is a base-stat guess (wall when its attack stat is under 90 and Def or SpD is 110+, fast at base Speed 80+, else bulky); Speed lines use the NPC's wiki set (no Scarf, paralysis, stages, Trick Room); Team = locked Pokémon, else the 6 highest levels (the game's own party is not read). Farm: Exp. Share holders get the same EVs, Power item +8 per knockout taken part in, vitamin/Power item bag ids (lowercase name). Debrief: `data-status` "won"/"lost" (other end words unseen), "hit first" rule, foe Speed estimate (31 IVs, no EVs, neutral). Session Route: reachability guess, "EXP" = wild top level within 10 of your strongest six
- [ ] Grind levels: wins use the best moves it can have by each level (TMs only when the bag is known); checked every 5 levels and at evolutions, so a win can come a few levels earlier than shown

## Known data gaps (not bugs)

- No tutor moves, no weight (Heavy Ball). Worth grinding applies level-based evolutions only (stone, trade, friendship, Mega are not).
- Restricted list for the Frontier is guessed (Emerald list). There is no pool of regular Frontier trainers.

## ✅ Done

| Ver | What |
|---|---|
| 0.1–0.4 | MV3 shell, wiki sync (acorn, no eval), NPC browser, type analysis, box sync from API, @smogon/calc damage, team builder with lock/exclude, moveset advice, challenge rules |
| 0.5 | Battle reader + live turn advice, log parsing, calc check, NPC move prediction, moves seen across battles, accuracy/evasion, NPC switch guess. Admin approved (no automation). Renamed to MeowHelper |
| 0.6 | Bag reader, TM-aware moves, held-item advice, in-battle items, wiki rule fixes |
| 0.7 | Floating window, Worth grinding, Explore tab (maps, catch plan, balls, wild reader) |
| 0.8 | Support-move scoring (Setup), lead tags, wild switch fixes, grind team of 6 |
| 0.9 | Explore catch plan from the carried team, Catchlist/Pokédex FIGHT/CATCH rules |
| 0.10 | Tips tab (151 tips, progress path) |
| 0.11 | 2–3-turn expectimax, crit and side effects, Doubles, Battle Frontier (Gen III) and Battle Tower, item advisor v2, NPC data sharing (JSON) |
| 0.12.0 | Renamed to **MeowRPGAdvisor**, Arena HUD UI (Battle / Wild / Prep / Guide) |
| 0.12.1 | Fix for the "random" nature showing "No effect"; twin NPC Pokémon keep their own seen moves |
| 0.12.2 | Wild encounter: the adjust card no longer pops up; battle plate alignment |
| 0.13.0 | World Boss (move picker, lobby reader, counter team) + World Boss 2 rules (2026-11 wiki), Hunt for NPC (catch suggestions, hunt list), evolutions in the data (schema 6: Sync again), League source-edition stats in the calc, copy for the wiki Battle Simulator |
| 0.13.1 | Battle reader for the game's new screen: "2× Atk" stat tags, fainted image badge (forced switch, Doubles), numbers with commas, greyed-out moves, "maximized" log lines, weather/terrain read from the field buttons (unverified) |
| 0.14.0 | Friendship (your side; trainer, League, Chamber, wild): 10/15/20% to survive a KO hit at 1 HP at 180/220/255, crit ×2 and −10 opponent accuracy at 255, read from Box Sync (press Box Sync once) |
| 0.14.1 | Wild encounters always open on "Defeat it (EXP)" (the CATCH/FIGHT stamp still shows the verdict) |
| 0.14.2 | World Boss lobby: boss build and "Moves this appearance" read from the live Next card ("GMAX Melmetal" matched to the wiki's Gigantamax name) |
| 0.14.3 | World Boss (changelog Nov 22–23): cap per action by effectiveness (50k / 25k / 12.5k; Eternamax 350k / 175k / 87.5k), counter team picks by the capped number, loot tiers 75k / 150k / 300k / 600k, 10 s idle attack, Eternamax crowd note |
| 0.14.4 | World Boss raids in the Battle tab: battle reader for the raid screen (boss panel, GMAX → Gigantamax name, shared HP, status, stages), Max Moves in the log count as the boss's own moves, no damage check on raid hits |
| 0.15.0 | Prep → Team: Grind levels per member, Grind plan for the team, EV advice (best 252/252 spread vs the NPC, what to raise/lower, where to farm: vitamins, Power items, wild Pokémon, NPC rematches, EV training accounts). EV yields from Sync (schema 7: press Sync data once) |
| 0.15.1 | Fix for the "No SW" error after installing or updating (the side panel setup retries until Chrome has registered the background worker) |
| 0.16.0 | Battle advice: switch and move scoring plays the rest of the battle out (beats 0.15.1 in simulated battles), opponent HP read from the bar, Revive judged by the lookahead, Sturdy / Focus Sash, Truant, sure KO with better accuracy, better lead on ties, note when an NPC may heal |
| 0.16.1 | Fix for the "No tab with id" error in side panel mode when a tab closes at once |
| 0.17.0 | Train tab: EV role per Pokémon for the team and the box (board, Build card with speed, hits taken, Lean and goal scoring, Farm sessions with a shopping list), Speed order in Prep → Team, Battle Debrief, Best session now in Wild → Maps |
| 0.17.1 | "All maps unlocked" switch (Wild → Best session now, Prep → Hunt): no map is treated as locked |
| 0.18.0 | Weekly Catchlist: a Pokémon with the 🎯 tag gets only its required ball in Wild → Encounter (from the tag's popup or the Catchlist page, Monday 00:00 UTC reset); Nidoran♂ no longer read as Nidoran♀ |
| 0.18.1 | Fix for "Not plain data syntax: CallExpression" on Sync: the wiki data file is now wrapped in `JSON.parse(…)` |
