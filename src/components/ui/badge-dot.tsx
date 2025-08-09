import { cn } from '@/lib/utils'

interface BadgeDotProps extends React.HTMLAttributes<HTMLSpanElement> {
  status?: 'active' | 'inactive' | 'warning' | 'error'
}

export function BadgeDot({ 
  status = 'active', 
  className,
  ...props 
}: BadgeDotProps) {
  return (
    <span
      className={cn(
        'inline-flex h-2 w-2 rounded-full',
        {
          'bg-green-500': status === 'active',
          'bg-gray-400': status === 'inactive',
          'bg-yellow-500': status === 'warning',
          'bg-red-500': status === 'error',
        },
        className
      )}
      {...props}
    />
  )
}