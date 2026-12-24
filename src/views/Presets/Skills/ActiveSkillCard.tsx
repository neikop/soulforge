import { Box, Button, Grid, SimpleGrid, Text } from '@chakra-ui/react'

import type { usePresetProgress } from '../usePresetProgress'

import { ACTIVE, type ActiveId } from '../catalog'
import { BREAKPOINTS, type Preset } from '../data'
import { getActivePlan, getSkillUsage } from '../planner'
import { SkillLabel } from '../SkillLabel'
import { TierTag } from './TierTag'

const SPEC_TONES = ['skill', 'percent', 'aplus', 'top', 'pvp'] as const

type ActiveSkillCardProps = {
  getOption: ReturnType<typeof usePresetProgress>['getOption']
  id: ActiveId
  preset: Preset
}
export function ActiveSkillCard({ getOption, id, preset }: ActiveSkillCardProps) {
  const skill = ACTIVE[id]
  const { picks, recommendation, target, tier } = getActivePlan(preset, id)
  return (
    <Grid
      aria-label={skill.name}
      gap={1}
      gridRow="span 7"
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
          const isLate = tier === 'S+' && level === 20
          const isCurrent = target === level
          return (
            <Box
              bg={isCurrent ? 'matrix.s.surface' : isLate ? 'matrix.top.surface' : 'bg.subtle'}
              borderRadius="sm"
              key={level}
              py={1.5}
              textAlign="center"
            >
              <Text color={isCurrent ? 'matrix.s.fg' : isLate ? 'matrix.top.fg' : 'fg.muted'} textStyle="bodyCompact">
                {isLate && (
                  <Text aria-label="Late-game upgrade" as="span" role="img">
                    ★{' '}
                  </Text>
                )}
                Lv{level}
              </Text>
              <Text textStyle="actionCompact">{[...picks[level]].join(' · ')}</Text>
            </Box>
          )
        })}
      </SimpleGrid>

      {skill.effects.map((effect, i) => {
        const option = i + 1
        const { isSelected, toggle } = getOption(id, option, recommendation.includes(String(option)))
        return (
          <Button
            aria-pressed={isSelected}
            data-tone={SPEC_TONES[i]}
            key={option}
            onClick={toggle}
            variant="numberedRow"
          >
            <Text as="span" data-number="">
              {option}
            </Text>
            {effect}
          </Button>
        )
      })}
    </Grid>
  )
}
