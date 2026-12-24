import assert from 'node:assert/strict'
import { test } from 'node:test'

import { ACTIVE, PASSIVE, STIGMA } from '../src/views/Presets/catalog.ts'
import { JOBS, MODES, NIGHTMARE_BUILDS, PRESETS, SKILL_CHAINS, SKILL_GRIDS } from '../src/views/Presets/data.ts'
import { getActivePlan, getPreset, getSkillPlan, getSkillUsage, getStigmaPlan } from '../src/views/Presets/planner.ts'
import { getSpecKey, isSpecSelected, parseProgress, toggleSpec } from '../src/views/Presets/progress.ts'

test('All six presets cover their class and keep manual actions out of the macro', () => {
  assert.equal(getPreset('unknown', null), getPreset('cleric', 'nightmare'))
  assert.equal(getPreset('chanter', 'invalid').mode, 'nightmare')
  assert.equal(getPreset('toString', 'outer'), getPreset('cleric', 'outer'))
  assert.equal(PRESETS.length, Object.keys(JOBS).length * Object.keys(MODES).length)
  for (const preset of PRESETS) {
    assert.equal(getPreset(preset.job, preset.mode), preset)
    for (const [ids, count, pool] of [
      [SKILL_GRIDS[preset.job].active, 12, ACTIVE],
      [SKILL_GRIDS[preset.job].passive, 10, PASSIVE],
      [preset.stigmas, 6, STIGMA],
    ]) {
      assert.equal(ids.length, count)
      assert.equal(new Set(ids).size, count)
      assert.ok(ids.every((id) => Object.hasOwn(pool, id)))
    }
    const available = [...SKILL_GRIDS[preset.job].active, ...preset.stigmas]
    const { columns } = SKILL_CHAINS[preset.job]
    assert.ok(columns.length === 2 || columns.length === 3)
    const chain = columns.flat()
    assert.equal(new Set(chain).size, chain.length)
    for (const column of columns) {
      assert.ok(column.length > 0 && column.length <= 4)
      assert.ok(column.every((id) => available.includes(id)))
    }
    assert.equal(available.filter((id) => getSkillUsage(preset, id) === 'Basic attack').length, 1)
    assert.equal(available.filter((id) => getSkillUsage(preset, id) === 'Toggle').length, 1)
    const prePull = available.filter((id) => getSkillUsage(preset, id) === 'Pre-pull')
    if (preset.job === 'cleric') assert.deepEqual(prePull, ['nobleAura'])
    else assert.deepEqual(prePull, preset.mode === 'outer' ? [] : ['guardianBlessing'])
    for (const manual of [
      'tremorCrush',
      'fracturingBlow',
      'lightOfRegeneration',
      'healingLight',
      'clericDefiance',
      'chanterDefiance',
      'bolt',
      'radiantRecovery',
      'recuperation',
      'salvation',
      'healingTouch',
      'focusedDefense',
      'summonResurrection',
      'yustielsPower',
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

test('Season 2 chains preserve bottom-first priority and keep manual casts out of the loop', () => {
  for (const preset of PRESETS) {
    const cleric = preset.job === 'cleric'
    assert.deepEqual(
      SKILL_CHAINS[preset.job].columns,
      cleric
        ? [
            ['condemnation', 'debilitatingMark', 'chainOfTorment', 'judgmentThunder'],
            ['prayerOfAmplification'],
            ['earthPunishment', 'divineAura'],
          ]
        : [
            ['darkCrush', 'spinningStrike', 'impactfulCrush', 'incandescentBlow'],
            ['powerOfTheStorm', 'tempestsCall', 'marchutansWrath'],
            ['rushingSmash', 'waveBlow', 'heatWaveBlow'],
          ],
    )
    for (const id of SKILL_CHAINS[preset.job].columns.flat()) assert.equal(getSkillUsage(preset, id), 'Macro')
    for (const id of cleric ? ['lightningStrikeScattershot', 'voiceOfDoom'] : ['gustRampage', 'ensnaringMark']) {
      if (id in ACTIVE || preset.stigmas.includes(id)) assert.equal(getSkillUsage(preset, id), 'Manual')
    }
  }
})

test('Nightmare retains the published Stigmas and adaptations keep the shared core in place', () => {
  for (const [job, published] of Object.entries(NIGHTMARE_BUILDS)) {
    const { stigmas } = getPreset(job, 'conquest')
    assert.equal(published.length, 4)
    assert.equal(new Set(published).size, 4)
    assert.ok(published.every((id) => getPreset(job, 'nightmare').stigmas.includes(id)))
    for (const mode of ['nightmare', 'outer']) {
      const variant = getPreset(job, mode)
      assert.deepEqual(variant.stigmas.slice(0, 4), stigmas.slice(0, 4))
      for (const [slot, id] of variant.stigmas.entries()) {
        if (stigmas.includes(id)) assert.equal(id, stigmas[slot])
      }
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
    assert.equal(grid.stigmas.length, 13)
    assert.ok(preset.stigmas.every((id) => grid.stigmas.includes(id)))
  }
})

test('PvE targets keep Stagger attacks at 12 and skip investment without removing skills', () => {
  const skipped = ['waveBlow', 'healBlock', 'empyreanLordsBenediction', 'crossguard']
  for (const preset of PRESETS) {
    const { job, mode } = preset
    const outer = mode === 'outer'
    const grid = SKILL_GRIDS[job]
    for (const id of [...grid.active, ...grid.passive]) {
      const { target, tier } = getSkillPlan(preset, id)
      if (!outer && skipped.includes(id)) {
        assert.equal(target, null)
        assert.equal(tier, 'Skip')
        if (id in ACTIVE) assert.equal(getActivePlan(preset, id).recommendation, '')
      } else if (outer) {
        assert.ok(['S+', 'S', 'A'].includes(tier))
        assert.equal(target, 20)
      } else if (id === job + 'Defiance') {
        assert.equal(target, 8)
        assert.equal(getActivePlan(preset, id).recommendation, '3')
      } else {
        assert.ok(['S+', 'S', 'A'].includes(tier))
        assert.equal(target, tier === 'A' ? 12 : 16)
      }
    }
    if (job === 'chanter') {
      assert.equal(getSkillUsage(preset, 'marchutansWrath'), 'Macro')
      assert.equal(getSkillUsage(preset, 'waveBlow'), 'Macro')
      assert.equal(getSkillUsage(preset, 'heatWaveBlow'), 'Macro')
      if (!outer) {
        const target = getSkillPlan(preset, 'heatWaveBlow').target
        assert.equal(target, 12)
        assert.equal(target, getSkillPlan(preset, 'rushingSmash').target)
        assert.equal(getActivePlan(preset, 'heatWaveBlow').recommendation, '34')
      }
    }
    if (outer) continue
    const stagger = job === 'cleric' ? 'lightningStrikeScattershot' : 'gustRampage'
    assert.ok(SKILL_GRIDS[preset.job].active.includes(stagger))
    assert.equal(getSkillPlan(preset, stagger).target, 12)
    assert.equal(getActivePlan(preset, stagger).recommendation, '24')
    assert.equal(getSkillUsage(preset, stagger), 'Manual')
    const core = job === 'cleric' ? 'judgmentThunder' : 'incandescentBlow'
    assert.equal(getSkillPlan(preset, core).target, 16)
    assert.ok(getActivePlan(preset, core).recommendation.includes('5'))
    const heal = job === 'cleric' ? 'radiantRecovery' : 'recuperation'
    assert.equal(getSkillPlan(preset, heal).target, mode === 'conquest' ? 16 : 12)
  }
})

test('Specializations obey slot and option unlocks at each milestone', () => {
  for (const preset of PRESETS) {
    const isOuter = preset.mode === 'outer'
    for (const id of SKILL_GRIDS[preset.job].active) {
      const plan = getActivePlan(preset, id)
      const picks = Object.values(plan.picks)
      assert.deepEqual(Object.keys(plan.picks), ['8', '12', '16', '20'])
      assert.deepEqual(
        picks.map((pick) => pick.length),
        [1, 2, 2, 3],
      )
      if (isOuter) {
        assert.equal(getSkillPlan(preset, id).target, 20)
        assert.equal(plan.picks[20], (ACTIVE[id].farm ?? ACTIVE[id].picks)[3])
      }
      for (const [index, pick] of picks.entries()) {
        assert.equal(new Set(pick).size, pick.length)
        for (const option of pick) {
          assert.ok(ACTIVE[id].effects[Number(option) - 1])
          if (index < 2) assert.notEqual(option, '5')
        }
      }
    }
  }
})

test('PvP Farm uses all four milestones and selects AoE at max level', () => {
  for (const [job, id, option] of [
    ['cleric', 'divineAura', '2'],
    ['chanter', 'impactfulCrush', '1'],
    ['chanter', 'heatWaveBlow', '3'],
  ]) {
    const preset = getPreset(job, 'outer')
    assert.equal(getActivePlan(preset, id).target, 20)
    assert.ok(getActivePlan(preset, id).recommendation.includes(option))
    assert.ok(SKILL_CHAINS[preset.job].columns.flat().includes(id))
  }
})

test('Stigma upgrade steps use only equipped slots and advance one milestone at a time outside PvP Farm', () => {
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
    const { targets, steps, isMaxed } = getStigmaPlan(preset)
    assert.equal(isMaxed, preset.mode === 'outer')
    assert.deepEqual(steps, isMaxed ? preset.stigmas.map((id) => [id, 20]) : preset.stigmaOrder)
    assert.equal(targets.size, 6)
    for (const [id, history] of levels) assert.equal(targets.get(id), history.at(-1))
  }
})

test('Stigma recommendations follow the unlock order and cover the core skill effects', () => {
  for (const skill of Object.values(STIGMA)) {
    assert.deepEqual(
      skill.milestones.map(([level]) => level),
      [5, 10, 15, 20],
    )
    const important = skill.milestones.filter(([, , key]) => key)
    assert.ok(important.length > 0 && important.length < 4)
    for (const [, effect] of skill.milestones) {
      assert.ok(effect.trim())
    }
  }
  assert.match(new Map(STIGMA.earthPunishment.milestones).get(10), /Double Chance/)
  assert.match(new Map(STIGMA.guardianBlessing.milestones).get(15), /Wind's Promise/)
})

test('Late-game skills keep their Lv16 picks until the third slot unlocks', () => {
  for (const preset of PRESETS.filter(({ mode }) => mode !== 'outer')) {
    const late = SKILL_GRIDS[preset.job].active.filter((id) => getSkillPlan(preset, id).tier === 'S+')
    assert.ok(late.includes(preset.job === 'cleric' ? 'condemnation' : 'darkCrush'))
    for (const id of late) {
      const target = getSkillPlan(preset, id).target
      assert.equal(target, 16)
      assert.equal(getActivePlan(preset, id).recommendation.length, 2)
      assert.equal(getActivePlan(preset, id).picks[20].length, 3)
    }
  }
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

test('Spec overrides toggle independently and revert to defaults while preserving legacy values', () => {
  const nightmare = getPreset('chanter', 'nightmare')
  const conquest = getPreset('chanter', 'conquest')
  const recommended = getSpecKey(nightmare, 'gustRampage', 4)
  const otherMode = getSpecKey(conquest, 'gustRampage', 4)
  const skipped = getSpecKey(conquest, 'waveBlow', 1)
  const saved = { 'cleric.nightmare.healBlock.base': 5, 'chanter.conquest.points': 316 }
  assert.equal(recommended, 'chanter.nightmare.gustRampage.spec.4')
  assert.equal(isSpecSelected(saved, recommended, true), true)
  assert.equal(isSpecSelected(saved, skipped, false), false)
  const off = toggleSpec(Object.freeze(saved), recommended, true)
  const on = toggleSpec(Object.freeze(off), skipped, false)
  const restored = parseProgress(JSON.stringify(on))
  assert.deepEqual(restored, { ...saved, [recommended]: 0, [skipped]: 1 })
  assert.equal(isSpecSelected(restored, recommended, true), false)
  assert.equal(isSpecSelected(restored, skipped, false), true)
  assert.equal(isSpecSelected(restored, otherMode, true), true)
  const reset = toggleSpec(toggleSpec(restored, recommended, true), skipped, false)
  assert.deepEqual(reset, saved)
})
