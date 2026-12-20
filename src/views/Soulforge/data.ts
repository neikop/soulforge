import type { GearSlot, PillLine, StatGroups, StatLine } from './types'

const CRAFTED_GEAR_ROLLS = 6
const PASSIVE_SKILLS = [
  'Experienced Counterstrike +1',
  'Murderous Burst +1',
  'Impact Hit +1',
  'Attack Preparation +1',
  'Identify Weakness +1',
]
const RING_SKILLS = ['Overhead Slam +1', 'Rending Blow +1', 'Ruinous Blow +1']

function skillGroup(slotId: string, label: string, skills: string[]) {
  const lines = skills.map<PillLine>((label) => ({
    isUnique: false,
    key: `${slotId}|${label}`,
    label,
    tone: 'skill',
  }))
  return { label, rows: [lines] }
}

function flatAttack(slotId: string): StatLine {
  return { label: 'Attack', key: `${slotId}|Attack`, category: 'attack', tone: 'a', isUnique: false }
}

function mightAndPrecision(slotId: string): StatLine[] {
  return ['Might', 'Precision'].map((label) => ({
    category: 'attack',
    isUnique: false,
    key: `${slotId}|${label}`,
    label,
    tone: 'aplus',
  }))
}

function accessoryLines(slotId: string, speedStat?: 'Combat Speed %' | 'Move Speed %'): StatGroups {
  const flatLines = (stats: string[], category: StatLine['category'], tone: StatLine['tone'] = 'a'): StatLine[] =>
    stats.map((stat) => ({
      category,
      isUnique: false,
      key: `${slotId}|${stat}`,
      label: stat,
      tone,
    }))
  return [
    [],
    [...(speedStat ? flatLines([speedStat], 'attack', 's') : []), ...flatLines(['Evasion', 'Block'], 'defense')],
    [...mightAndPrecision(slotId), ...flatLines(['Defense', 'HP', 'MP'], 'defense')],
    [
      flatAttack(slotId),
      ...flatLines(['Critical Hit', 'Accuracy'], 'attack'),
      ...flatLines(['Natural HP Regen', 'Natural MP Regen'], 'defense'),
    ],
    [...flatLines(['Intelligence'], 'attack', 'pvp'), ...flatLines(['Critical Hit Resist', 'Flight Power'], 'defense')],
  ]
}

const RINGS = [1, 2].map<GearSlot>((number) => {
  const id = `ring-${number}`
  return {
    id,
    label: `Ring ${number}`,
    note: 'Accessory · 20% for any class skill',
    progressTarget: CRAFTED_GEAR_ROLLS,
    lines: accessoryLines(id),
    bonusGroup: skillGroup(id, 'Active skills', RING_SKILLS),
  }
})

const LUDRA_DEITY_TIERS = [
  { tone: 'top', labels: ['Destruction · Zikel', 'Wisdom · Lumiel', 'Illusion · Kaisinel'] },
  { tone: 's', labels: ['Justice · Nezekan', 'Freedom · Vaizel', 'Death · Triniel'] },
  { tone: 'a', labels: ['Destiny · Marchutan', 'Life · Yustiel'] },
] as const

const LUDRA_BRACELETS = [1, 2].map<GearSlot>((number) => {
  const id = `bracelet-${number}`
  return {
    id,
    label: `Bracelet ${number}`,
    progressTarget: 4,
    note: "Ludra's Bracelet · iLv 86 · 4 lines",
    lines: [],
    bonusGroup: {
      label: 'Deities · Roll 7–15',
      rows: LUDRA_DEITY_TIERS.map(({ labels, tone }) =>
        labels.map<PillLine>((label) => ({
          label,
          tone,
          key: `${id}|${label}`,
          baseChance: 12.5,
          isUnique: false,
        })),
      ),
    },
  }
})

type StatDefinition = Pick<StatLine, 'category' | 'isUnique' | 'label'>

function attack(label: string, isUnique = false): StatDefinition {
  return { category: 'attack', label, isUnique }
}

function defense(label: string, isUnique = false): StatDefinition {
  return { category: 'defense', label, isUnique }
}

function weaponLines(slotId: string): StatGroups {
  const line = (label: string, tone: StatLine['tone']): StatLine => ({
    ...attack(label),
    key: slotId + '|' + label,
    tone,
  })
  return [
    [line('Damage Boost %', 'top'), line('Combat Speed %', 'top'), line('Weapon Damage Boost %', 'top')],
    [line('Multi-hit Chance %', 's')],
    mightAndPrecision(slotId),
    [flatAttack(slotId), line('Status Effect Chance %', 'pvp')],
  ]
}

type ArmorStats = {
  attack: string[]
  defense: string[]
  pvp: StatDefinition[]
  top: StatDefinition
}

function armorLines(slotId: string, stats: ArmorStats): StatGroups {
  const line = (stat: StatDefinition, tone: StatLine['tone']): StatLine => {
    const storageLabel = stat.label === 'Restoration %' ? 'Regeneration %' : stat.label
    return { ...stat, key: slotId + '|' + storageLabel, tone }
  }
  return [
    [line(stats.top, 'top')],
    stats.attack.map((label) => line(attack(label), 's')),
    stats.defense.map((label) => line(defense(label), 'aplus')),
    [flatAttack(slotId), ...stats.pvp.map((stat) => line(stat, 'pvp'))],
  ]
}

