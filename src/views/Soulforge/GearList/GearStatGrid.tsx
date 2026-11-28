import type { ReactNode } from 'react'

import { Flex, Icon, SimpleGrid } from '@chakra-ui/react'
import { FiCrosshair, FiShield } from 'react-icons/fi'

import type { StatGroups, StatLine } from '../types'

const STAT_TIERS = ['S+', 'S', 'A+', 'PVP'] as const
const ACCESSORY_TIERS = ['S+', 'S', 'A+', 'A', 'PVP'] as const

const STAT_COLUMNS = [
  { category: 'attack', label: 'Attack', palette: 'warning', icon: FiCrosshair },
  { category: 'defense', label: 'Defense', palette: 'info', icon: FiShield },
] as const

export function GearStatGrid({ lines, renderPill }: { lines: StatGroups; renderPill: (line: StatLine) => ReactNode }) {
  return (
    <SimpleGrid columnGap={3} columns={2} p={4} rowGap={2}>
      {STAT_COLUMNS.map((column) => (
        <Flex
          align="center"
          bg={`${column.palette}.subtle`}
          borderRadius="sm"
          color={`${column.palette}.fg`}
          gap={2}
          key={column.category}
          px={2}
          py={1}
          textStyle="actionCompact"
        >
          <Icon aria-hidden="true" as={column.icon} boxSize={3.5} />
          {column.label}
        </Flex>
      ))}
      {lines.flatMap((group, index) => {
        if (
          !group.length &&
          (lines.length === ACCESSORY_TIERS.length || (index > 0 && !lines.some((lines) => lines.length)))
        )
          return []
        const tier = (lines.length === ACCESSORY_TIERS.length ? ACCESSORY_TIERS : STAT_TIERS)[index]
        return STAT_COLUMNS.map((column) => (
          <Flex
            align="start"
            alignContent="start"
            aria-label={
              lines.length === ACCESSORY_TIERS.length && column.category === 'defense' && index > 0
                ? `Defense · Group ${index}`
                : `${column.label} · ${tier}`
            }
            css={{
              '&:not(:empty)': {
                bg: `${column.palette}.surface`,
                borderInlineStartColor: `${column.palette}.border`,
                borderInlineStartWidth: '2px',
                borderRadius: 'sm',
                p: 1.5,
              },
            }}
            data-category={column.category}
            data-tier={tier}
            flexWrap="wrap"
            gap={1.5}
            key={`${tier}-${column.category}`}
            minH={6}
            minW={0}
          >
            {group.filter((line) => line.category === column.category).map(renderPill)}
          </Flex>
        ))
      })}
    </SimpleGrid>
  )
}
