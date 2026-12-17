import { Accordion, Box, Flex, Grid, Heading, SimpleGrid, Stack, Text, VisuallyHidden } from '@chakra-ui/react'
import { FiCheck, FiChevronDown } from 'react-icons/fi'

import type { ArcanaEquippedSets } from './data'

import { getArcanaSetCounts } from './data'

export function ArcanaSetBonuses({ equippedSets }: { equippedSets: ArcanaEquippedSets }) {
  const sets = getArcanaSetCounts(equippedSets)
  const activeCount = sets.reduce(
    (count, { bonuses, equipped }) => count + bonuses.filter(({ pieces }) => equipped >= pieces).length,
    0,
  )
  const activeSets = sets.filter(({ bonuses, equipped }) => bonuses.some(({ pieces }) => equipped >= pieces))
  const otherSets = sets.filter((set) => !activeSets.includes(set))

  function renderSet({ bonuses, equipped, label, name }: (typeof sets)[number]) {
    return (
      <Stack as="li" bg="bg.subtle" borderRadius="sm" borderWidth="1px" gap={3} key={label} p={3}>
        <Stack gap={0}>
          <Flex align="baseline" flexWrap="wrap" gap={2} justify="space-between">
            <Heading as="h3" css={{ textStyle: 'titleCompact', fontWeight: 'mid' }}>
              {name}
            </Heading>
            {equipped > 0 && (
              <Text color={equipped >= bonuses[0].pieces ? 'success.fg' : 'fg.muted'} textStyle="meta">
                {equipped} equipped
              </Text>
            )}
          </Flex>
          <Text color="fg.muted" textStyle="actionCompact">
            {label}
          </Text>
        </Stack>
        <Stack as="dl" gap={2}>
          {bonuses.map(({ effect, pieces }) => {
            const isMet = equipped >= pieces

            return (
              <Grid gap={3} key={pieces} templateColumns="{sizes.20} minmax(0, 1fr)">
                <Flex align="baseline" as="dt" color={isMet ? 'success.fg' : 'fg.muted'} gap={1} textStyle="meta">
                  {pieces} pieces
                  {isMet && (
                    <>
                      <FiCheck aria-hidden="true" />
                      <VisuallyHidden> unlocked</VisuallyHidden>
                    </>
                  )}
                </Flex>
                <Text as="dd" color="fg.default" textStyle="action">
                  {effect}
                </Text>
              </Grid>
            )
          })}
        </Stack>
      </Stack>
    )
  }

  return (
    <Box aria-labelledby="arcana-set-bonuses" as="section" css={{ layerStyle: 'panel', borderRadius: 'md' }}>
      <Flex align="baseline" borderBottomWidth="1px" gap={2} justify="space-between" px={4} py={3}>
        <Heading as="h2" css={{ textStyle: 'title', fontWeight: 'mid' }} id="arcana-set-bonuses">
          Set bonuses
        </Heading>
        <Text aria-live="polite" color="fg.muted" textStyle="actionCompact">
          {activeCount} unlocked
        </Text>
      </Flex>
      <Stack gap={3} p={4}>
        {activeSets.length > 0 && (
          <SimpleGrid as="ul" columns={{ base: 1, md: 2 }} gap={3} listStyleType="none" p={0}>
            {activeSets.map(renderSet)}
          </SimpleGrid>
        )}
        <Accordion.Root collapsible>
          <Accordion.Item value="other-sets">
            <Heading as="h3">
              <Accordion.ItemTrigger>
                <Text as="span" flex={1} textStyle="actionCompact">
                  Other sets
                </Text>
                <Accordion.ItemIndicator>
                  <FiChevronDown aria-hidden="true" />
                </Accordion.ItemIndicator>
              </Accordion.ItemTrigger>
            </Heading>
            <Accordion.ItemContent borderTopWidth="1px">
              <Accordion.ItemBody>
                <SimpleGrid as="ul" columns={{ base: 1, md: 2 }} gap={3} listStyleType="none" p={0}>
                  {otherSets.map(renderSet)}
                </SimpleGrid>
              </Accordion.ItemBody>
            </Accordion.ItemContent>
          </Accordion.Item>
        </Accordion.Root>
      </Stack>
    </Box>
  )
}
