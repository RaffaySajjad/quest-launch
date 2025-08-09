import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils'

interface SkeletonBlockProps extends React.HTMLAttributes<HTMLDivElement> {
  lines?: number
}

export function SkeletonBlock({ 
  lines = 3, 
  className,
  ...props 
}: SkeletonBlockProps) {
  return (
    <div className={cn('space-y-2', className)} {...props}>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          className={cn('h-4', {
            'w-full': i === 0,
            'w-4/5': i === 1,
            'w-3/5': i === 2,
            'w-2/5': i > 2,
          })}
        />
      ))}
    </div>
  )
}