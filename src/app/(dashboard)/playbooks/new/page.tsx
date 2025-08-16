'use client'

import * as React from 'react'
import { useRouter } from 'next/navigation'
import { SectionHeader } from '@/components/ui/section-header'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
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
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { toast } from '@/hooks/use-toast'
import { useEnterpriseStore } from '@/lib/enterprise-store'
import type { Playbook } from '@/lib/store-types'
import {
  ArrowLeft,
  BookOpen,
  Target,
  Users,
  Clock,
  Palette,
  Save,
  Sparkles,
  FileText,
  Puzzle,
} from 'lucide-react'
import { cn } from '@/lib/utils'

// Playbook form schema
const playbookFormSchema = z.object({
  name: z.string().min(1, 'Playbook name is required').max(100, 'Name too long'),
  description: z
    .string()
    .min(10, 'Description must be at least 10 characters')
    .max(500, 'Description too long'),
  category: z.enum(['Launch', 'Feature', 'Referral', 'Content Marketing'], {
    required_error: 'Please select a category',
  }),
  difficulty: z.enum(['Beginner', 'Intermediate', 'Advanced'], {
    required_error: 'Please select a difficulty level',
  }),
  estimatedTime: z.string().min(1, 'Estimated time is required'),
  cover: z.string().min(1, 'Please select an emoji cover'),
  questTemplates: z.number().min(1, 'Must have at least 1 quest template').max(50, 'Maximum 50 quest templates'),
  contentBlocks: z.number().min(0, 'Cannot be negative').max(30, 'Maximum 30 content blocks'),
  widgets: z.number().min(0, 'Cannot be negative').max(10, 'Maximum 10 widgets'),
})

type PlaybookFormData = z.infer<typeof playbookFormSchema>

// Default values
const defaultValues: PlaybookFormData = {
  name: '',
  description: '',
  category: 'Launch',
  difficulty: 'Beginner',
  estimatedTime: '2-3 weeks',
  cover: '📚',
  questTemplates: 5,
  contentBlocks: 3,
  widgets: 2,
}

// Category configurations
const categoryConfigs = {
  Launch: {
    icon: Sparkles,
    color: 'bg-blue-500',
    description: 'Product launches and major releases',
  },
  Feature: {
    icon: Target,
    color: 'bg-green-500',
    description: 'Feature adoption and rollouts',
  },
  Referral: {
    icon: Users,
    color: 'bg-purple-500',
    description: 'User growth and referral programs',
  },
  'Content Marketing': {
    icon: FileText,
    color: 'bg-orange-500',
    description: 'Content creation and distribution',
  },
}

// Difficulty configurations
const difficultyConfigs = {
  Beginner: {
    color: 'bg-green-100 text-green-800',
    description: 'Easy to implement, minimal setup required',
  },
  Intermediate: {
    color: 'bg-yellow-100 text-yellow-800',
    description: 'Moderate complexity, some experience needed',
  },
  Advanced: {
    color: 'bg-red-100 text-red-800',
    description: 'Complex implementation, expert knowledge required',
  },
}

// Emoji options for covers
const emojiOptions = [
  '📚', '🚀', '⚡', '🎯', '🏆', '💎', '🔥', '⭐', '🎨', '🛠️',
  '📈', '💡', '🎪', '🎭', '🎨', '🎵', '🎬', '📝', '📊', '🔧',
  '🌟', '🎉', '🎊', '🎈', '🎁', '🏅', '🥇', '🏆', '👑', '💯'
]

// Time estimate options
const timeEstimates = [
  '1-2 weeks',
  '2-3 weeks', 
  '3-4 weeks',
  '1-2 months',
  '2-3 months',
  '3-6 months',
]

