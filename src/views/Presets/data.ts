import type { ActiveId, PassiveId, StigmaId } from './catalog.ts'

export const JOBS = { cleric: 'Cleric', chanter: 'Chanter' }
export const MODES = { nightmare: 'Solo Nightmare', outer: 'PvP Farm', conquest: 'PvE Conquest' }
export type Job = keyof typeof JOBS
export type Mode = keyof typeof MODES
type ChainSkill = ActiveId | StigmaId
type Column = readonly [ChainSkill, ChainSkill?, ChainSkill?, ChainSkill?]
type SkillChain = {
  basic: ActiveId
  columnLabels: [string, string, string]
  columns: [Column, Column, Column] | [Column, Column]
  source: string
  url: string
}
type Six<T> = [T, T, T, T, T, T]
export type Preset = {
  focus: string
  job: Job
  loop: string
  mode: Mode
  opener: string
  recovery: string
  stigmaOrder: [skill: StigmaId, level: 10 | 15 | 20][]
  stigmas: Six<StigmaId>
  swap: string
}
export const BREAKPOINTS = [8, 12, 16, 20] as const
export type SkillTier = 'A' | 'S' | 'S+' | 'Skip'
type Tiers = Partial<Record<ActiveId | PassiveId, SkillTier>>

// Unlisted skills default to A. Farm uses all skills, including ones skipped in PvE.
export const BASE_TIERS: Tiers = {
  attackPreparation: 'S+',
  bolt: 'S+',
  condemnation: 'S+',
  darkCrush: 'S+',
  divineAura: 'S+',
  earthsGrace: 'S+',
  empyreanLordsGrace: 'S+',
  incandescentBlow: 'S+',
  onslaught: 'S+',
  spinningStrike: 'S+',
  windsPromise: 'S+',
  earthsPromise: 'S',
  impactHit: 'S',
  inspiringSpell: 'S',
  judgmentThunder: 'S',
  radiantBenediction: 'S',
}

const PVE_SKIPS: Tiers = {
  crossguard: 'Skip',
  empyreanLordsBenediction: 'Skip',
  healBlock: 'Skip',
  waveBlow: 'Skip',
}
export const MODE_TIERS: Record<Mode, Tiers> = {
  nightmare: PVE_SKIPS,
  conquest: {
    ...PVE_SKIPS,
    healingEnhancement: 'S',
    lightOfRegeneration: 'S',
    radiantRecovery: 'S',
    recuperation: 'S',
  },
  outer: { heatWaveBlow: 'S', impactfulCrush: 'S', rushingSmash: 'S' },
}

// Class positions stay fixed when a preset changes equipped slots.
export const SKILL_GRIDS: Record<Job, { active: ActiveId[]; passive: PassiveId[]; stigmas: StigmaId[] }> = {
  cleric: {
    active: [
      'earthsRetribution',
      'judgmentThunder',
      'debilitatingMark',
      'divineAura',
      'chainOfTorment',
      'lightningStrikeScattershot',
      'lightOfRegeneration',
      'condemnation',
      'healingLight',
      'radiantRecovery',
      'bolt',
      'clericDefiance',
    ],
    passive: [
      'warmBenediction',
      'empyreanLordsBenediction',
      'empyreanLordsGrace',
      'healingEnhancement',
      'immortalVeil',
      'healBlock',
      'prayerOfConcentration',
      'earthsGrace',
      'clericSurvivalWillpower',
      'radiantBenediction',
    ],
    stigmas: [
      'powerBurst',
      'absolution',
      'benevolence',
      'prayerOfAmplification',
      'summonResurrection',
      'earthPunishment',
      'salvation',
      'root',
      'lightOfProtection',
      'yustielsPower',
      'voiceOfDoom',
      'assaultMark',
      'nobleAura',
    ],
  },
  chanter: {
    active: [
      'onslaught',
      'incandescentBlow',
      'rushingSmash',
      'impactfulCrush',
      'darkCrush',
      'gustRampage',
      'heatWaveBlow',
      'recuperation',
      'tremorCrush',
      'waveBlow',
      'spinningStrike',
      'chanterDefiance',
    ],
    passive: [
      'blessingOfLife',
      'crossguard',
      'protectionCircle',
      'inspiringSpell',
      'attackPreparation',
      'impactHit',
      'ragingSpell',
      'earthsPromise',
      'chanterSurvivalWillpower',
      'windsPromise',
    ],
    stigmas: [
      'obliterate',
      'undefeatedMantra',
      'focusedDefense',
      'tempestsCall',
      'fracturingBlow',
      'marchutansWrath',
      'impedingAuthority',
      'ensnaringMark',
      'healingTouch',
      'powerOfTheStorm',
      'guardianBlessing',
      'assaultShock',
      'barrierSpell',
    ],
  },
}

