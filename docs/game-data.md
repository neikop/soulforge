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
| `src/views/Soulforge/useProgress.ts`         | Soul Binding interaction state and storage subscription.                                   |
| `src/views/GenusInsight/data.ts`             | Board definitions, slot targets, priorities, tiers and completion keys.                    |
| `src/views/GenusInsight/progress.ts`         | Genus selection parsing and compatibility with archived PvE rolls.                         |
| `src/views/GenusInsight/useGenusProgress.ts` | Board interactions, derived progress and storage subscription.                             |
| `src/views/Arcana/`                          | Gladiator Arcana card pools, hybrid targets, progress calculation and browser persistence. |
| `src/views/Presets/catalog.ts`               | English skill names, icons, effects and recommended specializations.                       |
| `src/views/Presets/data.ts`                  | Class grids, tiers, chains, rotations and Stigma loadouts.                                 |
| `src/views/Presets/planner.ts`               | Preset lookup, skill targets, recommended picks, macro usage and Stigma plans.             |
| `src/views/Presets/progress.ts`              | Saved key validation and specialization overrides.                                         |
| `src/views/Presets/usePresetProgress.ts`     | Subscription and specialization interactions.                                              |

The shared browser boundary lives in `src/storage/progressStore.ts` and `src/hooks/useStoredProgress.ts`. It handles storage
access, subscriptions and warnings. Feature hooks own the changes requested by users.

Keep definitions in these modules rather than copying pools, targets or counts into JSX or shared UI. The data modules
are authoritative for current values; this document records their contract and evidence, not a second target matrix.

## Soul Binding display contract

- Gear List uses one card per item, with two cards per row on desktop and one on narrow screens. Each card separates
  Attack and Defense into columns that stack on narrow screens. Attack uses the full width if Defense has no options.
  Empty cards retain both columns and a minimum empty row of 24px.
- The page header sums per-item counts capped at each item's target. Extra selections stay checked.
  Each item shows the full count against its target (for example, 7/6) with a full bar and no extra warning.
- The planner targets six rolls for Greatsword, Guard, armor and non-bracelet accessories with random rolls.
  The Greatsword target is a planner preference.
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
  Segments follow slots 1 through 9 from left to right. Each uses its slot's tier color even when the selected
  stat is a PvP option. Pending slots have a muted outline and completed slots have a solid fill.
