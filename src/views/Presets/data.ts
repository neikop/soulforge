import type { ActiveId, PassiveId, StigmaId } from './catalog.ts'

export const JOBS = { cleric: 'Cleric', chanter: 'Chanter' }
export const MODES = { nightmare: 'Solo Nightmare', outer: 'Outer Abyss', conquest: 'PvE Conquest' }
export type Job = keyof typeof JOBS
export type Mode = keyof typeof MODES
type Six<T> = [T, T, T, T, T, T]
export type Preset = {
  active: ActiveId[]
  columns: [(ActiveId | StigmaId)[], (ActiveId | StigmaId)[]]
  focus: string
  job: Job
  loop: string
  mode: Mode
  opener: string
  passive: PassiveId[]
  recovery: string
  stigmaOrder: [skill: StigmaId, level: 10 | 15 | 20][]
  stigmas: Six<StigmaId>
  swap: string
}
export const BREAKPOINTS = [8, 12, 16, 20]
export const PASSIVE_TARGETS = [10, 10, 10, 8, 8, 8, 5, 5, 1, 1]
export const ACTIVE_BASES = [10, 10, 10, 8, 8, 8, 8, 8, 5, 5, 5, 1]
export const BASE_COSTS = [0, 0, 1, 2, 3, 5, 7, 9, 13, 17, 21]

