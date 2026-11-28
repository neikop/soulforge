import { toaster } from 'components/ui'
import { useEffect, useState } from 'react'

import type { GenusSelections, GenusStat } from './data'

import { GENUS_BOARDS, GENUS_ROWS } from './data'

const STORAGE_KEY = 'aion2.genus-insight.completed.v1'

function readSelections(): GenusSelections {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return {}
    const parsed: unknown = JSON.parse(stored)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {}
    const selections: GenusSelections = {}
    for (const { lines } of GENUS_ROWS) {
      for (const { key, priorities } of lines) {
        const saved: unknown = (parsed as Record<string, unknown>)[key]
        const stats = priorities.flat()
        const selection = saved === true ? (stats.length === 1 ? stats[0] : true) : stats.find((stat) => stat === saved)
        if (selection) selections[key] = selection
      }
    }
    return selections
  } catch {
    // Invalid or unavailable browser storage starts an empty, usable checklist.
    return {}
  }
}

export function useGenusProgress() {
  const [selections, setSelections] = useState(readSelections)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(selections))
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

  const completedCount = Object.keys(selections).length
  const boardCounts = Object.fromEntries(
    GENUS_BOARDS.map((board) => [
      board.id,
      GENUS_ROWS.filter((row) => row.lines.some((line) => line.boardId === board.id && selections[line.key])).length,
    ]),
  )

  return { boardCounts, completedCount, selections, toggleStat }
}
