import { Box, Center, Flex, Heading, Icon, Image, SimpleGrid, Text } from '@chakra-ui/react'
import { FiCrosshair, FiShield } from 'react-icons/fi'

import type { GearSlot, OwnedLines } from './types'

import { BASE_CHANCES } from './baseChances'
import { StatPill } from './StatPill'

const STAT_TIERS = ['S+', 'S', 'A+', 'PVP'] as const
const ACCESSORY_TIERS = ['S+', 'S', 'A+', 'A', 'PVP'] as const

const STAT_COLUMNS = [
  { category: 'attack', label: 'Attack', palette: 'warning', icon: FiCrosshair },
  { category: 'defense', label: 'Defense', palette: 'info', icon: FiShield },
] as const

type GearListProps = {
  onToggle: (key: string) => void
  ownedLines: OwnedLines
  slots: GearSlot[]
}

export function GearList({ slots, ownedLines, onToggle }: GearListProps) {
  return (
    <SimpleGrid aria-label="Gear and owned stats" columns={{ base: 1, lg: 2 }} gap={4} id="gearList">
      {slots.map((slot) => (
        <Box
          aria-labelledby={`gear-${slot.id}`}
          as="article"
          data-slot={slot.id}
          key={slot.id}
          layerStyle="panel"
          minW={0}
        >
          <Flex
            align="center"
            as="header"
            bg="bg.elevated"
            borderBottomWidth="1px"
            borderTopRadius="lg"
            gap={3}
            px={4}
            py={3}
          >
            <Center aria-hidden="true" bg="bg.panel" borderRadius="md" borderWidth="1px" boxSize={10} flexShrink={0}>
              <Image alt="" boxSize={9} objectFit="contain" src={`/gear/${slot.id.replace(/-\d+$/, '')}.webp`} />
            </Center>
            <Box minW={0}>
              <Heading as="h2" id={`gear-${slot.id}`} textStyle="title">
                {slot.label}
              </Heading>
              {slot.note && slot.note !== slot.label && (
                <Text color="fg.muted" textStyle="actionCompact">
                  {slot.note}
                </Text>
              )}
            </Box>
          </Flex>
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
            {slot.lines.flatMap((group, index) => {
              if (
                !group.length &&
                (slot.lines.length === ACCESSORY_TIERS.length ||
                  (index > 0 && !slot.lines.some((lines) => lines.length)))
              )
                return []
              const tier = (slot.lines.length === 5 ? ACCESSORY_TIERS : STAT_TIERS)[index]
              return STAT_COLUMNS.map((column) => (
                <Flex
                  align="start"
                  alignContent="start"
                  aria-label={
                    slot.lines.length === ACCESSORY_TIERS.length && column.category === 'defense' && index > 0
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
                  {group
                    .filter((line) => line.category === column.category)
                    .map((line) => (
                      <StatPill
                        baseChance={BASE_CHANCES[slot.id]?.[line.label]}
                        isOwned={ownedLines[line.key] === true}
                        key={line.key}
                        line={line}
                        onToggle={onToggle}
                        slot={slot.label}
                      />
                    ))}
                </Flex>
              ))
            })}
          </SimpleGrid>
          {slot.skills && (
            <Box pb={4} px={4}>
              <Text color="fg.muted" mb={2} textStyle="actionCompact">
                {slot.id === 'greatsword' || slot.id === 'guard'
                  ? 'Active skill · Target Lv. 16 / 20'
                  : slot.id.startsWith('ring-')
                    ? 'Active skills'
                    : 'Passive skills'}
              </Text>
              <Flex flexWrap="wrap" gap={1.5}>
                {slot.skills.map((line) => (
                  <StatPill
                    baseChance={BASE_CHANCES[slot.id]?.[line.label]}
                    isOwned={ownedLines[line.key] === true}
                    key={line.key}
                    line={line}
                    onToggle={onToggle}
                    slot={slot.label}
                  />
                ))}
              </Flex>
            </Box>
          )}
        </Box>
      ))}
    </SimpleGrid>
  )
}
