type StatChances = Readonly<Partial<Record<string, number>>>

const weapon: StatChances = {
  Attack: 5.6,
  Might: 4.8,
  Precision: 5.6,
  'Weapon Damage Boost %': 3.2,
  'Combat Speed %': 3.2,
  'Status Effect Chance %': 3.2,
  'Damage Boost %': 1.6,
  'Multi-hit Chance %': 4.8,
  'Front Attack': 5.6,
  'Critical Attack': 6.4,
}

const passiveSkillChances = {
  'Experienced Counterstrike +1': 2,
  'Murderous Burst +1': 2,
  'Impact Hit +1': 2,
  'Attack Preparation +1': 2,
  'Identify Weakness +1': 2,
}

const armor: StatChances = {
  ...passiveSkillChances,
  Attack: 3.2,
  'Incoming Heal %': 2.4,
  'Damage Boost %': 2.4,
  'Critical Damage Boost %': 2.4,
  'Combat Speed %': 2.4,
  'Damage Tolerance %': 2.4,
  'Move Speed %': 2.4,
  'Critical Damage Tolerance %': 2.4,
  'Status Effect Resist %': 2.4,
  'Attack Increase %': 0.96,
  'Defense Increase %': 0.96,
  'Double Chance %': 0.96,
  'Double Resist %': 0.96,
  'Endurance %': 0.96,
  'Endurance Penetration %': 0.96,
  'Multi-hit Resist %': 0.96,
  'Perfect Chance %': 0.96,
  'Perfect Resist %': 0.96,
  'Restoration %': 0.96,
  'Weapon Damage Tolerance %': 0.96,
}

const accessory = {
  Might: 1.6,
  Precision: 1.6,
  Intelligence: 1.6,
  Attack: 4.8,
  Accuracy: 4.8,
  'Critical Hit': 4.8,
  Defense: 4.8,
  Evasion: 4.8,
  'Flight Power': 4.8,
  Block: 7.2,
  HP: 7.2,
  MP: 7.2,
  'Critical Hit Resist': 7.2,
  'Natural HP Regen': 8,
  'Natural MP Regen': 8,
}

const ring = { ...accessory, Block: 7.6, HP: 7.6, MP: 7.6, 'Critical Hit Resist': 7.6 }
const passiveAccessory = {
  ...accessory,
  ...passiveSkillChances,
}
const earring = { ...passiveAccessory, 'Move Speed %': 1.6 }

// Look up only available lines from the gear list. A gear family shares weights across its eligible slots.
export const BASE_CHANCES: Readonly<Partial<Record<string, StatChances>>> = {
  greatsword: weapon,
  guard: weapon,
  helmet: armor,
  pauldrons: armor,
  chest: armor,
  gloves: armor,
  legs: armor,
  shoes: armor,
  cloak: armor,
  necklace: { ...passiveAccessory, 'Combat Speed %': 1.6 },
  'earring-1': earring,
  'earring-2': earring,
  'ring-1': ring,
  'ring-2': ring,
}
