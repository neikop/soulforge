import type { CSSProperties, RefAttributes } from 'react'
import type { GroupBase, SelectComponentsConfig, SelectInstance, StylesConfig } from 'react-select'

import { useEnvironmentContext, useToken } from '@chakra-ui/react'
import { forwardRef, useId, useMemo } from 'react'
import ReactSelect, { mergeStyles } from 'react-select'

import type { SelectProps } from './types'

import ClearIndicator from './ClearIndicator'
import DropdownIndicator from './DropdownIndicator'
import MultiValueRemove from './MultiValueRemove'
import OptionComponent from './Option'
import { selectSizeTokens } from './types'

export type { SelectOption } from './types'

function getPortalTarget(rootNode: Document | Node | ShadowRoot) {
  if (typeof ShadowRoot !== 'undefined' && rootNode instanceof ShadowRoot) {
    return rootNode as unknown as HTMLElement
  }

  if (typeof Document !== 'undefined' && rootNode instanceof Document) {
    return rootNode.body
  }

  if (rootNode instanceof HTMLElement) {
    return rootNode
  }

  return undefined
}

function SelectComponent<Option, IsMulti extends boolean = false, Group extends GroupBase<Option> = GroupBase<Option>>(
  {
    components: customComponents,
    instanceId,
    isInvalid = false,
    isMulti,
    menuPortalTarget,
    menuPosition = 'absolute',
    size = 'md',
    styles,
    ...props
  }: SelectProps<Option, IsMulti, Group>,
  ref: React.ForwardedRef<SelectInstance<Option, IsMulti, Group>>,
) {
  const inputId = useId()
  const { getRootNode } = useEnvironmentContext()
  const currentSizeTokens = selectSizeTokens[size]
  const [fontSize = 'inherit'] = useToken('fontSizes', [currentSizeTokens.fontSizeToken])
  const [lineHeight = 'normal'] = useToken('lineHeights', [currentSizeTokens.lineHeightToken])
  const [controlHeight = 'auto', multiValueHeight = 'auto'] = useToken('sizes', [
    currentSizeTokens.controlHeightToken,
    currentSizeTokens.multiValueHeightToken,
  ])
  const [
    groupHeadingPaddingBottom = '0',
    indicatorPaddingX = '0',
    menuPadding = '0',
    optionPaddingX = '0',
    optionPaddingY = '0',
    valuePaddingX = '0',
    valuePaddingY = '0',
  ] = useToken('spacing', [
    currentSizeTokens.groupHeadingPaddingBottomToken,
    currentSizeTokens.indicatorPaddingXToken,
    currentSizeTokens.menuPaddingToken,
    currentSizeTokens.optionPaddingXToken,
    currentSizeTokens.optionPaddingYToken,
    currentSizeTokens.valuePaddingXToken,
    currentSizeTokens.valuePaddingYToken,
  ])
  const currentSize = useMemo(
    () => ({
      controlHeight,
      groupHeadingPaddingBottom,
      indicatorPaddingX,
      menuPadding,
      multiValueHeight,
      optionPaddingX,
      optionPaddingY,
      valuePaddingX,
      valuePaddingY,
    }),
    [
      controlHeight,
      groupHeadingPaddingBottom,
      indicatorPaddingX,
      menuPadding,
      multiValueHeight,
      optionPaddingX,
      optionPaddingY,
      valuePaddingX,
      valuePaddingY,
    ],
  )

  const tokens = useToken('colors', [
    'bg.canvas',
    'bg.muted',
    'bg.subtle',
    'border.default',
    'error.border',
    'primary.focusRing',
    'fg.subtle',
    'fg.muted',
    'fg.default',
    'border.control',
    'fg.placeholder',
  ])
  const [
    bgCanvas,
    bgMuted,
    bgSubtle,
    borderDefault,
    errorBorder,
    focusRingColor,
    fgSubtle,
    fgMuted,
    fgDefault,
    controlBorder,
    placeholderColor,
  ] = tokens
  const [radiusSm] = useToken('radii', ['sm'])
  const [shadowSm] = useToken('shadows', ['sm'])
  const [fontWeightNormal, fontWeightMid] = useToken('fontWeights', ['normal', 'mid'])
  const [spaceHalf, spaceOne, spaceOneHalf, spaceTwo] = useToken('spacing', ['0.5', '1', '1.5', '2'])

  const mergedComponents = useMemo<SelectComponentsConfig<Option, IsMulti, Group>>(
    () => ({
      ClearIndicator,
      DropdownIndicator,
      IndicatorSeparator: null,
      MultiValueRemove,
      Option: OptionComponent,
      ...customComponents,
    }),
    [customComponents],
  )

  const mergedStyles = useMemo<StylesConfig<Option, IsMulti, Group>>(() => {
    const controlFocusColor = isInvalid ? errorBorder : focusRingColor
    const defaultStyles: StylesConfig<Option, IsMulti, Group> = {
      clearIndicator: (base) => ({
        ...base,
        ':hover': {
          color: fgDefault,
        },
        color: fgSubtle,
        cursor: 'pointer',
        padding: 0,
      }),
      container: (base) => ({
        ...base,
        width: '100%',
      }),
      control: (base, state) => {
        const controlBase = { ...base }
        Reflect.deleteProperty(controlBase, 'outline')

        const isControlActive = !state.isDisabled && (state.isFocused || state.menuIsOpen)
        const idleBorderColor = isInvalid ? errorBorder : controlBorder
        const controlBorderColor = isControlActive ? 'var(--focus-ring-color)' : idleBorderColor

        return {
          ...controlBase,
          '--focus-ring-color': controlFocusColor,
          ':hover': {
            borderColor: state.isDisabled || isInvalid ? controlBorderColor : focusRingColor,
            '& .chakra-select__placeholder': { color: state.isDisabled ? placeholderColor : fgMuted },
          },
          '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
          backgroundColor: state.isDisabled ? bgMuted : bgCanvas,
          borderColor: controlBorderColor,
          borderRadius: radiusSm,
          borderStyle: 'solid',
          borderWidth: '1px',
          boxShadow: 'none',
          cursor: state.isDisabled ? 'not-allowed' : 'pointer',
          height: isMulti ? undefined : currentSize.controlHeight,
          minHeight: currentSize.controlHeight,
          outlineColor: isControlActive ? 'var(--focus-ring-color)' : 'transparent',
          outlineOffset: '0px',
          outlineStyle: isControlActive ? ('var(--focus-ring-style, solid)' as CSSProperties['outlineStyle']) : 'none',
          outlineWidth: isControlActive ? 'var(--focus-ring-width, 1px)' : '0px',
          transition:
            'border-color 150ms cubic-bezier(0.4, 0, 0.2, 1), background-color 150ms cubic-bezier(0.4, 0, 0.2, 1), outline-color 150ms cubic-bezier(0.4, 0, 0.2, 1)',
        }
      },
      dropdownIndicator: (base, state) => ({
        ...base,
        ':hover': {
          color: state.isDisabled ? fgSubtle : fgDefault,
        },
        color: state.isDisabled ? fgMuted : fgSubtle,
        padding: 0,
      }),
      groupHeading: (base) => ({
        ...base,
        color: fgSubtle,
        fontSize,
        fontWeight: fontWeightMid,
        marginBottom: 0,
        marginTop: 0,
        paddingBottom: currentSize.groupHeadingPaddingBottom,
        paddingLeft: currentSize.optionPaddingX,
        paddingRight: currentSize.optionPaddingX,
        paddingTop: currentSize.optionPaddingY,
        textTransform: 'none',
      }),
      indicatorsContainer: (base) => ({
        ...base,
        alignItems: 'center',
        alignSelf: 'stretch',
        gap: spaceOne,
        paddingLeft: currentSize.indicatorPaddingX,
        paddingRight: currentSize.indicatorPaddingX,
      }),
      input: (base) => ({
        ...base,
        color: fgDefault,
        fontSize,
        lineHeight,
        margin: 0,
        padding: 0,
      }),
      loadingMessage: (base) => ({
        ...base,
        color: fgSubtle,
        padding: `${currentSize.optionPaddingY} ${currentSize.optionPaddingX}`,
      }),
      menu: (base, { placement }) => ({
        ...base,
        backgroundColor: bgCanvas,
        borderRadius: radiusSm,
        boxShadow: shadowSm,
        [placement === 'top' ? 'bottom' : 'top']: `calc(100% + ${spaceOne})`,
        overflow: 'hidden',
        zIndex: 20,
      }),
      menuList: (base) => ({
        ...base,
        display: 'grid',
        gap: spaceHalf,
        gridTemplateColumns: 'minmax(0, 1fr)',
        padding: currentSize.menuPadding,
      }),
      menuPortal: (base) => ({
        ...base,
        zIndex: 1500,
      }),
      multiValue: (base) => ({
        ...base,
        alignItems: 'center',
        backgroundColor: bgSubtle,
        borderRadius: radiusSm,
        borderWidth: '1px',
        margin: 0,
        minHeight: currentSize.multiValueHeight,
      }),
      multiValueLabel: (base) => ({
        ...base,
        color: fgDefault,
        fontSize,
        fontWeight: fontWeightMid,
        paddingBottom: 0,
        paddingLeft: spaceTwo,
        paddingRight: spaceHalf,
        paddingTop: 0,
      }),
      multiValueRemove: (base) => ({
        ...base,
        ':hover': {
          backgroundColor: bgMuted,
          color: fgDefault,
        },
        alignItems: 'center',
        borderRadius: radiusSm,
        color: fgSubtle,
        cursor: 'pointer',
        display: 'flex',
        justifyContent: 'center',
        paddingLeft: spaceHalf,
        paddingRight: spaceOneHalf,
      }),
      noOptionsMessage: (base) => ({
        ...base,
        color: fgSubtle,
        padding: `${currentSize.optionPaddingY} ${currentSize.optionPaddingX}`,
      }),
      option: (base, state) => ({
        ...base,
        ':hover': {
          borderColor: state.isDisabled ? 'transparent' : borderDefault,
        },
        ':active': {
          backgroundColor: state.isDisabled ? bgCanvas : bgMuted,
        },
        backgroundColor: state.isSelected ? bgMuted : state.isFocused ? bgSubtle : bgCanvas,
        borderColor: state.isFocused || state.isSelected ? borderDefault : 'transparent',
        borderRadius: radiusSm,
        borderWidth: '1px',
        boxShadow: 'none',
        color: state.isDisabled ? fgMuted : fgDefault,
        cursor: state.isDisabled ? 'not-allowed' : 'pointer',
        fontSize,
        fontWeight: state.isSelected ? fontWeightMid : fontWeightNormal,
        marginBottom: 0,
        padding: `${currentSize.optionPaddingY} ${currentSize.optionPaddingX}`,
      }),
      placeholder: (base) => ({
        ...base,
        color: placeholderColor,
        fontStyle: 'italic',
        fontSynthesis: 'style',
        fontSize,
        lineHeight,
        margin: 0,
      }),
      singleValue: (base, state) => ({
        ...base,
        color: state.isDisabled ? fgMuted : fgDefault,
        fontSize,
        lineHeight,
        margin: 0,
        maxWidth: '100%',
      }),
      valueContainer: (base) => ({
        ...base,
        alignItems: 'center',
        gap: spaceOne,
        minHeight: isMulti ? `calc(${currentSize.controlHeight} - 2px)` : undefined,
        padding: isMulti
          ? `${currentSize.valuePaddingY} ${currentSize.valuePaddingX}`
          : `0 ${currentSize.valuePaddingX}`,
        position: 'relative',
      }),
    }

    return mergeStyles(defaultStyles, styles ?? {})
  }, [
    currentSize,
    controlBorder,
    placeholderColor,
    bgCanvas,
    bgMuted,
    bgSubtle,
    borderDefault,
    errorBorder,
    focusRingColor,
    fgSubtle,
    fgMuted,
    fgDefault,
    fontWeightMid,
    fontWeightNormal,
    fontSize,
    isInvalid,
    isMulti,
    lineHeight,
    radiusSm,
    shadowSm,
    spaceHalf,
    spaceOne,
    spaceOneHalf,
    spaceTwo,
    styles,
  ])

  const resolvedMenuPortalTarget = useMemo(() => {
    if (menuPortalTarget !== undefined) {
      return menuPortalTarget
    }

    if (menuPosition !== 'fixed') {
      return undefined
    }

    return getPortalTarget(getRootNode())
  }, [getRootNode, menuPortalTarget, menuPosition])

  return (
    <ReactSelect<Option, IsMulti, Group>
      {...props}
      aria-invalid={isInvalid || props['aria-invalid']}
      classNamePrefix="chakra-select"
      components={mergedComponents}
      instanceId={instanceId ?? inputId}
      isMulti={isMulti}
      menuPortalTarget={resolvedMenuPortalTarget}
      menuPosition={menuPosition}
      ref={ref}
      styles={mergedStyles}
      unstyled
    />
  )
}

/**
 * React Select adapter that aligns third-party behavior with shared control geometry and semantic theme tokens.
 *
 * React Select owns search, keyboard navigation and controlled or uncontrolled values. The ref targets the Select
 * instance. Label the input with an external label and inputId or an accessible name.
 */
const Select = forwardRef(SelectComponent) as <
  Option,
  IsMulti extends boolean = false,
  Group extends GroupBase<Option> = GroupBase<Option>,
>(
  props: RefAttributes<SelectInstance<Option, IsMulti, Group>> & SelectProps<Option, IsMulti, Group>,
) => React.ReactElement

export default Select
