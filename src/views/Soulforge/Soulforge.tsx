import { Stack } from '@chakra-ui/react'
import { PageHeader } from 'components/layouts'

import { GEAR_SLOTS } from './data'
import { GearList } from './GearList'
import { useProgress } from './useProgress'

export default function Soulforge() {
  const { ownedLines, toggleOwned } = useProgress()

  return (
    <Stack gap={4}>
      <PageHeader context="Gladiator" title="Soul Binding" />

      <GearList label="Gear List" onToggle={toggleOwned} ownedLines={ownedLines} slots={GEAR_SLOTS} />
    </Stack>
  )
}
