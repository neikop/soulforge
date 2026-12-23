import { HStack, Image, Stack, Text } from '@chakra-ui/react'

import type { Skill } from './catalog'

type SkillLabelProps = {
  isCompact?: boolean
  isStackedOnMobile?: boolean
  note?: string
  skill: Skill
}
export function SkillLabel({ skill, note, isCompact = false, isStackedOnMobile = false }: SkillLabelProps) {
  return (
    <HStack
      align={{ base: isStackedOnMobile ? 'start' : 'center', sm: 'center' }}
      flexDirection={{ base: isStackedOnMobile ? 'column' : 'row', sm: 'row' }}
      gap={2}
      minW={0}
    >
      <Image alt="" borderRadius="sm" boxSize={9} flexShrink={0} src={'/skills/' + skill.icon + '.webp'} />
      <Stack gap={0.5} minW={0}>
        <Text overflowWrap="anywhere" textStyle={isCompact ? 'actionCompact' : 'titleCompact'}>
          {skill.name}
        </Text>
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
