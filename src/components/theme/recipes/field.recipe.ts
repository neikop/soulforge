import { defineSlotRecipe } from '@chakra-ui/react'
import { fieldSlotRecipe } from '@chakra-ui/react/theme'

export const fieldRecipe = defineSlotRecipe({
  ...fieldSlotRecipe,
  base: {
    ...fieldSlotRecipe.base,
    errorText: { ...fieldSlotRecipe.base?.errorText, color: 'error.fg' },
    requiredIndicator: { ...fieldSlotRecipe.base?.requiredIndicator, color: 'error.fg' },
    label: {
      ...fieldSlotRecipe.base?.label,
      userSelect: 'text',
    },
  },
})
