import { Grid, Heading, SimpleGrid, Stack, Text } from '@chakra-ui/react'

import { ACTIVE } from '../catalog'
import { type Preset, SKILL_GRIDS } from '../data'
import { getSkillUsage } from '../planner'
import { SkillLabel } from '../SkillLabel'
import { SkillChain } from './SkillChain'
import { StigmaLoadout } from './StigmaLoadout'

export function Setup({ preset }: { preset: Preset }) {
  const isCleric = preset.job === 'cleric'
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
        <SkillChain job={preset.job} />
        <Stack gap={4} minW={0}>
          <StigmaLoadout preset={preset} />
          <Stack gap={3} layerStyle="panel" p={3}>
            <Heading as="h2" textStyle="title">
              Manual active skills
            </Heading>
            <SimpleGrid columns={{ base: 2, md: manual.length > 4 ? 3 : 2 }} gap={3}>
              {manual.map((id) => (
                <SkillLabel key={id} skill={ACTIVE[id]} variant="compact" />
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
