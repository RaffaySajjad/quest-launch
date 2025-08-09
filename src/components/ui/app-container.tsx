import { cn } from '@/lib/utils'

interface AppContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full'
}

export function AppContainer({
  className,
  size = 'xl',
  ...props
}: AppContainerProps) {
  return (
    <div
      className={cn(
        'mx-auto w-full px-4 sm:px-6 lg:px-8',
        {
          'max-w-3xl': size === 'sm',
          'max-w-5xl': size === 'md',
          'max-w-7xl': size === 'lg',
          'max-w-[90rem]': size === 'xl',
          'max-w-none': size === 'full',
        },
        className
      )}
      {...props}
    />
  )
}