export const PRESETS: readonly Preset[] = [
  {
    job: 'cleric',
    mode: 'outer',
    focus: 'Clustered packs',
    active: [
      'condemnation',
      'earthsRetribution',
      'chainOfTorment',
      'debilitatingMark',
      'divineAura',
      'bolt',
      'judgmentThunder',
      'radiantRecovery',
      'healingLight',
      'lightOfRegeneration',
      'clericDefiance',
      'lightningStrikeScattershot',
    ],
    passive: [
      'empyreanLordsGrace',
      'earthsGrace',
      'radiantBenediction',
      'healingEnhancement',
      'warmBenediction',
      'prayerOfConcentration',
      'immortalVeil',
      'empyreanLordsBenediction',
      'clericSurvivalWillpower',
      'healBlock',
    ],
    stigmaOrder: [],
    stigmas: ['earthPunishment', 'prayerOfAmplification', 'lightOfProtection', 'nobleAura', 'salvation', 'voiceOfDoom'],
    columns: [
      ['condemnation', 'debilitatingMark', 'chainOfTorment', 'judgmentThunder'],
      ['prayerOfAmplification', 'divineAura', 'earthPunishment', 'voiceOfDoom'],
    ],
    opener:
      'Toggle Light of Protection and summon Noble Aura. Open with Prayer of Amplification once mobs gather. Drop Divine Aura where the party will stay.',
    loop: 'Use Bolt only on durable packs. If MP drops, remove Voice of Doom from column B and save it for elites.',
    recovery:
      'Use Radiant Recovery to cleanse. Break control with Defiance, then Salvation if available. At Lv20 Salvation can also trigger on Impact. Retreat to the party.',
    swap: 'Replace Light with Yustiel’s Power when Mantra wins. For damage, take Power Burst instead.',
  },
  {
    job: 'cleric',
    mode: 'nightmare',
    focus: 'Single target',
    active: [
      'condemnation',
      'bolt',
      'earthsRetribution',
      'chainOfTorment',
      'divineAura',
      'debilitatingMark',
      'judgmentThunder',
      'radiantRecovery',
      'lightningStrikeScattershot',
      'healingLight',
      'lightOfRegeneration',
      'clericDefiance',
    ],
    passive: [
      'empyreanLordsGrace',
      'earthsGrace',
      'radiantBenediction',
      'healingEnhancement',
      'warmBenediction',
      'prayerOfConcentration',
      'immortalVeil',
      'empyreanLordsBenediction',
      'clericSurvivalWillpower',
      'healBlock',
    ],
    stigmaOrder: [
      ['earthPunishment', 10],
      ['nobleAura', 10],
      ['earthPunishment', 15],
      ['powerBurst', 10],
      ['nobleAura', 15],
      ['prayerOfAmplification', 10],
      ['nobleAura', 20],
      ['earthPunishment', 20],
      ['lightOfProtection', 10],
      ['prayerOfAmplification', 15],
    ],
    stigmas: [
      'earthPunishment',
      'prayerOfAmplification',
      'lightOfProtection',
      'nobleAura',
      'powerBurst',
      'voiceOfDoom',
    ],
    columns: [
      ['condemnation', 'debilitatingMark', 'chainOfTorment', 'judgmentThunder'],
      ['prayerOfAmplification', 'earthPunishment', 'divineAura', 'voiceOfDoom'],
    ],
    opener:
      'Toggle Light and summon Noble Aura. Open with Prayer and Earth Punishment. Use Power Burst for burst damage or to break the Stagger gauge.',
    loop: 'Charge Bolt to stage 3 between Condemnation windows. Skip Voice of Doom if MP runs low.',
    recovery:
      'On Stagger use Lightning Strike Scattershot, then finish any open window before charging Bolt. Use Light of Regeneration early, Healing Light for chip damage and Radiant Recovery for debuffs.',
    swap: 'If the boss bursts you down, swap Voice of Doom for Salvation. Take Benevolence for sustained healing.',
  },
  {
    job: 'cleric',
    mode: 'conquest',
    focus: 'Damage and healing',
    active: [
      'condemnation',
      'radiantRecovery',
      'earthsRetribution',
      'chainOfTorment',
      'divineAura',
      'bolt',
      'debilitatingMark',
      'healingLight',
      'lightOfRegeneration',
      'judgmentThunder',
      'clericDefiance',
      'lightningStrikeScattershot',
    ],
    passive: [
      'empyreanLordsGrace',
      'earthsGrace',
      'healingEnhancement',
      'radiantBenediction',
      'warmBenediction',
      'prayerOfConcentration',
      'immortalVeil',
      'empyreanLordsBenediction',
      'clericSurvivalWillpower',
      'healBlock',
    ],
    stigmaOrder: [
      ['earthPunishment', 10],
      ['absolution', 10],
      ['absolution', 15],
      ['earthPunishment', 15],
      ['nobleAura', 10],
      ['nobleAura', 15],
      ['prayerOfAmplification', 10],
      ['lightOfProtection', 10],
      ['nobleAura', 20],
      ['earthPunishment', 20],
    ],
    stigmas: [
      'earthPunishment',
      'prayerOfAmplification',
      'lightOfProtection',
      'nobleAura',
      'absolution',
      'yustielsPower',
    ],
    columns: [
      ['condemnation', 'debilitatingMark', 'chainOfTorment', 'judgmentThunder'],
      ['prayerOfAmplification', 'earthPunishment', 'divineAura'],
    ],
    opener:
      'Toggle Light if needed and summon Noble Aura. Use Light of Regeneration before group damage. Open with Prayer.',
    loop: 'If the Chanter opens with Power of the Storm, cast Earth Punishment manually after Power expires. For packs use Divine Aura 2·3 at 12, 2·5 at 16 or 2·3·5 at 20.',
    recovery:
      'Use Healing Light for one low ally, Radiant Recovery for group damage and Absolution for emergencies. Use Yustiel’s Power before a hit. On Stagger use Lightning Strike Scattershot and charge Bolt only if safe.',
    swap: 'With Mantra, swap Light for Power Burst or Benevolence. If healing is easy, swap Yustiel’s Power for Voice of Doom in the last slot of column B.',
  },
  {
    job: 'chanter',
    mode: 'outer',
    focus: 'Mobile AoE',
    active: [
      'onslaught',
      'spinningStrike',
      'impactfulCrush',
      'incandescentBlow',
      'rushingSmash',
      'heatWaveBlow',
      'darkCrush',
      'recuperation',
      'waveBlow',
      'chanterDefiance',
      'tremorCrush',
      'gustRampage',
    ],
    passive: [
      'windsPromise',
      'attackPreparation',
      'impactHit',
      'inspiringSpell',
      'protectionCircle',
      'blessingOfLife',
      'earthsPromise',
      'chanterSurvivalWillpower',
      'crossguard',
      'ragingSpell',
    ],
    stigmaOrder: [],
    stigmas: [
      'undefeatedMantra',
      'powerOfTheStorm',
      'tempestsCall',
      'marchutansWrath',
      'barrierSpell',
      'ensnaringMark',
    ],
    columns: [
      ['darkCrush', 'spinningStrike', 'impactfulCrush', 'incandescentBlow'],
      ['heatWaveBlow', 'waveBlow'],
    ],
    opener:
      'Toggle Undefeated Mantra. Target the middle of a pack and dash with Rushing Smash. Use Power of the Storm and Tempest’s Call for big pulls.',
    loop: 'Open with Marchutan’s Wrath. Stay in melee range. Use Ensnaring Mark in a gap or on the next pack. Use Heat Wave Blow when it becomes available after a dash.',
    recovery:
      'Heal with Recuperation. Use Defiance to break control and Barrier Spell before incoming burst. Fall back to your group. Use Gust Rampage on Stagger.',
    swap: 'For frequent chip damage, swap Barrier Spell for Impeding Authority. To keep both, replace Ensnaring Mark instead.',
  },
  {
    job: 'chanter',
    mode: 'nightmare',
    focus: 'Solo burst',
    active: [
      'darkCrush',
      'onslaught',
      'spinningStrike',
      'impactfulCrush',
      'incandescentBlow',
      'recuperation',
      'rushingSmash',
      'heatWaveBlow',
      'waveBlow',
      'chanterDefiance',
      'gustRampage',
      'tremorCrush',
    ],
    passive: [
      'windsPromise',
      'attackPreparation',
      'impactHit',
      'inspiringSpell',
      'earthsPromise',
      'blessingOfLife',
      'protectionCircle',
      'ragingSpell',
      'crossguard',
      'chanterSurvivalWillpower',
    ],
    stigmaOrder: [
      ['undefeatedMantra', 10],
      ['tempestsCall', 10],
      ['fracturingBlow', 10],
      ['guardianBlessing', 10],
      ['guardianBlessing', 15],
      ['powerOfTheStorm', 10],
      ['tempestsCall', 15],
      ['fracturingBlow', 15],
      ['undefeatedMantra', 15],
      ['tempestsCall', 20],
    ],
    stigmas: [
      'undefeatedMantra',
      'powerOfTheStorm',
      'tempestsCall',
      'marchutansWrath',
      'guardianBlessing',
      'fracturingBlow',
    ],
    columns: [
      ['darkCrush', 'spinningStrike', 'impactfulCrush', 'incandescentBlow'],
      ['waveBlow', 'heatWaveBlow'],
    ],
    opener:
      'Toggle Mantra and cast Guardian Blessing. Use Power of the Storm and Tempest’s Call. Dash with Fracturing Blow only if safe. Start with Spinning Strike.',
    loop: 'Use Marchutan’s Wrath when both 2s openers are down. Save Rushing Smash for gaps. Line up Fracturing Blow before burst.',
    recovery:
      'Use Gust Rampage on Stagger, then Dark Crush. Use Recuperation early for the HoT and Defiance for control.',
    swap: 'For predictable blockable hits, try Focused Defense instead of Fracturing Blow. Keep Guardian Blessing at Lv15 for Wind’s Promise. Below 15, it can be the swap instead.',
  },
  {
    job: 'chanter',
    mode: 'conquest',
    focus: 'Party sustain',
    active: [
      'darkCrush',
      'onslaught',
      'spinningStrike',
      'recuperation',
      'impactfulCrush',
      'incandescentBlow',
      'chanterDefiance',
      'heatWaveBlow',
      'waveBlow',
      'rushingSmash',
      'gustRampage',
      'tremorCrush',
    ],
    passive: [
      'windsPromise',
      'attackPreparation',
      'blessingOfLife',
      'protectionCircle',
      'impactHit',
      'inspiringSpell',
      'earthsPromise',
      'crossguard',
      'ragingSpell',
      'chanterSurvivalWillpower',
    ],
    stigmaOrder: [
      ['undefeatedMantra', 10],
      ['healingTouch', 10],
      ['tempestsCall', 10],
      ['guardianBlessing', 10],
      ['healingTouch', 15],
      ['powerOfTheStorm', 10],
      ['guardianBlessing', 15],
      ['tempestsCall', 15],
      ['undefeatedMantra', 15],
      ['tempestsCall', 20],
    ],
    stigmas: [
      'undefeatedMantra',
      'powerOfTheStorm',
      'tempestsCall',
      'marchutansWrath',
      'guardianBlessing',
      'healingTouch',
    ],
    columns: [
      ['darkCrush', 'spinningStrike', 'impactfulCrush', 'incandescentBlow'],
      ['waveBlow', 'heatWaveBlow'],
    ],
    opener:
      'Toggle Mantra and cast Guardian Blessing. Use Power of the Storm outside Earth’s Blessing. Tempest’s Call is safe while healing. Close the gap if needed.',
    loop: 'Open with Marchutan’s Wrath and start the macro. Recast in a gap between Dark Crush windows. Refresh Guardian Blessing every 120s. Skip column B if it costs Dark Crush hits.',
    recovery:
      'Use Gust Rampage on Stagger. Use Recuperation to heal and cleanse, Healing Touch for emergencies and Defiance for control.',
    swap: 'With a reliable Cleric, swap Healing Touch for Fracturing Blow on bosses or Ensnaring Mark for packs. For more protection without a Cleric, swap Marchutan’s Wrath for Impeding Authority.',
  },
]
