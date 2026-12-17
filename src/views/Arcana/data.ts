export const ARCANA_SKILLS = {
  keenStrike: 'Keen Strike',
  leapingSlam: 'Leaping Slam',
  overheadSlam: 'Overhead Slam',
  ankleSlice: 'Ankle Slice',
  aerialSnare: 'Aerial Snare',
  ruinousBlow: 'Ruinous Blow',
  rendingBlow: 'Rending Blow',
  mockingBlade: 'Mocking Blade',
  rushStrike: 'Rush Strike',
  crushingWave: 'Crushing Wave',
  swordAuraRampage: 'Sword Aura Rampage',
  defiance: 'Defiance',
  survivalStance: 'Survival Stance',
  bloodAbsorption: 'Blood Absorption',
  attackPreparation: 'Attack Preparation',
  destructiveImpulse: 'Destructive Impulse',
  survivalWillpower: 'Survival Willpower',
  protectionArmor: 'Protection Armor',
  identifyWeakness: 'Identify Weakness',
  impactHit: 'Impact Hit',
  experiencedCounterstrike: 'Experienced Counterstrike',
  murderousBurst: 'Murderous Burst',
}

export const MAX_ARCANA_SKILLS = 4
export const MAX_ARCANA_SKILL_LEVELS = 4

export const ARCANA_TIERS = {
  'S+': { rank: 0, tone: 'top' },
  S: { rank: 1, tone: 's' },
  A: { rank: 2, tone: 'a' },
  B: { rank: 3, tone: undefined },
} as const

export const ARCANA_SETS = [
  {
    id: 'punishment',
    label: 'Punishment',
    name: 'Punishing Overture',
    bonuses: [
      { pieces: 2, effect: '+5% PvE Damage Tolerance.', summary: '+5% PvE Damage Tolerance' },
      {
        pieces: 4,
        effect: '+100 PvE Attack and +5% Boss Damage Boost while HP is at least 70%.',
        summary: '+100 PvE Attack, +5% Boss Damage Boost at ≥70% HP',
      },
    ],
  },
  {
    id: 'indomitability',
    label: 'Indomitability',
    name: 'Indomitable Dedication',
    bonuses: [
      { pieces: 2, effect: '+5% PvP Damage Tolerance.', summary: '+5% PvP Damage Tolerance' },
      {
        pieces: 4,
        effect:
          '+50% PvP Damage Tolerance for 5s when afflicted with Stun, Knockdown, Airborne, Grab, Frost, or Fear, plus +1,000 Critical Hit Resist (2m 30s cooldown).',
        summary: '+50% PvP Damage Tolerance for 5s on CC, +1,000 Critical Hit Resist',
      },
    ],
  },
  {
    id: 'protection',
    label: 'Protection',
    name: 'Protected Soul',
    bonuses: [
      { pieces: 2, effect: '+5% Restoration.', summary: '+5% Restoration' },
      {
        pieces: 4,
        effect:
          '+10% Status Effect Resist. At 30% HP or below, grants a shield that absorbs 10,000 damage for 5s (2m cooldown).',
        summary: '+10% Status Effect Resist, 10,000-point shield at ≤30% HP',
      },
    ],
  },
  {
    id: 'vigor',
    label: 'Vigor',
    name: 'Primal Vigor',
    bonuses: [
      { pieces: 2, effect: '+60 PvE Attack while HP is at least 70%.', summary: '+60 PvE Attack at ≥70% HP' },
      { pieces: 4, effect: '+150 PvE Attack while HP is at least 70%.', summary: '+150 PvE Attack at ≥70% HP' },
    ],
  },
  {
    id: 'magic',
    label: 'Magic',
    name: 'Magic Armor',
    bonuses: [
      {
        pieces: 2,
        effect: 'Restores 1,500 MP at 20% MP or below (30s cooldown).',
        summary: 'Restores 1,500 MP at ≤20% MP',
      },
      { pieces: 4, effect: '+1,000 PvE Defense while MP is at least 50%.', summary: '+1,000 PvE Defense at ≥50% MP' },
    ],
  },
] as const

export type ArcanaSkill = keyof typeof ARCANA_SKILLS
export type ArcanaCardId = 'bell' | 'chalice' | 'compass' | 'mirror' | 'parchment' | 'scales'
export type ArcanaSetId = (typeof ARCANA_SETS)[number]['id']
export type ArcanaEquippedSets = Partial<Record<ArcanaCardId, ArcanaSetId | null>>
export type ArcanaRoll = Partial<Record<ArcanaSkill, number>>
export type ArcanaRolls = Partial<Record<ArcanaCardId, ArcanaRoll>>

export type ArcanaCard = {
  id: ArcanaCardId
  label: string
  pool: readonly ArcanaSkill[]
  set: ArcanaSetId
  targets: readonly { levels: number; skill: ArcanaSkill }[]
}

