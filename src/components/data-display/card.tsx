import * as React from 'react'
import { cn } from '../../utils/cn'

export type CardVariant = 'default' | 'interactive'

export interface CardProps extends React.HTMLAttributes<HTMLElement> {
  variant?: CardVariant
  as?: 'article' | 'section'
  header?: React.ReactNode
  footer?: React.ReactNode
}

export const Card = React.forwardRef<HTMLElement, CardProps>(
  (
    {
      variant = 'default',
      as: Component = 'article',
      header,
      footer,
      className,
      children,
      ...props
    },
    ref,
  ) => {
    return (
      <Component
        ref={ref as React.Ref<HTMLDivElement>}
        className={cn(
          'bg-bg border border-border rounded-lg p-6 shadow-sm flex flex-col gap-4',
          variant === 'interactive' &&
            'hover:shadow-md cursor-pointer transition-shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring',
          className,
        )}
        {...props}
      >
        {header}
        {children}
        {footer}
      </Component>
    )
  },
)

Card.displayName = 'Card'

export const CardHeader = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => (
    <div ref={ref} className={cn('space-y-1', className)} {...props}>
      {children}
    </div>
  ),
)
CardHeader.displayName = 'CardHeader'

export interface CardTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {
  href?: string
}

export const CardTitle = React.forwardRef<HTMLHeadingElement, CardTitleProps>(
  ({ href, className, children, ...props }, ref) => (
    <h3 ref={ref} className={cn('text-lg font-semibold text-text', className)} {...props}>
      {href ? (
        <a
          href={href}
          className="hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring rounded"
        >
          {children}
        </a>
      ) : (
        children
      )}
    </h3>
  ),
)
CardTitle.displayName = 'CardTitle'

export const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, children, ...props }, ref) => (
  <p ref={ref} className={cn('text-sm text-text-muted', className)} {...props}>
    {children}
  </p>
))
CardDescription.displayName = 'CardDescription'

export const CardBody = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => (
    <div ref={ref} className={cn('text-sm text-text', className)} {...props}>
      {children}
    </div>
  ),
)
CardBody.displayName = 'CardBody'

export const CardFooter = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, children, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('border-t border-border pt-4 flex items-center justify-end gap-3', className)}
      {...props}
    >
      {children}
    </div>
  ),
)
CardFooter.displayName = 'CardFooter'

