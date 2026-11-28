import type { BraceletEntry, GearSlot, StatGroups, StatLine } from './types'

const PASSIVE_SKILLS = ['Experienced Counterstrike +1', 'Murderous Burst +1', 'Impact Hit +1', 'Attack Preparation +1']
const RING_SKILLS = ['Overhead Slam +1', 'Rending Blow +1', 'Ruinous Blow +1']

function skillLines(slotId: string, skills: string[]): StatLine[] {
  return skills.map((label) => ({
    category: 'attack',
    isUnique: false,
    key: `${slotId}|${label}`,
    label,
    tone: 'skill',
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
    [...flatLines(['Might', 'Precision'], 'attack', 'aplus'), ...flatLines(['Defense', 'HP', 'MP'], 'defense')],
    [
      ...flatLines(['Attack', 'Critical Hit', 'Accuracy'], 'attack'),
      ...flatLines(['Natural HP Regen', 'Natural MP Regen'], 'defense'),
    ],
    [...flatLines(['Intelligence'], 'attack'), ...flatLines(['Critical Hit Resist', 'Flight Power'], 'defense')],
  ]
}

export const GEAR_SLOTS: GearSlot[] = [
  {
    id: 'greatsword',
    skills: skillLines('greatsword', ['Overhead Slam +1']),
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
      [],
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
    skills: skillLines('guard', ['Overhead Slam +1']),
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
      [],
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
    skills: skillLines('helmet', PASSIVE_SKILLS),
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
    skills: skillLines('pauldrons', PASSIVE_SKILLS),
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
    skills: skillLines('chest', PASSIVE_SKILLS),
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
    skills: skillLines('legs', PASSIVE_SKILLS),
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
    skills: skillLines('gloves', PASSIVE_SKILLS),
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
    skills: skillLines('cloak', PASSIVE_SKILLS),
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
    skills: skillLines('shoes', PASSIVE_SKILLS),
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
    skills: skillLines('earring-1', PASSIVE_SKILLS),
  },
  {
    id: 'earring-2',
    label: 'Earring 2',
    note: 'Accessory',
    lines: accessoryLines('earring-2', 'Move Speed %'),
    skills: skillLines('earring-2', PASSIVE_SKILLS),
  },
  {
    id: 'necklace',
    label: 'Necklace',
    note: 'Accessory',
    lines: accessoryLines('necklace', 'Combat Speed %'),
    skills: skillLines('necklace', PASSIVE_SKILLS),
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
    skills: skillLines('ring-1', RING_SKILLS),
  },
  {
    id: 'ring-2',
    label: 'Ring 2',
    note: 'Accessory · 20% for any class skill',
    lines: accessoryLines('ring-2'),
    skills: skillLines('ring-2', RING_SKILLS),
  },
  {
    id: 'bracelet',
    label: 'Bracelet',
    note: 'iLv 86 · 4 lines',
    lines: [[], [], [], []],
  },
]

export const BRACELET_ENTRIES: BraceletEntry[] = [
  {
    tone: 'core',
    label: 'Destruction · Zikel',
    rank: 'S+',
  },
  {
    tone: 'core',
    label: 'Wisdom · Lumiel',
    rank: 'S+',
  },
  {
    tone: 'core',
    label: 'Illusion · Kaisinel',
    rank: 'S+',
  },
  {
    tone: 'core',
    label: 'Time · Siel',
    rank: 'S+',
  },
  {
    tone: 'optional',
    label: 'Justice · Nezekan',
    rank: 'S · Spare slots / Heroic / Legendary Stone',
  },
  {
    tone: 'optional',
    label: 'Freedom · Vaizel',
    rank: 'S · Conditional on Heroic Bracelet',
  },
  {
    tone: 'optional',
    label: 'Death · Triniel',
    rank: 'S · Conditional on Heroic Bracelet',
  },
  {
    tone: 'low',
    label: 'Destiny · Marchutan',
    rank: 'Low DPS priority',
  },
  {
    tone: 'low',
    label: 'Life · Yustiel',
    rank: 'Low DPS priority',
  },
  {
    tone: 'low',
    label: 'Space · Israphel',
    rank: 'Low DPS priority',
  },
]
