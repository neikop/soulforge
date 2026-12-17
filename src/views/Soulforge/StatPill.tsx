import { Box, Button } from '@chakra-ui/react'
import { FiCheck } from 'react-icons/fi'

import type { PillLine } from './types'

import { SyncChance } from './SyncChance'

const syncPercent = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 })

type StatPillProps = {
  baseChance?: number
  isOwned: boolean
  line: PillLine
  onToggle: (key: string) => void
  slot: string
}

export function StatPill({ baseChance, line, slot, isOwned, onToggle }: StatPillProps) {
  const chanceLabel = baseChance === undefined ? '' : `${syncPercent.format(baseChance)}%`
  return (
    <Button
      aria-label={`${slot} · ${line.label}${chanceLabel ? ` · ${chanceLabel}` : ''}${line.isUnique ? ' · Unique' : ''}`}
      aria-pressed={isOwned}
      data-owned-key={line.key}
      data-stat={line.label}
      data-tone={line.tone}
      data-unique={line.isUnique || undefined}
      onClick={() => onToggle(line.key)}
      title={isOwned ? 'Owned · Click to unmark' : 'Not owned · Click to mark as owned'}
      type="button"
      variant="stat"
    >
      <Box as="span" minW={0}>
        {line.label.replace(/ %$/, '\u00a0%')}{' '}
        {baseChance !== undefined && <SyncChance chance={baseChance} formatted={chanceLabel} />}
      </Box>
      {line.isUnique && (
        <Box as="span" color="warning.fg" flexShrink="0" fontWeight="mid">
          Unique
        </Box>
      )}
      {isOwned && <FiCheck aria-hidden="true" data-checkmark="" />}
    </Button>
  )
}
