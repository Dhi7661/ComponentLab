import * as React from 'react'
import { cn } from '../../utils/cn'

export interface RadioOption {
  value: string
  label: React.ReactNode
  disabled?: boolean
  description?: React.ReactNode
}

interface RadioGroupContextValue {
  name: string
  selectedValue: string | undefined
  selectValue: (val: string) => void
  disabled?: boolean
  orientation: 'vertical' | 'horizontal'
  registerOption: (val: string, element: HTMLInputElement | null, disabled?: boolean) => void
  unregisterOption: (val: string) => void
  handleKeyDown: (e: React.KeyboardEvent<HTMLInputElement>, currentValue: string) => void
}

const RadioGroupContext = React.createContext<RadioGroupContextValue | null>(null)

export interface RadioGroupProps {
  name?: string
  label?: string
  options?: RadioOption[]
  value?: string
  defaultValue?: string
  onChange?: (value: string) => void
  orientation?: 'vertical' | 'horizontal'
  disabled?: boolean
  className?: string
  children?: React.ReactNode
}

export interface RadioGroupItemProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'onChange'> {
  value: string
  label?: React.ReactNode
  containerClassName?: string
}

export const RadioGroupItem = React.forwardRef<HTMLInputElement, RadioGroupItemProps>(
  ({ value, label, disabled, id, className, containerClassName, ...props }, ref) => {
    const context = React.useContext(RadioGroupContext)
    if (!context) {
      throw new Error('RadioGroupItem must be used within a RadioGroup')
    }

    const generatedId = React.useId()
    const inputId = id || generatedId
    const localRef = React.useRef<HTMLInputElement | null>(null)

    React.useImperativeHandle(ref, () => localRef.current as HTMLInputElement)

    const isGroupDisabled = context.disabled || disabled
    const isSelected = context.selectedValue === value

    React.useEffect(() => {
      context.registerOption(value, localRef.current, isGroupDisabled)
      return () => {
        context.unregisterOption(value)
      }
    }, [value, isGroupDisabled, context])

    // Only the selected item (or first enabled item if none selected) is tabbable
    const tabIndex = isSelected ? 0 : context.selectedValue ? -1 : 0

    return (
      <label
        htmlFor={inputId}
        className={cn(
          'inline-flex items-center gap-2 cursor-pointer select-none',
          isGroupDisabled && 'cursor-not-allowed opacity-50 pointer-events-none',
          containerClassName,
        )}
      >
        <span className="relative flex items-center justify-center">
          <input
            ref={localRef}
            type="radio"
            id={inputId}
            name={context.name}
            value={value}
            checked={isSelected}
            disabled={isGroupDisabled}
            tabIndex={tabIndex}
            onChange={() => {
              if (isGroupDisabled) return
              context.selectValue(value)
            }}
            onKeyDown={(e) => context.handleKeyDown(e, value)}
            className="peer sr-only"
            {...props}
          />
          <span
            data-testid="radio-circle"
            className={cn(
              'w-4 h-4 rounded-full border flex items-center justify-center transition-colors shrink-0 bg-bg',
              'peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus-ring',
              isSelected ? 'border-primary' : 'border-border hover:border-primary',
              className,
            )}
          >
            {isSelected && (
              <span
                data-testid="radio-dot"
                className="w-2 h-2 rounded-full bg-primary"
              />
            )}
          </span>
        </span>
        {label && (
          <span className="text-sm font-medium text-text">
            {label}
          </span>
        )}
      </label>
    )
  },
)

RadioGroupItem.displayName = 'RadioGroupItem'

export const RadioGroup = React.forwardRef<HTMLFieldSetElement, RadioGroupProps>(
  (
    {
      name: customName,
      label,
      options,
      value: controlledValue,
      defaultValue,
      onChange,
      orientation = 'vertical',
      disabled = false,
      className,
      children,
    },
    ref,
  ) => {
    const generatedName = React.useId()
    const groupName = customName || generatedName

    const isControlled = controlledValue !== undefined
    const [internalValue, setInternalValue] = React.useState<string | undefined>(defaultValue)
    const selectedValue = isControlled ? controlledValue : internalValue

    const optionsMapRef = React.useRef<
      Map<string, { element: HTMLInputElement | null; disabled?: boolean }>
    >(new Map())

    const registerOption = React.useCallback(
      (val: string, element: HTMLInputElement | null, optionDisabled?: boolean) => {
        optionsMapRef.current.set(val, { element, disabled: optionDisabled })
      },
      [],
    )

    const unregisterOption = React.useCallback((val: string) => {
      optionsMapRef.current.delete(val)
    }, [])

    const selectValue = React.useCallback(
      (val: string) => {
        if (disabled) return
        if (!isControlled) {
          setInternalValue(val)
        }
        onChange?.(val)
      },
      [disabled, isControlled, onChange],
    )

    const handleKeyDown = React.useCallback(
      (e: React.KeyboardEvent<HTMLInputElement>, currentValue: string) => {
        if (
          e.key !== 'ArrowDown' &&
          e.key !== 'ArrowRight' &&
          e.key !== 'ArrowUp' &&
          e.key !== 'ArrowLeft'
        ) {
          return
        }

        e.preventDefault()

        const entries = Array.from(optionsMapRef.current.entries())
        const enabledEntries = entries.filter(([, data]) => !data.disabled)
        if (enabledEntries.length === 0) return

        const currentIndex = enabledEntries.findIndex(([val]) => val === currentValue)
        let nextIndex = 0

        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
          nextIndex = currentIndex === -1 || currentIndex === enabledEntries.length - 1 ? 0 : currentIndex + 1
        } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
          nextIndex = currentIndex === -1 || currentIndex === 0 ? enabledEntries.length - 1 : currentIndex - 1
        }

        const [nextValue, nextData] = enabledEntries[nextIndex]
        selectValue(nextValue)
        nextData.element?.focus()
      },
      [selectValue],
    )

    const contextValue: RadioGroupContextValue = React.useMemo(
      () => ({
        name: groupName,
        selectedValue,
        selectValue,
        disabled,
        orientation,
        registerOption,
        unregisterOption,
        handleKeyDown,
      }),
      [
        groupName,
        selectedValue,
        selectValue,
        disabled,
        orientation,
        registerOption,
        unregisterOption,
        handleKeyDown,
      ],
    )

    return (
      <RadioGroupContext.Provider value={contextValue}>
        <fieldset
          ref={ref}
          role="radiogroup"
          aria-orientation={orientation}
          aria-label={label}
          disabled={disabled}
          className={cn('border-0 p-0 m-0', className)}
        >
          {label && (
            <legend className="text-sm font-medium text-text mb-2.5">
              {label}
            </legend>
          )}
          <div
            className={cn(
              orientation === 'horizontal' ? 'flex flex-row flex-wrap gap-4' : 'flex flex-col gap-3',
            )}
          >
            {options
              ? options.map((opt) => (
                  <RadioGroupItem
                    key={opt.value}
                    value={opt.value}
                    label={opt.label}
                    disabled={opt.disabled}
                  />
                ))
              : children}
          </div>
        </fieldset>
      </RadioGroupContext.Provider>
    )
  },
)

RadioGroup.displayName = 'RadioGroup'
