import type { ReactNode } from 'react'

import { Flex, Icon, SimpleGrid, Stack } from '@chakra-ui/react'
import { FiCrosshair, FiShield } from 'react-icons/fi'
import { LuSwords } from 'react-icons/lu'

import type { StatGroups, StatLine } from '../types'

const TIER_LABELS = { top: 'S+', s: 'S', aplus: 'A+', a: 'A', pvp: 'PvP', skill: 'Skill' }

const STAT_COLUMNS = [
  { category: 'attack', label: 'Attack', palette: 'warning', icon: FiCrosshair },
  { category: 'defense', label: 'Defense', palette: 'info', icon: FiShield },
  { category: 'pvp', label: 'PvP', palette: 'matrix.pvp', icon: LuSwords },
] as const

export function GearStatGrid({ lines, renderPill }: { lines: StatGroups; renderPill: (line: StatLine) => ReactNode }) {
  const stats = lines.flat()
  const isEmpty = stats.length === 0
  const hasDefense = stats.some((line) => line.category === 'defense' && line.tone !== 'pvp')

  return (
    <SimpleGrid columnGap={3} columns={isEmpty ? 2 : { base: 1, sm: hasDefense ? 2 : 1 }} p={4} rowGap={3}>
      {STAT_COLUMNS.map(({ category, icon, label, palette }) => {
        const isPvP = category === 'pvp'
        const rows = isPvP
          ? [stats.filter((line) => line.tone === 'pvp')]
          : lines.map((row) => row.filter((line) => line.category === category && line.tone !== 'pvp'))
        if (!rows.some((row) => row.length) && (!isEmpty || isPvP)) return null

        return (
          <Stack
            aria-label={label}
            gap={2}
            gridColumn={isPvP ? '1 / -1' : undefined}
            key={category}
            minW={0}
            role="group"
          >
            <Flex
              align="center"
              bg={isPvP ? 'matrix.pvp.surface' : `${palette}.subtle`}
              borderRadius="sm"
              color={`${palette}.fg`}
              gap={2}
              px={2}
              py={1}
              textStyle="actionCompact"
            >
              <Icon aria-hidden="true" as={icon} boxSize={3.5} />
              {label}
            </Flex>
            {isEmpty && <Flex aria-hidden="true" minH={6} />}
            {rows.map((row) => {
              const first = row[0]
              if (!first) return null
              const tier = TIER_LABELS[first.tone]
              return (
                <Flex
                  aria-label={isPvP ? undefined : 'Tier ' + tier}
                  bg={`${palette}.surface`}
                  borderInlineStartColor={`${palette}.border`}
                  borderInlineStartWidth="2px"
                  borderRadius="sm"
                  data-category={category}
                  data-tier={tier}
                  flexWrap="wrap"
                  gap={1.5}
                  key={first.key}
                  p={1.5}
                  role={isPvP ? undefined : 'group'}
                >
                  {row.map(renderPill)}
                </Flex>
              )
            })}
          </Stack>
        )
      })}
    </SimpleGrid>
  )
}
