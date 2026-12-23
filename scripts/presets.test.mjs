import assert from 'node:assert/strict'
import { test } from 'node:test'

import { ACTIVE, PASSIVE, STIGMA } from '../src/views/Presets/catalog.ts'
import { PRESETS, SKILL_GRIDS } from '../src/views/Presets/data.ts'
import {
  getPicks,
  getPreset,
  getSkillCost,
  getSkillRows,
  getSkillUsage,
  getStigmaLevels,
  getTarget,
  parseProgress,
} from '../src/views/Presets/progress.ts'

test('All six presets cover their class and keep manual actions out of the two chains', () => {
  assert.equal(getPreset('unknown', null), getPreset('cleric', 'nightmare'))
  assert.equal(getPreset('chanter', 'invalid').mode, 'nightmare')
  assert.equal(PRESETS.length, 6)
  for (const preset of PRESETS) {
    assert.equal(getPreset(preset.job, preset.mode), preset)
    const otherMode = getPreset(preset.job, 'outer')
    assert.deepEqual(new Set(preset.active), new Set(otherMode.active))
    assert.deepEqual(new Set(preset.passive), new Set(otherMode.passive))
    for (const [ids, count, pool] of [
      [preset.active, 12, ACTIVE],
      [preset.passive, 10, PASSIVE],
      [preset.stigmas, 6, STIGMA],
    ]) {
      assert.equal(ids.length, count)
      assert.equal(new Set(ids).size, count)
      assert.ok(ids.every((id) => Object.hasOwn(pool, id)))
    }
    const available = [...preset.active, ...preset.stigmas]
    const chain = preset.columns.flat()
    assert.equal(new Set(chain).size, chain.length)
    for (const column of preset.columns) {
      assert.ok(column.length > 0 && column.length <= 4)
      assert.ok(column.every((id) => available.includes(id)))
    }
    assert.equal(available.filter((id) => getSkillUsage(preset, id) === 'Basic attack').length, 1)
    assert.equal(available.filter((id) => getSkillUsage(preset, id) === 'Toggle').length, 1)
    const prePull = available.filter((id) => getSkillUsage(preset, id) === 'Pre-pull')
    if (preset.job === 'cleric') assert.deepEqual(prePull, ['nobleAura'])
    else assert.deepEqual(prePull, preset.mode === 'outer' ? [] : ['guardianBlessing'])
    for (const manual of [
      'rushingSmash',
      'bolt',
      'radiantRecovery',
      'recuperation',
      'salvation',
      'healingTouch',
      'barrierSpell',
      'absolution',
      'undefeatedMantra',
      'lightOfProtection',
      'guardianBlessing',
      'nobleAura',
    ]) {
      assert.ok(!chain.includes(manual))
    }
  }
})

test('Class grids cover the catalog once and retain each preset’s equipped skills', () => {
  for (const [group, catalog] of Object.entries({ active: ACTIVE, passive: PASSIVE, stigmas: STIGMA })) {
    const ids = Object.values(SKILL_GRIDS).flatMap((grid) => grid[group])
    assert.deepEqual(ids.sort(), Object.keys(catalog).sort())
  }
  for (const preset of PRESETS) {
    const grid = SKILL_GRIDS[preset.job]
    assert.deepEqual(new Set(grid.active), new Set(preset.active))
    assert.deepEqual(new Set(grid.passive), new Set(preset.passive))
    assert.equal(grid.stigmas.length, 13)
    assert.ok(preset.stigmas.every((id) => grid.stigmas.includes(id)))
  }
})

test('Calculator keeps skill bases tied to upgrade priority when display positions differ', () => {
  const nightmare = getSkillRows(getPreset('cleric', 'nightmare'))
  const conquest = getSkillRows(getPreset('cleric', 'conquest'))
  assert.deepEqual(
    nightmare.map((row) => row.id),
    conquest.map((row) => row.id),
  )
  for (const [rows, bolt, healing] of [
    [nightmare, 10, 8],
    [conquest, 8, 10],
  ]) {
    assert.equal(rows.find((row) => row.id === 'bolt').base, bolt)
    assert.equal(rows.find((row) => row.id === 'healingEnhancement').base, healing)
    assert.equal(rows.find((row) => row.id === 'condemnation').base, 10)
  }
})