export const GEAR_SLOTS: GearSlot[] = [
  {
    id: 'greatsword',
    label: 'Greatsword',
    note: 'Weapons',
    progressTarget: CRAFTED_GEAR_ROLLS,
    lines: weaponLines('greatsword'),
  },
  {
    id: 'guard',
    label: 'Guard',
    note: 'Subhand',
    progressTarget: CRAFTED_GEAR_ROLLS,
    lines: weaponLines('guard'),
  },
  {
    id: 'helmet',
    label: 'Helmet',
    note: 'Helm',
    progressTarget: CRAFTED_GEAR_ROLLS,
    bonusGroup: skillGroup('helmet', 'Passive skills', PASSIVE_SKILLS),
    lines: armorLines('helmet', {
      top: defense('Incoming Heal %', true),
      attack: ['Double Chance %', 'Attack Increase %'],
      defense: ['Endurance %'],
      pvp: [defense('Status Effect Resist %'), defense('Perfect Resist %'), defense('Weapon Damage Tolerance %')],
    }),
  },
  {
    id: 'pauldrons',
    label: 'Pauldrons',
    note: 'Shoulder',
    progressTarget: CRAFTED_GEAR_ROLLS,
    bonusGroup: skillGroup('pauldrons', 'Passive skills', PASSIVE_SKILLS),
    lines: armorLines('pauldrons', {
      top: attack('Critical Damage Boost %', true),
      attack: ['Double Chance %'],
      defense: ['Defense Increase %', 'Restoration %'],
      pvp: [defense('Status Effect Resist %'), attack('Endurance Penetration %'), defense('Perfect Resist %')],
    }),
  },
  {
    id: 'chest',
    label: 'Chest',
    note: 'Top',
    progressTarget: CRAFTED_GEAR_ROLLS,
    bonusGroup: skillGroup('chest', 'Passive skills', PASSIVE_SKILLS),
    lines: armorLines('chest', {
      top: attack('Damage Boost %'),
      attack: ['Perfect Chance %'],
      defense: ['Defense Increase %', 'Restoration %'],
      pvp: [defense('Status Effect Resist %'), defense('Double Resist %'), defense('Weapon Damage Tolerance %')],
    }),
  },
  {
    id: 'belt',
    progressTarget: 0,
    label: 'Belt',
    note: '',
    lines: [[], [], [], []],
  },
  {
    id: 'legs',
    label: 'Legs',
    note: 'Pants',
    progressTarget: CRAFTED_GEAR_ROLLS,
    bonusGroup: skillGroup('legs', 'Passive skills', PASSIVE_SKILLS),
    lines: armorLines('legs', {
      top: defense('Damage Tolerance %', true),
      attack: ['Perfect Chance %', 'Attack Increase %'],
      defense: ['Endurance %'],
      pvp: [defense('Status Effect Resist %'), defense('Double Resist %'), defense('Multi-hit Resist %')],
    }),
  },
  {
    id: 'gloves',
    label: 'Gloves',
    note: 'Gloves',
    progressTarget: CRAFTED_GEAR_ROLLS,
    bonusGroup: skillGroup('gloves', 'Passive skills', PASSIVE_SKILLS),
    lines: armorLines('gloves', {
      top: attack('Combat Speed %'),
      attack: ['Perfect Chance %'],
      defense: ['Defense Increase %', 'Restoration %'],
      pvp: [defense('Status Effect Resist %'), attack('Endurance Penetration %'), defense('Multi-hit Resist %')],
    }),
  },
  {
    id: 'cloak',
    label: 'Cloak',
    note: 'Cape',
    progressTarget: CRAFTED_GEAR_ROLLS,
    bonusGroup: skillGroup('cloak', 'Passive skills', PASSIVE_SKILLS),
    lines: armorLines('cloak', {
      top: defense('Critical Damage Tolerance %', true),
      attack: ['Double Chance %', 'Attack Increase %'],
      defense: ['Endurance %'],
      pvp: [defense('Status Effect Resist %'), attack('Endurance Penetration %'), defense('Weapon Damage Tolerance %')],
    }),
  },
  {
    id: 'shoes',
    label: 'Shoes',
    note: 'Boots',
    progressTarget: CRAFTED_GEAR_ROLLS,
    bonusGroup: skillGroup('shoes', 'Passive skills', PASSIVE_SKILLS),
    lines: armorLines('shoes', {
      top: attack('Move Speed %'),
      attack: ['Perfect Chance %'],
      defense: ['Defense Increase %', 'Restoration %'],
      pvp: [defense('Status Effect Resist %'), attack('Endurance Penetration %'), defense('Perfect Resist %')],
    }),
  },
  {
    id: 'earring-1',
    progressTarget: CRAFTED_GEAR_ROLLS,
    label: 'Earring 1',
    note: 'Accessory',
    lines: accessoryLines('earring-1', 'Move Speed %'),
    bonusGroup: skillGroup('earring-1', 'Passive skills', PASSIVE_SKILLS),
  },
  {
    id: 'earring-2',
    progressTarget: CRAFTED_GEAR_ROLLS,
    label: 'Earring 2',
    note: 'Accessory',
    lines: accessoryLines('earring-2', 'Move Speed %'),
    bonusGroup: skillGroup('earring-2', 'Passive skills', PASSIVE_SKILLS),
  },
  {
    id: 'necklace',
    progressTarget: CRAFTED_GEAR_ROLLS,
    label: 'Necklace',
    note: 'Accessory',
    lines: accessoryLines('necklace', 'Combat Speed %'),
    bonusGroup: skillGroup('necklace', 'Passive skills', PASSIVE_SKILLS),
  },
  {
    id: 'amulet',
    progressTarget: 0,
    label: 'Amulet',
    note: '',
    lines: [[], [], [], []],
  },
  ...RINGS,
  ...LUDRA_BRACELETS,
]

export function slotLines(slot: GearSlot): PillLine[] {
  return [...slot.lines.flat(), ...(slot.bonusGroup?.rows.flat() ?? [])]
}
