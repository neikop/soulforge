import { Stack, Tabs } from '@chakra-ui/react'
import { PageHeader } from 'components/layouts'

import type { TabId } from './types'

import { GEAR_SLOTS, LUDRA_BRACELETS } from './data'
import { GearList } from './GearList'
import { isTabId } from './progress'
import { useProgress } from './useProgress'

const TABS: { id: TabId; label: string }[] = [
  { id: 'basic', label: 'Gear List' },
  { id: 'bracelet', label: 'Bracelet' },
]

export default function Soulforge() {
  const { activeTab, ownedLines, setActiveTab, toggleOwned } = useProgress()

  return (
    <Stack gap={4}>
      <PageHeader context="Gladiator · PvE DPS" title="Soul Binding" />

      <Tabs.Root
        colorPalette="primary"
        lazyMount
        onValueChange={({ value }) => {
          if (isTabId(value)) setActiveTab(value)
        }}
        unmountOnExit
        value={activeTab}
        variant="planner"
      >
        <Tabs.List aria-label="Soul Binding views">
          <Tabs.Indicator aria-hidden="true" />
          {TABS.map((tab) => (
            <Tabs.Trigger aria-label={tab.label} key={tab.id} value={tab.id}>
              {tab.label}
            </Tabs.Trigger>
          ))}
        </Tabs.List>

        {TABS.map((tab) => (
          <Tabs.Content key={tab.id} p={0} pt={4} value={tab.id}>
            <GearList
              label={tab.label}
              onToggle={toggleOwned}
              ownedLines={ownedLines}
              slots={tab.id === 'basic' ? GEAR_SLOTS : LUDRA_BRACELETS}
            />
          </Tabs.Content>
        ))}
      </Tabs.Root>
    </Stack>
  )
}
