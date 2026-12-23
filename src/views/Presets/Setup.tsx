import { Box, Flex, Grid, Heading, SimpleGrid, Stack, Table, Text } from '@chakra-ui/react'

import type { Preset } from './data'

import { ACTIVE, STIGMA } from './catalog'
import { getSkillUsage, getStigmaLevels, SKILLS } from './progress'
import { SkillLabel } from './SkillLabel'

export function Setup({ preset }: { preset: Preset }) {
  const isCleric = preset.job === 'cleric'
  const isOuter = preset.mode === 'outer'
  const basic = isCleric ? ACTIVE.earthsRetribution : ACTIVE.onslaught
  const manual = preset.active.filter((id) => getSkillUsage(preset, id) === 'Manual')
  const macro = isCleric ? ['B', 'A'] : ['A', 'B']
  const rotation = [
    ['Open', preset.opener],
    ['Sustain', preset.loop],
    ['React', preset.recovery],
    ['Swap', preset.swap],
  ]
  return (
    <Stack gap={4}>
      <Grid gap={4} templateColumns={{ base: 'minmax(0,1fr)', lg: 'minmax(0,1.15fr) minmax(0,1fr)' }}>
        <Stack gap={3} minW={0}>
          <Flex align="center" gap={2} justify="space-between" wrap="wrap">
            <Heading as="h2" textStyle="title">
              Skill chain
            </Heading>
            <Text color="fg.muted" textStyle="bodyCompact">
              Priority ↑ ·{' '}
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
              css={{ '& th, & td': { px: { base: 2.5, sm: 4 }, py: { base: 3, sm: 4 } } }}
              minW="full"
              size="sm"
              variant="matrix"
            >
              <Table.Header>
                <Table.Row>
                  <Table.ColumnHeader w={{ base: 16, md: 24 }}>Order</Table.ColumnHeader>
                  <Table.ColumnHeader>Column A</Table.ColumnHeader>
                  <Table.ColumnHeader>Column B</Table.ColumnHeader>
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
                          verticalAlign="middle"
                        >
                          {id ? (
                            <SkillLabel
                              isCompact
                              isStackedOnMobile
                              note={isStigma ? 'Stigma' : id === 'judgmentThunder' && !isOuter ? 'Optional' : undefined}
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
          <Stack gap={3} layerStyle="panel" p={4}>
            <Heading as="h2" textStyle="title">
              In-game macro
            </Heading>
            <SimpleGrid columns={{ base: 1, sm: 3 }} gap={3}>
              <SkillLabel isCompact note="Basic attack" skill={basic} />
              {macro.map((column, index) => {
                const id = preset.columns[column === 'A' ? 0 : 1][0]
                return (
                  id && (
                    <SkillLabel
                      isCompact
                      key={column}
                      note={'Step ' + (index + 1) + ' · Column ' + column + ' · 10 ms'}
                      skill={SKILLS[id]}
                    />
                  )
                )
              })}
            </SimpleGrid>
            <Text color="fg.muted" textStyle="bodyCompact">
              Repeat steps 1 → 2 alongside basic attacks. Keep Skill Queue on.{' '}
              {isCleric
                ? 'Column B checks buffs and cooldowns. Column A uses Condemnation before reopening.'
                : 'Column A checks Dark Crush first. Column B uses available follow-ups.'}
            </Text>
          </Stack>
        </Stack>
        <Stack gap={3} minW={0}>
          <Flex align="baseline" gap={2} justify="space-between">
            <Heading as="h2" textStyle="title">
              Stigma loadout
            </Heading>
            <Text color="fg.muted" textStyle="bodyCompact">
              {isOuter ? 'Normalized · Lv20' : 'Upgrade targets'}
            </Text>
          </Flex>
          <SimpleGrid columns={{ base: 1, sm: 2 }} gap={3}>
            {preset.stigmas.map((id) => {
              const skill = STIGMA[id]
              const milestones = getStigmaLevels(preset, id)
                .map((level) => 'Lv' + level)
                .join(' → ')
              return (
                <Stack gap={2} key={id} layerStyle="panel" p={3}>
                  <SkillLabel note={milestones + ' · ' + getSkillUsage(preset, id)} skill={skill} />
                </Stack>
              )
            })}
          </SimpleGrid>
        </Stack>
      </Grid>
      <Stack gap={3} layerStyle="panel" p={4}>
        <Heading as="h2" textStyle="title">
          Manual skills
        </Heading>
        <SimpleGrid columns={{ base: 2, sm: 3, lg: 6 }} gap={3}>
          {manual.map((id) => (
            <SkillLabel isCompact key={id} skill={ACTIVE[id]} />
          ))}
        </SimpleGrid>
      </Stack>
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
          : 'MP low? Pause the macro and use Onslaught in melee. Use Rushing Smash manually to avoid unwanted dashes.'}{' '}
        {isOuter ? 'If targeting stops, pause the macro and select the next monster. Auto-switch is unverified.' : ''}{' '}
        {isCleric
          ? 'Adapted from Questlog and RaidRelay.'
          : isOuter
            ? 'Adapted from GuideMMO with Heat Wave Blow first.'
            : 'Macro order from GuideMMO.'}{' '}
        No in-game test of this six-slot preset.
      </Text>
    </Stack>
  )
}
