'use client'

import * as React from 'react'
import { motion, HTMLMotionProps } from 'framer-motion'
import { cn } from '@/lib/utils'
import { cardHover, getMotionSafeVariants } from '@/lib/motion'

export interface MotionCardProps extends Omit<HTMLMotionProps<"div">, "ref"> {
  hoverable?: boolean
  children?: React.ReactNode
}

const MotionCard = React.forwardRef<HTMLDivElement, MotionCardProps>(
  ({ className, hoverable = true, children, ...props }, ref) => {
    const variants = hoverable ? getMotionSafeVariants(cardHover) : {}
    
    return (
      <motion.div
        ref={ref}
        variants={variants}
        initial="initial"
        whileHover={hoverable ? "hover" : undefined}
        whileTap={hoverable ? "tap" : undefined}
        className={cn(
          'rounded-xl border bg-card text-card-foreground shadow',
          className
        )}
        {...props}
      >
        {children}
      </motion.div>
    )
  }
)
MotionCard.displayName = 'MotionCard'

export { MotionCard }