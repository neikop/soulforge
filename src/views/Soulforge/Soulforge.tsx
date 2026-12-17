import { Stack } from '@chakra-ui/react'
import { PageHeader } from 'components/layouts'

import { GearList } from './GearList'
import { getGearProgress } from './progress'
import { useProgress } from './useProgress'

export default function Soulforge() {
  const { ownedLines, toggleOwned } = useProgress()
  const { slots, total, value } = getGearProgress(ownedLines)

  return (
    <Stack gap={4}>
      <PageHeader context="Gladiator" progress={{ label: 'target rolls', total, value }} title="Soul Binding" />

      <GearList onToggle={toggleOwned} ownedLines={ownedLines} slots={slots} />
    </Stack>
  )
}
