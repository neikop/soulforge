import { useStoredProgress } from 'hooks/useStoredProgress'
import { createProgressStore } from 'storage/progressStore'

import { OWNED_STORAGE_KEY, parseOwnedLines } from './progress'

const ownedLinesStore = createProgressStore(OWNED_STORAGE_KEY, parseOwnedLines)

export function useProgress() {
  const [ownedLines, setOwnedLines] = useStoredProgress(ownedLinesStore, 'Soul Binding progress')

  function toggleOwned(key: string) {
    setOwnedLines((previous) => {
      const next = { ...previous }
      if (next[key]) delete next[key]
      else next[key] = true
      return next
    })
  }

  return { ownedLines, toggleOwned }
}
