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
  'PvE Accuracy': '25–50',
  'Power Shard Damage Bonus': '8–16',
  'PvE Damage Boost': '2–4%',
  'Damage Boost': '1.5–3%',
  'Critical Damage Boost': '1.5–3%',
  'Weapon Damage Boost': '1.5–3%',
  'Front Attack Damage Boost': '1.5–3%',
  'Back Attack Damage Boost': '1.5–3%',
  'Double Chance': '1.5–3%',
  'Multi-hit Chance': '1.5–3%',
  'Perfect Chance': '1.5–3%',
  'PvE Damage Tolerance': '2–4%',
  'Damage Tolerance': '1.5–3%',
  Endurance: '1.5–3%',
} as const

type StatTarget = {
  note: string
  priorities: (keyof typeof HEROIC_RANGES)[][]
}

type GenusBoard = {
  damage: StatTarget
  defense: StatTarget
  id: string
  label: string
}

const PVE_DEFENSE: StatTarget = {
  note: 'Either tolerance comes first.',
  priorities: [['Damage Tolerance', 'PvE Damage Tolerance'], ['Endurance']],
}

export const GENUS_BOARDS: GenusBoard[] = [
  {
    id: 'cogni',
    label: 'Cogni',
    damage: {
      priorities: [['Critical Damage Boost'], ['Damage Boost', 'PvE Damage Boost']],
      note: 'Favor crit damage at high crit.',
    },
    defense: PVE_DEFENSE,
  },
  {
    id: 'fera',
    label: 'Fera',
    damage: {
      priorities: [['Weapon Damage Boost'], ['Damage Boost', 'PvE Damage Boost']],
      note: 'Keep high alternative rolls.',
    },
    defense: PVE_DEFENSE,
  },
  {
    id: 'natura',
    label: 'Natura',
    damage: { priorities: [['PvE Damage Boost'], ['Multi-hit Chance'], ['Perfect Chance']], note: 'Favor PvE damage.' },
    defense: { priorities: [['PvE Damage Tolerance'], ['Endurance']], note: 'Favor PvE tolerance.' },
  },
  {
    id: 'varian',
    label: 'Varian',
    damage: {
      priorities: [['Front Attack Damage Boost', 'Back Attack Damage Boost'], ['PvE Damage Boost']],
      note: 'Use PvE if position varies.',
    },
    defense: { priorities: [['PvE Damage Tolerance'], ['Endurance']], note: 'Favor PvE tolerance.' },
  },
  {
    id: 'special',
    label: 'Special',
    damage: { priorities: [['Double Chance']], note: 'Lock Double Chance first.' },
    defense: { priorities: [['Damage Tolerance'], ['Endurance']], note: 'Favor Damage Tolerance.' },
  },
]

const SLOT_DEFINITIONS = [
  { id: 1, tier: 'S', priority: 2, guidance: 'Keep strong rolls at level 9, after Slot 4.' },
  { id: 2, tier: 'A', priority: 5, guidance: 'Finish last.' },
  { id: 3, tier: 'A+', priority: 3, guidance: 'Finish after level 10.' },
  { id: 4, tier: 'S+', priority: 1, guidance: 'Lock first at level 9.' },
  { id: 5, tier: 'S', priority: 2, guidance: 'Keep strong rolls at level 9, after Slot 4.' },
  { id: 6, tier: 'A+', priority: 3, guidance: 'Finish after level 10.' },
  { id: 7, tier: 'A', priority: 4, guidance: 'Finish defense after DPS stats.' },
  { id: 8, tier: 'A', priority: 5, guidance: 'Finish last.' },
  { id: 9, tier: 'A+', priority: 3, guidance: 'Finish after level 10.' },
] as const

const ATTACK_TARGET: StatTarget = {
  note: 'Favor Max Attack.',
  priorities: [['Max Attack'], ['Attack Bonus']],
}

const ACCURACY_TARGET: StatTarget = {
  priorities: [['Power Shard Damage Bonus'], ['Critical Hit', 'Accuracy Bonus', 'PvE Accuracy']],
  note: 'Cap crit and accuracy first.',
}

const HP_TARGET: StatTarget = { priorities: [['HP Increase']], note: 'Finish this slot last.' }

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
    ...(slot.id === 4 ? board.damage : slot.id === 7 ? board.defense : COMMON_TARGETS[slot.id]),
  })),
}))

export const GENUS_LINE_KEYS = GENUS_ROWS.flatMap((row) => row.lines.map((line) => line.key))

export type GenusStat = keyof typeof HEROIC_RANGES
export type GenusSelections = Partial<Record<string, GenusStat | true>>
