import type { ReactNode } from 'react'

import { HStack, Image, Stack, Text } from '@chakra-ui/react'

import type { Skill } from './catalog'

type SkillLabelProps = {
  badge?: ReactNode
  note?: string
  skill: Skill
  variant?: 'chain' | 'compact' | 'default'
}
export function SkillLabel({ skill, badge, note, variant = 'default' }: SkillLabelProps) {
  const isChain = variant === 'chain'
  return (
    <HStack
      align={{ base: isChain ? 'start' : 'center', sm: 'center' }}
      flexDirection={{ base: isChain ? 'column' : 'row', sm: 'row' }}
      gap={2}
      minW={0}
    >
      <Image alt="" borderRadius="sm" boxSize={11} flexShrink={0} src={'/skills/' + skill.icon + '.webp'} />
      <Stack flex={1} gap={0.5} minW={0}>
        <HStack align="start" gap={1} justify="space-between">
          <Text overflowWrap="anywhere" textStyle={variant === 'default' ? 'titleCompact' : 'actionCompact'}>
            {skill.name}
          </Text>
          {badge}
        </HStack>
        <Text color="fg.muted" overflowWrap="anywhere" textStyle="bodyCompact">
          {skill.effect}
        </Text>
        {note && (
          <Text color="fg.muted" textStyle="bodyCompact">
            {note}
          </Text>
        )}
      </Stack>
    </HStack>
  )
}
