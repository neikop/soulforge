export const GENUS_TIERS = {
  'S+': { tone: 'top', label: 'Core DPS' },
  S: { tone: 's', label: 'Attack' },
  'A+': { tone: 'aplus', label: 'Accuracy / Crit' },
  A: { tone: 'a', label: 'HP / Defense' },
} as const

export const HEROIC_RANGES = {
  'Max Attack': '10–20',
  'Attack Bonus': '8–16',
  'HP Increase': '0.8–1.6%',
  'Accuracy Bonus': '20–40',
  'Critical Hit': '15–30',
  'Power Shard Damage Bonus': '8–16',
  'Damage Boost': '1.5–3%',
  'Critical Damage Boost': '1.5–3%',
  'Weapon Damage Boost': '1.5–3%',
  'Front Attack Damage Boost': '1.5–3%',
  'Back Attack Damage Boost': '1.5–3%',
  'Double Chance': '1.5–3%',
  'Multi-hit Chance': '1.5–3%',
  'Perfect Chance': '1.5–3%',
  'Damage Tolerance': '1.5–3%',
  'Status Effect Resist': '1.5–3%',
  'Critical Damage Tolerance': '1.5–3%',
  'Weapon Damage Tolerance': '1.5–3%',
  'Front Attack Damage Tolerance': '1.5–3%',
  'Back Attack Damage Tolerance': '1.5–3%',
  'Multi-hit Resist': '1.5–3%',
  'Perfect Resist': '1.5–3%',
  'Double Resist': '1.5–3%',
  Endurance: '1.5–3%',
} as const

export type GenusStat = keyof typeof HEROIC_RANGES
export type ArchivedGenusStat = 'PvE Accuracy' | 'PvE Damage Boost' | 'PvE Damage Tolerance'
export type GenusSelections = Partial<Record<string, ArchivedGenusStat | GenusStat | true>>

export const GENUS_PVP_STATS = new Set<GenusStat>([
  'Critical Damage Tolerance',
  'Double Resist',
  'Multi-hit Resist',
  'Perfect Resist',
  'Status Effect Resist',
  'Weapon Damage Tolerance',
])

type GenusBoard = {
  damage: readonly GenusStat[]
  defense: readonly GenusStat[]
  id: string
  label: string
}

export const GENUS_BOARDS: GenusBoard[] = [
  {
    id: 'cogni',
    label: 'Cogni',
    damage: ['Critical Damage Boost', 'Damage Boost'],
    defense: ['Status Effect Resist', 'Damage Tolerance', 'Critical Damage Tolerance', 'Endurance'],
  },
  {
    id: 'fera',
    label: 'Fera',
    damage: ['Weapon Damage Boost', 'Damage Boost'],
    defense: ['Status Effect Resist', 'Damage Tolerance', 'Weapon Damage Tolerance', 'Endurance'],
  },
  {
    id: 'natura',
    label: 'Natura',
    damage: ['Multi-hit Chance', 'Perfect Chance'],
    defense: ['Status Effect Resist', 'Multi-hit Resist', 'Perfect Resist', 'Endurance'],
  },
  {
    id: 'varian',
    label: 'Varian',
    damage: ['Front Attack Damage Boost', 'Back Attack Damage Boost'],
    defense: ['Status Effect Resist', 'Front Attack Damage Tolerance', 'Back Attack Damage Tolerance', 'Endurance'],
  },
  {
    id: 'special',
    label: 'Special',
    damage: ['Double Chance'],
    defense: ['Status Effect Resist', 'Damage Tolerance', 'Critical Damage Tolerance', 'Double Resist', 'Endurance'],
  },
]

const SLOT_DEFINITIONS = [
  { id: 1, tier: 'S' },
  { id: 2, tier: 'A' },
  { id: 3, tier: 'A+' },
  { id: 4, tier: 'S+' },
  { id: 5, tier: 'S' },
  { id: 6, tier: 'A+' },
  { id: 7, tier: 'A' },
  { id: 8, tier: 'A' },
  { id: 9, tier: 'A+' },
] as const

const ATTACK_TARGET = ['Max Attack', 'Attack Bonus'] as const
const ACCURACY_TARGET = ['Power Shard Damage Bonus', 'Critical Hit', 'Accuracy Bonus'] as const
const HP_TARGET = ['HP Increase'] as const

const COMMON_TARGETS = {
  1: ATTACK_TARGET,
  2: HP_TARGET,
  3: ACCURACY_TARGET,
  5: ATTACK_TARGET,
  6: ACCURACY_TARGET,
  8: HP_TARGET,
  9: ACCURACY_TARGET,
}

export const GENUS_ROWS = SLOT_DEFINITIONS.map((slot) => ({
  ...slot,
  lines: GENUS_BOARDS.map((board) => ({
    key: `${board.id}|${slot.id}`,
    boardId: board.id,
    boardLabel: board.label,
    stats: slot.id === 4 ? board.damage : slot.id === 7 ? board.defense : COMMON_TARGETS[slot.id],
  })),
}))

export const GENUS_LINE_KEYS = GENUS_ROWS.flatMap((row) => row.lines.map((line) => line.key))
