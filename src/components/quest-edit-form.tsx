'use client'

import * as React from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import type { Quest, User } from '@/lib/store-types'
import { Calendar, Target, Hash, X } from 'lucide-react'
import { cn } from '@/lib/utils'

// Quest form schema
const questEditSchema = z.object({
  title: z.string().min(1, 'Title is required').max(100, 'Title too long'),
  description: z
    .string()
    .min(10, 'Description must be at least 10 characters')
    .max(500, 'Description too long'),
  assigneeId: z.string().min(1, 'Please assign someone to this quest'),
  status: z.enum(['Backlog', 'In Progress', 'Review', 'Done']),
  xp: z.number().min(10, 'Minimum 10 XP').max(1000, 'Maximum 1000 XP'),
  dueDate: z.string().min(1, 'Due date is required'),
  priority: z.enum(['Low', 'Medium', 'High']),
  tags: z.array(z.string()).max(5, 'Maximum 5 tags'),
})

type QuestEditFormData = z.infer<typeof questEditSchema>

interface QuestEditFormProps {
  readonly quest: Quest
  readonly users: User[]
  readonly onSave: (updates: Partial<Quest>) => void
  readonly onCancel: () => void
}

const priorityColors = {
  Low: 'bg-blue-100 text-blue-800',
  Medium: 'bg-yellow-100 text-yellow-800', 
  High: 'bg-red-100 text-red-800',
}

const statusColors = {
  'Backlog': 'bg-gray-100 text-gray-800',
  'In Progress': 'bg-blue-100 text-blue-800',
  'Review': 'bg-yellow-100 text-yellow-800',
  'Done': 'bg-green-100 text-green-800',
}

