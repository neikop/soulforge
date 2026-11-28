import { Box, Center, Flex, Heading, Image, SimpleGrid, Stack, Text } from '@chakra-ui/react'

import type { GearSlot, OwnedLines, PillLine } from '../types'

import { BASE_CHANCES } from '../baseChances'
import { slotLines } from '../data'
import { StatPill } from '../StatPill'
import { GearStatGrid } from './GearStatGrid'

type GearListProps = {
  label: string
  onToggle: (key: string) => void
  ownedLines: OwnedLines
  slots: GearSlot[]
}

export function GearList({ label, slots, ownedLines, onToggle }: GearListProps) {
  return (
    <SimpleGrid aria-label={label} columns={{ base: 1, lg: 2 }} gap={4} id="gearList">
      {slots.map((slot) => {
        const target = slot.progressTarget ?? 5
        const count = Math.min(target, slotLines(slot).filter((line) => ownedLines[line.key]).length)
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
              <Stack
                align="end"
                aria-label={`${slot.label} progress`}
                aria-valuemax={target}
                aria-valuemin={0}
                aria-valuenow={count}
                flexShrink={0}
                gap={1}
                ms="auto"
                role="progressbar"
              >
                <Text color={count ? 'success.fg' : 'fg.muted'} textStyle="titleCompact">
                  {count}/{target}
                </Text>
                <Flex aria-hidden="true" gap={1}>
                  {Array.from({ length: target }, (_, i) => (
                    <Box
                      bg={i < count ? 'success.fg' : 'border.default'}
                      borderRadius="full"
                      h={2}
                      key={i}
                      w={{ base: 4, md: 6 }}
                    />
                  ))}
                </Flex>
              </Stack>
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
