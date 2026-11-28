import { Link, Stack, Tabs, Text } from '@chakra-ui/react'
import { PageHeader } from 'components/layouts'

import type { TabId } from './types'

import { BraceletList } from './BraceletList'
import { GEAR_SLOTS } from './data'
import { DpsMatrix } from './DpsMatrix'
import { GearList } from './GearList'
import { isTabId } from './progress'
import { useProgress } from './useProgress'

const TABS: { id: TabId; label: string }[] = [
  { id: 'dps', label: 'DPS Matrix' },
  { id: 'basic', label: 'Gear List' },
  { id: 'bracelet', label: 'Bracelet' },
]

const TRACKED_KEYS = [...new Set(GEAR_SLOTS.flatMap((slot) => slot.lines.flat().map((line) => line.key)))]

export default function Soulforge() {
  const { activeTab, ownedLines, setActiveTab, toggleOwned } = useProgress()
  const completedCount = TRACKED_KEYS.filter((key) => ownedLines[key]).length

  return (
    <Stack gap={4}>
      <PageHeader
        context="Gladiator · PvE DPS"
        progress={{ label: 'owned', total: TRACKED_KEYS.length, value: completedCount }}
        title="Soul Binding"
      />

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
            {tab.id === 'bracelet' && (
              <Text color="fg.muted" mb={3} textStyle="bodyCompact">
                Base chance per deity: 12.5% in the{' '}
                <Link href="https://aion2maps.com/guides/stat-lines/">eight-deity pool</Link> or 10% in the{' '}
                <Link href="https://gamewith.ai/aion2/en/soul-engrave-simulator/bracelet">ten-deity KR example</Link>.
              </Text>
            )}
            {tab.id === 'dps' && <DpsMatrix slots={GEAR_SLOTS} />}
            {tab.id === 'basic' && <GearList onToggle={toggleOwned} ownedLines={ownedLines} slots={GEAR_SLOTS} />}
            {tab.id === 'bracelet' && <BraceletList />}
          </Tabs.Content>
        ))}
      </Tabs.Root>
    </Stack>
  )
}
