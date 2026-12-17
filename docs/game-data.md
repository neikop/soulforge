# Game data and browser progress

This document owns planner-specific rules, persistent identifiers and source provenance. Code structure and UI
conventions belong in [DESIGN.md](../DESIGN.md); the development workflow belongs in
[CONTRIBUTING.md](../CONTRIBUTING.md).

## Data ownership

| Module                                       | Owns                                                                                       |
| -------------------------------------------- | ------------------------------------------------------------------------------------------ |
| `src/views/Soulforge/data.ts`                | Gear slots, stat pools, stat groups and Bracelet recommendations.                          |
| `src/views/Soulforge/types.ts`               | Soul Binding data shapes, tiers and tones.                                                 |
| `src/views/Soulforge/progress.ts`            | Soul Binding storage keys, parsing and legacy-key migrations.                              |
| `src/views/Soulforge/useProgress.ts`         | Soul Binding interaction state and browser persistence.                                    |
| `src/views/GenusInsight/data.ts`             | Board definitions, slot targets, priorities, tiers and completion keys.                    |
| `src/views/GenusInsight/progress.ts`         | Genus selection parsing and compatibility with archived PvE rolls.                         |
| `src/views/GenusInsight/useGenusProgress.ts` | Independent board progress, derived counts and browser persistence.                        |
| `src/views/Arcana/`                          | Gladiator Arcana card pools, hybrid targets, progress calculation and browser persistence. |
| `src/views/InteractiveMap/`                  | Map camera, clustering, layer filters, progress/import and server timer presentation.      |
| `src/services/map.ts`, `public/map/`         | Local map HTTP boundary, immutable snapshot and attribution/hash manifest.                 |

Keep definitions in these modules rather than copying pools, targets or counts into JSX or shared UI. The data modules
are authoritative for current values; this document records their contract and evidence, not a second target matrix.

## Soul Binding display contract

- Gear List uses one card per item, with two cards per row on desktop and one on narrow screens. Each card separates
  Attack and Defense; empty cards retain those columns and a minimum empty row of 24px.
- Progress uses Season 2 Heroic crafted targets of five for Greatsword and six for Guard, armor and accessories.
  Ludra bracelets track four rolls each. Belt and Amulet have no random rolls or progress bars.
- Armor, Greatsword and Guard show percentage lines and flat Attack at tier A.
  Greatsword and Guard omit active-skill recommendations.
  Earrings, Necklace and Rings group their flat attack stats into two rows. Tier A+ lists Might then Precision.
  Tier A lists Attack, Critical Hit and Accuracy in that order.
- Earring Move Speed % and Necklace Combat Speed % are tier S. Ring 1 and Ring 2 each include the recommended active
  skills Overhead Slam +1, Rending Blow +1 and Ruinous Blow +1 in the Active skills group at the bottom of each card.
  The hybrid recommendation pairs those skills with Might, Precision
  and Intelligence. Other checked options also count toward the target.
- Armor, Earrings and Necklace include Identify Weakness +1 as an optional fifth passive choice.
  Both Earrings, Necklace and both Rings group Intelligence under PvP using its existing storage key.
- Earrings, Necklace and Rings use a separate tier A row for flat stats. The four Defense rows list Evasion and Block,
  then Defense, HP and MP, then Natural HP
  Regen and Natural MP Regen, and finally Critical Hit Resist and Flight Power. The Regen labels use the original storage
  keys. Pills can wrap within their row on narrow screens.
- `Unique` marks an exclusive stat line using the warning color. Recommended Ring active-skill lines do not receive
  that label because active-skill upgrades can also appear on weapons.
- Belt and Amulet have empty Gear List pools. Each Ludra bracelet slot tracks its eight eligible deities in separate
  S+, S and A rows.
- Each stat appears once per item. Ring 1/2 and Earring 1/2 have separate selection keys and independent checkmarks.
- Active and passive skill pills use teal. The percentage beside a skill uses the base-chance rarity scale.
- Attack groups use a warm orange background accent and crosshair icon. Defense groups use blue and a shield.
  Within each group the stat pills keep their tier colors.