const CLERIC_CORE = ['earthPunishment', 'prayerOfAmplification', 'lightOfProtection', 'nobleAura'] as const
const CHANTER_CORE = ['undefeatedMantra', 'powerOfTheStorm', 'tempestsCall', 'marchutansWrath'] as const

// Public builds, not combat reports. Keep their four published slots separate from our additions.
export const NIGHTMARE_BUILDS: Record<Job, readonly StigmaId[]> = {
  cleric: CLERIC_CORE,
  chanter: ['undefeatedMantra', 'powerOfTheStorm', 'guardianBlessing', 'fracturingBlow'],
}

// Index zero is the bottom slot and the skill called by the in-game macro.
export const SKILL_CHAINS: Record<Job, SkillChain> = {
  cleric: {
    basic: 'earthsRetribution',
    columnLabels: ['Damage', 'Damage buffs', 'Utility'],
    columns: [
      ['condemnation', 'debilitatingMark', 'chainOfTorment', 'judgmentThunder'],
      ['prayerOfAmplification'],
      ['earthPunishment', 'divineAura'],
    ],
    source: 'Loyd · Cleric',
    url: 'https://loyd.gg/en/guides/cleric',
  },
  chanter: {
    basic: 'onslaught',
    columnLabels: ['Damage', 'Damage buffs', 'Movement / misc'],
    columns: [
      ['darkCrush', 'spinningStrike', 'impactfulCrush', 'incandescentBlow'],
      ['powerOfTheStorm', 'tempestsCall', 'marchutansWrath'],
      ['rushingSmash', 'waveBlow', 'heatWaveBlow'],
    ],
    source: 'GuideMMO + Loyd · Chanter',
    url: 'https://guidemmo.com/guide-aede-aion-2-en/',
  },
}

