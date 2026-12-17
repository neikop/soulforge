import assert from 'node:assert/strict'
import { test } from 'node:test'

import { GENUS_ROWS } from '../src/views/GenusInsight/data.ts'
import { getGenusProgress, getVisibleGenusSelection, parseGenusSelections } from '../src/views/GenusInsight/progress.ts'
import { GEAR_SLOTS, slotLines } from '../src/views/Soulforge/data.ts'
import { createProgressStore } from '../src/storage/progressStore.ts'
import { getGearProgress, parseOwnedLines } from '../src/views/Soulforge/progress.ts'

test('saved ring rolls count once toward each crafted ring after reloading legacy progress', () => {
  const stored = {
    'rings|Might': true,
    'rings|Precision': true,
    'rings|Overhead Slam +1': true,
    'rings|Rending Blow +1': true,
    'rings|Ruinous Blow +1': true,
    'rings|Intelligence': true,
    'ring-2|Intelligence': true,
    'ring-2|Might': false,
  }
  const migrated = parseOwnedLines(JSON.stringify(stored))
  const owned = parseOwnedLines(JSON.stringify(migrated))
  const rings = GEAR_SLOTS.filter((slot) => slot.id.startsWith('ring-'))
  const progress = rings.map((ring) => [slotLines(ring).filter((line) => owned[line.key]).length, ring.progressTarget])
  assert.deepEqual(progress, [
    [6, 6],
    [1, 6],
  ])
})

test('previously saved Restoration rolls remain usable alongside flat Attack', () => {
  const owned = parseOwnedLines('{"chest|Regeneration %":true,"chest|Attack":true,"gloves|Regeneration %":true}')
  const selected = GEAR_SLOTS.flatMap((slot) =>
    slotLines(slot)
      .filter((line) => owned[line.key])
      .map((line) => [slot.id, line.label]),
  )
  assert.deepEqual(selected, [
    ['chest', 'Restoration %'],
    ['chest', 'Attack'],
    ['gloves', 'Restoration %'],
  ])
})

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

test('Genus progress preserves sparse slots per board and excludes archived selections after reload', () => {
  const saved = {
    'cogni|4': 'Damage Boost',
    'cogni|7': 'Status Effect Resist',
    'fera|4': 'PvE Damage Boost',
    'fera|9': true,
    'special|4': true,
  }
  const { rows, completedCount } = getGenusProgress(parseGenusSelections(JSON.stringify(saved)))
  const completed = rows.flatMap((row) => row.lines.filter((line) => line.selected).map((line) => line.key))
  assert.deepEqual(completed, ['cogni|4', 'special|4', 'cogni|7', 'fera|9'])
  assert.equal(completedCount, 4)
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

test('gear progress caps each item independently and ignores unknown and hidden lines', () => {
  const first = GEAR_SLOTS.find((slot) => slot.id === 'bracelet-1')
  const second = GEAR_SLOTS.find((slot) => slot.id === 'bracelet-2')
  const selected = [...slotLines(first), slotLines(second)[0]]
  const owned = Object.fromEntries(selected.map(({ key }) => [key, true]))
  const { slots, total, value } = getGearProgress({ ...owned, 'amulet|Attack': true, 'helmet|HP': true })
  assert.equal(value, 5)
  assert.equal(
    total,
    GEAR_SLOTS.reduce((sum, slot) => sum + slot.progressTarget, 0),
  )
  assert.deepEqual(
    slots.filter(({ count }) => count).map(({ selected, count }) => [selected, count]),
    [
      [8, 4],
      [1, 1],
    ],
  )
})

test('every gear target has enough distinct lines and stable item-specific keys', () => {
  const keys = GEAR_SLOTS.flatMap((slot) => {
    const lines = slotLines(slot)
    assert.ok(lines.length >= slot.progressTarget)
    assert.equal(new Set(lines.map((line) => line.label)).size, lines.length)
    assert.ok(lines.every((line) => line.key.startsWith(slot.id + '|')))
    return lines.map((line) => line.key)
  })
  assert.equal(new Set(keys).size, keys.length)
})

function stubStorage(t) {
  const original = Object.getOwnPropertyDescriptor(globalThis, 'localStorage')
  const data = new Map()
  const storage = {
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, raw) => data.set(key, raw),
  }
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: storage })
  t.after(() => {
    if (original) Object.defineProperty(globalThis, 'localStorage', original)
    else delete globalThis.localStorage
  })
  return { data, storage }
}

test('reading and migrating does not write until the user edits, including after a different tab changes storage', (t) => {
  const { data } = stubStorage(t)
  const store = createProgressStore('gear', parseOwnedLines)
  data.set('gear', '{broken')
  assert.deepEqual(store.getSnapshot(), {})
  assert.equal(data.get('gear'), '{broken')
  data.set('gear', '{"rings|Attack":true}')
  const initial = store.getSnapshot()
  assert.deepEqual(initial, { 'ring-1|Attack': true })
  assert.equal(initial, store.getSnapshot())
  assert.equal(data.get('gear'), '{"rings|Attack":true}')
  data.set('gear', '{"rings|Might":true}')
  assert.equal(
    store.update((previous) => ({ ...previous, 'ring-2|Attack': true })),
    true,
  )
  assert.deepEqual(JSON.parse(data.get('gear')), { 'ring-1|Might': true, 'ring-2|Attack': true })
})

test('a blocked read never overwrites stored progress even if writes are allowed', (t) => {
  const { data, storage } = stubStorage(t)
  data.set('gear', '{"rings|Might":true}')
  const store = createProgressStore('gear', parseOwnedLines)
  const read = storage.getItem
  storage.getItem = () => {
    throw new Error('blocked')
  }
  assert.equal(
    store.update(() => ({ 'ring-2|Attack': true })),
    false,
  )
  storage.getItem = read
  assert.equal(
    store.update((previous) => ({ ...previous, 'chest|Attack': true })),
    false,
  )
  assert.deepEqual(store.getSnapshot(), { 'ring-2|Attack': true, 'chest|Attack': true })
  assert.equal(data.get('gear'), '{"rings|Might":true}')
})

test('unsaved edits survive a failed write and retry on the next edit', (t) => {
  const { data, storage } = stubStorage(t)
  const store = createProgressStore('gear', parseOwnedLines)
  const save = storage.setItem
  storage.setItem = () => {
    throw new Error('quota')
  }
  assert.equal(
    store.update(() => ({ 'chest|Attack': true })),
    false,
  )
  assert.deepEqual(store.getSnapshot(), { 'chest|Attack': true })
  storage.setItem = save
  assert.equal(
    store.update((previous) => ({ ...previous, 'guard|Attack': true })),
    true,
  )
  assert.deepEqual(JSON.parse(data.get('gear')), { 'chest|Attack': true, 'guard|Attack': true })
})