export default function NewPlaybookPage() {
  const router = useRouter()
  const { createPlaybook } = useEnterpriseStore()
  const [isSubmitting, setIsSubmitting] = React.useState(false)

  const form = useForm<PlaybookFormData>({
    resolver: zodResolver(playbookFormSchema),
    defaultValues,
    mode: 'onChange',
  })

  const watchedValues = form.watch()
  const selectedCategory = categoryConfigs[watchedValues.category]
  const selectedDifficulty = difficultyConfigs[watchedValues.difficulty]

  const onSubmit = async (data: PlaybookFormData) => {
    setIsSubmitting(true)

    try {
      const newPlaybook: Omit<Playbook, 'id'> = {
        name: data.name,
        description: data.description,
        category: data.category,
        difficulty: data.difficulty,
        estimatedTime: data.estimatedTime,
        cover: data.cover,
        questTemplates: data.questTemplates,
        contentBlocks: data.contentBlocks,
        widgets: data.widgets,
      }

      addPlaybook(newPlaybook)

      toast({
        title: 'Playbook created! 📚',
        description: `${data.name} has been added to your playbooks library.`,
      })

      // Navigate back to playbooks
      router.push('/playbooks')
    } catch (error) {
      console.error('Failed to create playbook:', error)
      toast({
        title: 'Error',
        description: 'Failed to create playbook. Please try again.',
        variant: 'destructive',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => router.back()}
          className="gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
        <SectionHeader
          title="Create New Playbook"
          description="Design a reusable template for marketing campaigns"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Form */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Playbook Details</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                {/* Basic Information */}
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Playbook Name *</Label>
                    <Input
                      id="name"
                      placeholder="Enter playbook name..."
                      {...form.register('name')}
                      className={cn(
                        form.formState.errors.name && 'border-destructive'
                      )}
                    />
                    {form.formState.errors.name && (
                      <p className="text-sm text-destructive">
                        {form.formState.errors.name.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Description *</Label>
                    <Textarea
                      id="description"
                      placeholder="Describe what this playbook helps accomplish..."
                      rows={4}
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

                {/* Category & Difficulty */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label>Category *</Label>
                    <Select
                      value={watchedValues.category}
                      onValueChange={(value) =>
                        form.setValue('category', value as PlaybookFormData['category'])
                      }
                    >
                      <SelectTrigger
                        className={cn(
                          form.formState.errors.category && 'border-destructive'
                        )}
                      >
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.entries(categoryConfigs).map(([key, config]) => (
                          <SelectItem key={key} value={key}>
                            <div className="flex items-center gap-2">
                              <div className={cn('h-2 w-2 rounded-full', config.color)} />
                              <div>
                                <div className="font-medium">{key}</div>
                                <div className="text-xs text-muted-foreground">
                                  {config.description}
                                </div>
                              </div>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {form.formState.errors.category && (
                      <p className="text-sm text-destructive">
                        {form.formState.errors.category.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label>Difficulty Level *</Label>
                    <Select
                      value={watchedValues.difficulty}
                      onValueChange={(value) =>
                        form.setValue('difficulty', value as PlaybookFormData['difficulty'])
                      }
                    >
                      <SelectTrigger
                        className={cn(
                          form.formState.errors.difficulty && 'border-destructive'
                        )}
                      >
                        <SelectValue placeholder="Select difficulty" />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.entries(difficultyConfigs).map(([key, config]) => (
                          <SelectItem key={key} value={key}>
                            <div className="flex items-center gap-2">
                              <Badge variant="outline" className={config.color}>
                                {key}
                              </Badge>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {form.formState.errors.difficulty && (
                      <p className="text-sm text-destructive">
                        {form.formState.errors.difficulty.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Time Estimate & Cover */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label>Estimated Time *</Label>
                    <Select
                      value={watchedValues.estimatedTime}
                      onValueChange={(value) => form.setValue('estimatedTime', value)}
                    >
                      <SelectTrigger
                        className={cn(
                          form.formState.errors.estimatedTime && 'border-destructive'
                        )}
                      >
                        <SelectValue placeholder="Select time estimate" />
                      </SelectTrigger>
                      <SelectContent>
                        {timeEstimates.map((time) => (
                          <SelectItem key={time} value={time}>
                            <div className="flex items-center gap-2">
                              <Clock className="h-3 w-3" />
                              {time}
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {form.formState.errors.estimatedTime && (
                      <p className="text-sm text-destructive">
                        {form.formState.errors.estimatedTime.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label>Cover Emoji *</Label>
                    <div className="grid grid-cols-10 gap-1 p-2 border rounded-md">
                      {emojiOptions.map((emoji) => (
                        <button
                          key={emoji}
                          type="button"
                          onClick={() => form.setValue('cover', emoji)}
                          className={cn(
                            'flex h-8 w-8 items-center justify-center rounded text-lg hover:bg-muted transition-colors',
                            watchedValues.cover === emoji && 'bg-primary text-primary-foreground'
                          )}
                        >
                          {emoji}
                        </button>
                      ))}
                    </div>
                    {form.formState.errors.cover && (
                      <p className="text-sm text-destructive">
                        {form.formState.errors.cover.message}
                      </p>
                    )}
                  </div>
                </div>

                <Separator />

                {/* Content Specifications */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Palette className="h-4 w-4" />
                    <Label className="text-sm font-medium">Content Specifications</Label>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-3">
                    <div className="space-y-2">
                      <Label htmlFor="questTemplates">Quest Templates *</Label>
                      <div className="relative">
                        <Target className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                          id="questTemplates"
                          type="number"
                          min="1"
                          max="50"
                          className={cn(
                            'pl-10',
                            form.formState.errors.questTemplates && 'border-destructive'
                          )}
                          {...form.register('questTemplates', { valueAsNumber: true })}
                        />
                      </div>
                      {form.formState.errors.questTemplates && (
                        <p className="text-sm text-destructive">
                          {form.formState.errors.questTemplates.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="contentBlocks">Content Blocks</Label>
                      <div className="relative">
                        <FileText className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                          id="contentBlocks"
                          type="number"
                          min="0"
                          max="30"
                          className={cn(
                            'pl-10',
                            form.formState.errors.contentBlocks && 'border-destructive'
                          )}
                          {...form.register('contentBlocks', { valueAsNumber: true })}
                        />
                      </div>
                      {form.formState.errors.contentBlocks && (
                        <p className="text-sm text-destructive">
                          {form.formState.errors.contentBlocks.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="widgets">Widgets</Label>
                      <div className="relative">
                        <Puzzle className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                          id="widgets"
                          type="number"
                          min="0"
                          max="10"
                          className={cn(
                            'pl-10',
                            form.formState.errors.widgets && 'border-destructive'
                          )}
                          {...form.register('widgets', { valueAsNumber: true })}
                        />
                      </div>
                      {form.formState.errors.widgets && (
                        <p className="text-sm text-destructive">
                          {form.formState.errors.widgets.message}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Form Actions */}
                <div className="flex gap-3 pt-4">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => router.back()}
                    disabled={isSubmitting}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" disabled={isSubmitting}>
                    <Save className="mr-2 h-4 w-4" />
                    {isSubmitting ? 'Creating...' : 'Create Playbook'}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Preview */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-4 w-4" />
                Preview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Playbook Card Preview */}
                <div className="rounded-lg border p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-start gap-3">
                    <div className="text-3xl">{watchedValues.cover}</div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold truncate">
                        {watchedValues.name || 'Playbook Name'}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {watchedValues.description || 'Playbook description...'}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1">
                        <Badge variant="outline" className={selectedCategory.color}>
                          {watchedValues.category}
                        </Badge>
                        <Badge variant="outline" className={selectedDifficulty.color}>
                          {watchedValues.difficulty}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 text-xs text-muted-foreground">
                    {watchedValues.estimatedTime}
                  </div>
                </div>

                {/* Content Summary */}
                <div className="space-y-2">
                  <h4 className="text-sm font-medium">What's Included</h4>
                  <div className="space-y-1 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Target className="h-3 w-3" />
                      <span>{watchedValues.questTemplates} quest templates</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FileText className="h-3 w-3" />
                      <span>{watchedValues.contentBlocks} content blocks</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Puzzle className="h-3 w-3" />
                      <span>{watchedValues.widgets} widgets</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Usage Info */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">How it Works</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="h-1 w-1 rounded-full bg-muted-foreground" />
                <span>Users can select this playbook when creating campaigns</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-1 w-1 rounded-full bg-muted-foreground" />
                <span>Campaign forms will be pre-filled with template data</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-1 w-1 rounded-full bg-muted-foreground" />
                <span>Quest templates provide structured task guidance</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </motion.div>
  )
}