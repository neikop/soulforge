import { Stack } from '@chakra-ui/react'
import { PageHeader } from 'components/layouts'

import { GENUS_LINE_KEYS } from './data'
import { GenusMatrix } from './GenusMatrix'
import { useGenusProgress } from './useGenusProgress'

export default function GenusInsight() {
  const { completedCount, rows, toggleStat } = useGenusProgress()

  return (
    <Stack gap={4}>
      <PageHeader
        progress={{ label: 'owned', total: GENUS_LINE_KEYS.length, value: completedCount }}
        title="Genus Insight"
      />

      <GenusMatrix onToggle={toggleStat} rows={rows} />
    </Stack>
  )
}