- PvP-tier stats appear in a separate group below both columns, with a crossed-swords icon, a tinted background and a
  leading border in the PvP theme color.
- Gear List orders the available attack lines by planner priority: Damage Boost, Combat Speed, Weapon Damage Boost,
  Double Chance, Perfect Chance, then Attack Increase.

## Genus Insight display contract

- Five boards have nine slot targets each, for 45 independent completion keys.
- Each board header places its owned count to the right of the board name and shows one progress segment per slot below.
- Slot-specific targets and alternatives come from `data.ts`; do not infer a shared stat pool from a slot number alone.
- Tier colors express the planner's priorities. Slot 4 is S+, Slots 1/5 are S, Slots 3/6/9 are A+, and HP and defense are A.
- PvE-only stats are omitted. Slot 7 includes Status Effect Resist on all five boards, with other options from each
  board's pool. Weapon Damage Tolerance appears on Fera.
- Status Effect Resist, Weapon Damage Tolerance, Multi-hit Resist, Perfect Resist and Double Resist use the PvP color.
- Select one owned stat per board/slot. Stat rows are borderless with a hover background.
  The selected stat has a persistent green background and checkmark, and the cell has a green border.
  Selecting another stat replaces it. Selecting it again clears the cell.
- Show the tier once beside the slot name in the row header. Target cards in the same table row have equal height.

## Arcana display contract

- Each Unique card tracks up to four eligible skill rolls at +1 through +4. Reducing a skill to zero frees its roll slot.
- Each card has an equipped-set selector. Sets with an unlocked bonus appear directly under Set bonuses. Other sets are
  available in a disclosure. Unlocked thresholds come from the current selections. A slot with No set contributes zero pieces.
- The equipped-set menu supports search by set name. Its width adjusts to the viewport to fit the card icons and short
  2-piece and 4-piece effects.
- Each card shows up to six main options, with target skills first and eligible alternatives ordered by tier. The footer
  chevron expands a bounded, scrollable list of the remaining skills.
- Skill totals are ordered by tier. The three core actives are S+, passives are S, secondary actives with a +2 target
  are A, and the remaining actives are B. Tiers express this hybrid build's priorities.
- Skill totals sum current rolls and targets across all cards. Card progress counts only levels matched on that card,
  capped at the target for each skill. Each card shows its count and one segment per target point. The page header sums
  matched points across the six cards.

## Browser progress

Legacy Genus selections with a single eligible stat resolve to that stat. A previously marked slot with several
choices keeps its completion count. Stored PvE-only rolls stay in storage until replaced and do not count toward the
current targets.

| Storage key                               | Value                                                                                             | Owner                                  |
| ----------------------------------------- | ------------------------------------------------------------------------------------------------- | -------------------------------------- |
| `aion2.gladiator.gear-owned.v1`           | Record of stat keys and boolean ownership values.                                                 | Soul Binding progress parser and hook. |
| `aion2.genus-insight.completed.v1`        | Board/slot keys map to an eligible stat name or a legacy completion flag.                         | Genus progress hook.                   |
| `aion2.gladiator.arcana-rolls.v1`         | Card IDs map to eligible skill IDs and their current levels. Empty rolls are omitted.             | Arcana progress parser and hook.       |
| `aion2.gladiator.arcana-equipped-sets.v1` | Card IDs map to equipped set IDs or null for No set. Missing entries use the preset.              | Arcana progress parser and hook.       |
| `aion2.senseos.completed-pet-types.v1`    | `{version:1, completed:[{name,at}]}`; legacy Console tracker format, normalized by pet type.      | Interactive Map.                       |
| `aion2.soulforge.map.v1`                  | Versioned map settings, highlighted pet types, characters with done IDs, custom pins and presets. | Interactive Map.                       |

Progress remains local to the browser origin. `localhost`, `127.0.0.1`, different ports and deployment domains do not
share localStorage. To transfer progress manually, export the values of the relevant keys from the old origin, set
the same keys at the destination origin and reload. Do not commit personal progress to the repository.

