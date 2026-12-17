import {
  Box,
  Center,
  Collapsible,
  Flex,
  Grid,
  Heading,
  HStack,
  IconButton,
  Stack,
  Text,
  VisuallyHidden,
} from '@chakra-ui/react'
import { SegmentedProgress } from 'components/ui'
import { FiChevronDown, FiMinus, FiPlus } from 'react-icons/fi'
import { GiChaliceDrops, GiCompass, GiRingingBell, GiScales, GiShintoShrineMirror, GiTiedScroll } from 'react-icons/gi'

import type { ArcanaCard, ArcanaCardId, ArcanaRoll, ArcanaSetId, ArcanaSkill } from './data'
import type { ArcanaCardProgress } from './progress'

import { ArcanaSetSelect } from './ArcanaSetSelect'
import { ARCANA_SKILLS, ARCANA_TIERS, getArcanaTier, MAX_ARCANA_SKILL_LEVELS, MAX_ARCANA_SKILLS } from './data'

const SKILL_COLUMNS = 'minmax(0, 1fr) {sizes.14} {sizes.24}'
const SKILL_LIST_PADDING = { base: 2, sm: 4 }
const MAIN_SKILL_LIMIT = 6
const CARD_SYMBOLS = {
  bell: GiRingingBell,
  chalice: GiChaliceDrops,
  compass: GiCompass,
  mirror: GiShintoShrineMirror,
  parchment: GiTiedScroll,
  scales: GiScales,
}

type ArcanaCardPanelProps = {
  equippedSet: ArcanaSetId | null
  onAdjust: (card: ArcanaCard, skill: ArcanaSkill, delta: -1 | 1) => void
  onSelectSet: (card: ArcanaCardId, set: ArcanaSetId | null) => void
  position: number
  progress: ArcanaCardProgress
  roll: ArcanaRoll
}

