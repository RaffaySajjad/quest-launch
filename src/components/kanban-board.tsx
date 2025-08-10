'use client'

import * as React from 'react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { QuestCard, type Quest } from '@/components/quest-card'
import { cn } from '@/lib/utils'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus } from 'lucide-react'
import { triggerQuestConfetti } from '@/lib/confetti'
import { toast } from '@/hooks/use-toast'

export interface KanbanColumn {
  id: Quest['status']
  title: string
  count: number
  quests: Quest[]
}

interface KanbanBoardProps {
  columns: KanbanColumn[]
  onQuestMove?: (questId: string, newStatus: Quest['status']) => void
  onQuestEdit?: (quest: Quest) => void
  onQuestDelete?: (questId: string) => void
  onAddQuest?: (status: Quest['status']) => void
}

export function KanbanBoard({
  columns,
  onQuestMove,
  onQuestEdit,
  onQuestDelete,
  onAddQuest,
}: KanbanBoardProps) {
  const [draggedQuest, setDraggedQuest] = React.useState<Quest | null>(null)
  const [dragOverColumn, setDragOverColumn] = React.useState<string | null>(
    null
  )

  const handleDragStart = (e: React.DragEvent, quest: Quest) => {
    setDraggedQuest(quest)
    e.dataTransfer.effectAllowed = 'move'
  }

  const handleDragOver = (e: React.DragEvent, columnId: string) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
    setDragOverColumn(columnId)
  }

  const handleDragLeave = () => {
    setDragOverColumn(null)
  }

  const handleDrop = (e: React.DragEvent, columnId: Quest['status']) => {
    e.preventDefault()
    if (draggedQuest && draggedQuest.status !== columnId) {
      onQuestMove?.(draggedQuest.id, columnId)
      
      // Trigger confetti and toast if moved to Done column
      if (columnId === 'done') {
        triggerQuestConfetti()
        toast({
          title: 'Quest Completed! 🎉',
          description: `${draggedQuest.title} has been marked as done. +${draggedQuest.xp} XP earned!`,
        })
      }
    }
    setDraggedQuest(null)
    setDragOverColumn(null)
  }

  return (
    <div className="flex h-full gap-3 overflow-x-auto pb-4 sm:gap-4">
      {columns.map((column) => (
        <div
          key={column.id}
          className="w-72 flex-shrink-0 sm:w-80"
          onDragOver={(e) => handleDragOver(e, column.id)}
          onDragLeave={handleDragLeave}
          onDrop={(e) => handleDrop(e, column.id)}
        >
          <Card
            className={cn(
              'h-full transition-colors',
              dragOverColumn === column.id && 'border-primary/50 bg-primary/5'
            )}
          >
            <CardHeader className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-medium">{column.title}</h3>
                  <Badge variant="secondary" className="text-xs">
                    {column.count}
                  </Badge>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6"
                  onClick={() => onAddQuest?.(column.id)}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-2">
              <ScrollArea className="h-[calc(100vh-16rem)]">
                <div className="space-y-2 p-2">
                  <AnimatePresence mode="popLayout">
                    {column.quests.map((quest) => (
                      <div
                        key={quest.id}
                        draggable
                        onDragStart={(e) => handleDragStart(e, quest)}
                        className="cursor-move"
                      >
                        <QuestCard
                          quest={quest}
                          onEdit={() => onQuestEdit?.(quest)}
                          onDelete={() => onQuestDelete?.(quest.id)}
                          onStatusChange={(status) =>
                            onQuestMove?.(quest.id, status)
                          }
                          isDragging={draggedQuest?.id === quest.id}
                        />
                      </div>
                    ))}
                  </AnimatePresence>

                  {column.quests.length === 0 && (
                    <div className="py-8 text-center text-sm text-muted-foreground">
                      No quests in {column.title.toLowerCase()}
                    </div>
                  )}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>
      ))}
    </div>
  )
}
