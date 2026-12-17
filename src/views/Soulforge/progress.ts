import type { OwnedLines } from './types'

import { parseStoredRecord } from '../../storage/progressStore.ts'
import { GEAR_SLOTS, slotLines } from './data.ts'

export const OWNED_STORAGE_KEY = 'aion2.gladiator.gear-owned.v1'

export function parseOwnedLines(value: null | string): OwnedLines {
  const parsed = parseStoredRecord(value)
  const entries = Object.entries(parsed).filter((entry): entry is [string, boolean] => typeof entry[1] === 'boolean')
  const owned: OwnedLines = Object.fromEntries(entries)
  for (const [key, isOwned] of entries) {
    const nextKey = key
      .replace(/^earrings\|/, 'earring-1|')
      .replace(/^rings\|/, 'ring-1|')
      .replace(/\b(Attack|Defense) increase\b/g, '$1 Increase')
      .replace(/^(helmet|legs|cloak)\|Endurance$/, '$1|Endurance %')
    if (nextKey !== key) {
      if (!Object.hasOwn(owned, nextKey)) owned[nextKey] = isOwned
      delete owned[key]
    }
  }
  return owned
}

const gearTargets = GEAR_SLOTS.map((slot) => ({ slot, lines: slotLines(slot) }))

export function getGearProgress(ownedLines: OwnedLines) {
  const slots = gearTargets.map(({ slot, lines }) => {
    const selected = lines.filter(({ key }) => ownedLines[key] === true).length
    return { slot, selected, count: Math.min(selected, slot.progressTarget) }
  })
  const total = slots.reduce((sum, { slot }) => sum + slot.progressTarget, 0)
  const value = slots.reduce((sum, { count }) => sum + count, 0)
  return { slots, total, value }
}