const PARCHMENT_POOL = [
  'keenStrike',
  'leapingSlam',
  'overheadSlam',
  'ankleSlice',
  'aerialSnare',
  'ruinousBlow',
] as const
const COMPASS_POOL = [
  'rendingBlow',
  'mockingBlade',
  'rushStrike',
  'crushingWave',
  'swordAuraRampage',
  'defiance',
] as const
const BELL_POOL = [
  'survivalStance',
  'bloodAbsorption',
  'attackPreparation',
  'destructiveImpulse',
  'survivalWillpower',
] as const
const MIRROR_POOL = [
  'protectionArmor',
  'identifyWeakness',
  'impactHit',
  'experiencedCounterstrike',
  'murderousBurst',
] as const
const FULL_POOL = [...PARCHMENT_POOL, ...COMPASS_POOL, ...BELL_POOL, ...MIRROR_POOL]

const CORE_ACTIVE_SKILLS = new Set<ArcanaSkill>(['overheadSlam', 'rendingBlow', 'ruinousBlow'])
const PASSIVE_SKILLS = new Set<ArcanaSkill>([...BELL_POOL, ...MIRROR_POOL])

export function getArcanaTier(skill: ArcanaSkill): keyof typeof ARCANA_TIERS {
  if (CORE_ACTIVE_SKILLS.has(skill)) return 'S+'
  if (PASSIVE_SKILLS.has(skill)) return 'S'
  return skillTargets.get(skill) === 2 ? 'A' : 'B'
}

const PASSIVE_TARGETS = [
  { skill: 'experiencedCounterstrike', levels: 4 },
  { skill: 'murderousBurst', levels: 3 },
  { skill: 'impactHit', levels: 1 },
] as const

export const ARCANA_CARDS: readonly ArcanaCard[] = [
  {
    id: 'chalice',
    label: 'Chalice',
    set: 'indomitability',
    pool: FULL_POOL,
    targets: [...PASSIVE_TARGETS, { skill: 'ruinousBlow', levels: 1 }],
  },
  {
    id: 'parchment',
    label: 'Parchment',
    set: 'indomitability',
    pool: PARCHMENT_POOL,
    targets: [
      { skill: 'overheadSlam', levels: 4 },
      { skill: 'ruinousBlow', levels: 3 },
      { skill: 'leapingSlam', levels: 1 },
      { skill: 'ankleSlice', levels: 1 },
    ],
  },
  {
    id: 'compass',
    label: 'Compass',
    set: 'punishment',
    pool: COMPASS_POOL,
    targets: [
      { skill: 'rendingBlow', levels: 4 },
      { skill: 'swordAuraRampage', levels: 2 },
      { skill: 'mockingBlade', levels: 2 },
      { skill: 'crushingWave', levels: 1 },
    ],
  },
  {
    id: 'bell',
    label: 'Bell',
    set: 'punishment',
    pool: BELL_POOL,
    targets: [
      { skill: 'attackPreparation', levels: 4 },
      { skill: 'survivalStance', levels: 3 },
      { skill: 'survivalWillpower', levels: 1 },
      { skill: 'bloodAbsorption', levels: 1 },
    ],
  },
  {
    id: 'mirror',
    label: 'Mirror',
    set: 'punishment',
    pool: MIRROR_POOL,
    targets: [...PASSIVE_TARGETS, { skill: 'identifyWeakness', levels: 1 }],
  },
  {
    id: 'scales',
    label: 'Scales',
    set: 'punishment',
    pool: FULL_POOL,
    targets: [...PASSIVE_TARGETS, { skill: 'attackPreparation', levels: 1 }],
  },
]

const skillTargets = new Map<ArcanaSkill, number>()
for (const card of ARCANA_CARDS) {
  for (const { skill, levels } of card.targets) {
    skillTargets.set(skill, (skillTargets.get(skill) ?? 0) + levels)
  }
}

export function compareArcanaTiers(first: ArcanaSkill, second: ArcanaSkill) {
  return ARCANA_TIERS[getArcanaTier(first)].rank - ARCANA_TIERS[getArcanaTier(second)].rank
}

const MAIN_SKILL_LIMIT = 6

export const ARCANA_SKILL_GROUPS = ARCANA_CARDS.map((card) => {
  const alternatives = card.pool
    .filter((skill) => !card.targets.some((target) => target.skill === skill))
    .sort(compareArcanaTiers)
  const remaining = Math.max(0, MAIN_SKILL_LIMIT - card.targets.length)
  return {
    card,
    mainAlternatives: alternatives.slice(0, remaining),
    otherSkills: alternatives.slice(remaining),
  }
})

export function getEligibleArcanaSets(cardId: ArcanaCardId) {
  return ARCANA_SETS.filter(({ id }) => cardId !== 'scales' || (id !== 'vigor' && id !== 'magic'))
}

export function getEquippedArcanaSet(card: ArcanaCard, equippedSets: ArcanaEquippedSets) {
  const selected = equippedSets[card.id]
  return selected === undefined ? card.set : selected
}

export function getArcanaSetCounts(equippedSets: ArcanaEquippedSets) {
  return ARCANA_SETS.map((set) => ({
    ...set,
    equipped: ARCANA_CARDS.filter((card) => getEquippedArcanaSet(card, equippedSets) === set.id).length,
  })).sort((first, second) => second.equipped - first.equipped)
}
