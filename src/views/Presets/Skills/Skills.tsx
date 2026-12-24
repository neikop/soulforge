import { Flex, Heading, SimpleGrid, Stack, Text } from '@chakra-ui/react'

import { PASSIVE } from '../catalog'
import { type Preset, SKILL_GRIDS } from '../data'
import { getSkillPlan } from '../planner'
import { SkillLabel } from '../SkillLabel'
import { usePresetProgress } from '../usePresetProgress'
import { ActiveSkillCard } from './ActiveSkillCard'
import { TierTag } from './TierTag'

export function Skills({ preset }: { preset: Preset }) {
  const isCleric = preset.job === 'cleric'
  const grid = SKILL_GRIDS[preset.job]
  const isOuter = preset.mode === 'outer'
  const { getOption } = usePresetProgress(preset)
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
        {grid.active.map((id) => (
          <ActiveSkillCard getOption={getOption} id={id} key={id} preset={preset} />
        ))}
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
          const { target, tier } = getSkillPlan(preset, id)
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
