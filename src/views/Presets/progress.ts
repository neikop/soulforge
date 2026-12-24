import { parseStoredRecord } from '../../storage/progressStore.ts'
import { ACTIVE, type ActiveId } from './catalog.ts'
import { type Preset, PRESETS, SKILL_GRIDS } from './data.ts'

export const PRESET_KEY = 'aion2.presets.v1'

export function getSpecKey(preset: Preset, id: ActiveId, option: number) {
  return preset.job + '.' + preset.mode + '.' + id + '.spec.' + option
}

const limits = new Map<string, number>()
for (const preset of PRESETS) {
  const grid = SKILL_GRIDS[preset.job]
  for (const id of grid.active) {
    for (let option = 1; option <= ACTIVE[id].effects.length; option += 1) {
      limits.set(getSpecKey(preset, id, option), 1)
    }
  }
  // Preserve saved calculator values when editing specs in an existing profile.
  if (preset.mode === 'outer') continue
  limits.set(preset.job + '.' + preset.mode + '.points', 9999)
  for (const id of [...grid.active, ...grid.passive]) {
    const key = preset.job + '.' + preset.mode + '.' + id
    limits.set(key + '.base', 10)
    limits.set(key + '.bonus', 19)
  }
}

type Progress = Record<string, number>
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

export function isSpecSelected(progress: Progress, key: string, isRecommended: boolean) {
  return progress[key] === undefined ? isRecommended : progress[key] === 1
}

export function toggleSpec(progress: Progress, key: string, isRecommended: boolean): Progress {
  const next = { ...progress }
  const isSelected = !isSpecSelected(progress, key, isRecommended)
  if (isSelected === isRecommended) delete next[key]
  else next[key] = Number(isSelected)
  return next
}
