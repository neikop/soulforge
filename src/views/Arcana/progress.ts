import type { ArcanaCard, ArcanaEquippedSets, ArcanaRoll, ArcanaRolls, ArcanaSkill } from './data'

import {
  ARCANA_CARDS,
  ARCANA_SKILLS,
  ARCANA_TIERS,
  getArcanaTier,
  getEligibleArcanaSets,
  MAX_ARCANA_SKILL_LEVELS,
  MAX_ARCANA_SKILLS,
} from './data.ts'

export const ARCANA_STORAGE_KEY = 'aion2.gladiator.arcana-rolls.v1'
export const ARCANA_EQUIPPED_SETS_KEY = 'aion2.gladiator.arcana-equipped-sets.v1'

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

export function parseEquippedArcanaSets(stored: null | string): ArcanaEquippedSets {
  const equippedSets: ArcanaEquippedSets = {}
  if (!stored) return equippedSets

  try {
    const parsed: unknown = JSON.parse(stored)
    if (!isRecord(parsed)) return equippedSets

    for (const card of ARCANA_CARDS) {
      const saved = parsed[card.id]
      const eligible = getEligibleArcanaSets(card.id).find(({ id }) => id === saved)
      if (saved === null || eligible) equippedSets[card.id] = eligible?.id ?? null
    }
  } catch {
    // Invalid JSON falls back to the preset sets.
  }

  return equippedSets
}

export function parseArcanaRolls(stored: null | string): ArcanaRolls {
  const rolls: ArcanaRolls = {}
  if (!stored) return rolls

  try {
    const parsed: unknown = JSON.parse(stored)
    if (!isRecord(parsed)) return rolls

    for (const card of ARCANA_CARDS) {
      const saved = parsed[card.id]
      if (!isRecord(saved)) continue

      const roll: ArcanaRoll = {}
      for (const skill of card.pool) {
        if (Object.keys(roll).length === MAX_ARCANA_SKILLS) break
        const levels = saved[skill]
        if (
          typeof levels === 'number' &&
          Number.isInteger(levels) &&
          levels >= 1 &&
          levels <= MAX_ARCANA_SKILL_LEVELS
        ) {
          roll[skill] = levels
        }
      }
      if (Object.keys(roll).length) rolls[card.id] = roll
    }
  } catch {
    // Invalid JSON starts an empty tracker.
  }

  return rolls
}

export function adjustCardRolls(rolls: ArcanaRolls, card: ArcanaCard, skill: ArcanaSkill, delta: -1 | 1): ArcanaRolls {
  const roll = rolls[card.id] ?? {}
  const current = roll[skill] ?? 0
  const nextLevel = current + delta
  if (!card.pool.includes(skill) || nextLevel < 0 || nextLevel > MAX_ARCANA_SKILL_LEVELS) return rolls
  if (!current && Object.keys(roll).length >= MAX_ARCANA_SKILLS) return rolls

  const nextRoll = { ...roll }
  if (nextLevel) nextRoll[skill] = nextLevel
  else delete nextRoll[skill]

  const next = { ...rolls }
  if (Object.keys(nextRoll).length) next[card.id] = nextRoll
  else delete next[card.id]
  return next
}

export type ArcanaCardProgress = {
  card: ArcanaCard
  covered: number
  matched: number
  target: number
}

export function getArcanaProgress(rolls: ArcanaRolls) {
  const skillTotals = new Map<ArcanaSkill, { current: number; skill: ArcanaSkill; target: number }>()
  const missing: Partial<Record<ArcanaSkill, ArcanaCardProgress[]>> = {}
  const extras: { skill: ArcanaSkill; source: ArcanaCardProgress }[] = []

  // Reserve exact matches first. Each missing level can be covered once by the same skill on another card.
  const cards = ARCANA_CARDS.map((card) => {
    const source: ArcanaCardProgress = { card, matched: 0, target: 0, covered: 0 }
    for (const skill of card.pool) {
      const current = rolls[card.id]?.[skill] ?? 0
      const planned = card.targets.find((option) => option.skill === skill)?.levels ?? 0
      if (!current && !planned) continue

      const total = skillTotals.get(skill) ?? { current: 0, skill, target: 0 }
      total.current += current
      total.target += planned
      skillTotals.set(skill, total)

      source.target += planned
      source.matched += Math.min(current, planned)
      for (let i = current; i < planned; i++) (missing[skill] ??= []).push(source)
      for (let i = planned; i < current; i++) extras.push({ source, skill })
    }
    return source
  })

  // Credit the card that rolled the level first. Defer full cards so duplicates don't crowd out useful rolls.
  const shared = new Map<ArcanaCardProgress, ArcanaCardProgress[]>()
  const overflow: ArcanaSkill[] = []
  for (const { source, skill } of extras) {
    if (source.matched === source.target) {
      overflow.push(skill)
      continue
    }
    const owner = missing[skill]?.shift()
    if (!owner) continue
    source.matched++
    const owners = shared.get(source) ?? []
    owners.push(owner)
    shared.set(source, owners)
  }

  // A full card can pass credit back to the original target, including through a chain of swaps.
  for (const skill of overflow) {
    let owner = missing[skill]?.shift()
    while (owner) {
      owner.covered++
      if (owner.matched < owner.target) {
        owner.matched++
        break
      }
      owner = shared.get(owner)?.pop()
    }
  }

  const totals = [...skillTotals.values()].sort(
    (first, second) =>
      ARCANA_TIERS[getArcanaTier(first.skill)].rank - ARCANA_TIERS[getArcanaTier(second.skill)].rank ||
      second.target - first.target ||
      ARCANA_SKILLS[first.skill].localeCompare(ARCANA_SKILLS[second.skill]),
  )
  const progress = totals.reduce(
    (sum, { current, target }) => ({
      value: sum.value + Math.min(current, target),
      total: sum.total + target,
    }),
    { value: 0, total: 0 },
  )

  return { cards, progress, totals }
}
