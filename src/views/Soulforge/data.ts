import type { GearSlot, PillLine, StatGroups, StatLine } from './types'

const PASSIVE_SKILLS = ['Experienced Counterstrike +1', 'Murderous Burst +1', 'Impact Hit +1', 'Attack Preparation +1']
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
      ...flatLines(['Attack', 'Critical Hit', 'Accuracy'], 'attack'),
      ...flatLines(['Natural HP Regen', 'Natural MP Regen'], 'defense'),
    ],
    [...flatLines(['Intelligence'], 'attack'), ...flatLines(['Critical Hit Resist', 'Flight Power'], 'defense')],
  ]
}

const LUDRA_DEITY_TIERS = [
  { tone: 'top', labels: ['Destruction · Zikel', 'Wisdom · Lumiel', 'Illusion · Kaisinel'] },
  { tone: 's', labels: ['Justice · Nezekan', 'Freedom · Vaizel', 'Death · Triniel'] },
  { tone: 'a', labels: ['Destiny · Marchutan', 'Life · Yustiel'] },
] as const

export const LUDRA_BRACELETS = [1, 2].map<GearSlot>((number) => {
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

export const GEAR_SLOTS: GearSlot[] = [
  {
    id: 'greatsword',
    bonusGroup: skillGroup('greatsword', 'Active skill · Target Lv. 16 / 20', ['Overhead Slam +1']),
    label: 'Greatsword',
    note: 'Weapons',
    lines: [
      [
        {
          label: 'Damage Boost %',
          key: 'greatsword|Damage Boost %',
          tone: 'top',
          isUnique: false,
          category: 'attack',
        },
        {
          label: 'Combat Speed %',
          key: 'greatsword|Combat Speed %',
          tone: 'top',
          isUnique: false,
          category: 'attack',
        },
        {
          label: 'Weapon Damage Boost %',
          key: 'greatsword|Weapon Damage Boost %',
          tone: 'top',
          isUnique: false,
          category: 'attack',
        },
      ],
      [
        {
          label: 'Multi-hit Chance %',
          key: 'greatsword|Multi-hit Chance %',
          tone: 's',
          isUnique: false,
          category: 'attack',
        },
      ],
      mightAndPrecision('greatsword'),
      [
        {
          label: 'Status Effect Chance %',
          key: 'greatsword|Status Effect Chance %',
          tone: 'pvp',
          isUnique: false,
          category: 'attack',
        },
      ],
    ],
  },
  {
    id: 'guard',
    bonusGroup: skillGroup('guard', 'Active skill · Target Lv. 16 / 20', ['Overhead Slam +1']),
    label: 'Guard',
    note: 'Subhand',
    lines: [
      [
        {
          label: 'Damage Boost %',
          key: 'guard|Damage Boost %',
          tone: 'top',
          isUnique: false,
          category: 'attack',
        },
        {
          label: 'Combat Speed %',
          key: 'guard|Combat Speed %',
          tone: 'top',
          isUnique: false,
          category: 'attack',
        },
        {
          label: 'Weapon Damage Boost %',
          key: 'guard|Weapon Damage Boost %',
          tone: 'top',
          isUnique: false,
          category: 'attack',
        },
      ],
      [
        {
          label: 'Multi-hit Chance %',
          key: 'guard|Multi-hit Chance %',
          tone: 's',
          isUnique: false,
          category: 'attack',
        },
      ],
      mightAndPrecision('guard'),
      [
        {
          label: 'Status Effect Chance %',
          key: 'guard|Status Effect Chance %',
          tone: 'pvp',
          isUnique: false,
          category: 'attack',
        },
      ],
    ],
  },
  {
    id: 'helmet',
    bonusGroup: skillGroup('helmet', 'Passive skills', PASSIVE_SKILLS),
    label: 'Helmet',
    note: 'Helm',
    lines: [
      [
        {
          label: 'Incoming Heal %',
          key: 'helmet|Incoming Heal %',
          tone: 'top',
          isUnique: true,
          category: 'defense',
        },
      ],
      [
        {
          label: 'Double Chance %',
          key: 'helmet|Double Chance %',
          tone: 's',
          isUnique: false,
          category: 'attack',
        },
        {
          label: 'Attack Increase %',
          key: 'helmet|Attack Increase %',
          tone: 's',
          isUnique: false,
          category: 'attack',
        },
      ],
      [
        {
          label: 'Endurance %',
          key: 'helmet|Endurance %',
          tone: 'aplus',
          isUnique: false,
          category: 'defense',
        },
      ],
      [
        {
          label: 'Status Effect Resist %',
          key: 'helmet|Status Effect Resist %',
          tone: 'pvp',
          isUnique: false,
          category: 'defense',
        },
        {
          label: 'Perfect Resist %',
          key: 'helmet|Perfect Resist %',
          tone: 'pvp',
          isUnique: false,
          category: 'defense',
        },
        {
          label: 'Weapon Damage Tolerance %',
          key: 'helmet|Weapon Damage Tolerance %',
          tone: 'pvp',
          isUnique: false,
          category: 'defense',
        },
      ],
    ],
  },
  {
    id: 'pauldrons',
    bonusGroup: skillGroup('pauldrons', 'Passive skills', PASSIVE_SKILLS),
    label: 'Pauldrons',
    note: 'Shoulder',
    lines: [
      [
        {
          label: 'Critical Damage Boost %',
          key: 'pauldrons|Critical Damage Boost %',
          tone: 'top',
          isUnique: true,
          category: 'attack',
        },
      ],
      [
        {
          label: 'Double Chance %',
          key: 'pauldrons|Double Chance %',
          tone: 's',
          isUnique: false,
          category: 'attack',
        },
      ],
      [
        {
          label: 'Defense Increase %',
          key: 'pauldrons|Defense Increase %',
          tone: 'aplus',
          isUnique: false,
          category: 'defense',
        },
        {
          label: 'Regeneration %',
          key: 'pauldrons|Regeneration %',
          tone: 'aplus',
          isUnique: false,
          category: 'defense',
        },
      ],
      [
        {
          label: 'Status Effect Resist %',
          key: 'pauldrons|Status Effect Resist %',
          tone: 'pvp',
          isUnique: false,
          category: 'defense',
        },
        {
          label: 'Endurance Penetration %',
          key: 'pauldrons|Endurance Penetration %',
          tone: 'pvp',
          isUnique: false,
          category: 'attack',
        },
        {
          label: 'Perfect Resist %',
          key: 'pauldrons|Perfect Resist %',
          tone: 'pvp',
          isUnique: false,
          category: 'defense',
        },
      ],
    ],
  },
  {
    id: 'chest',
    bonusGroup: skillGroup('chest', 'Passive skills', PASSIVE_SKILLS),
    label: 'Chest',
    note: 'Top',
    lines: [
      [
        {
          label: 'Damage Boost %',
          key: 'chest|Damage Boost %',
          tone: 'top',
          isUnique: false,
          category: 'attack',
        },
      ],
      [
        {
          label: 'Perfect Chance %',
          key: 'chest|Perfect Chance %',
          tone: 's',
          isUnique: false,
          category: 'attack',
        },
      ],
      [
        {
          label: 'Defense Increase %',
          key: 'chest|Defense Increase %',
          tone: 'aplus',
          isUnique: false,
          category: 'defense',
        },
        {
          label: 'Regeneration %',
          key: 'chest|Regeneration %',
          tone: 'aplus',
          isUnique: false,
          category: 'defense',
        },
      ],
      [
        {
          label: 'Status Effect Resist %',
          key: 'chest|Status Effect Resist %',
          tone: 'pvp',
          isUnique: false,
          category: 'defense',
        },
        {
          label: 'Double Resist %',
          key: 'chest|Double Resist %',
          tone: 'pvp',
          isUnique: false,
          category: 'defense',
        },
        {
          label: 'Weapon Damage Tolerance %',
          key: 'chest|Weapon Damage Tolerance %',
          tone: 'pvp',
          isUnique: false,
          category: 'defense',
        },
      ],
    ],
  },
  {
    id: 'belt',
    label: 'Belt',
    note: '',
    lines: [[], [], [], []],
  },
  {
    id: 'legs',
    bonusGroup: skillGroup('legs', 'Passive skills', PASSIVE_SKILLS),
    label: 'Legs',
    note: 'Pants',
    lines: [
      [
        {
          label: 'Damage Tolerance %',
          key: 'legs|Damage Tolerance %',
          tone: 'top',
          isUnique: true,
          category: 'defense',
        },
      ],
      [
        {
          label: 'Perfect Chance %',
          key: 'legs|Perfect Chance %',
          tone: 's',
          isUnique: false,
          category: 'attack',
        },
        {
          label: 'Attack Increase %',
          key: 'legs|Attack Increase %',
          tone: 's',
          isUnique: false,
          category: 'attack',
        },
      ],
      [
        {
          label: 'Endurance %',
          key: 'legs|Endurance %',
          tone: 'aplus',
          isUnique: false,
          category: 'defense',
        },
      ],
      [
        {
          label: 'Status Effect Resist %',
          key: 'legs|Status Effect Resist %',
          tone: 'pvp',
          isUnique: false,
          category: 'defense',
        },
        {
          label: 'Double Resist %',
          key: 'legs|Double Resist %',
          tone: 'pvp',
          isUnique: false,
          category: 'defense',
        },
        {
          label: 'Multi-hit Resist %',
          key: 'legs|Multi-hit Resist %',
          tone: 'pvp',
          isUnique: false,
          category: 'defense',
        },
      ],
    ],
  },
  {
    id: 'gloves',
    bonusGroup: skillGroup('gloves', 'Passive skills', PASSIVE_SKILLS),
    label: 'Gloves',
    note: 'Gloves',
    lines: [
      [
        {
          label: 'Combat Speed %',
          key: 'gloves|Combat Speed %',
          tone: 'top',
          isUnique: false,
          category: 'attack',
        },
      ],
      [
        {
          label: 'Perfect Chance %',
          key: 'gloves|Perfect Chance %',
          tone: 's',
          isUnique: false,
          category: 'attack',
        },
      ],
      [
        {
          label: 'Defense Increase %',
          key: 'gloves|Defense Increase %',
          tone: 'aplus',
          isUnique: false,
          category: 'defense',
        },
        {
          label: 'Regeneration %',
          key: 'gloves|Regeneration %',
          tone: 'aplus',
          isUnique: false,
          category: 'defense',
        },
      ],
      [
        {
          label: 'Status Effect Resist %',
          key: 'gloves|Status Effect Resist %',
          tone: 'pvp',
          isUnique: false,
          category: 'defense',
        },
        {
          label: 'Endurance Penetration %',
          key: 'gloves|Endurance Penetration %',
          tone: 'pvp',
          isUnique: false,
          category: 'attack',
        },
        {
          label: 'Multi-hit Resist %',
          key: 'gloves|Multi-hit Resist %',
          tone: 'pvp',
          isUnique: false,
          category: 'defense',
        },
      ],
    ],
  },
  {
    id: 'cloak',
    bonusGroup: skillGroup('cloak', 'Passive skills', PASSIVE_SKILLS),
    label: 'Cloak',
    note: 'Cape',
    lines: [
      [
        {
          label: 'Critical Damage Tolerance %',
          key: 'cloak|Critical Damage Tolerance %',
          tone: 'top',
          isUnique: true,
          category: 'defense',
        },
      ],
      [
        {
          label: 'Double Chance %',
          key: 'cloak|Double Chance %',
          tone: 's',
          isUnique: false,
          category: 'attack',
        },
        {
          label: 'Attack Increase %',
          key: 'cloak|Attack Increase %',
          tone: 's',
          isUnique: false,
          category: 'attack',
        },
      ],
      [
        {
          label: 'Endurance %',
          key: 'cloak|Endurance %',
          tone: 'aplus',
          isUnique: false,
          category: 'defense',
        },
      ],
      [
        {
          label: 'Status Effect Resist %',
          key: 'cloak|Status Effect Resist %',
          tone: 'pvp',
          isUnique: false,
          category: 'defense',
        },
        {
          label: 'Endurance Penetration %',
          key: 'cloak|Endurance Penetration %',
          tone: 'pvp',
          isUnique: false,
          category: 'attack',
        },
        {
          label: 'Weapon Damage Tolerance %',
          key: 'cloak|Weapon Damage Tolerance %',
          tone: 'pvp',
          isUnique: false,
          category: 'defense',
        },
      ],
    ],
  },
  {
    id: 'shoes',
    bonusGroup: skillGroup('shoes', 'Passive skills', PASSIVE_SKILLS),
    label: 'Shoes',
    note: 'Boots',
    lines: [
      [
        {
          label: 'Move Speed %',
          key: 'shoes|Move Speed %',
          tone: 'top',
          isUnique: false,
          category: 'attack',
        },
      ],
      [
        {
          label: 'Perfect Chance %',
          key: 'shoes|Perfect Chance %',
          tone: 's',
          isUnique: false,
          category: 'attack',
        },
      ],
      [
        {
          label: 'Defense Increase %',
          key: 'shoes|Defense Increase %',
          tone: 'aplus',
          isUnique: false,
          category: 'defense',
        },
        {
          label: 'Regeneration %',
          key: 'shoes|Regeneration %',
          tone: 'aplus',
          isUnique: false,
          category: 'defense',
        },
      ],
      [
        {
          label: 'Status Effect Resist %',
          key: 'shoes|Status Effect Resist %',
          tone: 'pvp',
          isUnique: false,
          category: 'defense',
        },
        {
          label: 'Endurance Penetration %',
          key: 'shoes|Endurance Penetration %',
          tone: 'pvp',
          isUnique: false,
          category: 'attack',
        },
        {
          label: 'Perfect Resist %',
          key: 'shoes|Perfect Resist %',
          tone: 'pvp',
          isUnique: false,
          category: 'defense',
        },
      ],
    ],
  },
  {
    id: 'earring-1',
    label: 'Earring 1',
    note: 'Accessory',
    lines: accessoryLines('earring-1', 'Move Speed %'),
    bonusGroup: skillGroup('earring-1', 'Passive skills', PASSIVE_SKILLS),
  },
  {
    id: 'earring-2',
    label: 'Earring 2',
    note: 'Accessory',
    lines: accessoryLines('earring-2', 'Move Speed %'),
    bonusGroup: skillGroup('earring-2', 'Passive skills', PASSIVE_SKILLS),
  },
  {
    id: 'necklace',
    label: 'Necklace',
    note: 'Accessory',
    lines: accessoryLines('necklace', 'Combat Speed %'),
    bonusGroup: skillGroup('necklace', 'Passive skills', PASSIVE_SKILLS),
  },
  {
    id: 'amulet',
    label: 'Amulet',
    note: '',
    lines: [[], [], [], []],
  },
  {
    id: 'ring-1',
    label: 'Ring 1',
    note: 'Accessory · 20% for any class skill',
    lines: accessoryLines('ring-1'),
    bonusGroup: skillGroup('ring-1', 'Active skills', RING_SKILLS),
  },
  {
    id: 'ring-2',
    label: 'Ring 2',
    note: 'Accessory · 20% for any class skill',
    lines: accessoryLines('ring-2'),
    bonusGroup: skillGroup('ring-2', 'Active skills', RING_SKILLS),
  },
  ...LUDRA_BRACELETS,
]

export function slotLines(slot: GearSlot): PillLine[] {
  return [...slot.lines.flat(), ...(slot.bonusGroup?.rows.flat() ?? [])]
}
