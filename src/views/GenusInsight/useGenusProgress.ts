import { useStoredProgress } from 'hooks/useStoredProgress'
import { createProgressStore } from 'storage/progressStore'

import type { GenusStat } from './data'

import { GENUS_STORAGE_KEY, getGenusProgress, parseGenusSelections } from './progress'

const selectionsStore = createProgressStore(GENUS_STORAGE_KEY, parseGenusSelections)

export function useGenusProgress() {
  const [selections, setSelections] = useStoredProgress(selectionsStore, 'Genus Insight progress')

  function toggleStat(key: string, stat: GenusStat) {
    setSelections((previous) => {
      const next = { ...previous }
      if (previous[key] === stat) delete next[key]
      else next[key] = stat
      return next
    })
  }

  return { ...getGenusProgress(selections), toggleStat }
}
