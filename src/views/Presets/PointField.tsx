import { HStack, Text } from '@chakra-ui/react'
import { InputNumber } from 'components/ui'
import { Controller, useForm } from 'react-hook-form'

type PointFieldProps = {
  isCompact?: boolean
  label: string
  max: number
  min?: number
  onChange: (value: number | undefined) => void
  value?: number
}
export function PointField({ label, value, min = 0, max, onChange, isCompact = false }: PointFieldProps) {
  const { control } = useForm({ values: { amount: value?.toString() ?? '' } })
  return (
    <HStack as="label" gap={2}>
      {!isCompact && (
        <Text as="span" textStyle="actionCompact">
          {label}
        </Text>
      )}
      <Controller
        control={control}
        name="amount"
        render={({ field }) => (
          <InputNumber
            aria-label={label}
            decimalScale={0}
            inputMode="numeric"
            isAllowed={({ floatValue }) => floatValue === undefined || (floatValue >= min && floatValue <= max)}
            onBlur={() => {
              field.onBlur()
              if (!field.value) {
                field.onChange(value?.toString() ?? '')
                onChange(undefined)
              }
            }}
            onValueChange={({ value: raw, floatValue }, source) => {
              if (source.source !== 'event') return
              field.onChange(raw)
              if (floatValue !== undefined) onChange(floatValue)
            }}
            placeholder={isCompact ? '0' : '—'}
            ref={field.ref}
            size="sm"
            value={field.value}
            w={isCompact ? 14 : 24}
          />
        )}
      />
    </HStack>
  )
}
