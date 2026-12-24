import { Text } from '@chakra-ui/react'

import type { SkillTier } from '../data'

const TIER_TONES = { 'S+': 'top', S: 's', A: 'a' } as const

export function TierTag({ tier }: { tier: SkillTier }) {
  const tone = tier === 'Skip' ? null : TIER_TONES[tier]
  return (
    <Text
      bg={tone ? `matrix.${tone}.surface` : 'bg.subtle'}
      borderRadius="sm"
      color={tone ? `matrix.${tone}.fg` : 'fg.muted'}
      flexShrink={0}
      minW={7}
      px={1.5}
      py={0.5}
      textAlign="center"
      textStyle="actionCompact"
    >
      {tier}
    </Text>
  )
}
