import { defineSlotRecipe } from '@chakra-ui/react'
import { tabsSlotRecipe } from '@chakra-ui/react/theme'

const defaultVariants = tabsSlotRecipe.variants

if (!defaultVariants?.fitted || !defaultVariants.justify || !defaultVariants.size || !defaultVariants.variant) {
  throw new Error('Chakra Tabs recipe variants are unavailable')
}

export const tabsRecipe = defineSlotRecipe({
  ...tabsSlotRecipe,
  variants: {
    ...defaultVariants,
    fitted: defaultVariants.fitted,
    justify: defaultVariants.justify,
    size: defaultVariants.size,
    variant: {
      ...defaultVariants.variant,
      planner: {
        list: {
          display: 'inline-flex',
          maxW: 'full',
          gap: 1.5,
          flexWrap: 'wrap',
          isolation: 'isolate',
          bg: 'bg.subtle',
          borderRadius: 'md',
          p: 1,
        },
        trigger: {
          h: 'control.md',
          px: 3,
          borderRadius: 'sm',
          color: 'fg.muted',
          textStyle: 'action',
          cursor: 'pointer',
          zIndex: 1,
          transitionProperty: 'color, background-color',
          transitionDuration: 'fast',
          _motionReduce: { transition: 'none' },
          _hover: { bg: 'bg.hover', color: 'fg.default' },
          _selected: { color: 'primary.fg' },
          _focusVisible: { outlineColor: 'primary.focusRing' },
        },
        indicator: {
          '--transition-timing-function': '{easings.ease-out}',
          _motionReduce: { transitionDuration: '0ms !important' },
          bg: 'primary.subtle',
          borderRadius: 'sm',
          pointerEvents: 'none',
          // Ark resets the indicator's inline transition when its measurement observer runs.
          transitionProperty: 'left, top, width, height !important',
          transitionDuration: '{durations.moderate} !important',
          shadow: 'none',
          top: 'var(--top)',
        },
        content: {
          _open: { animationName: 'fade-in', animationDuration: 'moderate' },
          _motionReduce: { animation: 'none' },
        },
      },
    },
  },
})
