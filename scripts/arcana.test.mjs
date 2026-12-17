import assert from 'node:assert/strict'
import { test } from 'node:test'

import {
  ARCANA_CARDS,
  ARCANA_SKILL_GROUPS,
  getArcanaSetCounts,
  getEquippedArcanaSet,
} from '../src/views/Arcana/data.ts'
import {
  adjustCardRolls,
  getArcanaProgress,
  getArcanaSetProgress,
  parseArcanaRolls,
  parseEquippedArcanaSets,
} from '../src/views/Arcana/progress.ts'

const parchment = ARCANA_CARDS.find((card) => card.id === 'parchment')
const scales = ARCANA_CARDS.find((card) => card.id === 'scales')

test('Arcana set selections preserve explicit empty slots, reject unavailable sets and count equipped cards', () => {
  for (const saved of [null, '', '{broken', 'null', '[]', '42']) assert.deepEqual(parseEquippedArcanaSets(saved), {})

  const saved = {
    chalice: 'vigor',
    parchment: 'vigor',
    compass: 'magic',
    bell: null,
    scales: 'vigor',
    unknown: 'magic',
  }
  const equippedSets = parseEquippedArcanaSets(JSON.stringify(saved))
  assert.deepEqual(equippedSets, { chalice: 'vigor', parchment: 'vigor', compass: 'magic', bell: null })
  assert.deepEqual(parseEquippedArcanaSets(JSON.stringify(equippedSets)), equippedSets)
  assert.equal(getEquippedArcanaSet(scales, equippedSets), 'punishment')
  assert.deepEqual(
    getArcanaSetCounts(equippedSets).map(({ id, equipped }) => [id, equipped]),
    [
      ['punishment', 2],
      ['vigor', 2],
      ['magic', 1],
      ['indomitability', 0],
      ['protection', 0],
    ],
  )
  assert.deepEqual(
    getArcanaSetCounts({})
      .slice(0, 2)
      .map(({ id, equipped }) => [id, equipped]),
    [
      ['punishment', 4],
      ['indomitability', 2],
    ],
  )
})

test('Arcana storage validates skill IDs, level bounds and the independent card slots', () => {
  for (const saved of [null, '', '{broken', 'null', '[]', '42']) assert.deepEqual(parseArcanaRolls(saved), {})

  const rolls = parseArcanaRolls(
    JSON.stringify({
      chalice: { experiencedCounterstrike: 3, attackPreparation: 1, unknown: 4, ruinousBlow: 0 },
      parchment: { overheadSlam: 4, ruinousBlow: 5, leapingSlam: 1.5, keenStrike: '2', rendingBlow: 4 },
      scales: { experiencedCounterstrike: 2 },
      unknown: { experiencedCounterstrike: 4 },
    }),
  )
  assert.deepEqual(rolls, {
    chalice: { experiencedCounterstrike: 3, attackPreparation: 1 },
    parchment: { overheadSlam: 4 },
    scales: { experiencedCounterstrike: 2 },
  })
  assert.deepEqual(parseArcanaRolls(JSON.stringify(rolls)), rolls)
  const oversized = { keenStrike: 1, leapingSlam: 1, overheadSlam: 4, ankleSlice: 1, aerialSnare: 1 }
  assert.equal(Object.keys(parseArcanaRolls(JSON.stringify({ parchment: oversized })).parchment).length, 4)
})

test('a fifth skill stays blocked until another roll is removed', () => {
  const rolls = { parchment: { overheadSlam: 4, ruinousBlow: 2, leapingSlam: 1, ankleSlice: 1 } }
  assert.equal(adjustCardRolls(rolls, parchment, 'keenStrike', 1), rolls)
  assert.equal(adjustCardRolls(rolls, parchment, 'overheadSlam', 1), rolls)
  assert.equal(adjustCardRolls(rolls, parchment, 'experiencedCounterstrike', 1), rolls)
  assert.equal(adjustCardRolls(rolls, parchment, 'keenStrike', -1), rolls)

  const cleared = adjustCardRolls(rolls, parchment, 'leapingSlam', -1)
  const replaced = adjustCardRolls(cleared, parchment, 'keenStrike', 1)
  assert.deepEqual(replaced, { parchment: { overheadSlam: 4, ruinousBlow: 2, ankleSlice: 1, keenStrike: 1 } })
  assert.deepEqual(adjustCardRolls({ parchment: { keenStrike: 1 } }, parchment, 'keenStrike', -1), {})
})

