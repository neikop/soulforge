import { useStoredProgress } from 'hooks/useStoredProgress'
import { createProgressStore } from 'storage/progressStore'

import { parseProgress, PRESET_KEY } from './progress'

const store = createProgressStore(PRESET_KEY, parseProgress)

export function usePresetProgress() {
  const [progress, update] = useStoredProgress(store, 'preset progress')
  function save(key: string, value: number | undefined) {
    update((previous) => {
      const next = { ...previous }
      if (value === undefined) delete next[key]
      else next[key] = value
      return next
    })
  }
  return { progress, save }
}
