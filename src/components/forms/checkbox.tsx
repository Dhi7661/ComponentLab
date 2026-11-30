import * as React from 'react'
import { cn } from '../../utils/cn'

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: React.ReactNode
  indeterminate?: boolean
  containerClassName?: string
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      checked,
      defaultChecked,
      indeterminate = false,
      disabled = false,
      label,
      id,
      className,
      containerClassName,
      onChange,
      ...props
    },
    ref,
  ) => {
    const generatedId = React.useId()
    const inputId = id || generatedId
    const innerRef = React.useRef<HTMLInputElement | null>(null)

    React.useImperativeHandle(ref, () => innerRef.current as HTMLInputElement)

    React.useEffect(() => {
      if (innerRef.current) {
        innerRef.current.indeterminate = Boolean(indeterminate)
      }
    }, [indeterminate])

    const isControlled = checked !== undefined
    const [internalChecked, setInternalChecked] = React.useState(Boolean(defaultChecked))
    const isChecked = isControlled ? Boolean(checked) : internalChecked

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (disabled) return
      if (!isControlled) {
        setInternalChecked(e.target.checked)
      }
      onChange?.(e)
    }

    const isFilled = isChecked || indeterminate

    return (
      <label
        htmlFor={inputId}
        className={cn(
          'inline-flex items-center gap-2 cursor-pointer select-none',
          disabled && 'cursor-not-allowed opacity-50 pointer-events-none',
          containerClassName,
        )}
      >
        <span className="relative flex items-center justify-center">
          <input
            ref={innerRef}
            type="checkbox"
            id={inputId}
            checked={isChecked}
            disabled={disabled}
            onChange={handleChange}
            className="peer sr-only"
            {...props}
          />
          <span
            data-testid="checkbox-box"
            className={cn(
              'w-4 h-4 rounded-sm border flex items-center justify-center transition-colors shrink-0',
              'peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-focus-ring',
              isFilled
                ? 'bg-primary border-primary text-on-primary'
                : 'border-border hover:border-primary bg-bg text-transparent',
              className,
            )}
          >
            {indeterminate ? (
              <svg
                data-testid="checkbox-dash-icon"
                className="w-2.5 h-2.5 text-on-primary"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={3}
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14" />
              </svg>
            ) : isChecked ? (
              <svg
                data-testid="checkbox-check-icon"
                className="w-3 h-3 text-on-primary"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            ) : null}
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

Checkbox.displayName = 'Checkbox'
