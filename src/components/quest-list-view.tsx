'use client'

import * as React from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { QuestCard, type Quest } from '@/components/quest-card'
import { motion, AnimatePresence } from 'framer-motion'
import { Calendar, Trophy, MoreHorizontal, Clock, Filter } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

interface QuestListViewProps {
  quests: Quest[]
  onQuestMove?: (questId: string, newStatus: Quest['status']) => void
  onQuestEdit?: (quest: Quest) => void
  onQuestDelete?: (questId: string) => void
}

const statusColors = {
  backlog: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300',
  in_progress: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  review: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
  done: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
}

const priorityColors = {
  low: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  medium: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
  high: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
}

export function QuestListView({ 
  quests, 
  onQuestMove, 
  onQuestEdit, 
  onQuestDelete 
}: QuestListViewProps) {
  const [sortBy, setSortBy] = React.useState<'dueDate' | 'xp' | 'status' | 'priority'>('dueDate')
  const [filterStatus, setFilterStatus] = React.useState<Quest['status'] | 'all'>('all')

  const filteredQuests = React.useMemo(() => {
    let filtered = quests
    
    if (filterStatus !== 'all') {
      filtered = filtered.filter(quest => quest.status === filterStatus)
    }
    
    return filtered.sort((a, b) => {
      switch (sortBy) {
        case 'xp':
          return b.xp - a.xp
        case 'status':
          return a.status.localeCompare(b.status)
        case 'priority':
          const priorityOrder = { high: 3, medium: 2, low: 1 }
          return (priorityOrder[b.priority || 'low'] || 0) - (priorityOrder[a.priority || 'low'] || 0)
        case 'dueDate':
        default:
          return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()
      }
    })
  }, [quests, sortBy, filterStatus])

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 sm:items-center">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium">Filters:</span>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-2">
          <Select value={filterStatus} onValueChange={(value: Quest['status'] | 'all') => setFilterStatus(value)}>
            <SelectTrigger className="w-full sm:w-40">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="backlog">Backlog</SelectItem>
              <SelectItem value="in_progress">In Progress</SelectItem>
              <SelectItem value="review">Review</SelectItem>
              <SelectItem value="done">Done</SelectItem>
            </SelectContent>
          </Select>
          
          <Select value={sortBy} onValueChange={(value: 'dueDate' | 'xp' | 'status' | 'priority') => setSortBy(value)}>
            <SelectTrigger className="w-full sm:w-40">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="dueDate">Due Date</SelectItem>
              <SelectItem value="xp">XP Value</SelectItem>
              <SelectItem value="status">Status</SelectItem>
              <SelectItem value="priority">Priority</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Quest List */}
      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {filteredQuests.map((quest, index) => (
            <motion.div
              key={quest.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="overflow-hidden border-l-4 border-l-primary/20 hover:shadow-medium transition-shadow">
                <CardContent className="p-4">
                  <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                    {/* Quest Info */}
                    <div className="flex-1 space-y-2">
                      <div className="flex items-start justify-between">
                        <h3 className="font-medium text-sm line-clamp-1">{quest.title}</h3>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-6 w-6 -mr-2 -mt-1">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => onQuestEdit?.(quest)}>Edit</DropdownMenuItem>
                            <DropdownMenuItem onClick={() => onQuestMove?.(quest.id, 'done')}>
                              Mark Complete
                            </DropdownMenuItem>
                            <DropdownMenuItem 
                              onClick={() => onQuestDelete?.(quest.id)} 
                              className="text-destructive"
                            >
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                      
                      {quest.description && (
                        <p className="text-xs text-muted-foreground line-clamp-2">
                          {quest.description}
                        </p>
                      )}
                      
                      {quest.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1">
                          {quest.tags.map((tag) => (
                            <Badge key={tag} variant="secondary" className="text-xs px-2 py-0">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Quest Meta */}
                    <div className="flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-end lg:text-right">
                      <div className="flex items-center gap-4 sm:gap-6">
                        {/* Assignee */}
                        <div className="flex items-center gap-2">
                          <Avatar className="h-6 w-6">
                            <AvatarImage src={quest.assignee.avatar} />
                            <AvatarFallback className="text-xs">
                              {quest.assignee.initials}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-xs text-muted-foreground hidden sm:block">
                            {quest.assignee.name}
                          </span>
                        </div>

                        {/* XP */}
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Trophy className="h-3 w-3" />
                          <span>{quest.xp} XP</span>
                        </div>

                        {/* Due Date */}
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Calendar className="h-3 w-3" />
                          <span>{quest.dueDate}</span>
                        </div>
                      </div>

                      {/* Status & Priority */}
                      <div className="flex items-center gap-2 justify-end">
                        {quest.priority && (
                          <Badge 
                            variant="outline" 
                            className={`text-xs px-1.5 py-0 ${priorityColors[quest.priority]}`}
                          >
                            {quest.priority}
                          </Badge>
                        )}
                        
                        <Badge 
                          variant="outline" 
                          className={`text-xs px-2 py-0 ${statusColors[quest.status]}`}
                        >
                          {quest.status.replace('_', ' ')}
                        </Badge>

                        {/* Status Change Dropdown */}
                        <Select
                          value={quest.status}
                          onValueChange={(value: Quest['status']) => onQuestMove?.(quest.id, value)}
                        >
                          <SelectTrigger className="h-7 w-7 p-0">
                            <MoreHorizontal className="h-3 w-3" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="backlog">Backlog</SelectItem>
                            <SelectItem value="in_progress">In Progress</SelectItem>
                            <SelectItem value="review">Review</SelectItem>
                            <SelectItem value="done">Done</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {filteredQuests.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            {filterStatus === 'all' ? 'No quests found' : `No quests in ${filterStatus.replace('_', ' ')}`}
          </div>
        )}
      </div>
    </div>
  )
}