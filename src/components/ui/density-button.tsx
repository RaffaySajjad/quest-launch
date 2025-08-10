import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'
import { useDensity } from '@/lib/density-context'

const densityButtonVariants = {
  compact: {
    default: 'h-7 px-2.5 py-1 text-xs',
    sm: 'h-6 px-2 text-xs',
    lg: 'h-8 px-3 text-sm',
    icon: 'h-7 w-7',
  },
  comfortable: {
    default: 'h-9 px-4 py-2 text-sm',
    sm: 'h-8 px-3 text-xs',
    lg: 'h-10 px-8 text-base',
    icon: 'h-9 w-9',
  },
  spacious: {
    default: 'h-11 px-6 py-3 text-base',
    sm: 'h-9 px-4 text-sm',
    lg: 'h-12 px-10 text-lg',
    icon: 'h-11 w-11',
  },
}

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default:
          'bg-primary text-primary-foreground shadow hover:bg-primary/90',
        destructive:
          'bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90',
        outline:
          'border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground',
        secondary:
          'bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80',
        ghost: 'hover:bg-accent hover:text-accent-foreground',
        link: 'text-primary underline-offset-4 hover:underline',
      },
      size: {
        default: '',
        sm: '',
        lg: '',
        icon: '',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

export interface DensityButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const DensityButton = React.forwardRef<HTMLButtonElement, DensityButtonProps>(
  ({ className, variant, size = 'default', asChild = false, ...props }, ref) => {
    const { density } = useDensity()
    const Comp = asChild ? Slot : 'button'
    
    const sizeClass = densityButtonVariants[density][size]
    
    return (
      <Comp
        className={cn(
          buttonVariants({ variant, size }),
          sizeClass,
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
DensityButton.displayName = 'DensityButton'

export { DensityButton, buttonVariants }