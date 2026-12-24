import { parseStoredRecord } from '../../storage/progressStore.ts'
import { ACTIVE, type ActiveId, type ActiveSkill, PASSIVE, type PassiveId, STIGMA, type StigmaId } from './catalog.ts'
import { BREAKPOINTS, type Preset, PRESETS, SKILL_GRIDS } from './data.ts'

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
  if (preset.mode === 'outer') return skill.farm ?? skill.picks
  return preset.mode === 'conquest' ? (skill.conquest ?? skill.picks) : skill.picks
}
export function getPicksAtLevel(preset: Preset, id: ActiveId, level: null | number) {
  if (level === null) return ''
  const index = BREAKPOINTS.findLastIndex((milestone) => level >= milestone)
  return getPicks(preset, id)[index] ?? ''
}

const SKIP_UPGRADES = new Set<ActiveId | PassiveId>(['crossguard', 'empyreanLordsBenediction', 'healBlock', 'waveBlow'])

const LATE_GAME_SKILLS = new Set<ActiveId | PassiveId>([
  'attackPreparation',
  'bolt',
  'condemnation',
  'darkCrush',
  'divineAura',
  'earthsGrace',
  'empyreanLordsGrace',
  'incandescentBlow',
  'onslaught',
  'spinningStrike',
  'windsPromise',
])
const CORE_SKILLS = new Set<ActiveId | PassiveId>([
  'earthsPromise',
  'impactHit',
  'inspiringSpell',
  'judgmentThunder',
  'radiantBenediction',
])
const FARM_SKILLS = new Set<ActiveId | PassiveId>(['heatWaveBlow', 'impactfulCrush', 'rushingSmash'])
const PARTY_SKILLS = new Set<ActiveId | PassiveId>([
  'healingEnhancement',
  'lightOfRegeneration',
  'radiantRecovery',
  'recuperation',
])

export function getSkillTier(preset: Preset, id: ActiveId | PassiveId) {
  if (preset.mode !== 'outer' && SKIP_UPGRADES.has(id)) return 'Skip'
  if (LATE_GAME_SKILLS.has(id)) return 'S+'
  const roleSkill = preset.mode === 'conquest' ? PARTY_SKILLS.has(id) : preset.mode === 'outer' && FARM_SKILLS.has(id)
  return CORE_SKILLS.has(id) || roleSkill ? 'S' : 'A'
}

export function getTarget(preset: Preset, id: ActiveId | PassiveId) {
  if (preset.mode === 'outer') return 20
  if (id === 'clericDefiance' || id === 'chanterDefiance') return 8
  const tier = getSkillTier(preset, id)
  if (tier === 'Skip') return null
  return tier === 'A' ? 12 : 16
}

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
