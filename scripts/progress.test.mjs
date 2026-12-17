import assert from 'node:assert/strict'
import { test } from 'node:test'

import { GENUS_ROWS } from '../src/views/GenusInsight/data.ts'
import { getVisibleGenusSelection, parseGenusSelections } from '../src/views/GenusInsight/progress.ts'
import { parseOwnedLines } from '../src/views/Soulforge/progress.ts'

test('old paired slots keep progress on item one, while item two remains independent', () => {
  const owned = parseOwnedLines(
    JSON.stringify({ 'earrings|Move Speed %': true, 'rings|Attack': true, 'earring-2|Might': true }),
  )
  assert.deepEqual(owned, { 'earring-1|Move Speed %': true, 'ring-1|Attack': true, 'earring-2|Might': true })
  assert.equal(owned['earring-2|Move Speed %'], undefined)
  assert.deepEqual(parseOwnedLines(JSON.stringify(owned)), owned)
})

test('explicit new-slot values win over legacy keys and Increase keeps its tick', () => {
  const owned = parseOwnedLines(
    JSON.stringify({
      'earrings|Attack': true,
      'earring-1|Attack': false,
      'helmet|Attack increase %': true,
      'pauldrons|Defense increase %': true,
    }),
  )
  assert.equal(owned['earring-1|Attack'], false)
  assert.equal(owned['helmet|Attack Increase %'], true)
  assert.equal(owned['pauldrons|Defense Increase %'], true)
})

test('invalid browser data cannot become checklist state', () => {
  for (const value of [null, '', '{broken', 'null', '[]', '42']) assert.deepEqual(parseOwnedLines(value), {})
  assert.deepEqual(parseOwnedLines('{"chest|Attack":"true","ring-1|Attack":true}'), { 'ring-1|Attack': true })
})

test('correcting Endurance to a percentage preserves ticks and respects an explicit new value', () => {
  const owned = parseOwnedLines(
    JSON.stringify({
      'helmet|Endurance': true,
      'legs|Endurance': true,
      'cloak|Endurance': true,
      'cloak|Endurance %': false,
      'ring-1|Attack': true,
    }),
  )
  assert.deepEqual(owned, {
    'helmet|Endurance %': true,
    'legs|Endurance %': true,
    'cloak|Endurance %': false,
    'ring-1|Attack': true,
  })
  assert.deepEqual(parseOwnedLines(JSON.stringify(owned)), owned)
})

test('Genus progress retains old PvE rolls without applying them to current targets', () => {
  const selections = parseGenusSelections(
    JSON.stringify({
      'cogni|3': 'PvE Accuracy',
      'natura|4': 'PvE Damage Boost',
      'varian|7': 'PvE Damage Tolerance',
      'special|7': 'PvE Damage Tolerance',
      'fera|7': 'Weapon Damage Tolerance',
      'cogni|7': 'Weapon Damage Tolerance',
      'special|4': true,
    }),
  )
  assert.deepEqual(selections, {
    'cogni|3': 'PvE Accuracy',
    'natura|4': 'PvE Damage Boost',
    'varian|7': 'PvE Damage Tolerance',
    'fera|7': 'Weapon Damage Tolerance',
    'special|4': 'Double Chance',
  })
  assert.deepEqual(parseGenusSelections(JSON.stringify(selections)), selections)
  const visible = GENUS_ROWS.flatMap(({ lines }) =>
    lines.filter(({ key, stats }) => getVisibleGenusSelection(stats, selections[key])).map(({ key }) => key),
  )
  assert.deepEqual(visible, ['special|4', 'fera|7'])
})
