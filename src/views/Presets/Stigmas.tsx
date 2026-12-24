import { Box, Flex, Grid, Heading, Image, SimpleGrid, Stack, Text } from '@chakra-ui/react'

import { STIGMA } from './catalog'
import { type Preset, SKILL_GRIDS } from './data'
import { getSkillUsage, getStigmaPlan } from './planner'
import { SkillLabel } from './SkillLabel'

export function Stigmas({ preset }: { preset: Preset }) {
  const skills = SKILL_GRIDS[preset.job].stigmas
  const { isMaxed, steps, targets } = getStigmaPlan(preset)
  const title = isMaxed ? 'Stigma targets' : 'Stigma upgrade order'
  return (
    <Stack gap={4}>
      <Stack gap={2}>
        <Heading as="h2" textStyle="title">
          {title}
        </Heading>
        <Text color="fg.muted" textStyle="bodyCompact">
          {isMaxed
            ? 'All six slots are at Lv20. No upgrades needed.'
            : 'Raise slots 1–6 to Lv5 in order. Then follow these steps, skipping levels you already have.'}
        </Text>
        <SimpleGrid
          aria-label={title}
          as="ol"
          columns={{ base: 1, sm: 2, lg: 3, xl: isMaxed ? 6 : 5 }}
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
                  {isEquipped ? 'Slot ' + slot + ' · Lv' + targets.get(id) : 'Unequipped'}
                </Text>
                <Text color="fg.muted" textStyle="actionCompact">
                  {getSkillUsage(preset, id)}
                </Text>
              </Flex>
              <Box pb={2}>
                <SkillLabel skill={skill} />
              </Box>
              {skill.milestones.map(([level, effect, important]) => {
                const isHighlighted = isEquipped && important
                return (
                  <Grid
                    alignItems="center"
                    bg={isHighlighted ? 'matrix.top.surface' : 'bg.subtle'}
                    borderRadius="sm"
                    color={isHighlighted ? 'matrix.top.fg' : 'fg'}
                    gap={2}
                    key={level}
                    px={2}
                    py={2}
                    templateColumns="auto minmax(0,1fr)"
                  >
                    <Text color={isHighlighted ? 'matrix.top.fg' : 'fg.muted'} textStyle="actionCompact" w={8}>
                      Lv{level}
                    </Text>
                    <Text textStyle={isHighlighted ? 'actionCompact' : 'bodyCompact'}>
                      {isHighlighted && (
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
