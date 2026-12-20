import { Box, type BoxProps, Flex, Stack, type StackProps, Text } from '@chakra-ui/react'
import { forwardRef, type ReactNode } from 'react'

type ProgressSegment = {
  color: BoxProps['color']
  completed: boolean
  label: string
}

type SegmentedProgressProps = Omit<StackProps, 'aria-label' | 'children' | 'value'> & {
  'aria-label': string
  label?: ReactNode
} & (
    | { segments: readonly ProgressSegment[]; total?: never; value?: never }
    | { segments?: never; total: number; value: number }
  )

/** Ordered segments keep their colors. Cumulative counts can exceed the target while the bar stays full. */
const SegmentedProgress = forwardRef<HTMLDivElement, SegmentedProgressProps>(function SegmentedProgress(
  { 'aria-label': ariaLabel, label, segments, total: count, value: current, ...props },
  ref,
) {
  const total = segments ? segments.length : count
  const completedLabels = segments?.filter((segment) => segment.completed).map((segment) => segment.label) ?? []
  const value = current ?? completedLabels.length
  const valueText = `${value} of ${total}`
  return (
    <Stack gap={1} minW={0} ref={ref} {...props}>
      <Flex align="baseline" gap={2} justify={label ? 'space-between' : 'end'}>
        {label}
        <Text aria-hidden="true" color={value ? 'success.fg' : 'fg.muted'} flexShrink={0} textStyle="action">
          {value}/{total}
        </Text>
      </Flex>
      <Flex
        aria-label={ariaLabel}
        aria-valuemax={total}
        aria-valuemin={0}
        aria-valuenow={Math.min(value, total)}
        aria-valuetext={completedLabels.length ? `${valueText}, ${completedLabels.join(', ')}` : valueText}
        gap={1}
        justify="end"
        maxW="full"
        role="progressbar"
      >
        {Array.from({ length: total }, (_, index) => {
          const segment = segments?.[index]
          const completed = segment?.completed ?? index < value
          return (
            <Box
              aria-hidden="true"
              color={segment?.color ?? (completed ? 'success.fg' : 'border.default')}
              data-state={segment && !completed ? 'pending' : undefined}
              key={segment?.label ?? index}
              layerStyle="progressSegment"
              title={segment ? `${segment.label} · ${completed ? 'Complete' : 'Incomplete'}` : undefined}
            />
          )
        })}
      </Flex>
    </Stack>
  )
})

export default SegmentedProgress