export const PRESETS: readonly Preset[] = [
  {
    job: 'cleric',
    mode: 'outer',
    focus: 'PvE AoE · Lv20',
    stigmaOrder: [],
    stigmas: [...CLERIC_CORE, 'salvation', 'voiceOfDoom'],
    opener:
      'Toggle Light of Protection and summon Noble Aura. The macro opens with Prayer of Amplification before the damage chain. Fully charge Bolt for elites.',
    loop: 'Group mobs so Divine Aura and Judgment Thunder hit the pack. Cast Voice of Doom manually on tougher targets if MP allows.',
    recovery:
      'Use Lightning Strike Scattershot on Stagger. Cleanse with Radiant Recovery. Break control with Defiance, then Salvation if available. Retreat to the party.',
    swap: 'Replace Light with Yustiel’s Power when Mantra wins. For damage, take Power Burst instead.',
  },
  {
    job: 'cleric',
    mode: 'nightmare',
    focus: 'Single target',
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
    stigmas: [...CLERIC_CORE, 'powerBurst', 'voiceOfDoom'],
    opener:
      'Toggle Light of Protection and summon Noble Aura. The macro opens with Prayer of Amplification, then a fully charged Bolt can start the burst. Use Power Burst to break the Stagger gauge.',
    loop: 'Give Condemnation priority after Debilitating Mark (2s) or Chain of Torment (3s). Charge Bolt between windows. Cast Voice of Doom manually if the boss will live through the DoT and MP is high.',
    recovery:
      'Use Lightning Strike Scattershot manually on Stagger before charging Bolt. Use Light of Regeneration early, Healing Light for chip damage and Radiant Recovery for debuffs.',
    swap: 'If the boss bursts you down, swap Voice of Doom for Salvation. Take Benevolence for sustained healing.',
  },
  {
    job: 'cleric',
    mode: 'conquest',
    focus: 'Damage and healing',
    stigmaOrder: [
      ['earthPunishment', 10],
      ['nobleAura', 10],
      ['prayerOfAmplification', 10],
      ['lightOfProtection', 10],
      ['earthPunishment', 15],
      ['nobleAura', 15],
      ['yustielsPower', 10],
      ['summonResurrection', 10],
      ['nobleAura', 20],
      ['earthPunishment', 20],
    ],
    stigmas: [...CLERIC_CORE, 'summonResurrection', 'yustielsPower'],
    opener:
      'Toggle Light of Protection and summon Noble Aura. The macro opens with Prayer of Amplification. If a Chanter opens with Power of the Storm, use column A alone until it expires, then start the macro.',
    loop: 'Prioritize Condemnation after Debilitating Mark (2s) or Chain of Torment (3s). Fully charge Bolt during safe gaps. For packs use Divine Aura 2·3 at 12, 2·5 at 16 or 2·3·5 at 20.',
    recovery:
      'Use Lightning Strike Scattershot manually on Stagger. Cast Light of Regeneration and Yustiel’s Power before a group hit. Use Healing Light for one ally, Radiant Recovery for group damage and Summon Resurrection for a fallen ally.',
    swap: 'If Mantra wins, replace Light with Absolution for healing or Power Burst for damage. If revives are limited or healing is tight, replace Summon Resurrection with Absolution instead.',
  },
  {
    job: 'chanter',
    mode: 'outer',
    focus: 'PvE AoE · Lv20',
    stigmaOrder: [],
    stigmas: [...CHANTER_CORE, 'barrierSpell', 'ensnaringMark'],
    opener:
      'Toggle Undefeated Mantra. The macro opens with Power of the Storm and Tempest’s Call before its damage chain. Dash into the pack with Rushing Smash and open with Spinning Strike.',
    loop: 'Stay in melee for Incandescent Blow and Bursting Blow. Let column B use Marchutan’s Wrath to open another 3s Dark Crush window. Ensnaring Mark stays manual as an alternate opener. Column C handles Rushing Smash and the Wave Blow follow-ups.',
    recovery:
      'Heal with Recuperation. Use Defiance to break control and Barrier Spell before incoming burst. Fall back to your group. Use Gust Rampage manually on Stagger.',
    swap: 'For frequent chip damage, swap Barrier Spell for Impeding Authority. To keep both, replace Ensnaring Mark instead.',
  },
  {
    job: 'chanter',
    mode: 'nightmare',
    focus: 'Solo burst',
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
    stigmas: [...CHANTER_CORE, 'guardianBlessing', 'fracturingBlow'],
    opener:
      'Toggle Undefeated Mantra and cast Guardian Blessing. The macro opens with Power of the Storm and Tempest’s Call. Dash with Fracturing Blow if safe. Cast Spinning Strike manually before starting the macro.',
    loop: 'Follow Spinning Strike or Impactful Crush with Dark Crush. Let column B cast Marchutan’s Wrath for another 3s window. Fit Incandescent Blow and Bursting Blow between windows. Save Rushing Smash for gaps.',
    recovery:
      'Use Gust Rampage manually in melee on Stagger. Use Recuperation early for the HoT and Defiance for control.',
    swap: 'For predictable blockable hits, try Focused Defense instead of Fracturing Blow. Keep Guardian Blessing at Lv15 for Wind’s Promise. Below 15, it can be the swap instead.',
  },
  {
    job: 'chanter',
    mode: 'conquest',
    focus: 'Party sustain',
    stigmaOrder: [
      ['undefeatedMantra', 10],
      ['powerOfTheStorm', 10],
      ['tempestsCall', 10],
      ['guardianBlessing', 10],
      ['guardianBlessing', 15],
      ['undefeatedMantra', 15],
      ['focusedDefense', 10],
      ['tempestsCall', 15],
      ['undefeatedMantra', 20],
      ['tempestsCall', 20],
    ],
    stigmas: [...CHANTER_CORE, 'guardianBlessing', 'focusedDefense'],
    opener:
      'Toggle Undefeated Mantra and cast Guardian Blessing. The macro opens with Power of the Storm and Tempest’s Call outside Earth’s Blessing. Dash with Rushing Smash if safe. Cast Spinning Strike manually before starting the macro.',
    loop: 'Follow Spinning Strike or Impactful Crush with Dark Crush. Let column B cast Marchutan’s Wrath for another 3s window. Let Incandescent Blow chain into Bursting Blow between windows. Refresh Guardian Blessing every 120s.',
    recovery:
      'Hold Focused Defense before a blockable hit. Use Recuperation to heal and cleanse. Break control with Defiance. Use Gust Rampage manually in melee on Stagger.',
    swap: 'Without a Cleric, replace Focused Defense with Healing Touch. For more party protection, replace Marchutan’s Wrath with Impeding Authority in column C. With reliable heals, swap Focused Defense for Fracturing Blow on bosses.',
  },
]
