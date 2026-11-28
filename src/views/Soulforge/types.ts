export type StatTone = 'a' | 'aplus' | 'pvp' | 's' | 'skill' | 'top'
export type TabId = 'basic' | 'bracelet'

export type StatLine = PillLine & {
  category: 'attack' | 'defense'
}

export type PillLine = {
  baseChance?: number
  isUnique: boolean
  key: string
  label: string
  tone: StatTone
}

export type StatGroups =
  [StatLine[], StatLine[], StatLine[], StatLine[], StatLine[]] | [StatLine[], StatLine[], StatLine[], StatLine[]]

export type GearSlot = {
  bonusGroup?: { label: string; rows: PillLine[][] }
  id: string
  label: string
  lines: [] | StatGroups
  note: string
  progressTarget?: number
}

export type OwnedLines = Record<string, boolean>