export function QuestEditForm({ quest, users, onSave, onCancel }: QuestEditFormProps) {
  const [newTag, setNewTag] = React.useState('')

  const form = useForm<QuestEditFormData>({
    resolver: zodResolver(questEditSchema),
    defaultValues: {
      title: quest.title,
      description: quest.description,
      assigneeId: quest.assigneeId,
      status: (['Backlog', 'In Progress', 'Review', 'Done'] as const).includes(quest.status as any)
        ? (quest.status as 'Backlog' | 'In Progress' | 'Review' | 'Done')
        : 'Backlog',
      xp: quest.xp,
      dueDate: quest.dueDate,
      priority: (['Low', 'Medium', 'High'] as const).includes(quest.priority as any)
        ? (quest.priority as 'Low' | 'Medium' | 'High')
        : 'Medium',
      tags: quest.tags || [],
    },
    mode: 'onChange',
  })

  const watchedValues = form.watch()
  const assignedUser = users.find(u => u.id === watchedValues.assigneeId)

  const handleAddTag = () => {
    if (!newTag.trim()) return
    const currentTags = form.getValues('tags')
    if (currentTags.length >= 5) return
    if (currentTags.includes(newTag.trim())) return
    
    form.setValue('tags', [...currentTags, newTag.trim()])
    setNewTag('')
  }

  const handleRemoveTag = (tagToRemove: string) => {
    const currentTags = form.getValues('tags')
    form.setValue('tags', currentTags.filter(tag => tag !== tagToRemove))
  }

  const onSubmit = (data: QuestEditFormData) => {
    onSave(data)
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
      {/* Basic Information */}
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="title">Quest Title *</Label>
          <Input
            id="title"
            placeholder="Enter quest title..."
            {...form.register('title')}
            className={cn(
              form.formState.errors.title && 'border-destructive'
            )}
          />
          {form.formState.errors.title && (
            <p className="text-sm text-destructive">
              {form.formState.errors.title.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">Description *</Label>
          <Textarea
            id="description"
            placeholder="Describe what needs to be done..."
            rows={3}
            {...form.register('description')}
            className={cn(
              form.formState.errors.description && 'border-destructive'
            )}
          />
          {form.formState.errors.description && (
            <p className="text-sm text-destructive">
              {form.formState.errors.description.message}
            </p>
          )}
        </div>
      </div>

      <Separator />

      {/* Assignment & Status */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label>Assignee *</Label>
          <Select
            value={watchedValues.assigneeId}
            onValueChange={(value) => form.setValue('assigneeId', value)}
          >
            <SelectTrigger
              className={cn(
                form.formState.errors.assigneeId && 'border-destructive'
              )}
            >
              <SelectValue placeholder="Select assignee">
                {assignedUser && (
                  <div className="flex items-center gap-2">
                    <Avatar className="h-5 w-5">
                      <AvatarFallback className="text-xs">
                        {assignedUser.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <span>{assignedUser.name}</span>
                  </div>
                )}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {users.map((user) => (
                <SelectItem key={user.id} value={user.id}>
                  <div className="flex items-center gap-2">
                    <Avatar className="h-5 w-5">
                      <AvatarFallback className="text-xs">
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <span>{user.name}</span>
                    <Badge variant="outline" className="ml-auto">
                      {user.role}
                    </Badge>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {form.formState.errors.assigneeId && (
            <p className="text-sm text-destructive">
              {form.formState.errors.assigneeId.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label>Status</Label>
          <Select
            value={watchedValues.status}
            onValueChange={(value) => form.setValue('status', value as 'Backlog' | 'In Progress' | 'Review' | 'Done')}
          >
            <SelectTrigger>
              <SelectValue>
                {watchedValues.status && (
                  <div className="flex items-center gap-2">
                    <div className={cn('h-2 w-2 rounded-full', statusColors[watchedValues.status].replace('text-', 'bg-').split(' ')[0])} />
                    <span>{watchedValues.status}</span>
                  </div>
                )}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {(['Backlog', 'In Progress', 'Review', 'Done'] as const).map((status) => (
                <SelectItem key={status} value={status}>
                  <div className="flex items-center gap-2">
                    <div className={cn('h-2 w-2 rounded-full', statusColors[status].replace('text-', 'bg-').split(' ')[0])} />
                    <span>{status}</span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* XP & Priority */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="space-y-2">
          <Label htmlFor="xp">XP Reward *</Label>
          <div className="relative">
            <Target className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="xp"
              type="number"
              min="10"
              max="1000"
              step="10"
              className={cn(
                'pl-10',
                form.formState.errors.xp && 'border-destructive'
              )}
              {...form.register('xp', { valueAsNumber: true })}
            />
          </div>
          {form.formState.errors.xp && (
            <p className="text-sm text-destructive">
              {form.formState.errors.xp.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="dueDate">Due Date *</Label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="dueDate"
              type="date"
              className={cn(
                'pl-10',
                form.formState.errors.dueDate && 'border-destructive'
              )}
              {...form.register('dueDate')}
            />
          </div>
          {form.formState.errors.dueDate && (
            <p className="text-sm text-destructive">
              {form.formState.errors.dueDate.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label>Priority</Label>
          <Select
            value={watchedValues.priority}
            onValueChange={(value) => form.setValue('priority', value as 'Low' | 'Medium' | 'High')}
          >
            <SelectTrigger>
              <SelectValue>
                {watchedValues.priority && (
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className={priorityColors[watchedValues.priority]}>
                      {watchedValues.priority}
                    </Badge>
                  </div>
                )}
              </SelectValue>
            </SelectTrigger>
            <SelectContent>
              {(['Low', 'Medium', 'High'] as const).map((priority) => (
                <SelectItem key={priority} value={priority}>
                  <Badge variant="outline" className={priorityColors[priority]}>
                    {priority}
                  </Badge>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <Separator />

      {/* Tags */}
      <div className="space-y-3">
        <Label>Tags</Label>
        
        {/* Current Tags */}
        {watchedValues.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {watchedValues.tags.map((tag) => (
              <Badge
                key={tag}
                variant="secondary"
                className="gap-1 pr-1"
              >
                <Hash className="h-3 w-3" />
                {tag}
                <button
                  type="button"
                  onClick={() => handleRemoveTag(tag)}
                  className="ml-1 rounded-full p-0.5 hover:bg-destructive hover:text-destructive-foreground"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}
          </div>
        )}

        {/* Add Tag */}
        {watchedValues.tags.length < 5 && (
          <div className="flex gap-2">
            <Input
              placeholder="Add a tag..."
              value={newTag}
              onChange={(e) => setNewTag(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  handleAddTag()
                }
              }}
              className="flex-1"
            />
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleAddTag}
              disabled={!newTag.trim() || watchedValues.tags.includes(newTag.trim())}
            >
              Add
            </Button>
          </div>
        )}
        
        {form.formState.errors.tags && (
          <p className="text-sm text-destructive">
            {form.formState.errors.tags.message}
          </p>
        )}
      </div>

      <Separator />

      {/* Actions */}
      <div className="flex gap-3 pt-4">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
        >
          Cancel
        </Button>
        <Button type="submit">
          Save Changes
        </Button>
      </div>
    </form>
  )
}