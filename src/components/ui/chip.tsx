import { cn } from '@/lib/utils'
import { X } from 'lucide-react'

interface ChipProps extends React.HTMLAttributes<HTMLDivElement> {
  onRemove?: () => void
  variant?: 'default' | 'secondary' | 'outline'
}

export function Chip({ 
  children,
  onRemove,
  variant = 'default',
  className,
  ...props 
}: ChipProps) {
  return (
    <div
      className={cn(
        'inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium transition-colors',
        {
          'bg-primary text-primary-foreground': variant === 'default',
          'bg-secondary text-secondary-foreground': variant === 'secondary',
          'border border-input bg-transparent': variant === 'outline',
        },
        className
      )}
      {...props}
    >
      {children}
      {onRemove && (
        <button
          onClick={onRemove}
          className="ml-1 rounded-sm hover:bg-black/10"
        >
          <X className="h-3 w-3" />
        </button>
      )}
    </div>
  )
}