import { Box, Flex, Grid, Heading, Image, SimpleGrid, Stack, Text } from '@chakra-ui/react'

import type { Preset } from './data'

import { STIGMA } from './catalog'
import { SKILL_GRIDS } from './data'
import { getSkillUsage, getStigmaLevels } from './progress'
import { SkillLabel } from './SkillLabel'

export function Stigmas({ preset }: { preset: Preset }) {
  const skills = SKILL_GRIDS[preset.job].stigmas
  const maxed = preset.mode === 'outer'
  const steps = maxed ? preset.stigmas.map((id) => [id, 20] as const) : preset.stigmaOrder
  return (
    <Stack gap={4}>
      <Stack gap={2}>
        <Heading as="h2" textStyle="title">
          {maxed ? 'Stigma targets' : 'Stigma upgrade order'}
        </Heading>
        <Text color="fg.muted" textStyle="bodyCompact">
          {maxed
            ? 'All six slots are at Lv20. No upgrades needed.'
            : 'Raise slots 1–6 to Lv5 in order. Then follow these steps, skipping levels you already have.'}
        </Text>
        <SimpleGrid
          aria-label={maxed ? 'Stigma targets' : 'Stigma upgrade order'}
          as="ol"
          columns={{ base: 1, sm: 2, lg: 3, xl: steps.length === 6 ? 6 : 5 }}
          gap={2}
          listStyleType="none"
        >
          {steps.map(([id, level], index) => (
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
              <Image alt="" borderRadius="sm" boxSize={11} src={'/skills/' + STIGMA[id].icon + '.webp'} />
              <Text textStyle="actionCompact">{STIGMA[id].name}</Text>
              <Text color="matrix.top.fg" textStyle="actionCompact">
                Lv{level}
              </Text>
            </Grid>
          ))}
        </SimpleGrid>
      </Stack>
      <Flex align="baseline" gap={2} justify="space-between" wrap="wrap">
        <Heading as="h2" textStyle="title">
          Stigma effects
        </Heading>
        <Text color="matrix.top.fg" textStyle="actionCompact">
          ★ Key effects on equipped Stigmas
        </Text>
      </Flex>
      <Text textStyle="body">{preset.swap}</Text>
      <SimpleGrid aria-label="Stigma effects" columns={{ base: 1, sm: 2, lg: 3, xl: 5 }} gap={3}>
        {skills.map((id) => {
          const skill = STIGMA[id]
          const slot = preset.stigmas.indexOf(id) + 1
          const isEquipped = slot > 0
          return (
            <Grid
              gap={1}
              gridRow="span 6"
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
                  {isEquipped ? 'Slot ' + slot + ' · Lv' + getStigmaLevels(preset, id).at(-1) : 'Unequipped'}
                </Text>
                <Text color="fg.muted" textStyle="actionCompact">
                  {getSkillUsage(preset, id)}
                </Text>
              </Flex>
              <Box pb={2}>
                <SkillLabel skill={skill} />
              </Box>
              {skill.milestones.map(([level, effect, important]) => {
                const highlight = isEquipped && important
                return (
                  <Grid
                    alignItems="center"
                    bg={highlight ? 'matrix.top.surface' : 'bg.subtle'}
                    borderRadius="sm"
                    color={highlight ? 'matrix.top.fg' : 'fg'}
                    gap={2}
                    key={level}
                    px={2}
                    py={2}
                    templateColumns="auto minmax(0,1fr)"
                  >
                    <Text color={highlight ? 'matrix.top.fg' : 'fg.muted'} textStyle="actionCompact" w={8}>
                      Lv{level}
                    </Text>
                    <Text textStyle={highlight ? 'actionCompact' : 'bodyCompact'}>
                      {highlight && (
                        <Text aria-label="Key PvE effect" as="span" role="img">
                          ★{' '}
                        </Text>
                      )}
                      {effect}
                    </Text>
                  </Grid>
                )
              })}
            </Grid>
          )
        })}
      </SimpleGrid>
    </Stack>
  )
}