Malformed or unavailable storage must leave a usable checklist. Saving failures show the shared warning toast and
keep interaction available for the current session. Derive visible counts from recognized data keys rather than every
entry found in storage.

### Existing Soul Binding migrations

The retired `aion2.gladiator.active-tab.v1` preference is ignored. Existing item selections stay in `gear-owned.v1`.

The parser preserves progress while applying these corrections:

- `earrings|...` becomes `earring-1|...`; `rings|...` becomes `ring-1|...`. The second item remains independent.
- `Attack increase` and `Defense increase` become `Attack Increase` and `Defense Increase` within keys.
- Helmet, Legs and Cloak keys ending in `Endurance` become `Endurance %`.
- Explicit values at the corrected key take precedence over a legacy key, including an explicit `false` value.
- Pauldrons, Chest, Gloves and Shoes display Restoration % and keep their original `Regeneration %` storage keys.
- Natural HP/MP Regen labels were expanded to Regeneration without changing their stored keys. Hidden flat-stat
  progress remains available if those lines are displayed again.

`pnpm test:matrix` covers the existing Soul Binding parser and migration behavior. A UI-only change must not rename
keys, merge the two paired items or reset stored progress. Add a deliberate migration and regression coverage when a
stored identifier actually needs to change.

## Sources and limitations

### Interactive Map

The `/interactive-map` renderer is an independent React implementation. It uses local assets rather than embedding or
running SenseOS application code. The snapshot dated **2026-11-01** contains 8,806 places and 428 pet rows:

| Zone                   | Places |                     Pet rows | Background                        |
| ---------------------- | -----: | ---------------------------: | --------------------------------- |
| Verteron               |  4,131 | 217 (109 distinct pet types) | Image + 256 high-resolution tiles |
| Altgard                |  4,032 |                          182 | Image + 256 high-resolution tiles |
| Chaotic Lower Reshanta |    623 |                           29 | Image + 256 high-resolution tiles |
| Poeta                  |      7 |                            0 | Regional outlines only            |
| Ishalgen               |     13 |                            0 | Regional outlines only            |

The default **World map** is a presentation of the three imaged zones, not an additional source snapshot. Chaotic
Abyss (the Lower Reshanta snapshot) sits above Verteron on the left and Altgard on the right. Their centers form an
equilateral triangle, and the three backgrounds have equal display sizes. This is an app layout, not a claim about
in-game geography. The five individual zone views remain available.

World composition transforms marker coordinates, spawn points, region outlines and labels together. Original marker
IDs and pet-type keys stay unchanged, so completion and highlights apply in both views. Area indices are remapped into
the combined area list. Pins are projected for display and converted back into original zone coordinates before saving;
no storage keys or existing records are migrated. Empty space between maps cannot receive a pin.

Pet completion uses `row.f.p.n`, normalized with NFKC, trimmed/collapsed whitespace and case folding. Monster names and
spawn IDs do not split a pet type: completing Sylphen completes all its named variants across zones. **Highlight** uses
the same normalized pet-type key in the optional `highlightedPets` map preference. Existing v1 settings/backups without
this field default to no highlights; no stored keys or completion records are migrated. Highlighted pets and their spawn
points stay visible in the current zone after closing the popup, selecting another place, changing layers or hiding
completed pets. Turning Highlight off restores normal filtering. Highlights are shared across characters and included
in map backups.

Markers keep one centered border in all four states: idle (neutral), active (primary), done (success), highlight
(warning), with priority **Highlight → Done → Active → Idle**. Check/star badges distinguish done/highlight beyond color.
Clusters keep different border states separate. **Hide pets done** removes completed pet-only groups except the current
selection and highlights. Ordinary place completion uses stable row IDs per character and the separate **Hide done**
setting. Custom pins and saved layer presets are local to the origin.

Popup selection is transient React state, independent of URL parameters. Loading or reloading the page starts with no
selection, including when an old URL contains `pin`. Only zone and layer filters read and update URL parameters.
The popup's spawn-point count comes from the selected row's `f.pts` array, matching that marker's spawn points.

