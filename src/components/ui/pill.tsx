import { cn } from '@/lib/utils'

interface PillProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'secondary' | 'outline'
}

export function Pill({ 
  className, 
  variant = 'default',
  ...props 
}: PillProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors',
        {
          'bg-primary text-primary-foreground': variant === 'default',
          'bg-secondary text-secondary-foreground': variant === 'secondary',
          'border border-input bg-transparent': variant === 'outline',
        },
        className
      )}
      {...props}
    />
  )
}