export function ArcanaCardPanel({
  equippedSet,
  onAdjust,
  onSelectSet,
  position,
  progress,
  roll,
}: ArcanaCardPanelProps) {
  const { card, matched, target, covered } = progress
  const CardSymbol = CARD_SYMBOLS[card.id]
  const rankedAlternatives = card.pool
    .filter((skill) => !card.targets.some((option) => option.skill === skill))
    .sort((first, second) => ARCANA_TIERS[getArcanaTier(first)].rank - ARCANA_TIERS[getArcanaTier(second)].rank)
  const mainAlternatives = rankedAlternatives.slice(0, Math.max(0, MAIN_SKILL_LIMIT - card.targets.length))
  const otherSkills = rankedAlternatives.slice(mainAlternatives.length)
  const hasFullRoll = Object.keys(roll).length >= MAX_ARCANA_SKILLS
  const headingId = `arcana-${card.id}`

  function renderSkill(skill: ArcanaSkill, targetLevels = 0) {
    const name = ARCANA_SKILLS[skill]
    const current = roll[skill] ?? 0
    const isMet = targetLevels > 0 && current >= targetLevels
    const { tone } = ARCANA_TIERS[getArcanaTier(skill)]

    return (
      <Grid
        alignItems="center"
        as="li"
        borderWidth="1px"
        css={{
          layerStyle: tone ? 'tierCard' : undefined,
          bg: isMet ? 'success.subtle' : tone ? undefined : 'bg.subtle',
          borderColor: isMet ? 'success.border' : undefined,
          borderRadius: 'sm',
          color: isMet ? 'success.fg' : undefined,
        }}
        data-tone={tone}
        gap={1}
        key={skill}
        minH="control.md"
        px={2}
        py={1}
        templateColumns={SKILL_COLUMNS}
      >
        <Text textStyle="actionCompact">{name}</Text>
        <Text color={targetLevels ? undefined : 'fg.muted'} textAlign="center" textStyle="meta">
          <VisuallyHidden>Suggested level </VisuallyHidden>
          {targetLevels ? `+${targetLevels}` : '—'}
        </Text>
        <HStack gap={1} justify="center">
          <IconButton
            aria-label={`Decrease ${name} on ${card.label}`}
            colorPalette={isMet ? 'success' : undefined}
            disabled={current === 0}
            onClick={() => onAdjust(card, skill, -1)}
            size="xs"
            variant="outline"
          >
            <FiMinus />
          </IconButton>
          <Text
            aria-label={`${name} on ${card.label}`}
            as="output"
            color={current === 0 && !tone ? 'fg.muted' : undefined}
            fontVariantNumeric="tabular-nums"
            textAlign="center"
            textStyle="meta"
            w={5}
          >
            {current}
          </Text>
          <IconButton
            aria-label={`Increase ${name} on ${card.label}`}
            colorPalette={isMet ? 'success' : undefined}
            disabled={current >= MAX_ARCANA_SKILL_LEVELS || (current === 0 && hasFullRoll)}
            onClick={() => onAdjust(card, skill, 1)}
            size="xs"
            variant="outline"
          >
            <FiPlus />
          </IconButton>
        </HStack>
      </Grid>
    )
  }

  return (
    <Box aria-labelledby={headingId} as="article" css={{ layerStyle: 'panel', borderRadius: 'sm' }} minW={0}>
      <Flex
        align="center"
        as="header"
        bg="bg.elevated"
        borderBottomWidth="1px"
        borderTopRadius="inherit"
        gap={3}
        px={4}
        py={3}
      >
        <Center aria-hidden="true" boxSize={10} color="fg.muted" css={{ '& svg': { boxSize: 7 } }} flexShrink={0}>
          <CardSymbol />
        </Center>
        <SegmentedProgress
          aria-label={`${card.label} target points matched`}
          flex={1}
          label={
            <Flex align="baseline" flexWrap="wrap" gap={2}>
              <Heading as="h3" css={{ textStyle: 'title', fontWeight: 'mid' }} id={headingId}>
                {card.label}
              </Heading>
              <Text color="fg.muted" textStyle="actionCompact">
                Slot {position}
              </Text>
            </Flex>
          }
          total={target}
          value={matched}
        />
      </Flex>

      <Box borderBottomWidth="1px" px={SKILL_LIST_PADDING} py={2}>
        <ArcanaSetSelect card={card} equippedSet={equippedSet} onSelectSet={onSelectSet} />
        {covered > 0 && (
          <Text color="fg.muted" mt={2} textStyle="bodyCompact">
            Includes {covered} {covered === 1 ? 'point' : 'points'} from other cards.
          </Text>
        )}
      </Box>

      <Box px={SKILL_LIST_PADDING} py={3}>
        <Grid
          aria-hidden="true"
          color="fg.muted"
          gap={1}
          pb={2}
          px={2}
          templateColumns={SKILL_COLUMNS}
          textStyle="meta"
          whiteSpace="nowrap"
        >
          <Text>Skill</Text>
          <Text textAlign="center">Plan</Text>
          <Text textAlign="center">Current</Text>
        </Grid>
        <Stack as="ul" gap={1.5} listStyleType="none" p={0}>
          {card.targets.map(({ skill, levels }) => renderSkill(skill, levels))}
          {mainAlternatives.map((skill) => renderSkill(skill))}
        </Stack>
      </Box>

      {otherSkills.length > 0 && (
        <Collapsible.Root borderTopWidth="1px" unmountOnExit>
          <Flex justify="center" px={4} py={2}>
            <Collapsible.Trigger asChild>
              <IconButton aria-label={`Other skills on ${card.label}`} size="sm" variant="ghost">
                <Collapsible.Indicator _motionReduce={{ transition: 'none' }} _open={{ rotate: '180deg' }}>
                  <FiChevronDown aria-hidden="true" />
                </Collapsible.Indicator>
              </IconButton>
            </Collapsible.Trigger>
          </Flex>
          <Collapsible.Content pb={3}>
            <Box
              _focusVisible={{ outline: '2px solid', outlineColor: 'primary.focusRing', outlineOffset: '-2px' }}
              aria-label={`${card.label} additional skills`}
              maxH={40}
              overflowY="auto"
              overscrollBehaviorY="contain"
              px={SKILL_LIST_PADDING}
              role="region"
              scrollbarWidth="thin"
              scrollPaddingBlock={1}
              tabIndex={0}
            >
              <Stack as="ul" gap={1.5} listStyleType="none" px={0} py={1}>
                {otherSkills.map((skill) => renderSkill(skill))}
              </Stack>
            </Box>
          </Collapsible.Content>
        </Collapsible.Root>
      )}
    </Box>
  )
}
