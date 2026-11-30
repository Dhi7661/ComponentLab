import * as React from 'react'
import { cn } from '../../utils/cn'
import type { Size } from '../../types'

const avatarSizes: Record<Size, string> = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-14 h-14 text-lg',
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return ''
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase()
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase()
}

export interface AvatarProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string
  alt: string
  name?: string
  size?: Size
}

export const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
  ({ src, alt, name, size = 'md', className, ...props }, ref) => {
    const [imgError, setImgError] = React.useState(false)

    React.useEffect(() => {
      setImgError(false)
    }, [src])

    const showImage = Boolean(src) && !imgError
    const fallbackLabel = name || alt
    const initials = getInitials(fallbackLabel)

    return (
      <div
        ref={ref}
        role={showImage ? undefined : 'img'}
        aria-label={showImage ? undefined : fallbackLabel}
        className={cn(
          'inline-flex items-center justify-center rounded-full overflow-hidden shrink-0 select-none',
          !showImage && 'bg-secondary text-on-secondary font-semibold',
          avatarSizes[size],
          className,
        )}
        {...props}
      >
        {showImage ? (
          <img
            src={src}
            alt={alt}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <span aria-hidden="true">{initials}</span>
        )}
      </div>
    )
  },
)

Avatar.displayName = 'Avatar'

