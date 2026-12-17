import { Box, Center, Flex, Heading, Image, SimpleGrid, Stack, Text } from '@chakra-ui/react'
import { SegmentedProgress } from 'components/ui'

import type { getGearProgress } from '../progress'
import type { OwnedLines, PillLine } from '../types'

import { BASE_CHANCES } from '../baseChances'
import { StatPill } from '../StatPill'
import { GearStatGrid } from './GearStatGrid'

type GearListProps = {
  onToggle: (key: string) => void
  ownedLines: OwnedLines
  slots: ReturnType<typeof getGearProgress>['slots']
}

export function GearList({ slots, ownedLines, onToggle }: GearListProps) {
  return (
    <SimpleGrid
      alignItems="start"
      aria-label="Gear List"
      as="section"
      columns={{ base: 1, lg: 2 }}
      gap={4}
      id="gearList"
    >
      {slots.map(({ slot, count, selected }) => {
        const target = slot.progressTarget
        function renderPill(line: PillLine) {
          return (
            <StatPill
              baseChance={line.baseChance ?? BASE_CHANCES[slot.id]?.[line.label]}
              isOwned={ownedLines[line.key] === true}
              key={line.key}
              line={line}
              onToggle={onToggle}
              slot={slot.label}
            />
          )
        }
        return (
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
              borderTopRadius="inherit"
              gap={3}
              px={4}
              py={3}
            >
              <Center aria-hidden="true" bg="bg.panel" borderRadius="md" borderWidth="1px" boxSize={10} flexShrink={0}>
                <Image alt="" boxSize={9} objectFit="contain" src={`/gear/${slot.id.replace(/-\d+$/, '')}.webp`} />
              </Center>
              <Stack flex={1} gap={0} minW={0}>
                <Heading as="h2" id={`gear-${slot.id}`} textStyle="title">
                  {slot.label}
                </Heading>
                {!target && (
                  <Text color="fg.muted" textStyle="actionCompact">
                    No random rolls
                  </Text>
                )}
                {slot.note && slot.note !== slot.label && (
                  <Text color="fg.muted" textStyle="actionCompact">
                    {slot.note}
                  </Text>
                )}
              </Stack>
              {target > 0 && (
                <Stack flexShrink={0} gap={1}>
                  <SegmentedProgress aria-label={`${slot.label} progress`} total={target} value={count} />
                  {selected > target && (
                    <Text color="warning.fg" textAlign="end" textStyle="bodyCompact">
                      {selected} selected
                    </Text>
                  )}
                </Stack>
              )}
            </Flex>
            {slot.lines.length !== 0 && <GearStatGrid lines={slot.lines} renderPill={renderPill} />}
            {slot.bonusGroup && (
              <Stack gap={2} pb={4} pt={slot.lines.length ? 0 : 4} px={4}>
                <Text color="fg.muted" textStyle="actionCompact">
                  {slot.bonusGroup.label}
                </Text>
                {slot.bonusGroup.rows.map((row) => (
                  <Flex flexWrap="wrap" gap={1.5} key={row[0]?.key}>
                    {row.map(renderPill)}
                  </Flex>
                ))}
              </Stack>
            )}
          </Box>
        )
      })}
    </SimpleGrid>
  )
}
