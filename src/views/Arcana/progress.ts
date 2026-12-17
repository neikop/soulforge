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

export function getCardProgress(card: ArcanaCard, roll: ArcanaRoll) {
  return card.targets.reduce(
    (count, { skill, levels }) => ({
      matched: count.matched + Math.min(roll[skill] ?? 0, levels),
      target: count.target + levels,
    }),
    { matched: 0, target: 0 },
  )
}

export function getSkillTotals(rolls: ArcanaRolls) {
  const totals = new Map<ArcanaSkill, { current: number; skill: ArcanaSkill; target: number }>()

  for (const card of ARCANA_CARDS) {
    for (const skill of card.pool) {
      const current = rolls[card.id]?.[skill] ?? 0
      const target = card.targets.find((option) => option.skill === skill)?.levels ?? 0
      if (!current && !target) continue

      const previous = totals.get(skill)
      totals.set(skill, {
        current: (previous?.current ?? 0) + current,
        skill,
        target: (previous?.target ?? 0) + target,
      })
    }
  }

  return [...totals.values()].sort(
    (first, second) =>
      ARCANA_TIERS[getArcanaTier(first.skill)].rank - ARCANA_TIERS[getArcanaTier(second.skill)].rank ||
      second.target - first.target ||
      ARCANA_SKILLS[first.skill].localeCompare(ARCANA_SKILLS[second.skill]),
  )
}
