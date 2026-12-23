import { Box, Button, Flex, Grid, Heading, SimpleGrid, Stack, Text } from '@chakra-ui/react'

import { ACTIVE, PASSIVE } from './catalog'
import { BREAKPOINTS, PASSIVE_TARGETS, type Preset, SKILL_GRIDS } from './data'
import { getPicks, getSkillUsage, getSpecKey, getTarget } from './progress'
import { SkillCalculator } from './SkillCalculator'
import { SkillLabel } from './SkillLabel'
import { usePresetProgress } from './usePresetProgress'

const SPEC_TONES = ['skill', 'percent', 'aplus', 'top', 'pvp'] as const

export function Skills({ preset }: { preset: Preset }) {
  const grid = SKILL_GRIDS[preset.job]
  const isOuter = preset.mode === 'outer'
  const milestones = isOuter ? [20] : BREAKPOINTS
  const isCleric = preset.job === 'cleric'
  const { progress, save } = usePresetProgress()
  return (
    <Stack gap={4}>
      <Flex align="baseline" gap={2} justify="space-between" wrap="wrap">
        <Heading as="h2" textStyle="title">
          Active skills
        </Heading>
        <Text color="fg.muted" textStyle="bodyCompact">
          Filled tags are on. Select a row to toggle. Lv16 unlocks option 5. The third slot opens at Lv20.
        </Text>
      </Flex>
      {!isOuter && (
        <Text textStyle="body">
          {isCleric
            ? 'Reach Condemnation 16 first. Keep Earth’s Retribution and Radiant Recovery at 12. Aim for Bolt 20 if you can land full charges, Divine Aura 20 on stationary bosses or Radiant Recovery 20 for party healing.'
            : 'Reach Dark Crush 16 first, then Onslaught and Spinning Strike. Keep Impactful Crush at 12. Aim for Onslaught 20 for sustained basic attacks or Recuperation 20 when healing without a Cleric.'}
        </Text>
      )}
      <SimpleGrid aria-label="Active skills" columns={{ base: 1, sm: 2, lg: 3, xl: 5 }} gap={3}>
        {grid.active.map((id) => {
          const skill = ACTIVE[id]
          const target = getTarget(preset, id)
          const picks = getPicks(preset, id)
          const recommendation = picks[milestones.indexOf(target)] ?? ''
          return (
            <Grid
              aria-label={skill.name}
              gap={1}
              gridRow="span 7"
              key={id}
              layerStyle="panel"
              p={3}
              role="group"
              templateColumns="minmax(0,1fr)"
              templateRows="subgrid"
            >
              <SkillLabel
                note={
                  (isOuter ? '' : 'Priority ' + (preset.active.indexOf(id) + 1) + ' · ') +
                  'Lv' +
                  target +
                  ' · ' +
                  getSkillUsage(preset, id)
                }
                skill={skill}
              />
              <SimpleGrid columns={milestones.length} gap={1} py={1}>
                {picks.map((pick, i) => (
                  <Box
                    bg={target === milestones[i] ? 'matrix.s.surface' : 'bg.subtle'}
                    borderRadius="sm"
                    key={milestones[i]}
                    px={1}
                    py={1.5}
                    textAlign="center"
                  >
                    <Text color="fg.muted" textStyle="bodyCompact">
                      Lv{milestones[i]}
                    </Text>
                    <Text textStyle="actionCompact">{[...pick].join(' · ')}</Text>
                  </Box>
                ))}
              </SimpleGrid>

              {skill.effects.map((effect, i) => {
                const isRecommended = recommendation.includes(String(i + 1))
                const key = getSpecKey(preset, id, i + 1)
                const isSelected = progress[key] === undefined ? isRecommended : progress[key] === 1
                return (
                  <Button
                    aria-pressed={isSelected}
                    data-tone={SPEC_TONES[i]}
                    key={key}
                    onClick={() => save(key, isSelected === isRecommended ? Number(!isSelected) : undefined)}
                    variant="numberedRow"
                  >
                    <Text as="span" data-number="">
                      {i + 1}
                    </Text>
                    {effect}
                  </Button>
                )
              })}
            </Grid>
          )
        })}
      </SimpleGrid>
      <Text color="fg.muted" textStyle="bodyCompact">
        {isCleric
          ? 'Earth’s Retribution chains into Thunder and Lightning and Discharge. Judgment Thunder leads to Divine Punishment. Defiance option 1 opens Blessing of Regeneration.'
          : 'Onslaught leads into Resonance Crush and Bolt Crush. Option 5 adds Storm Chain. Other follow-ups include Bursting Blow, Crushing Blow, Piercing Strike, Surging Strike and Crushing Strike.'}{' '}
        Follow-ups do not use separate skill points.
      </Text>
      <Heading as="h2" textStyle="title">
        Passive skills
      </Heading>
      <SimpleGrid aria-label="Passive skills" columns={{ base: 1, sm: 2, lg: 3, xl: 5 }} gap={3}>
        {grid.passive.map((id) => {
          const rank = preset.passive.indexOf(id)
          return (
            <Stack gap={2} key={id} layerStyle="panel" p={3}>
              <SkillLabel
                note={
                  isOuter
                    ? 'Lv20'
                    : 'Priority ' + (rank + 1) + ' · Base ' + PASSIVE_TARGETS[rank] + (rank >= 6 ? ' · Optional' : '')
                }
                skill={PASSIVE[id]}
              />
            </Stack>
          )
        })}
      </SimpleGrid>
      {!isOuter && <SkillCalculator preset={preset} />}
    </Stack>
  )
}
