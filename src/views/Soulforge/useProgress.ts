import { toaster } from 'components/ui'
import { useEffect, useState } from 'react'

import { OWNED_STORAGE_KEY, readOwnedLines } from './progress'

export function useProgress() {
  const [ownedLines, setOwnedLines] = useState(readOwnedLines)

  useEffect(() => {
    try {
      localStorage.setItem(OWNED_STORAGE_KEY, JSON.stringify(ownedLines))
    } catch {
      toaster.create({
        id: 'checklist-storage',
        type: 'warning',
        title: 'This browser cannot save progress.',
        description: 'Your progress will only last for this session.',
      })
    }
  }, [ownedLines])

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