- Slot-specific targets and alternatives come from `data.ts`; do not infer a shared stat pool from a slot number alone.
- Tier colors express the planner's priorities. Slot 4 is S+, Slots 1/5 are S, Slots 3/6/9 are A+, and HP and defense are A.
- PvE-only stats are omitted. Slot 7 includes Status Effect Resist on all five boards, with other options from each
  board's pool. Weapon Damage Tolerance appears on Fera. Cogni and Special use the PvP color for Critical Damage
  Tolerance based on the [Kanon testing reference](#tier-interpretation).
- Status Effect Resist, Weapon Damage Tolerance, Multi-hit Resist, Perfect Resist and Double Resist use the PvP color.
- Select one owned stat per board/slot. Stat rows are borderless with a hover background.
  The selected stat has a persistent green background and checkmark, and the cell has a green border.
  Selecting another stat replaces it. Selecting it again clears the cell.
- Show the tier once beside the slot name in the row header. Target cards in the same table row have equal height.

## Arcana display contract

- Each Unique card tracks up to four eligible skill rolls at +1 through +4. Reducing a skill to zero frees its roll slot.
- Each card has an equipped-set selector. Sets with an unlocked bonus appear directly under Set bonuses. Other sets are
  available in a disclosure. Unlocked thresholds come from the current selections. A slot with No set contributes zero pieces.
- Type in the equipped-set field to search by set name. The menu fits the viewport and shows card icons with short
  2-piece and 4-piece effects.
- Each card shows up to six main options, with target skills first and eligible alternatives ordered by tier.
  The footer shows how many extra skills are selected and expands a scrollable list of the remaining skills.
- Skill totals are ordered by tier. The three core actives are S+, passives are S, secondary actives with a +2 target
  are A, and the remaining actives are B. Tiers express this hybrid build's priorities.
- Skill totals show all rolled levels. The header sums the smaller of the current and target levels for each skill
  across all six cards. Excess levels and skills with no target give no extra progress.
- The Plan column suggests where to roll each skill. Exact matches count first. Remaining useful levels count on
  the card that rolled them, in card and skill pool order. If that card is full, another card with room gets priority
  for the same skill. Any remaining credit goes to the card whose planned skill it covers, passing along earlier
  shared credit if needed. Cards show how many points came from other cards. Their counts sum to the header value.

## Presets

`/presets` accepts `class`, `mode` and `tab` in the URL. Missing or invalid parameters default independently to Cleric,
Solo Nightmare and Setup. PvP Farm retains the `outer` route parameter and progress keys.
`SKILL_GRIDS` fixes each class's 12 Active, 10 Passive and 13 Stigma positions across activities.
The six equipped Stigmas determine slot numbers independently of their grid positions.
For Nightmare and Conquest, start all six equipped Stigmas at Lv5 in slot order. Each preset's `stigmaOrder`
then recommends skill and level pairs for a Lv45 alt. Each equipped Stigma shows its final target beside its slot number.
The Stigma grid shows all four effects at Lv5, 10, 15 and 20 from Questlog. Stars flag key PvE effects
only on the six equipped Stigmas in the selected preset, independent of the upgrade sequence.

All three activities display Lv8, 12, 16 and 20. Nightmare and Conquest aim for Lv16 on S+ and S skills,
and Lv12 on A skills, including both Stagger attacks. Only Defiance stops at Lv8 with option 3 on both classes.
Skip keeps a skill in the grid without a target or
default picks. It can still trigger in a chain. The Lv20 star on S+ skills marks a later target and does
not change Lv16 defaults. PvP Farm uses the same grid with all targets at Lv20 and three active picks.
Farm-specific picks prioritize PvE area attacks. All six equipped Stigmas are shown at Lv20.

## Browser progress

Legacy Genus selections with a single eligible stat resolve to that stat. A previously marked slot with several
choices keeps its completion count. Stored PvE-only rolls stay in storage until replaced and do not count toward the
current targets.

| Storage key                               | Value                                                                                 | Owner                                  |
| ----------------------------------------- | ------------------------------------------------------------------------------------- | -------------------------------------- |
| `aion2.gladiator.gear-owned.v1`           | Record of stat keys and boolean ownership values.                                     | Soul Binding progress parser and hook. |
| `aion2.genus-insight.completed.v1`        | Board/slot keys map to an eligible stat name or a legacy completion flag.             | Genus progress hook.                   |
| `aion2.gladiator.arcana-rolls.v1`         | Card IDs map to eligible skill IDs and their current levels. Empty rolls are omitted. | Arcana progress parser and hook.       |
| `aion2.gladiator.arcana-equipped-sets.v1` | Card IDs map to equipped set IDs or null for No set. Missing entries use the preset.  | Arcana progress parser and hook.       |

The Presets key `aion2.presets.v1` stores integer overrides. Retired budget and mission counter entries are
ignored on read and dropped on the next edit. Other progress keys stay unchanged.
Existing points, base and bonus values remain readable to preserve prior saves when the player changes a
specialization. The calculator has been removed. Each active skill can override its recommended picks in all
three modes. `<class>.<mode>.<skillId>.spec.<option>` stores 0 for off or 1 for on. Missing options follow the
target level. Toggling back to the recommendation removes the override. Explicit edits remain in effect for skipped
skills. Unknown keys and out-of-range values are ignored.

Progress remains local to the browser origin. `localhost`, `127.0.0.1`, different ports and deployment domains do not
share localStorage. To transfer progress manually, export the values of the relevant keys from the old origin, set
the same keys at the destination origin and reload. Do not commit personal progress to the repository.

Reading or migrating progress never writes it back until a user edits that checklist. Tabs on the same
origin refresh from storage events. Each edit reads the latest available value first. Concurrent writes can still conflict.

Malformed or unavailable storage must leave a usable checklist. Saving failures show the shared warning toast and
keep unsaved changes across routes until reload or tab close. A subsequent edit retries a save only when the
stored value still matches the last successful read. Derive visible counts from recognized data keys rather than every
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

### Presets reference

Reviewed for AION 2 Global Season 2 on 2026-12-23. The [December 16 update](https://aion2.plaync.com/en-us/board/update/view?articleId=6b224500b91033e0fd9468f2)
and [December 23 update](https://aion2.plaync.com/en-us/board/update/view?articleId=6b2b7f80792f576aeb6565a1)
take precedence over older skill text. Presets use six slots and apply the removal of the Heal Boost penalty on
Tempest’s Call.

English names and effects use the [Questlog Global skill builder](https://questlog.gg/aion-2/en/skill-builder)
and Shugo’s [Cleric](https://shugo.gg/skills/cleric) and [Chanter](https://shugo.gg/skills/chanter) pages.
The 67 distinct skill icons, two class emblems and two portraits in `public/skills/` are NC game artwork from
Questlog’s CDN. Some skills share an icon. Defiance is shared across both classes.

Grid positions follow the AION2 Codex [Cleric](https://aion2codex.com/skills?class=cleric) and
[Chanter](https://aion2codex.com/skills?class=chanter) directories. Active and Passive order also follows Shugo’s
learn levels. [RaidRelay’s Chanter screenshot](https://raidrelay.com/aion-2-chanter-guide) shows the older Stigma
grid. [GuideMMO](https://guidemmo.com/guide-aede-aion-2-en/) describes Tempest’s Call replacing Sprint Mantra,
so the planner keeps its fourth position. These sources do not confirm every position on a live Global S2 client.

### Conquest setup evidence

Reviewed on 2026-12-24. The Questlog Asia sample covers 75 public final-boss kills on Dec 17–23 UTC.
Use weekly DPS rankings with the first CP bracket for Cleric and Chanter at each Normal encounter.
For each class and boss, take the eight lowest-CP ranked entries and entries after Dec 23 at 12:00 UTC.
Deduplicate fights by report and fight index. Include Lv45 party members of either class at 70–120k CP with
recorded damage and no capture gaps. Keep each character's latest eligible kill by character ID.
The resulting 94 characters came from 51 fights. Only two Clerics and three Chanters were at 70–80k CP.
Ranked kills favor successful groups, and the week includes the previous patch.

| Questlog encounter                                                                                                      | Kills reviewed | Clerics retained | Chanters retained |
| ----------------------------------------------------------------------------------------------------------------------- | -------------: | ---------------: | ----------------: |
| [Urugugu Canyon](https://questlog.gg/aion-2/en/combat-logs/rankings/600012/2300218?region=as&period=week&bracket=1)     |             17 |               13 |                25 |
| [Vakron Sky Island](https://questlog.gg/aion-2/en/combat-logs/rankings/600072/2300812?region=as&period=week&bracket=1)  |             19 |               18 |                20 |
| [Fire Temple](https://questlog.gg/aion-2/en/combat-logs/rankings/600022/2300371?region=as&period=week&bracket=1)        |             20 |                8 |                 7 |
| [Ferocious Horn Den](https://questlog.gg/aion-2/en/combat-logs/rankings/600092/2300910?region=as&period=week&bracket=1) |             19 |                1 |                 2 |

The analysis averages each character's share of total damage from the selected skill and its follow-up, including
zeroes. Judgment Thunder and Divine Punishment averaged 22.6% across 40 Clerics. Incandescent Blow and
Bursting Blow averaged 39.8% across 54 Chanters. Logs show actions and hits but cannot identify a macro or its delay.

The sample counts individual Stigmas in the uploader's own class-matched loadout, when present.
Only [9 Clerics](https://questlog.gg/aion-2/en/combat-logs/reports/01a29a21-7b67-7006-be86-dfdb951f19dc/3)
and [11 Chanters](https://questlog.gg/aion-2/en/combat-logs/reports/01a2a30c-67d8-723a-8c92-98d2d02894ad/4)
provided usable loadouts. The links show one example each. Only two Cleric and one Chanter loadouts listed six
Stigmas. The recommended six combine the most frequent individual entries. Summon Resurrection appeared in
7/9 and Absolution in 1/9. Focused Defense appeared in 6/11 and Healing Touch in 2/11. All 11 Chanter uploaders
had a Cleric in their party.

For the 210k+ comparison, use the same encounters and dates without the CP bracket. Take the first 12 weekly
DPS entries per class and boss plus entries after Dec 23 at 12:00 UTC. Of 108 unique fights, 57 had an eligible
Lv45 uploader at 210k+ with a matching loadout, damage and no capture gaps. Keep the latest eligible fight per
character. Of 23 Clerics and 16 Chanters, 13 and 4 respectively listed six Stigmas. The rest listed five.
Each recommended set appeared once in this sample on Dec 23, on a
[293,893 CP Cleric](https://questlog.gg/aion-2/en/combat-logs/reports/01a2a3f8-2a7d-7568-a4a8-d9c5f5042ba7/3)
and a [278,484 CP Chanter](https://questlog.gg/aion-2/en/combat-logs/reports/01a2a399-74ee-7388-8781-05f1fa0ddb28/2).
Loadouts describe equipped skills. A player may leave a skill unused during the fight.

### PvE skill targets

The Lv12 and Lv16 targets are recommendations for alts. For the 210k+ uploaders above, the following
counts use recorded skill levels of at least 16, including bonuses. Nightmare borrows the damage priorities.
Conquest adds party healing. The two Stagger attacks use the requested Lv12 with options 2 and 4, even
when short kills do not reach Stagger.

| Class   | Active core in both modes                                                         | Additional Conquest core                            |
| ------- | --------------------------------------------------------------------------------- | --------------------------------------------------- |
| Cleric  | Condemnation 23/23, Bolt 23/23, Judgment Thunder 21/23, Divine Aura 20/23         | Radiant Recovery 20/23, Light of Regeneration 20/23 |
| Chanter | Dark Crush 16/16, Onslaught 16/16, Spinning Strike 16/16, Incandescent Blow 15/16 | Recuperation 11/16                                  |

S+ marks core skills that reached Lv20 or higher on more than half of the high-CP sample. Cleric counts
were Bolt 16/23, Condemnation 14/23, Divine Aura 13/23, Empyrean Lord's Grace 19/23 and Earth's Grace 17/23.
Chanter counts were Dark Crush 16/16, Spinning Strike 15/16, Onslaught 13/16, Incandescent Blow 11/16,
Attack Preparation 15/16 and Wind's Promise 15/16. Tiers and PvE emphasis are planner recommendations.

### Season 2 skill chains

All three modes repeat A → B with the basic attack held separately. Read each column from the bottom up.
The first skill represents the column. A third column appears only when supplied by the class chain.
The selected rotations have no in-game benchmark.

- [Loyd Cleric](https://loyd.gg/en/guides/cleric) gives a provisional Season 2 order in the written hotbar
  instructions. A checks Condemnation, Debilitating Mark, Chain of Torment and Judgment Thunder. B calls
  Prayer of Amplification starts B, then Earth Punishment and Divine Aura. Keep Light of Regeneration and charged Bolt manual.
  Keep healing and charged Bolt manual. The suggested 10 ms delay is a planner choice.
  Follow the written order where the diagram differs.
- [GuideMMO Chanter](https://guidemmo.com/guide-aede-aion-2-en/) uses Dark Crush, Spinning Strike,
  Impactful Crush and Incandescent Blow in A, with Power of the Storm, Tempest’s Call, Wave Blow and Heat Wave Blow in B and 10 ms
  between the two entries.
  [Loyd Chanter](https://loyd.gg/en/guides/chanter) describes a different macro. Follow its written advice
  to use Marchutan’s Wrath manually for a fresh Dark Crush window, despite its placement in the diagram.

Trigger Lightning Strike Scattershot and Gust Rampage manually on Stagger. Keep defensive skills, dashes,
healing, charged attacks, long-lived toggles and defensive buffs outside the loop. The sources describe class rotations without separate tests for each mode.

Wave Blow stays at base by preference. Its Questlog tooltip includes a 7% trigger against targets with
Incapacitated Immunity. Damage was recorded for 15/54 alt and 2/16 higher-CP Chanters, including
[this Normal kill](https://questlog.gg/aion-2/en/combat-logs/reports/01a28d31-1f72-730a-a1d6-4a5dcca5496b/0).
Heat Wave Blow hit for 14/54 and 2/16 respectively. Heat Wave Blow targets Lv12
with options 3 and 4, matching the level of Rushing Smash.
PvP Farm uses their normalized Lv20 picks. Tremor Crush hit for 29/54
alts and stays manual after Dodge. These counts use damage events to avoid counting trigger checks.

The passives marked Skip rarely reached Lv12 in the higher-CP sample. Heal Block reached it on 1/23 Clerics,
Empyrean Lords' Benediction on 3/23 and Crossguard on 3/16 Chanters. These levels do not measure proc rates.

### Nightmare and PvP Farm

Questlog's combat log catalog had no separate Nightmare encounter. `NIGHTMARE_BUILDS` uses the four slotted
Stigmas in each public Global build that names Nightmare alongside other boss content. These are player
recommendations, with no verified solo clears or CP distribution. Each class had one distinct setup.

- [Cleric, Oct 19](https://questlog.gg/aion-2/en/skill-builder/PI6FXK7Viayf?build-id=20123) lists Earth Punishment,
  Light of Protection, Prayer of Amplification and Noble Aura. Add Power Burst for Stagger and Voice of Doom for damage over time.
- [Chanter, Dec 12](https://questlog.gg/aion-2/en/skill-builder/r5sf3beruvz1?build-id=41071) lists Undefeated Mantra,
  Power of the Storm, Guardian Blessing and Fracturing Blow. Add Tempest’s Call for burst and Marchutan’s Wrath
  to open Dark Crush.

The two additions, healing swaps, upgrade targets and PvP Farm changes for clustered packs are planner choices.

### Additional preset sources

The weekly [Cleric](https://questlog.gg/aion-2/en/combat-logs/classes/cleric?region=as&period=week&bracket=1)
and [Chanter](https://questlog.gg/aion-2/en/combat-logs/classes/chanter?region=as&period=week&bracket=1)
class summaries for Asia and Global below 145k CP cross-check learned skills across mixed activities.
These rates do not establish a specific six-slot combination. [RaidRelay](https://raidrelay.com/aion-2-cleric-guide)
compared Condemnation chain order in Season 1. Its results do not validate the current rotations.
The six builds, upgrade order and skill tiers are recommendations for Lv45 alts.
Lv20 normalization is a player-supplied assumption. These configurations have no in-game benchmark.

### Updating evidence

For a new data change, record the changed rule, source URL, region/client version when available, review date and any
remaining uncertainty here. Keep source facts, player priorities and display preferences distinguishable. Do not turn
an unverified community claim into a confirmed mechanic through a wording or UI change.
