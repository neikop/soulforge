import { Box, Button, Flex, Stack, Table, Text, VisuallyHidden } from '@chakra-ui/react'
import { FiCheck } from 'react-icons/fi'

import type { GenusSelections, GenusStat } from './data'

import { GENUS_BOARDS, GENUS_ROWS, GENUS_TIERS, HEROIC_RANGES } from './data'

type GenusMatrixProps = {
  boardCounts: Record<string, number>
  onToggle: (key: string, stat: GenusStat) => void
  selections: GenusSelections
}

export function GenusMatrix({ boardCounts, onToggle, selections }: GenusMatrixProps) {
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
            <Table.ColumnHeader scope="col">Slot / Priority</Table.ColumnHeader>
            {GENUS_BOARDS.map((board) => (
              <Table.ColumnHeader color="fg.default" key={board.id} scope="col">
                <Stack gap={1}>
                  <Text textStyle="title">{board.label}</Text>
                  <Text color="fg.muted" textStyle="bodyCompact">
                    {boardCounts[board.id] ?? 0}/9 owned
                  </Text>
                </Stack>
              </Table.ColumnHeader>
            ))}
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {GENUS_ROWS.map((row) => {
            const statCount = Math.max(...row.lines.map((line) => line.priorities.flat().length))
            return (
              <Table.Row gridTemplateRows={`repeat(${statCount}, auto) 1fr`} key={row.id}>
                <Table.ColumnHeader color="fg.default" gridRow="1 / -1" scope="row">
                  <Stack align="start" gap={2}>
                    <Flex align="baseline" gap={2}>
                      <Text textStyle="titleCompact">Slot {row.id}</Text>
                      <Text color={`matrix.${GENUS_TIERS[row.tier].tone}.fg`} textStyle="matrixTier">
                        <VisuallyHidden as="span">Tier </VisuallyHidden>
                        {row.tier}
                      </Text>
                    </Flex>
                    <Text color={row.priority === 1 ? 'matrix.top.fg' : 'fg.muted'} textStyle="actionCompact">
                      Priority {row.priority}
                    </Text>
                    <Text color="fg.muted" textStyle="bodyCompact">
                      {row.guidance}
                    </Text>
                  </Stack>
                </Table.ColumnHeader>
                {row.lines.map((line) => {
                  const selected = selections[line.key]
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
                        {line.priorities.flatMap((stats) =>
                          stats.map((stat) => (
                            <Button
                              _hover={{ bg: `matrix.${tone}.hover`, color: `matrix.${tone}.fg` }}
                              _pressed={{
                                bg: 'success.muted',
                                color: 'success.fg',
                                _hover: { bg: 'success.surface', color: 'success.fg' },
                              }}
                              alignItems="start"
                              aria-pressed={selected === stat}
                              color={`matrix.${tone}.fg`}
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
                          )),
                        )}
                        <Text alignSelf="end" color="fg.muted" gridRow={statCount + 1} px={2} textStyle="bodyCompact">
                          {selected === true ? 'Previously marked. Select your stat.' : line.note}
                        </Text>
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
