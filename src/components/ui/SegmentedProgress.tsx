import { Box, Flex, Stack, type StackProps, Text } from '@chakra-ui/react'
import { forwardRef, type ReactNode } from 'react'

type SegmentedProgressProps = Omit<StackProps, 'aria-label' | 'children'> & {
  'aria-label': string
  label?: ReactNode
  total: number
  value: number
}

/** Aligns checklist segments under the count on the right. An optional heading shares the count's row. */
const SegmentedProgress = forwardRef<HTMLDivElement, SegmentedProgressProps>(function SegmentedProgress(
  { 'aria-label': ariaLabel, label, total, value, ...props },
  ref,
) {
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
        aria-valuenow={value}
        aria-valuetext={`${value} of ${total}`}
        gap={1}
        justify="end"
        maxW="full"
        role="progressbar"
      >
        {Array.from({ length: total }, (_, index) => (
          <Box
            aria-hidden="true"
            bg={index < value ? 'success.fg' : 'border.default'}
            borderRadius="full"
            h={2}
            key={index}
            w={{ base: 4, md: 6 }}
          />
        ))}
      </Flex>
    </Stack>
  )
})

export default SegmentedProgress