function checkProgress(rolls, expected) {
  const { cards, progress, totals } = getArcanaProgress(rolls)
  assert.deepEqual(progress, { total: 54, value: expected })
  assert.equal(
    cards.reduce((sum, card) => sum + card.matched, 0),
    progress.value,
  )
  for (const { matched, target, covered } of cards) {
    assert.ok(covered >= 0 && covered <= matched && matched <= target)
  }
  return { totals, byCard: Object.fromEntries(cards.map((entry) => [entry.card.id, entry])) }
}

test('a whole skill target can come from one card, while unplanned skills only appear in totals', () => {
  const rolls = {
    chalice: { ruinousBlow: 4 },
    bell: { attackPreparation: 4 },
    scales: { attackPreparation: 1, keenStrike: 2 },
  }
  const { totals: skillTotals, byCard } = checkProgress(rolls, 9)
  assert.deepEqual(
    skillTotals.find(({ skill }) => skill === 'ruinousBlow'),
    { current: 4, skill: 'ruinousBlow', target: 4 },
  )
  assert.deepEqual(
    skillTotals.find(({ skill }) => skill === 'attackPreparation'),
    { current: 5, skill: 'attackPreparation', target: 5 },
  )
  assert.deepEqual(
    skillTotals.find(({ skill }) => skill === 'keenStrike'),
    { current: 2, skill: 'keenStrike', target: 0 },
  )
  assert.equal(byCard.chalice.matched, 4)
  assert.equal(byCard.parchment.matched, 0)
  assert.equal(byCard.scales.matched, 1)
})

test('duplicate levels respect the global cap and exact matches get credit first', () => {
  const rolls = { chalice: { overheadSlam: 4 }, parchment: { overheadSlam: 3 }, scales: { overheadSlam: 1 } }
  const { byCard, totals } = checkProgress(rolls, 4)
  assert.equal(totals.find(({ skill }) => skill === 'overheadSlam').current, 8)
  assert.equal(byCard.parchment.matched, 3)
  assert.equal(byCard.chalice.matched, 1)
  assert.equal(byCard.scales.matched, 0)
  const adjusted = adjustCardRolls(rolls, parchment, 'overheadSlam', -1)
  assert.equal(checkProgress(adjusted, 4).byCard.chalice.matched, 2)
})

const preset = Object.fromEntries(
  ARCANA_CARDS.map(({ id, targets }) => [id, Object.fromEntries(targets.map(({ skill, levels }) => [skill, levels]))]),
)

test('swapping off-plan rolls between eligible cards still completes the build', () => {
  const swapped = {
    ...preset,
    chalice: { ...preset.chalice, ruinousBlow: 0, attackPreparation: 1 },
    scales: { ...preset.scales, attackPreparation: 0, ruinousBlow: 1 },
  }
  const { byCard } = checkProgress(parseArcanaRolls(JSON.stringify(swapped)), 54)
  assert.equal(byCard.chalice.matched, 9)
  assert.equal(byCard.scales.matched, 9)
  assert.equal(byCard.chalice.covered, 0)
})

test('useful points beyond a full card cover the matching plan, even through another full card', () => {
  const rolls = {
    ...preset,
    parchment: { ...preset.parchment, ruinousBlow: 4 },
    chalice: { ...preset.chalice, ruinousBlow: 0, impactHit: 2 },
    scales: { ...preset.scales, impactHit: 0 },
  }
  const { byCard } = checkProgress(parseArcanaRolls(JSON.stringify(rolls)), 54)
  assert.equal(byCard.parchment.covered, 0)
  assert.equal(byCard.chalice.covered, 1)
  assert.equal(byCard.scales.covered, 1)
  const short = { ...rolls, compass: { ...preset.compass, crushingWave: 0, mockingBlade: 3 } }
  assert.equal(checkProgress(short, 53).byCard.compass.matched, 8)
})

test('Arcana groups expose the entire eligible pool once and keep targets in the main list', () => {
  for (const { card, mainAlternatives, otherSkills } of ARCANA_SKILL_GROUPS) {
    const main = [...card.targets.map(({ skill }) => skill), ...mainAlternatives]
    assert.equal(main.length, Math.min(6, card.pool.length))
    assert.deepEqual([...main, ...otherSkills].sort(), [...card.pool].sort())
  }
})

test('set progress counts thresholds separately and keeps all inactive sets available', () => {
  assert.equal(getArcanaSetProgress({}).activeCount, 3)
  const partial = getArcanaSetProgress({ scales: null, chalice: null })
  assert.equal(partial.activeCount, 1)
  assert.deepEqual(
    partial.activeSets.map((set) => set.id),
    ['punishment'],
  )
  const empty = getArcanaSetProgress(Object.fromEntries(ARCANA_CARDS.map((card) => [card.id, null])))
  assert.equal(empty.activeCount, 0)
  assert.equal(empty.activeSets.length, 0)
  assert.equal(empty.otherSets.length, 5)
})
