import { Box, Flex, Heading, Link, Stack, Table, Text } from '@chakra-ui/react'

import { ACTIVE, STIGMA } from '../catalog'
import { type Job, SKILL_CHAINS } from '../data'
import { SkillLabel } from '../SkillLabel'

const CHAIN_SKILLS = { ...ACTIVE, ...STIGMA }
const ROWS = ['Last', '3rd', '2nd', 'First'] as const

export function SkillChain({ job }: { job: Job }) {
  const { basic, columnLabels, columns, source, url } = SKILL_CHAINS[job]
  const labels = ['A', 'B', 'C'].slice(0, columns.length)
  const isCleric = job === 'cleric'
  return (
    <Stack gap={3} minW={0}>
      <Flex align="center" gap={2} justify="space-between" wrap="wrap">
        <Heading as="h2" textStyle="title">
          Skill chain
        </Heading>
        <Text color="fg.muted" textStyle="bodyCompact">
          <Text as="span" color="matrix.a.fg">
            Active
          </Text>{' '}
          /{' '}
          <Text as="span" color="matrix.top.fg">
            Stigma
          </Text>
        </Text>
      </Flex>
      <Box layerStyle="tableContainer">
        <Table.Root
          aria-label="Skill chain"
          css={{ '& th, & td': { px: { base: 2, sm: 4 }, py: { base: 3, sm: 4 } } }}
          minW="full"
          size="sm"
          variant="matrix"
        >
          <Table.Header>
            <Table.Row>
              <Table.ColumnHeader w={{ base: 16, md: 20 }}>Order</Table.ColumnHeader>
              {labels.map((column, index) => (
                <Table.ColumnHeader key={column}>
                  <Text>Column {column}</Text>
                  <Text color="fg.muted" textStyle="actionCompact">
                    {columnLabels[index]}
                  </Text>
                </Table.ColumnHeader>
              ))}
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {ROWS.map((label, index) => (
              <Table.Row key={label}>
                <Table.Cell verticalAlign="middle">{label}</Table.Cell>
                {columns.map((column) => {
                  const id = column[ROWS.length - 1 - index]
                  const isStigma = id && id in STIGMA
                  return (
                    <Table.Cell
                      data-tone={id ? (isStigma ? 'top' : 'a') : undefined}
                      key={column[0]}
                      textAlign={id ? 'start' : 'center'}
                      verticalAlign="middle"
                    >
                      {id ? (
                        <SkillLabel note={isStigma ? 'Stigma' : undefined} skill={CHAIN_SKILLS[id]} variant="chain" />
                      ) : (
                        '—'
                      )}
                    </Table.Cell>
                  )
                })}
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Root>
      </Box>
      <Stack gap={1}>
        <Text textStyle="bodyCompact">
          {labels.join(' → ')} · {isCleric ? '10 ms suggested' : '10 ms'} between steps · Repeat with{' '}
          {ACTIVE[basic].name}
        </Text>
        <Text color="fg.muted" textStyle="bodyCompact">
          <Link href={url} rel="noreferrer" target="_blank">
            {source}
          </Link>
          {isCleric
            ? ' · B is the damage buff column. C runs Earth Punishment and Divine Aura. Keep Light of Regeneration manual.'
            : ' · B is the damage buff column. C handles Rushing Smash, Wave Blow and Heat Wave Blow. Keep Undefeated Mantra toggled manually.'}
        </Text>
      </Stack>
    </Stack>
  )
}
