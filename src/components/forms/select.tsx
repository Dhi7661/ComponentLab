import * as React from 'react'
import * as RadixSelect from '@radix-ui/react-select'
import { cn } from '../../utils/cn'

export interface SelectOption {
  value: string
  label: React.ReactNode
  disabled?: boolean
}

export interface SelectProps {
  label?: string
  placeholder?: string
  helperText?: string
  errorMessage?: string
  options?: SelectOption[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  disabled?: boolean
  required?: boolean
  name?: string
  id?: string
  containerClassName?: string
  className?: string
  children?: React.ReactNode
}

export const Select = React.forwardRef<HTMLButtonElement, SelectProps>(
  (
    {
      label,
      placeholder = 'Select an option...',
      helperText,
      errorMessage,
      options,
      value,
      defaultValue,
      onValueChange,
      disabled = false,
      required = false,
      name,
      id,
      containerClassName,
      className,
      children,
    },
    ref,
  ) => {
    const generatedId = React.useId()
    const selectId = id || generatedId
    const helperId = `${selectId}-helper`
    const errorId = `${selectId}-error`

    const hasError = Boolean(errorMessage)
    const describedBy = [
      hasError ? errorId : undefined,
      helperText ? helperId : undefined,
    ]
      .filter(Boolean)
      .join(' ') || undefined

    return (
      <div className={cn('flex flex-col gap-1.5 w-full', containerClassName)}>
        {label && (
          <label
            htmlFor={selectId}
            className="block text-sm font-medium text-text select-none"
          >
            {label}
          </label>
        )}

        <RadixSelect.Root
          value={value}
          defaultValue={defaultValue}
          onValueChange={onValueChange}
          disabled={disabled}
          required={required}
          name={name}
        >
          <RadixSelect.Trigger
            ref={ref}
            id={selectId}
            aria-invalid={hasError ? 'true' : undefined}
            aria-describedby={describedBy}
            className={cn(
              'h-10 px-3 text-base rounded-md border bg-bg text-text inline-flex items-center justify-between gap-2 w-full transition-colors cursor-pointer text-left',
              'focus-visible:outline-2 focus-visible:outline-offset-2',
              hasError
                ? 'border-danger focus-visible:outline-danger'
                : 'border-border hover:border-text-muted focus-visible:outline-focus-ring',
              disabled && 'bg-muted opacity-60 cursor-not-allowed pointer-events-none',
              className,
            )}
          >
            <RadixSelect.Value placeholder={<span className="text-text-muted">{placeholder}</span>} />
            <RadixSelect.Icon asChild>
              <svg
                data-testid="select-chevron-icon"
                className="w-4 h-4 text-text-muted shrink-0 transition-transform duration-200"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </RadixSelect.Icon>
          </RadixSelect.Trigger>

          <RadixSelect.Portal>
            <RadixSelect.Content
              position="popper"
              sideOffset={4}
              className="z-50 min-w-[var(--radix-select-trigger-width)] max-h-60 overflow-y-auto rounded-md border border-border bg-bg p-1 shadow-md text-text"
            >
              <RadixSelect.Viewport className="p-0">
                {options
                  ? options.map((opt) => (
                      <RadixSelect.Item
                        key={opt.value}
                        value={opt.value}
                        disabled={opt.disabled}
                        className={cn(
                          'h-9 px-3 text-sm rounded flex items-center justify-between cursor-pointer select-none outline-none transition-colors',
                          'data-[highlighted]:bg-muted data-[highlighted]:text-text',
                          'data-[disabled]:opacity-50 data-[disabled]:pointer-events-none',
                        )}
                      >
                        <RadixSelect.ItemText>{opt.label}</RadixSelect.ItemText>
                        <RadixSelect.ItemIndicator asChild>
                          <svg
                            data-testid="select-check-icon"
                            className="w-4 h-4 text-primary shrink-0 ml-2"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                            aria-hidden="true"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        </RadixSelect.ItemIndicator>
                      </RadixSelect.Item>
                    ))
                  : children}
              </RadixSelect.Viewport>
            </RadixSelect.Content>
          </RadixSelect.Portal>
        </RadixSelect.Root>

        {hasError && (
          <div id={errorId} role="alert" className="flex items-center gap-1.5 text-xs text-danger mt-0.5">
            <svg
              className="w-3.5 h-3.5 shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden="true"
              data-testid="select-error-icon"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span>{errorMessage}</span>
          </div>
        )}

        {!hasError && helperText && (
          <p id={helperId} className="text-xs text-text-muted mt-0.5">
            {helperText}
          </p>
        )}
      </div>
    )
  },
)

Select.displayName = 'Select'
