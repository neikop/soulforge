import { Box, Flex, Grid, Heading, Image, SimpleGrid, Stack, Text } from '@chakra-ui/react'

import type { Preset } from './data'

import { STIGMA, type StigmaId } from './catalog'
import { getSkillUsage } from './progress'
import { SkillLabel } from './SkillLabel'

export function Stigmas({ preset }: { preset: Preset }) {
  const pool = new Set<StigmaId>(preset.stigmas)
  const alternatives: StigmaId[] =
    preset.job === 'cleric'
      ? ['benevolence', 'absolution', 'salvation', 'powerBurst', 'voiceOfDoom', 'yustielsPower']
      : [
          'focusedDefense',
          'healingTouch',
          'impedingAuthority',
          'barrierSpell',
          'fracturingBlow',
          'ensnaringMark',
          'guardianBlessing',
        ]
  const skills = [...preset.stigmas, ...alternatives.filter((id) => !pool.has(id))]
  return (
    <Stack gap={4}>
      {preset.stigmaOrder.length > 0 && (
        <Stack gap={2}>
          <Heading as="h2" textStyle="title">
            Stigma upgrade order
          </Heading>
          <Text color="fg.muted" textStyle="bodyCompact">
            Raise slots 1–6 to Lv5 in order. Then follow these steps, skipping levels you already have.
          </Text>
          <SimpleGrid
            aria-label="Stigma upgrade order"
            as="ol"
            columns={{ base: 1, sm: 2, lg: 3, xl: 5 }}
            gap={2}
            listStyleType="none"
          >
            {preset.stigmaOrder.map(([id, level], index) => (
              <Grid
                alignItems="center"
                as="li"
                gap={2}
                key={id + level}
                layerStyle="panel"
                p={2}
                templateColumns="auto auto minmax(0, 1fr) auto"
              >
                <Text color="primary.fg" textAlign="center" textStyle="matrixTier" w={5}>
                  {index + 1}
                </Text>
                <Image alt="" borderRadius="sm" boxSize={9} src={'/skills/' + STIGMA[id].icon + '.webp'} />
                <Text textStyle="actionCompact">{STIGMA[id].name}</Text>
                <Text color="matrix.top.fg" textStyle="actionCompact">
                  Lv{level}
                </Text>
              </Grid>
            ))}
          </SimpleGrid>
        </Stack>
      )}
      <Heading as="h2" textStyle="title">
        {preset.mode === 'outer' ? 'Lv20 normalization assumed · no upgrades needed' : 'Key Stigma effects'}
      </Heading>
      <Text textStyle="body">{preset.swap}</Text>
      <SimpleGrid aria-label="Stigma effects" columns={{ base: 1, sm: 2, lg: 3, xl: 5 }} gap={3}>
        {skills.map((id, index) => {
          const skill = STIGMA[id]
          const isEquipped = pool.has(id)
          return (
            <Grid
              gap={1}
              gridRow="span 4"
              key={id}
              layerStyle="panel"
              p={3}
              templateColumns="minmax(0, 1fr)"
              templateRows="subgrid"
            >
              <Flex align="center" gap={1} justify="space-between" pb={1}>
                <Text
                  bg={isEquipped ? 'primary.subtle' : 'bg.subtle'}
                  borderRadius="sm"
                  color={isEquipped ? 'primary.fg' : 'fg.muted'}
                  px={2}
                  py={1}
                  textStyle="matrixPill"
                >
                  {isEquipped ? 'Slot ' + (index + 1) : 'Alternative'}
                </Text>
                <Text color="fg.muted" textStyle="actionCompact">
                  {getSkillUsage(preset, id)}
                </Text>
              </Flex>
              <Box pb={2}>
                <SkillLabel skill={skill} />
              </Box>
              {skill.milestones.map(([level, effect]) => (
                <Grid
                  alignItems="center"
                  bg="bg.subtle"
                  borderRadius="sm"
                  gap={2}
                  key={level}
                  px={2}
                  py={2}
                  templateColumns="auto minmax(0,1fr)"
                >
                  <Text color={isEquipped ? 'matrix.top.fg' : 'fg.muted'} textStyle="actionCompact" w={8}>
                    Lv{level}
                  </Text>
                  <Text textStyle="bodyCompact">{effect}</Text>
                </Grid>
              ))}
            </Grid>
          )
        })}
      </SimpleGrid>
    </Stack>
  )
}
