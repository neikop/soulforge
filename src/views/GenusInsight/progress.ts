import type { ArchivedGenusStat, GenusSelections, GenusStat } from './data.ts'

import { GENUS_ROWS } from './data.ts'

export const GENUS_STORAGE_KEY = 'aion2.genus-insight.completed.v1'

const ARCHIVED_PVE_STATS: Partial<Record<number, ArchivedGenusStat>> = {
  3: 'PvE Accuracy',
  4: 'PvE Damage Boost',
  6: 'PvE Accuracy',
  7: 'PvE Damage Tolerance',
  9: 'PvE Accuracy',
}

export function getVisibleGenusSelection(stats: readonly GenusStat[], saved: unknown): GenusStat | true | undefined {
  if (saved === true) return stats.length === 1 ? stats[0] : true
  return stats.find((stat) => stat === saved)
}

export function getGenusProgress(selections: GenusSelections) {
  const rows = GENUS_ROWS.map((row) => ({
    ...row,
    lines: row.lines.map((line) => ({
      ...line,
      selected: getVisibleGenusSelection(line.stats, selections[line.key]),
    })),
  }))
  const completedCount = rows.reduce((count, row) => count + row.lines.filter((line) => line.selected).length, 0)
  return { completedCount, rows }
}

export function parseGenusSelections(stored: null | string): GenusSelections {
  const selections: GenusSelections = {}
  if (!stored) return selections

  try {
    const parsed: unknown = JSON.parse(stored)
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return selections
    const savedStats = new Map<string, unknown>(Object.entries(parsed))

    for (const { id, lines } of GENUS_ROWS) {
      const archived = ARCHIVED_PVE_STATS[id]
      for (const { boardId, key, stats } of lines) {
        const saved = savedStats.get(key)
        const visible = getVisibleGenusSelection(stats, saved)
        if (visible) selections[key] = visible
        else if (archived && saved === archived && (boardId !== 'special' || (id !== 4 && id !== 7))) {
          selections[key] = archived
        }
      }
    }
  } catch {
    // Invalid JSON starts an empty checklist.
  }

  return selections
}