Completed pet rows show the type's portrait and genus, with an icon action to mark it incomplete. The boot snapshot's
`pets` catalog is derived from all zone rows during sync, so portraits remain available after switching zones. Imported
types absent from the snapshot keep their name and completion record with a generic completed icon.

Export produces `{format:"soulforge-map", version:1, preferences, petProgress}`. Import validates the whole backup before
applying it, replaces map preferences and merges completed pet types. Legacy `{version:1,completed:[{name,at}]}` JSON is
also accepted, without replacing map settings. Invalid pet storage is preserved and pet toggles are blocked until a
valid backup is imported. Save failures keep current-session state and show a warning. No SenseOS-origin storage is
read automatically. Export on the old tracker and import on Soulforge to transfer progress.

`public/map/source.json` records exact source URLs, snapshot counts, SHA-256 hashes and rights. Source data credits
[SenseOS](https://senseos.gg/wiki/aion-2/interactive-map/),
[Yihao Liu / aion2-interactive-map](https://github.com/aion2-interactive-map/aion2-interactive-map) and
[jonboy648 / aion2-companion](https://github.com/jonboy648/aion2-companion), under
[CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). Preserve attribution and the noncommercial restriction.
Boss/pet spawn data credits [SkeeveAN](https://github.com/SkeeveAN/Aion-DPS-Meter). Map art belongs to NC; sharp tiles,
portraits and community drop rates are sourced through [MetaBot.GG](https://metabot.gg/en/aion-2/monsters). No independent
artwork license grant was verified. Upstream application source has a separate GPL-3.0 license; it is not distributed
here. The snapshot changes formatting/hosting and adds Soulforge's own rendering and progress behavior.

Schedules use the snapshot's IANA server timezones (Asia defaults to Asia/Tokyo) and are advisory community data, as are
drop percentages. They were not verified against a specific current client build. Poeta/Ishalgen image gaps are shown
explicitly; the renderer does not fabricate missing maps. Coordinates, names and drops can drift with game updates.

To update data and restore missing images, run `node scripts/sync-map-data.mjs`. Images are cached; add `--refresh` to
redownload all images too. Review resulting counts, attribution and source changes, then run `pnpm test:map` and the standard gate.
The sync tool validates safe local paths and WebP signatures, limits concurrency, retries and caches existing files.

The entries below preserve the evidence recorded during earlier data work. This documentation reorganization does not
revalidate those sources or establish that every pool matches the latest game patch.

### Original snapshot

Soul Binding was migrated from `AION2_Gladiator_Soul_Binding_BIS_Matrix.html`, finalized on 2026-10-31. The original
authoring artifact was under `Documents/Codex/2026-10-30/k/outputs/`; it is not loaded by the app and is not a required
checkout dependency. Data was extracted into TypeScript during migration.

### Soul Binding pool review

Gear List headers use representative AION 2 item icons from the equipment table in
[Aion2Data's Gladiator PvE build](https://aion2data.com/guides/gladiator/pve), saved under `public/gear/` on 2026-11-28.

Pool data was reviewed on 2026-10-31 using [Aion2.gg Soul Binding](https://aion2.gg/tools/soul-imprint) and its slot Range
tables, which identified EU/NA client 2.0.9.0 and an extraction date of 2026-10-28.

- The Gladiator Gear List places Might before Precision directly below offensive percentage priorities on Greatsword, Guard, Earrings, Necklace and Rings. The Asian [stat-line table](https://aion2maps.com/guides/stat-lines/) gives 4.8% and 5.6% per line on weapons and Guard, respectively, and 1.6% each on those accessories.
- Seven armor slots each had seven percentage lines; Weapons/Guard had five; Necklace/Earrings had one;
  Ring/Bracelet had none. Belt/Amulet stayed blank according to the chosen presentation.
- Accessory references: [Earrings](https://aion2.gg/tools/soul-imprint/earring),
  [Necklace](https://aion2.gg/tools/soul-imprint/necklace) and [Ring](https://aion2.gg/tools/soul-imprint/ring).
  Earrings/Necklace each had 16 numerical lines, including one percentage line; Ring had 15 flat lines. These tables
  did not list active-skill upgrades.
- Intelligence, Critical Hit Resist and Evasion remain flat accessory stats in the planner.

Ring skill upgrades were supported by the [LUM.GG Soul Binding guide](https://lum.gg/aion-2/guides/soul-binding-guide)
and the Gladiator +1 pool on [Abyssal Ring](https://aion2data.com/items/310330095-abyssal-ring). The three recommended
skills follow the [Gladiator guide](https://aion2-meta.com/guides/gladiator/); they are not the complete Ring skill pool.

The 2026-11-28 review selected four core passives for both earrings, the necklace and seven armor slots including cloak.
The earlier Greatsword and Guard recommendations highlighted Overhead Slam +1 for reaching skill level 16 or 20, following the
[Gladiator PvE build](https://aion2data.com/guides/gladiator/pve). The KR reference pools for
[Greatsword](https://gamewith.ai/aion2/en/soul-engrave-simulator/greatsword) and
[Guard](https://gamewith.ai/aion2/en/soul-engrave-simulator/guard) list a 1.666% base chance for Overhead Slam.
The four +1 passives are ordered by observed
PvE gear usage in the guide's Korean Gladiator sample. The
[Abyssal Earrings](https://aion2.app/db/items/310230095) and [Abyssal Necklace](https://aion2.app/db/items/310130093)
list all four among ten equally weighted passives. The planner's 20% base skill pool gives 2% per named passive before
existing lines are excluded. This is a base chance estimate for the reference pool; individual live-item odds can differ.

On 2026-12-17, the Season 2 review used MetaBot's Global client build 0.0.4387.0 for
[Greatsword](https://metabot.gg/en/aion-2/items/splendent-noble-dragon-lord-greatsword),
[Guard](https://metabot.gg/en/aion-2/items/ancient-spirit-guard),
[armor](https://metabot.gg/en/aion-2/items/ancient-spirit-breastplate),
[Earrings](https://metabot.gg/en/aion-2/items/ancient-spirit-earrings),
[Necklace](https://metabot.gg/en/aion-2/items/ancient-spirit-necklace) and
[crafted Ring](https://metabot.gg/en/aion-2/items/splendent-noble-dragon-lord-ring).
The percentage pools matched across the reviewed dungeon and crafted tiers, with Restoration as the Global label.
The crafted targets use the Lv.118 Horned and Lv.126 Splendent Noble Dragon Lord sets, including the
[crafted Guard](https://metabot.gg/en/aion-2/items/splendent-noble-dragon-lord-guard),
[Breastplate](https://metabot.gg/en/aion-2/items/horned-dragon-lord-breastplate) and
[Necklace](https://metabot.gg/en/aion-2/items/splendent-noble-dragon-lord-necklace).
[Fighting Spirit Belt](https://metabot.gg/en/aion-2/items/fighting-spirit-belt) and
[Fierce Battle Amulet](https://metabot.gg/en/aion-2/items/fierce-battle-amulet) list zero random stats.

The planner applies its 80% stat and 20% skill split to the listed pool weights
to estimate Attack at 5.6% on Greatsword and Guard and 3.2% on armor, and Identify Weakness +1 at 2% per eligible line.
These estimates have not been verified in the live Sync panel. Intelligence increases Status Effect Chance
according to the [Global stat table](https://metabot.gg/en/aion-2/stats). Its PvP grouping is a build preference.

### Tier interpretation

The Gear List shows base chances per eligible line from
[Aion 2 Maps, Asian release](https://aion2maps.com/guides/stat-lines/), reviewed 2026-11-28. These percentages describe
effect selection before excluding existing lines. The in-game Sync panel gives the item-specific odds. Ring skills share
a 20% pool; individual chances are omitted without a matching per-skill breakdown. Ludra’s Bracelet grants four distinct rolls from eight equally weighted deities (7–15 each). The displayed 12.5% is the base chance per line. A full binding includes a given deity 50% of the time. See [Ludra’s Bracelet](https://aion2data.com/items/310420003-ludras-bracelet), reviewed 2026-11-28.
Client build and parity with the current KR and Taiwan releases are unverified.

The planner colors individual base chances by rarity. Gold covers up to 1%, purple up to 2%, cyan up to 4%, and neutral
gray covers higher chances. These display bands are independent of the stat's DPS priority.

S+/S/A+/A grouping is a planner preference rather than a tier certified by the sources. PVP grouping includes Status
Effect Chance/Resist, Endurance Penetration, Perfect Resist, Double Resist, Multi-hit Resist and Weapon Damage Tolerance;
the grouping does not prove that every listed mechanic is PVP-only.

Critical Damage Tolerance remains in the exclusive S+ group under the selected display convention. The recorded
[Kanon testing guide](https://aion2simple.wiki/articles/damage-tolerance-endurance-and-combat-speed/) reported that
bosses lack Critical Hit, Weapon Damage Boost and Multi-hit. Endurance Penetration, Perfect Resist and Double Resist
did not have enough evidence in that review to prioritize for bosses. Other matrix ratings and Bracelet recommendations
were retained from the earlier snapshot during that pool review.

### Genus Insight reference

Each recommended stat has its own row within the board/slot card. The range is the roll value at Heroic grade.
Ranges were checked on 2026-11-28 against [Aion2Data's Global pet tables](https://aion2data.com/guides/pets)
for Steam build 26581260 (2026-11-11). Accuracy Bonus is the named accuracy roll. The Special board lists Double Chance
at slot 4 with a Heroic range of 1.5–3%. Asia board positions and ranges have not been verified against this build.

The initial within-slot rankings followed the user-supplied SpidMMO _Genus Insight Board Guide_, reviewed 2026-11-28.
On 2026-12-17, the planner removed PvE-only recommendations and selected the displayed Slot 7 alternatives from
[Aion2Data's Slot 4 and Slot 7 tables](https://aion2data.com/guides/pets). The added Slot 7 rolls use the published
Heroic range of 1.5–3%. The displayed order is a planner preference.

Slot priorities are based on [Kanon's Global Genus stat priorities](https://aion2simple.wiki/articles/global-genus-stat-priorities/).
Asia pool parity has not been verified. Verify the applicable in-game pool when changing board/slot mappings.

### Arcana reference

The six positions, card pools, maximum skill rolls and set names were reviewed on 2026-12-17 against MetaBot's
[Arcana database](https://metabot.gg/en/aion-2/arcana) and item pages for
[Chalice](https://metabot.gg/en/aion-2/items/chalice-of-indomitability),
[Parchment](https://metabot.gg/en/aion-2/items/parchment-of-indomitability),
[Compass](https://metabot.gg/en/aion-2/items/compass-of-punishment),
[Bell](https://metabot.gg/en/aion-2/items/bell-of-punishment),
[Mirror](https://metabot.gg/en/aion-2/items/mirror-of-punishment) and
[Scales](https://metabot.gg/en/aion-2/items/scales-of-punishment). The pages identify the December 16 Global client,
build 0.0.4387.0. The tracker checks eligibility and individual limits. Simultaneous roll values and regional parity
remain unverified in-game.

The five sets' 2-piece and 4-piece effects were checked against the [Global Arcana set list](https://metabot.gg/en/aion-2/arcana#sets)
on 2026-12-17. The [Global Transmute catalog](https://metabot.gg/en/aion-2/arcana#transmute) lists Scales for Punishment,
Indomitability and Protection. The other five positions list cards from all five sets.
The 28 option icons in `public/arcana/` are the corresponding card artwork indexed by MetaBot. Game art belongs to NC.

The four Punishment and two Indomitability targets follow the selected Gladiator hybrid build, with Attack Preparation
+1 as the default flexible target on Scales. The baseline retains the original Parchment and Compass allocations
because specialization swaps depend on the rest of the character's skill levels.

### Updating evidence

For a new data change, record the changed rule, source URL, region/client version when available, review date and any
remaining uncertainty here. Keep source facts, player priorities and display preferences distinguishable. Do not turn
an unverified community claim into a confirmed mechanic through a wording or UI change.
