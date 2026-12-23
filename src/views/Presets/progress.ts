import { parseStoredRecord } from '../../storage/progressStore.ts'
import { ACTIVE, type ActiveId, type ActiveSkill, PASSIVE, STIGMA, type StigmaId } from './catalog.ts'
import { ACTIVE_BASES, BASE_COSTS, PASSIVE_TARGETS, type Preset, PRESETS } from './data.ts'

export const SKILLS = { ...ACTIVE, ...PASSIVE, ...STIGMA }
export const PRESET_KEY = 'aion2.presets.v1'

export function getPreset(job: null | string, mode: null | string) {
  const selected = PRESETS.find(
    (item) =>
      item.job === (job === 'chanter' ? 'chanter' : 'cleric') &&
      item.mode === (mode === 'outer' || mode === 'conquest' ? mode : 'nightmare'),
  )
  if (!selected) throw new Error('Missing preset')
  return selected
}

export function getStigmaLevels(preset: Preset, id: StigmaId) {
  if (preset.mode === 'outer') return [20]
  return [5, ...preset.stigmaOrder.filter(([skill]) => skill === id).map(([, level]) => level)]
}

export function getSkillUsage(preset: Preset, id: ActiveId | StigmaId) {
  if (preset.columns.some((column) => column.includes(id))) return 'Macro'
  if (id === 'earthsRetribution' || id === 'onslaught') return 'Basic attack'
  if (id === 'lightOfProtection' || id === 'undefeatedMantra') return 'Toggle'
  if (id === 'nobleAura' || id === 'guardianBlessing') return 'Pre-pull'
  return 'Manual'
}

export function getPicks(preset: Preset, id: ActiveId) {
  const skill: ActiveSkill = ACTIVE[id]
  if (preset.mode === 'outer') return [skill.outer]
  return preset.mode === 'conquest' ? (skill.conquest ?? skill.picks) : skill.picks
}
export function getTarget(preset: Preset, id: ActiveId) {
  if (preset.mode === 'outer') return 20
  if (preset.mode === 'conquest' && id === 'rushingSmash') return 12
  if (preset.mode === 'conquest' && id === 'recuperation') return 16
  return ACTIVE[id].target
}
export function getSpecKey(preset: Preset, id: ActiveId, option: number) {
  return preset.job + '.' + preset.mode + '.' + id + '.spec.' + option
}

export function getSkillRows(preset: Preset) {
  return [...preset.active, ...preset.passive].map((id, index) => {
    const isActive = index < preset.active.length
    const rank = isActive ? index : index - preset.active.length
    const base = (isActive ? ACTIVE_BASES : PASSIVE_TARGETS)[rank] ?? 1
    const key = preset.job + '.' + preset.mode + '.' + id
    return { id, base, baseKey: key + '.base', bonusKey: key + '.bonus', group: isActive ? 'Active' : 'Passive' }
  })
}
export function getSkillCost(base: number) {
  return BASE_COSTS[base] ?? 0
}

const limits = new Map<string, number>()
for (const preset of PRESETS) {
  for (const id of preset.active) {
    for (let option = 1; option <= ACTIVE[id].effects.length; option += 1) {
      limits.set(getSpecKey(preset, id, option), 1)
    }
  }
  if (preset.mode === 'outer') continue
  limits.set(preset.job + '.' + preset.mode + '.points', 9999)
  for (const row of getSkillRows(preset)) {
    limits.set(row.baseKey, 10)
    limits.set(row.bonusKey, 19)
  }
}

export type Progress = Record<string, number>
export function parseProgress(raw: null | string): Progress {
  const data = parseStoredRecord(raw)
  const result: Progress = {}
  for (const [key, value] of Object.entries(data)) {
    const max = limits.get(key)
    if (
      max !== undefined &&
      typeof value === 'number' &&
      Number.isInteger(value) &&
      value >= (key.endsWith('.base') ? 1 : 0) &&
      value <= max
    )
      result[key] = value
  }
  return result
}
