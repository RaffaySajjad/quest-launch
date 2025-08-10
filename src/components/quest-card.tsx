'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Chip } from '@/components/ui/chip'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'
import { Calendar, Trophy, MoreHorizontal, Clock } from 'lucide-react'
import { cardHover, getMotionSafeVariants } from '@/lib/motion'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

export interface Quest {
  id: string
  title: string
  description: string
  assignee: {
    name: string
    avatar?: string
    initials: string
  }
  xp: number
  dueDate: string
  tags: string[]
  status: 'backlog' | 'in_progress' | 'review' | 'done'
  priority?: 'low' | 'medium' | 'high'
}

interface QuestCardProps {
  quest: Quest
  onEdit?: () => void
  onDelete?: () => void
  onStatusChange?: (status: Quest['status']) => void
  isDragging?: boolean
}

export function QuestCard({
  quest,
  onEdit,
  onDelete,
  onStatusChange,
  isDragging,
}: QuestCardProps) {
  const priorityColors = {
    low: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
    medium:
      'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    high: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      className={cn('cursor-move', isDragging && 'opacity-50')}
    >
      <Card className="overflow-hidden border-l-4 border-l-primary/20 transition-shadow hover:shadow-medium">
        <CardContent className="space-y-3 p-4">
          {/* Header */}
          <div className="flex items-start justify-between">
            <h3 className="line-clamp-2 text-sm font-medium">{quest.title}</h3>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="-mr-2 -mt-1 h-6 w-6"
                >
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={onEdit}>Edit</DropdownMenuItem>
                <DropdownMenuItem onClick={() => onStatusChange?.('done')}>
                  Mark Complete
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={onDelete}
                  className="text-destructive"
                >
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Description */}
          {quest.description && (
            <p className="line-clamp-2 text-xs text-muted-foreground">
              {quest.description}
            </p>
          )}

          {/* Tags */}
          {quest.tags.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {quest.tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="secondary"
                  className="px-2 py-0 text-xs"
                >
                  {tag}
                </Badge>
              ))}
            </div>
          )}

          {/* Footer */}
          <div className="flex flex-col gap-2 pt-1 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <Avatar className="h-6 w-6">
                <AvatarImage src={quest.assignee.avatar} />
                <AvatarFallback className="text-xs">
                  {quest.assignee.initials}
                </AvatarFallback>
              </Avatar>

              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Trophy className="h-3 w-3" />
                <span>{quest.xp} XP</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2">
              {quest.priority && (
                <Badge
                  variant="outline"
                  className={cn(
                    'px-1.5 py-0 text-xs',
                    priorityColors[quest.priority]
                  )}
                >
                  {quest.priority}
                </Badge>
              )}

              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Calendar className="h-3 w-3" />
                <span>{quest.dueDate}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
