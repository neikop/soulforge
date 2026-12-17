import { Box, Flex, Image, Stack, Text } from '@chakra-ui/react'
import Select from 'components/select'

import type { ArcanaCard, ArcanaCardId, ArcanaSetId } from './data'

import { getEligibleArcanaSets } from './data'

type ArcanaSetOption = {
  bonuses?: readonly { pieces: number; summary: string }[]
  label: string
  name?: string
  value: ArcanaSetId | null
}

const NO_SET_OPTION: ArcanaSetOption = { label: 'No set', value: null }

type ArcanaSetSelectProps = {
  card: ArcanaCard
  equippedSet: ArcanaSetId | null
  onSelectSet: (cardId: ArcanaCardId, set: ArcanaSetId | null) => void
}

export function ArcanaSetSelect({ card, equippedSet, onSelectSet }: ArcanaSetSelectProps) {
  const options: ArcanaSetOption[] = getEligibleArcanaSets(card.id).map(({ bonuses, id, label, name }) => ({
    bonuses,
    label,
    name,
    value: id,
  }))
  const inputId = `arcana-${card.id}-set`

  return (
    <Flex align={{ base: 'stretch', sm: 'center' }} direction={{ base: 'column', sm: 'row' }} gap={{ base: 1, sm: 3 }}>
      <Text asChild color="fg.muted" flexShrink={0} textStyle="actionCompact">
        <label htmlFor={inputId}>Equipped set</label>
      </Text>
      <Box flex={1} minW={0}>
        <Select
          aria-label={`${card.label} equipped set`}
          filterOption={({ data }, input) =>
            `${data.label} ${data.name ?? ''}`.toLowerCase().includes(input.trim().toLowerCase())
          }
          formatOptionLabel={({ bonuses, label, value }, { context }) => {
            const isMenu = context === 'menu'

            return (
              <Flex align={isMenu ? 'start' : 'center'} as="span" gap={2} minW={0}>
                {value && (
                  <Image
                    alt=""
                    borderRadius="sm"
                    boxSize={isMenu ? 8 : 5}
                    flexShrink={0}
                    src={`/arcana/${card.id}-of-${value}.webp`}
                  />
                )}
                <Stack as="span" gap={0.5} minW={0}>
                  <Text as="span" textStyle="actionCompact">
                    {label}
                  </Text>
                  {isMenu &&
                    bonuses?.map(({ pieces, summary }) => (
                      <Text as="span" color="fg.muted" key={pieces} textStyle="bodyCompact">
                        <Text as="span" fontWeight="mid">
                          {pieces}pc
                        </Text>{' '}
                        {summary}
                      </Text>
                    ))}
                </Stack>
              </Flex>
            )
          }}
          getOptionValue={(option) => option.value ?? 'none'}
          inputId={inputId}
          isSearchable
          menuPlacement="auto"
          menuPosition="fixed"
          onChange={(option) => onSelectSet(card.id, option?.value ?? null)}
          options={[...options, NO_SET_OPTION]}
          placeholder="Search sets"
          size="sm"
          styles={{
            menuList: (base) => ({ ...base, gap: 'var(--chakra-spacing-1)' }),
            menuPortal: (base, { rect }) => {
              const gutter = 'var(--chakra-spacing-2)'
              const width = `min(max(${rect.width}px, var(--chakra-sizes-lg)), calc(100% - 2 * ${gutter}))`
              return {
                ...base,
                left: `clamp(${gutter}, ${rect.left}px, calc(100% - ${width} - ${gutter}))`,
                width,
              }
            },
          }}
          value={options.find(({ value }) => value === equippedSet) ?? NO_SET_OPTION}
        />
      </Box>
    </Flex>
  )
}