test('Specializations obey slot and option unlocks at each milestone', () => {
  for (const preset of PRESETS) {
    const isOuter = preset.mode === 'outer'
    for (const id of preset.active) {
      const picks = getPicks(preset, id)
      assert.deepEqual(
        picks.map((pick) => pick.length),
        isOuter ? [3] : [1, 2, 2, 3],
      )
      if (isOuter) assert.equal(getTarget(preset, id), 20)
      for (const [index, pick] of picks.entries()) {
        assert.equal(new Set(pick).size, pick.length)
        for (const option of pick) {
          assert.ok(ACTIVE[id].effects[Number(option) - 1])
          if (!isOuter && index < 2) assert.notEqual(option, '5')
        }
      }
    }
  }
})

test('Stigma upgrade steps use only equipped slots and advance one milestone at a time outside Outer', () => {
  for (const preset of PRESETS) {
    const levels = new Map(preset.stigmas.map((id) => [id, [preset.mode === 'outer' ? 20 : 5]]))
    assert.equal(preset.stigmaOrder.length === 0, preset.mode === 'outer')
    for (const [id, level] of preset.stigmaOrder) {
      const history = levels.get(id)
      assert.ok(history, id + ' must be equipped')
      assert.equal(level, history.at(-1) + 5)
      assert.ok(level <= 20)
      history.push(level)
    }
    for (const [id, history] of levels) assert.deepEqual(getStigmaLevels(preset, id), history)
  }
})

test('Stigma recommendations follow the unlock order and cover the core skill effects', () => {
  for (const skill of Object.values(STIGMA)) {
    let previous = 0
    for (const [level, effect] of skill.milestones) {
      assert.ok([5, 10, 15, 20].includes(level) && level > previous)
      assert.ok(effect.trim())
      previous = level
    }
  }
  assert.match(new Map(STIGMA.earthPunishment.milestones).get(10), /Double Chance/)
  assert.match(new Map(STIGMA.guardianBlessing.milestones).get(15), /Wind's Promise/)
})

test('Sample base costs and skill keys stay independent by class and activity', () => {
  const keys = new Set()
  assert.equal(getSkillCost(1), 0)
  assert.equal(getSkillCost(10), 21)
  for (const preset of PRESETS.filter((p) => p.mode !== 'outer')) {
    const totals = { Active: 0, Passive: 0 }
    for (const row of getSkillRows(preset)) {
      totals[row.group] += getSkillCost(row.base)
      keys.add(row.baseKey)
      keys.add(row.bonusKey)
    }
    assert.deepEqual(totals, { Active: 143, Passive: 112 })
  }
  assert.equal(keys.size, 4 * 22 * 2)
})

test('Preset progress only restores known integer values in range', () => {
  for (const raw of [null, '{', '[]', 'false']) assert.deepEqual(parseProgress(raw), {})
  const valid = {
    'cleric.nightmare.condemnation.base': 10,
    'cleric.conquest.condemnation.bonus': 6,
    'chanter.conquest.points': 250,
    'cleric.nightmare.condemnation.spec.1': 1,
    'cleric.outer.condemnation.spec.1': 0,
    'chanter.outer.darkCrush.spec.5': 1,
  }
  const raw = JSON.stringify({
    ...valid,
    growth: 60,
    planned: 0,
    'cleric.budget': 30,
    'chanter.budget': 450,
    'cleric.outer.points': 300,
    'chanter.nightmare.darkCrush.base': 0,
    'cleric.conquest.condemnation.base': 11,
    'cleric.nightmare.condemnation.spec.6': 1,
    'cleric.outer.darkCrush.spec.2': 1,
    'chanter.outer.darkCrush.spec.3': 2,
    'chanter.conquest.onslaught.bonus': 20,
    'cleric.nightmare.points': '12',
    'chanter.nightmare.points': 1.5,
    extra: 5,
  })
  assert.deepEqual(parseProgress(raw), valid)
})
