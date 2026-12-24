import { useStoredProgress } from 'hooks/useStoredProgress'
import { createProgressStore } from 'storage/progressStore'

import type { ActiveId } from './catalog'
import type { Preset } from './data'

import { getSpecKey, isSpecSelected, parseProgress, PRESET_KEY, toggleSpec } from './progress'

const store = createProgressStore(PRESET_KEY, parseProgress)

export function usePresetProgress(preset: Preset) {
  const [progress, update] = useStoredProgress(store, 'preset progress')

  function getOption(id: ActiveId, option: number, isRecommended: boolean) {
    const key = getSpecKey(preset, id, option)
    return {
      isSelected: isSpecSelected(progress, key, isRecommended),
      toggle: () => update((previous) => toggleSpec(previous, key, isRecommended)),
    }
  }

  return { getOption }
}
