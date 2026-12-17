import { Box, Flex, Heading, SimpleGrid, Stack, Text } from '@chakra-ui/react'
import { PageHeader } from 'components/layouts'

import { ArcanaCardPanel } from './ArcanaCardPanel'
import { ArcanaSetBonuses } from './ArcanaSetBonuses'
import {
  ARCANA_CARDS,
  ARCANA_SKILLS,
  ARCANA_TIERS,
  getArcanaTier,
  getEquippedArcanaSet,
  MAX_ARCANA_SKILL_LEVELS,
  MAX_ARCANA_SKILLS,
} from './data'
import { getCardProgress, getSkillTotals } from './progress'
import { useArcanaProgress } from './useArcanaProgress'

export default function Arcana() {
  const { adjustRoll, equippedSets, rolls, selectSet } = useArcanaProgress()
  const totals = getSkillTotals(rolls)
  const progress = ARCANA_CARDS.reduce(
    (sum, card) => {
      const { matched, target } = getCardProgress(card, rolls[card.id] ?? {})
      return { total: sum.total + target, value: sum.value + matched }
    },
    { total: 0, value: 0 },
  )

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
            Card targets
          </Heading>
          <Text color="fg.muted" textStyle="actionCompact">
            Up to {MAX_ARCANA_SKILLS} skills per card, +{MAX_ARCANA_SKILL_LEVELS} per skill
          </Text>
        </Flex>
        <SimpleGrid alignItems="start" columns={{ base: 1, md: 2, xl: 3 }} gap={4} p={{ base: 2, sm: 4 }}>
          {ARCANA_CARDS.map((card, index) => (
            <ArcanaCardPanel
              card={card}
              equippedSet={getEquippedArcanaSet(card, equippedSets)}
              key={card.id}
              onAdjust={adjustRoll}
              onSelectSet={selectSet}
              position={index + 1}
              roll={rolls[card.id] ?? {}}
            />
          ))}
        </SimpleGrid>
      </Box>
    </Stack>
  )
}
