import { Box, Flex, Heading, SimpleGrid, Stack, Text } from '@chakra-ui/react'
import { PageHeader } from 'components/layouts'

import { ArcanaCardPanel } from './ArcanaCardPanel'
import { ArcanaSetBonuses } from './ArcanaSetBonuses'
import {
  ARCANA_SKILLS,
  ARCANA_TIERS,
  getArcanaTier,
  getEquippedArcanaSet,
  MAX_ARCANA_SKILL_LEVELS,
  MAX_ARCANA_SKILLS,
} from './data'
import { getArcanaProgress } from './progress'
import { useArcanaProgress } from './useArcanaProgress'

export default function Arcana() {
  const { adjustRoll, equippedSets, rolls, selectSet } = useArcanaProgress()
  const { cards, progress, totals } = getArcanaProgress(rolls)

  return (
    <Stack gap={4}>
      <PageHeader
        context="Gladiator · Hybrid"
        progress={{ ...progress, label: 'target points matched' }}
        title="Arcana"
      />

      <ArcanaSetBonuses equippedSets={equippedSets} />

      <Box aria-labelledby="arcana-skill-totals" as="section" css={{ layerStyle: 'panel', borderRadius: 'md' }}>
        <Flex align="baseline" borderBottomWidth="1px" gap={2} justify="space-between" px={4} py={3}>
          <Heading as="h2" css={{ textStyle: 'title', fontWeight: 'mid' }} id="arcana-skill-totals">
            Skill totals
          </Heading>
          <Text color="fg.muted" textAlign="end" textStyle="actionCompact">
            Current / Target
          </Text>
        </Flex>
        <SimpleGrid as="dl" columns={{ base: 1, lg: 4, md: 3, sm: 2 }} gap={{ base: 2, md: 3 }} p={4}>
          {totals.map(({ current, skill, target }) => {
            const tier = getArcanaTier(skill)
            const { tone } = ARCANA_TIERS[tier]

            return (
              <Flex
                align="center"
                bg={tone ? undefined : 'bg.subtle'}
                borderWidth="1px"
                css={{ layerStyle: tone ? 'tierCard' : undefined, borderRadius: 'sm' }}
                data-tone={tone}
                gap={2}
                justify="space-between"
                key={skill}
                minW={0}
                px={2}
                py={1.5}
              >
                <Flex as="dt" gap={2} minW={0}>
                  <Text as="span" flexShrink={0} textStyle="meta">
                    {tier}
                  </Text>
                  <Text as="span" textStyle="actionCompact">
                    {ARCANA_SKILLS[skill]}
                  </Text>
                </Flex>
                <Text as="dd" fontVariantNumeric="tabular-nums" textStyle="meta" whiteSpace="nowrap">
                  {current}
                  {' / '}
                  {target || '—'}
                </Text>
              </Flex>
            )
          })}
        </SimpleGrid>
      </Box>

      <Box aria-labelledby="arcana-card-targets" as="section" css={{ layerStyle: 'panel', borderRadius: 'md' }}>
        <Flex align="baseline" borderBottomWidth="1px" flexWrap="wrap" gap={2} justify="space-between" px={4} py={3}>
          <Heading as="h2" css={{ textStyle: 'title', fontWeight: 'mid' }} id="arcana-card-targets">
            Card progress
          </Heading>
          <Text color="fg.muted" textStyle="actionCompact">
            Any card can contribute to a skill target. Up to {MAX_ARCANA_SKILLS} skills per card, +
            {MAX_ARCANA_SKILL_LEVELS} per skill.
          </Text>
        </Flex>
        <SimpleGrid alignItems="start" columns={{ base: 1, md: 2, xl: 3 }} gap={4} p={{ base: 2, sm: 4 }}>
          {cards.map((cardProgress, index) => (
            <ArcanaCardPanel
              equippedSet={getEquippedArcanaSet(cardProgress.card, equippedSets)}
              key={cardProgress.card.id}
              onAdjust={adjustRoll}
              onSelectSet={selectSet}
              position={index + 1}
              progress={cardProgress}
              roll={rolls[cardProgress.card.id] ?? {}}
            />
          ))}
        </SimpleGrid>
      </Box>
    </Stack>
  )
}
