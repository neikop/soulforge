import { toaster } from 'components/ui'
import { useEffect, useState } from 'react'

import type { GenusSelections, GenusStat } from './data'

import { GENUS_BOARDS, GENUS_ROWS } from './data'
import { GENUS_STORAGE_KEY, getVisibleGenusSelection, parseGenusSelections } from './progress'

function readSelections(): GenusSelections {
  try {
    return parseGenusSelections(localStorage.getItem(GENUS_STORAGE_KEY))
  } catch {
    // Invalid or unavailable browser storage starts an empty, usable checklist.
    return {}
  }
}

export function useGenusProgress() {
  const [selections, setSelections] = useState(readSelections)

  useEffect(() => {
    try {
      localStorage.setItem(GENUS_STORAGE_KEY, JSON.stringify(selections))
    } catch {
      toaster.create({
        id: 'genus-checklist-storage',
        type: 'warning',
        title: 'This browser cannot save Genus Insight progress.',
        description: 'Your progress will only last for this session.',
      })
    }
  }, [selections])

  function toggleStat(key: string, stat: GenusStat) {
    setSelections((previous) => {
      const next = { ...previous }
      if (previous[key] === stat) delete next[key]
      else next[key] = stat
      return next
    })
  }

  const boardCounts = Object.fromEntries(
    GENUS_BOARDS.map((board) => [
      board.id,
      GENUS_ROWS.filter((row) =>
        row.lines.some(
          (line) => line.boardId === board.id && getVisibleGenusSelection(line.stats, selections[line.key]),
        ),
      ).length,
    ]),
  )
  const completedCount = Object.values(boardCounts).reduce((total, count) => total + count, 0)

  return { boardCounts, completedCount, selections, toggleStat }
}
