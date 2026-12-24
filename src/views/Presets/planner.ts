import { ACTIVE, type ActiveId, type ActiveSkill, type PassiveId, type StigmaId } from './catalog.ts'
import { BASE_TIERS, JOBS, MODE_TIERS, MODES, type Preset, PRESETS, SKILL_CHAINS } from './data.ts'

export function getPreset(job: null | string, mode: null | string) {
  const selectedJob = job && Object.hasOwn(JOBS, job) ? job : 'cleric'
  const selectedMode = mode && Object.hasOwn(MODES, mode) ? mode : 'nightmare'
  const preset = PRESETS.find((item) => item.job === selectedJob && item.mode === selectedMode)
  if (!preset) throw new Error('Missing preset for ' + selectedJob + '/' + selectedMode)
  return preset
}

export function getStigmaPlan(preset: Preset) {
  const isMaxed = preset.mode === 'outer'
  const steps = isMaxed ? preset.stigmas.map((id) => [id, 20] as const) : preset.stigmaOrder
  const targets = new Map<StigmaId, number>(preset.stigmas.map((id) => [id, 5]))
  for (const [id, level] of steps) targets.set(id, level)
  return { isMaxed, steps, targets }
}

export function getSkillUsage(preset: Preset, id: ActiveId | StigmaId) {
  const { basic, columns } = SKILL_CHAINS[preset.job]
  if (columns.some((column) => column.includes(id))) return 'Macro'
  if (id === basic) return 'Basic attack'
  if (id === 'lightOfProtection' || id === 'undefeatedMantra') return 'Toggle'
  if (id === 'nobleAura' || id === 'guardianBlessing') return 'Pre-pull'
  return 'Manual'
}

export function getSkillPlan({ mode }: Preset, id: ActiveId | PassiveId) {
  const tier = MODE_TIERS[mode][id] ?? BASE_TIERS[id] ?? 'A'
  if (mode === 'outer') return { tier, target: 20 } as const
  if (tier === 'Skip') return { tier, target: null } as const
  if (id === 'clericDefiance' || id === 'chanterDefiance') return { tier, target: 8 } as const
  return { tier, target: tier === 'A' ? 12 : 16 } as const
}

export function getActivePlan(preset: Preset, id: ActiveId) {
  const { tier, target } = getSkillPlan(preset, id)
  const skill: ActiveSkill = ACTIVE[id]
  const override = preset.mode === 'outer' ? skill.farm : preset.mode === 'conquest' ? skill.conquest : undefined
  const [lv8, lv12, lv16, lv20] = override ?? skill.picks
  const picks = { 8: lv8, 12: lv12, 16: lv16, 20: lv20 }
  const recommendation = target === null ? '' : picks[target]
  return { picks, recommendation, target, tier }
}
