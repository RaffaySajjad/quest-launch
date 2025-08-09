'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'

interface MetricCardProps {
  title: string
  value: string | number | React.ReactNode
  change?: {
    value: number
    label: string
  }
  chart?: React.ReactNode
  className?: string
}

export function MetricCard({
  title,
  value,
  change,
  chart,
  className,
}: MetricCardProps) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
    >
      <Card className={cn('overflow-hidden', className)}>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            {title}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-baseline gap-x-2">
            <div className="text-2xl font-bold">{value}</div>
            {change && (
              <span
                className={cn(
                  'text-xs font-medium',
                  change.value > 0 ? 'text-green-600' : 'text-red-600'
                )}
              >
                {change.value > 0 ? '+' : ''}
                {change.value}% {change.label}
              </span>
            )}
          </div>
          {chart && <div className="mt-4 h-[80px]">{chart}</div>}
        </CardContent>
      </Card>
    </motion.div>
  )
}
