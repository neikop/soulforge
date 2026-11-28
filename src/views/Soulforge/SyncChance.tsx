import { Box } from '@chakra-ui/react'

const RARITY_BANDS = [
  { max: 1, label: 'Very rare', fg: 'matrix.top.fg', bg: 'matrix.top.surface' },
  { max: 2, label: 'Rare', fg: 'matrix.aplus.fg', bg: 'matrix.aplus.surface' },
  { max: 4, label: 'Uncommon', fg: 'matrix.percent.fg', bg: 'matrix.percent.surface' },
  { max: Infinity, label: 'Common', fg: 'fg.muted', bg: 'bg.subtle' },
] as const

export function SyncChance({ chance, formatted }: { chance: number; formatted: string }) {
  const band = RARITY_BANDS.find(({ max }) => chance <= max) ?? RARITY_BANDS[3]
  return (
    <Box
      as="span"
      bg={band.bg}
      borderRadius="sm"
      color={band.fg}
      display="inline-block"
      px={1}
      textStyle="matrixHeader"
      title={`${band.label} · ${formatted} base chance per line`}
    >
      {formatted}
    </Box>
  )
}
