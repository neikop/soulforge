export type StatTone = 'a' | 'aplus' | 'pvp' | 's' | 'skill' | 'top'
export type TabId = 'basic' | 'bracelet'

export type StatLine = {
  category: 'attack' | 'defense'
  isUnique: boolean
  key: string
  label: string
  tone: StatTone
}

export type StatGroups =
  [StatLine[], StatLine[], StatLine[], StatLine[], StatLine[]] | [StatLine[], StatLine[], StatLine[], StatLine[]]

export type GearSlot = {
  id: string
  label: string
  lines: StatGroups
  note: string
  skills?: StatLine[]
}

export type BraceletEntry = {
  label: string
  rank: string
  tone: 'core' | 'low' | 'optional'
}

export type OwnedLines = Record<string, boolean>
