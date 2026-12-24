import { Box, Flex, Grid, Heading, Link, SimpleGrid, Stack, Table, Text } from '@chakra-ui/react'

import { ACTIVE, STIGMA } from './catalog'
import { type Preset, SKILL_CHAINS, SKILL_GRIDS } from './data'
import { getSkillUsage, SKILLS } from './progress'
import { SkillLabel } from './SkillLabel'
import { StigmaLoadout } from './StigmaLoadout'

export function Setup({ preset }: { preset: Preset }) {
  const isCleric = preset.job === 'cleric'
  const { source, url } = SKILL_CHAINS[preset.job]
  const labels = ['A', 'B', 'C'].slice(0, preset.columns.length)
  const isOuter = preset.mode === 'outer'
  const manual = SKILL_GRIDS[preset.job].active.filter((id) => getSkillUsage(preset, id) === 'Manual')
  const rotation = [
    ['Open', preset.opener],
    ['Sustain', preset.loop],
    ['React', preset.recovery],
    ['Swap', preset.swap],
  ]
  return (
    <Stack gap={4}>
      <Grid gap={4} templateColumns={{ base: 'minmax(0,1fr)', xl: 'minmax(0,1.15fr) minmax(0,1fr)' }}>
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
                  {labels.map((column) => (
                    <Table.ColumnHeader key={column}>
                      <Text as="span" hideBelow="sm">
                        Column{' '}
                      </Text>
                      {column}
                    </Table.ColumnHeader>
                  ))}
                </Table.Row>
              </Table.Header>
              <Table.Body>
                {[3, 2, 1, 0].map((row) => (
                  <Table.Row key={row}>
                    <Table.Cell verticalAlign="middle">{['First', '2nd', '3rd', 'Last'][row]}</Table.Cell>
                    {preset.columns.map((column) => {
                      const id = column[row]
                      const isStigma = id && id in STIGMA
                      return (
                        <Table.Cell
                          data-tone={id ? (isStigma ? 'top' : 'a') : undefined}
                          key={column[0]}
                          textAlign={id ? 'start' : 'center'}
                          verticalAlign="middle"
                        >
                          {id ? (
                            <SkillLabel
                              isCompact
                              isStackedOnMobile
                              note={isStigma ? 'Stigma' : undefined}
                              skill={SKILLS[id]}
                            />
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
              {isCleric ? 'Earth’s Retribution' : 'Onslaught'}
            </Text>
            <Text color="fg.muted" textStyle="bodyCompact">
              <Link href={url} rel="noreferrer" target="_blank">
                {source}
              </Link>
              {isCleric
                ? ' · Provisional S2 order. Keep Light of Regeneration manual instead of using B3.'
                : ' · Start each column from the bottom. Leave the top two slots in B empty.'}
            </Text>
          </Stack>
        </Stack>
        <Stack gap={4} minW={0}>
          <StigmaLoadout preset={preset} />
          <Stack gap={3} layerStyle="panel" p={3}>
            <Heading as="h2" textStyle="title">
              Manual active skills
            </Heading>
            <SimpleGrid columns={{ base: 2, md: manual.length > 4 ? 3 : 2 }} gap={3}>
              {manual.map((id) => (
                <SkillLabel isCompact key={id} skill={ACTIVE[id]} />
              ))}
            </SimpleGrid>
          </Stack>
        </Stack>
      </Grid>
      <SimpleGrid columns={{ base: 1, md: 2 }} gap={4}>
        {rotation.map(([label, text]) => (
          <Stack gap={1} key={label}>
            <Heading as="h3" textStyle="titleCompact">
              {label}
            </Heading>
            <Text textStyle="body">{text}</Text>
          </Stack>
        ))}
      </SimpleGrid>
      <Text color="fg.muted" textStyle="bodyCompact">
        {isCleric
          ? 'MP low? Pause the macro and use Earth’s Retribution. Debilitating Mark 1 restores 150 MP. Charge Bolt manually.'
          : 'MP low? Pause the macro and use Onslaught in melee. Aim dashes manually. Time Power of the Storm and Tempest’s Call together before burst.'}{' '}
        {isOuter ? 'If targeting stops, pause the macro and select the next monster. Auto-switch is unverified.' : ''}{' '}
        These rotations have not been tested in game.
      </Text>
    </Stack>
  )
}
