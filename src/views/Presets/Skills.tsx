import { Box, Button, Flex, Grid, Heading, SimpleGrid, Stack, Text } from '@chakra-ui/react'

import { ACTIVE, PASSIVE } from './catalog'
import { BREAKPOINTS, type Preset, SKILL_GRIDS } from './data'
import { getPicksAtLevel, getSkillTier, getSkillUsage, getSpecKey, getTarget } from './progress'
import { SkillLabel } from './SkillLabel'
import { usePresetProgress } from './usePresetProgress'

const SPEC_TONES = ['skill', 'percent', 'aplus', 'top', 'pvp'] as const

const TIER_TONES = { 'S+': 'top', S: 's', A: 'a' } as const

function TierTag({ tier }: { tier: ReturnType<typeof getSkillTier> }) {
  const tone = tier === 'Skip' ? null : TIER_TONES[tier]
  return (
    <Text
      bg={tone ? `matrix.${tone}.surface` : 'bg.subtle'}
      borderRadius="sm"
      color={tone ? `matrix.${tone}.fg` : 'fg.muted'}
      flexShrink={0}
      minW={7}
      px={1.5}
      py={0.5}
      textAlign="center"
      textStyle="actionCompact"
    >
      {tier}
    </Text>
  )
}

export function Skills({ preset }: { preset: Preset }) {
  const isCleric = preset.job === 'cleric'
  const grid = SKILL_GRIDS[preset.job]
  const isOuter = preset.mode === 'outer'
  const { progress, save } = usePresetProgress()
  return (
    <Stack gap={4}>
      <Flex align="baseline" gap={2} justify="space-between" wrap="wrap">
        <Heading as="h2" textStyle="title">
          Active skills
        </Heading>
        <Text color="fg.muted" textStyle="bodyCompact">
          Filled tags are on. Select a row to toggle. {isOuter ? 'Normalized to Lv20.' : 'Lv16 unlocks option 5.'}
        </Text>
      </Flex>
      <Text textStyle="bodyCompact">
        <Text as="span" color="matrix.s.fg" textStyle="actionCompact">
          Green
        </Text>{' '}
        marks the current target.{' '}
        <Text as="span" color="matrix.top.fg" textStyle="actionCompact">
          ★ Lv20
        </Text>{' '}
        marks S+ upgrades.{' '}
        {isOuter
          ? 'All skills are already at the maximum level.'
          : 'Save these for late game. Skip means no points needed.'}
      </Text>
      <SimpleGrid aria-label="Active skills" columns={{ base: 1, sm: 2, lg: 3, xl: 5 }} gap={3}>
        {grid.active.map((id) => {
          const skill = ACTIVE[id]
          const tier = getSkillTier(preset, id)
          const target = getTarget(preset, id)
          const recommendation = getPicksAtLevel(preset, id, target)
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
                badge={<TierTag tier={tier} />}
                note={(target === null ? 'No points' : 'Target Lv' + target) + ' · ' + getSkillUsage(preset, id)}
                skill={skill}
              />
              <SimpleGrid columns={BREAKPOINTS.length} gap={1} py={1}>
                {BREAKPOINTS.map((level) => {
                  const late = tier === 'S+' && level === 20
                  const current = target === level
                  return (
                    <Box
                      bg={current ? 'matrix.s.surface' : late ? 'matrix.top.surface' : 'bg.subtle'}
                      borderRadius="sm"
                      key={level}
                      py={1.5}
                      textAlign="center"
                    >
                      <Text
                        color={current ? 'matrix.s.fg' : late ? 'matrix.top.fg' : 'fg.muted'}
                        textStyle="bodyCompact"
                      >
                        {late && (
                          <Text aria-label="Late-game upgrade" as="span" role="img">
                            ★{' '}
                          </Text>
                        )}
                        Lv{level}
                      </Text>
                      <Text textStyle="actionCompact">{[...getPicksAtLevel(preset, id, level)].join(' · ')}</Text>
                    </Box>
                  )
                })}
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
          const tier = getSkillTier(preset, id)
          const target = getTarget(preset, id)
          return (
            <Stack gap={2} key={id} layerStyle="panel" p={3}>
              <SkillLabel
                badge={<TierTag tier={tier} />}
                note={
                  target === null
                    ? 'No points needed'
                    : 'Target Lv' + target + (tier === 'S+' && target !== 20 ? ' · ★ Lv20' : '')
                }
                skill={PASSIVE[id]}
              />
            </Stack>
          )
        })}
      </SimpleGrid>
    </Stack>
  )
}
