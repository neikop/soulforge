import { Box, Flex, Heading, Stack, Table, Text } from '@chakra-ui/react'

import type { Preset } from './data'

import { BREAKPOINTS } from './data'
import { PointField } from './PointField'
import { getPicks, getSkillCost, getSkillRows, SKILLS } from './progress'
import { SkillLabel } from './SkillLabel'
import { usePresetProgress } from './usePresetProgress'

export function SkillCalculator({ preset }: { preset: Preset }) {
  const { progress, save } = usePresetProgress()
  const pointsKey = preset.job + '.' + preset.mode + '.points'
  const rows = getSkillRows(preset).map((row) => {
    const base = progress[row.baseKey] ?? row.base
    const bonus = progress[row.bonusKey] ?? 0
    return { ...row, base, bonus, level: Math.min(20, base + bonus), cost: getSkillCost(base) }
  })
  const used = rows.reduce((sum, row) => sum + row.cost, 0)
  const points = progress[pointsKey]
  return (
    <Stack gap={3}>
      <Heading as="h2" textStyle="title">
        Skill point calculator
      </Heading>
      <Text textStyle="body">
        Start with the sample bases or enter your own. Count Daevanion, Arcana and equipment in Bonus. Edits save per
        class and activity. CP alone cannot determine your available points. With +4 Bonus, Base 8 reaches Lv12 and
        saves 8 points compared with Base 10.
      </Text>
      <Flex align="center" gap={3} wrap="wrap">
        <PointField label="Available points" max={9999} onChange={(value) => save(pointsKey, value)} value={points} />
        <Text
          color={points !== undefined && points < used ? 'warning.fg' : 'primary.fg'}
          role="status"
          textStyle="action"
        >
          {used} spent{' '}
          {points !== undefined &&
            (points >= used ? ' · ' + (points - used) + ' left' : ' · ' + (used - points) + ' over budget')}
        </Text>
      </Flex>
      <Box aria-label="Edit skill levels" layerStyle="tableContainer" role="region" tabIndex={0}>
        <Table.Root aria-label="Skill point costs" minW="39rem" size="sm" variant="matrix">
          <Table.Header>
            <Table.Row>
              <Table.ColumnHeader w={{ base: '9rem', md: '12rem' }}>Skill</Table.ColumnHeader>
              {['Base', 'Bonus', 'Level', 'Picks', 'Cost'].map((title) => (
                <Table.ColumnHeader key={title}>{title}</Table.ColumnHeader>
              ))}
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {rows.map(({ id, base, bonus, baseKey, bonusKey, group, level, cost }) => {
              const skill = SKILLS[id]
              const active = preset.active.find((key) => key === id)
              const picks = active ? getPicks(preset, active)[BREAKPOINTS.findLastIndex((m) => level >= m)] : undefined
              return (
                <Table.Row key={baseKey}>
                  <Table.Cell>
                    <SkillLabel isCompact isStackedOnMobile note={group} skill={skill} />
                  </Table.Cell>
                  <Table.Cell>
                    <PointField
                      isCompact
                      label={skill.name + ' base'}
                      max={10}
                      min={1}
                      onChange={(value) => save(baseKey, value)}
                      value={base}
                    />
                  </Table.Cell>
                  <Table.Cell>
                    <PointField
                      isCompact
                      label={skill.name + ' bonus'}
                      max={19}
                      onChange={(value) => save(bonusKey, value)}
                      value={bonus}
                    />
                  </Table.Cell>
                  <Table.Cell>{level}</Table.Cell>
                  <Table.Cell>{picks ? [...picks].join(' · ') : '—'}</Table.Cell>
                  <Table.Cell>{cost}</Table.Cell>
                </Table.Row>
              )
            })}
          </Table.Body>
        </Table.Root>
      </Box>
    </Stack>
  )
}
