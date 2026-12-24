import { Box, Heading, SimpleGrid, Stack, Text } from '@chakra-ui/react'

import { STIGMA } from '../catalog'
import { NIGHTMARE_BUILDS, type Preset } from '../data'
import { SkillLabel } from '../SkillLabel'

export function StigmaLoadout({ preset }: { preset: Preset }) {
  return (
    <Stack gap={3} minW={0}>
      <Heading as="h2" textStyle="title">
        Stigma loadout
      </Heading>
      <SimpleGrid aria-label="Stigma loadout" columns={{ base: 1, sm: 2 }} gap={3}>
        {preset.stigmas.map((id) => {
          const isPublished = NIGHTMARE_BUILDS[preset.job].includes(id)
          return (
            <Box alignContent="center" key={id} layerStyle="panel" px={3} py={2}>
              <SkillLabel
                badge={
                  preset.mode === 'nightmare' && (
                    <Text
                      bg={isPublished ? 'matrix.s.surface' : 'matrix.top.surface'}
                      borderRadius="sm"
                      color={isPublished ? 'matrix.s.fg' : 'matrix.top.fg'}
                      flexShrink={0}
                      px={1.5}
                      py={0.5}
                      textStyle="actionCompact"
                    >
                      {isPublished ? 'Player build' : 'Suggested'}
                    </Text>
                  )
                }
                skill={STIGMA[id]}
              />
            </Box>
          )
        })}
      </SimpleGrid>
    </Stack>
  )
}
