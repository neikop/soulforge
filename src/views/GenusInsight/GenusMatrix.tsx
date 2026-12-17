import { Box, Button, Flex, Table, Text, VisuallyHidden } from '@chakra-ui/react'
import { SegmentedProgress } from 'components/ui'
import { FiCheck } from 'react-icons/fi'

import type { GenusStat } from './data'
import type { getGenusProgress } from './progress'

import { GENUS_BOARDS, GENUS_PVP_STATS, GENUS_TIERS, HEROIC_RANGES } from './data'

type GenusMatrixProps = {
  onToggle: (key: string, stat: GenusStat) => void
  rows: ReturnType<typeof getGenusProgress>['rows']
}

export function GenusMatrix({ onToggle, rows }: GenusMatrixProps) {
  return (
    <Box
      aria-label="Genus Insight boards and slots; scroll horizontally to view all five boards"
      layerStyle="tableContainer"
      role="region"
      tabIndex={0}
    >
      <Table.Root
        aria-label="Genus Insight targets and rolls to keep"
        css={{ '--table-data-columns': GENUS_BOARDS.length }}
        layout="grid"
        variant="matrix"
      >
        <Table.Header>
          <Table.Row>
            <Table.ColumnHeader scope="col">Slot / Tier</Table.ColumnHeader>
            {GENUS_BOARDS.map((board) => (
              <Table.ColumnHeader color="fg.default" key={board.id} scope="col">
                <SegmentedProgress
                  aria-label={`${board.label} owned slots`}
                  label={<Text textStyle="title">{board.label}</Text>}
                  segments={rows.map(({ id, lines, tier }) => ({
                    label: `Slot ${id} · ${tier}`,
                    color: `matrix.${GENUS_TIERS[tier].tone}.fg`,
                    completed: lines.some((line) => line.boardId === board.id && line.selected),
                  }))}
                />
              </Table.ColumnHeader>
            ))}
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {rows.map((row) => {
            const statCount = Math.max(...row.lines.map((line) => line.stats.length))
            return (
              <Table.Row gridTemplateRows={`repeat(${statCount}, auto)`} key={row.id}>
                <Table.ColumnHeader color="fg.default" gridRow="1 / -1" scope="row">
                  <Flex align="baseline" gap={2}>
                    <Text textStyle="titleCompact">Slot {row.id}</Text>
                    <Text color={`matrix.${GENUS_TIERS[row.tier].tone}.fg`} textStyle="matrixTier">
                      <VisuallyHidden as="span">Tier </VisuallyHidden>
                      {row.tier}
                    </Text>
                  </Flex>
                </Table.ColumnHeader>
                {row.lines.map((line) => {
                  const { selected } = line
                  const tone = GENUS_TIERS[row.tier].tone

                  return (
                    <Table.Cell gridRow="1 / -1" gridTemplateRows="subgrid" key={line.key} p={2}>
                      <Box
                        aria-label={`${line.boardLabel} · Slot ${row.id}`}
                        bg={`matrix.${tone}.surface`}
                        borderColor={selected ? 'success.border' : `matrix.${tone}.border`}
                        borderRadius="md"
                        borderWidth="1px"
                        boxShadow={selected ? 'inset 0 0 0 1px {colors.success.border}' : undefined}
                        display="grid"
                        gridRow="1 / -1"
                        gridTemplateRows="subgrid"
                        p={2}
                        role="group"
                        rowGap={1}
                      >
                        {line.stats.map((stat) => {
                          const isPvP = GENUS_PVP_STATS.has(stat)
                          const statTone = isPvP ? 'pvp' : tone

                          return (
                            <Button
                              _hover={{ bg: `matrix.${statTone}.hover`, color: `matrix.${statTone}.fg` }}
                              _pressed={{
                                bg: 'success.muted',
                                color: 'success.fg',
                                _hover: { bg: 'success.surface', color: 'success.fg' },
                              }}
                              alignItems="start"
                              aria-pressed={selected === stat}
                              bg={isPvP ? 'matrix.pvp.surface' : undefined}
                              color={`matrix.${statTone}.fg`}
                              data-tone={statTone}
                              display="grid"
                              gap={1}
                              gridTemplateColumns="minmax(0, 1fr) auto {sizes.4}"
                              h="auto"
                              key={stat}
                              minH={6}
                              minW={0}
                              onClick={() => onToggle(line.key, stat)}
                              px={2}
                              py={1}
                              textAlign="start"
                              type="button"
                              variant="ghost"
                              whiteSpace="normal"
                            >
                              <Text as="span" textStyle="actionCompact">
                                {stat}
                              </Text>
                              <Text as="span" flexShrink={0} textStyle="meta">
                                {HEROIC_RANGES[stat]}
                              </Text>
                              {selected === stat && (
                                <Box aria-hidden="true" as="span" boxSize={4} color="success.fg" display="flex">
                                  <FiCheck strokeWidth={3} />
                                </Box>
                              )}
                            </Button>
                          )
                        })}
                      </Box>
                    </Table.Cell>
                  )
                })}
              </Table.Row>
            )
          })}
        </Table.Body>
      </Table.Root>
    </Box>
  )
}
