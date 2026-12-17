import type { ReactNode } from 'react'

import { Flex, Icon, SimpleGrid, Stack } from '@chakra-ui/react'
import { FiCrosshair, FiShield } from 'react-icons/fi'
import { LuSwords } from 'react-icons/lu'

import type { StatGroups, StatLine } from '../types'

const STAT_TIERS = ['S+', 'S', 'A+', 'PvP'] as const
const ACCESSORY_TIERS = ['S+', 'S', 'A+', 'A', 'A'] as const

const STAT_GROUP_SURFACE = { borderInlineStartWidth: '2px', borderRadius: 'sm', p: 1.5 }

const STAT_COLUMNS = [
  { category: 'attack', label: 'Attack', palette: 'warning', icon: FiCrosshair },
  { category: 'defense', label: 'Defense', palette: 'info', icon: FiShield },
] as const

export function GearStatGrid({ lines, renderPill }: { lines: StatGroups; renderPill: (line: StatLine) => ReactNode }) {
  const pvpLines = lines.flat().filter((line) => line.tone === 'pvp')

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
      {lines.flatMap((row, index) => {
        const group = row.filter((line) => line.tone !== 'pvp')
        if (row.length > 0 && group.length === 0) return []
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
                ...STAT_GROUP_SURFACE,
                bg: `${column.palette}.surface`,
                borderInlineStartColor: `${column.palette}.border`,
              },
            }}
            data-category={column.category}
            data-tier={tier}
            flexWrap="wrap"
            gap={1.5}
            key={`${index}-${column.category}`}
            minH={6}
            minW={0}
          >
            {group.filter((line) => line.category === column.category).map(renderPill)}
          </Flex>
        ))
      })}
      {pvpLines.length > 0 && (
        <Stack aria-label="PvP stats" data-tier="PvP" gap={2} gridColumn="1 / -1" role="group">
          <Flex
            align="center"
            bg="matrix.pvp.surface"
            borderRadius="sm"
            color="matrix.pvp.fg"
            gap={2}
            px={2}
            py={1}
            textStyle="actionCompact"
          >
            <Icon aria-hidden="true" as={LuSwords} boxSize={3.5} />
            PvP
          </Flex>
          <Flex
            bg="matrix.pvp.surface"
            borderInlineStartColor="matrix.pvp.border"
            css={STAT_GROUP_SURFACE}
            flexWrap="wrap"
            gap={1.5}
          >
            {pvpLines.map(renderPill)}
          </Flex>
        </Stack>
      )}
    </SimpleGrid>
  )
}
