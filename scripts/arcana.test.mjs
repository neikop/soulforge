import assert from 'node:assert/strict'
import { test } from 'node:test'

import { ARCANA_CARDS, getArcanaSetCounts, getEquippedArcanaSet } from '../src/views/Arcana/data.ts'
import {
  adjustCardRolls,
  getCardProgress,
  getSkillTotals,
  parseArcanaRolls,
  parseEquippedArcanaSets,
} from '../src/views/Arcana/progress.ts'

const parchment = ARCANA_CARDS.find((card) => card.id === 'parchment')
const chalice = ARCANA_CARDS.find((card) => card.id === 'chalice')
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

test('skill totals include surplus points without making up missing per-card targets', () => {
  const rolls = {
    chalice: { ruinousBlow: 4 },
    bell: { attackPreparation: 4 },
    scales: { attackPreparation: 1, keenStrike: 2 },
  }
  const skillTotals = getSkillTotals(rolls)
  assert.equal(
    skillTotals.reduce((total, skill) => total + skill.target, 0),
    54,
  )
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
  assert.deepEqual(getCardProgress(chalice, rolls.chalice), { matched: 1, target: 9 })
  assert.deepEqual(getCardProgress(parchment, {}), { matched: 0, target: 9 })
})
