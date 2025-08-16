'use client'

import * as React from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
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
import { Switch } from '@/components/ui/switch'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ScrollArea } from '@/components/ui/scroll-area'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { toast } from '@/hooks/use-toast'
import { useEnterpriseStore } from '@/lib/enterprise-store'
import type { Campaign as EnterpriseCampaign } from '@/lib/store-types'
import {
  ArrowLeft,
  Calendar,
  Target,
  Palette,
  Sparkles,
  CheckCircle,
  AlertCircle,
  BookOpen,
  Zap,
  Users,
  Trophy,
  Clock,
  Wand2,
  Plus,
  ChevronRight,
  Star,
  FileText,
  Puzzle,
  Eye,
} from 'lucide-react'
import { cn } from '@/lib/utils'

// Enhanced campaign form schema with playbook integration
const campaignFormSchema = z.object({
  name: z.string().min(1, 'Campaign name is required').max(100, 'Name too long'),
  type: z.enum(['Launch', 'Feature', 'Referral', 'Content']),
  description: z
    .string()
    .min(10, 'Description must be at least 10 characters')
    .max(500, 'Description too long'),
  startDate: z.string().min(1, 'Start date is required'),
  endDate: z.string().min(1, 'End date is required'),
  color: z.string().min(1, 'Please select a color'),
  createQuestsFromPlaybook: z.boolean().default(true),
  includeContentBlocks: z.boolean().default(true),
  includeWidgetSuggestions: z.boolean().default(true),
})

type CampaignFormData = z.infer<typeof campaignFormSchema>

// Default values
const defaultValues: CampaignFormData = {
  name: '',
  type: 'Launch',
  description: '',
  startDate: '',
  endDate: '',
  color: '#3b82f6',
  createQuestsFromPlaybook: true,
  includeContentBlocks: true,
  includeWidgetSuggestions: true,
}

// Campaign type configurations
const campaignTypes = [
  {
    value: 'Launch',
    label: 'Product Launch',
    description: 'Launch new products or major features',
    icon: Sparkles,
    color: 'bg-blue-500',
  },
  {
    value: 'Feature',
    label: 'Feature Adoption',
    description: 'Drive adoption of specific features',
    icon: Target,
    color: 'bg-green-500',
  },
  {
    value: 'Referral',
    label: 'Referral Campaign',
    description: 'Grow through user referrals',
    icon: CheckCircle,
    color: 'bg-purple-500',
  },
  {
    value: 'Content',
    label: 'Content Marketing',
    description: 'Engage through content creation',
    icon: AlertCircle,
    color: 'bg-orange-500',
  },
] as const

// Color options
const colorOptions = [
  { name: 'Blue', value: '#3b82f6', class: 'bg-blue-500' },
  { name: 'Green', value: '#10b981', class: 'bg-green-500' },
  { name: 'Purple', value: '#8b5cf6', class: 'bg-purple-500' },
  { name: 'Orange', value: '#f59e0b', class: 'bg-orange-500' },
  { name: 'Red', value: '#ef4444', class: 'bg-red-500' },
  { name: 'Pink', value: '#ec4899', class: 'bg-pink-500' },
  { name: 'Indigo', value: '#6366f1', class: 'bg-indigo-500' },
  { name: 'Teal', value: '#14b8a6', class: 'bg-teal-500' },
]

// Playbook quest templates - enhanced mock data
const playbookQuestTemplates = {
  '1': [ // Product Launch Blitz
    {
      title: 'Early Access Challenge',
      description: 'Drive signups before launch with exclusive early access',
      xp: 500,
      status: 'TODO' as const,
      priority: 'High' as const,
      estimatedHours: 8,
      category: 'Pre-Launch',
    },
    {
      title: 'Launch Day Marathon',
      description: '24-hour engagement sprint with live updates',
      xp: 1000,
      status: 'TODO' as const,
      priority: 'High' as const,
      estimatedHours: 24,
      category: 'Launch',
    },
    {
      title: 'Feature Hunt Quest',
      description: 'Gamified feature discovery with progressive rewards',
      xp: 750,
      status: 'TODO' as const,
      priority: 'Medium' as const,
      estimatedHours: 12,
      category: 'Engagement',
    },
    {
      title: 'Social Amplifier',
      description: 'Viral sharing mechanics with referral bonuses',
      xp: 600,
      status: 'TODO' as const,
      priority: 'Medium' as const,
      estimatedHours: 6,
      category: 'Growth',
    },
    {
      title: 'Feedback Champion',
      description: 'Collect user feedback and testimonials',
      xp: 400,
      status: 'TODO' as const,
      priority: 'Low' as const,
      estimatedHours: 4,
      category: 'Post-Launch',
    },
  ],
  '2': [ // Community Activation Sprint
    {
      title: 'Welcome Wagon',
      description: 'Onboard new community members with guided tour',
      xp: 300,
      status: 'TODO' as const,
      priority: 'High' as const,
      estimatedHours: 4,
      category: 'Onboarding',
    },
    {
      title: 'Daily Streak Challenge',
      description: 'Encourage daily engagement with streak rewards',
      xp: 200,
      status: 'TODO' as const,
      priority: 'High' as const,
      estimatedHours: 2,
      category: 'Retention',
    },
    {
      title: 'Community Builder',
      description: 'Create connections between members',
      xp: 500,
      status: 'TODO' as const,
      priority: 'Medium' as const,
      estimatedHours: 8,
      category: 'Engagement',
    },
    {
      title: 'Content Creator',
      description: 'Encourage user-generated content creation',
      xp: 600,
      status: 'TODO' as const,
      priority: 'Medium' as const,
      estimatedHours: 6,
      category: 'Content',
    },
  ],
  '3': [ // Referral Rocket
    {
      title: 'First Referral Milestone',
      description: 'Get users to make their first successful referral',
      xp: 800,
      status: 'TODO' as const,
      priority: 'High' as const,
      estimatedHours: 6,
      category: 'Acquisition',
    },
    {
      title: 'Referral Streak Master',
      description: 'Maintain referral streaks with bonus multipliers',
      xp: 1200,
      status: 'TODO' as const,
      priority: 'High' as const,
      estimatedHours: 12,
      category: 'Growth',
    },
    {
      title: 'Ambassador Program',
      description: 'Elevate top referrers to ambassador status',
      xp: 1500,
      status: 'TODO' as const,
      priority: 'Medium' as const,
      estimatedHours: 16,
      category: 'Loyalty',
    },
  ],
}

// Content block suggestions
const contentBlockSuggestions = {
  '1': [
    'Launch announcement email sequence',
    'Social media countdown posts',
    'Press release template',
    'Community update messaging',
    'Feature highlight carousel',
    'Beta tester testimonials',
    'Launch day timeline',
    'Success metrics dashboard',
  ],
  '2': [
    'Welcome message templates',
    'Community guidelines post',
    'Daily challenge announcements',
    'Member spotlight features',
    'Engagement celebration posts',
    'Community event invitations',
  ],
  '3': [
    'Referral invitation templates',
    'Success story showcases',
    'Reward tier explanations',
    'Ambassador program details',
    'Leaderboard announcements',
    'Milestone celebration posts',
  ],
}

// Widget suggestions
const widgetSuggestions = {
  '1': [
    { name: 'Countdown Timer', description: 'Build anticipation with launch countdown' },
    { name: 'Early Access Form', description: 'Capture early user signups' },
    { name: 'Social Share Cards', description: 'Enable easy social sharing' },
    { name: 'Progress Tracker', description: 'Show launch milestone progress' },
    { name: 'Feature Carousel', description: 'Highlight key product features' },
  ],
  '2': [
    { name: 'Welcome Widget', description: 'Greet new community members' },
    { name: 'Activity Feed', description: 'Show recent community activity' },
    { name: 'Streak Counter', description: 'Display user engagement streaks' },
    { name: 'Member Directory', description: 'Help members connect' },
  ],
  '3': [
    { name: 'Referral Link Generator', description: 'Create personalized referral links' },
    { name: 'Leaderboard Widget', description: 'Show top referrers' },
    { name: 'Reward Calculator', description: 'Show potential referral rewards' },
    { name: 'Progress Tracker', description: 'Track referral milestones' },
  ],
}

export default function NewCampaignPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const playbookId = searchParams.get('playbook')
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const { playbooks, createCampaign, createQuest } = useEnterpriseStore()

  // Find the selected playbook if coming from playbooks page
  const selectedPlaybook = React.useMemo(() => {
    if (!playbookId) return null
    return playbooks.find((p) => p.id === playbookId) || null
  }, [playbookId, playbooks])

  // Get playbook-specific templates and suggestions
  const questTemplates = React.useMemo(() => {
    if (!playbookId || !playbookQuestTemplates[playbookId as keyof typeof playbookQuestTemplates]) {
      return []
    }
    return playbookQuestTemplates[playbookId as keyof typeof playbookQuestTemplates]
  }, [playbookId])

  const contentBlocks = React.useMemo(() => {
    if (!playbookId || !contentBlockSuggestions[playbookId as keyof typeof contentBlockSuggestions]) {
      return []
    }
    return contentBlockSuggestions[playbookId as keyof typeof contentBlockSuggestions]
  }, [playbookId])

  const widgets = React.useMemo(() => {
    if (!playbookId || !widgetSuggestions[playbookId as keyof typeof widgetSuggestions]) {
      return []
    }
    return widgetSuggestions[playbookId as keyof typeof widgetSuggestions]
  }, [playbookId])

  const form = useForm<CampaignFormData>({
    resolver: zodResolver(campaignFormSchema),
    defaultValues: {
      ...defaultValues,
      // Pre-fill from playbook if available
      name: selectedPlaybook ? `${selectedPlaybook.name} Campaign` : '',
      type: selectedPlaybook?.category as CampaignFormData['type'] || 'Launch',
      description: selectedPlaybook?.description || '',
      // Set default dates (start today, end in 30 days)
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    },
    mode: 'onChange',
  })

  const watchedValues = form.watch()

  const onSubmit = async (data: CampaignFormData) => {
    setIsSubmitting(true)

    try {
      // Validate dates
      const startDate = new Date(data.startDate)
      const endDate = new Date(data.endDate)
      
      if (endDate <= startDate) {
        form.setError('endDate', {
          type: 'manual',
          message: 'End date must be after start date',
        })
        setIsSubmitting(false)
        return
      }

      // Create campaign in enterprise store and use returned id
      const created: EnterpriseCampaign = createCampaign({
        name: data.name,
        type: data.type,
        status: 'Active',
        description: data.description,
        startDate: data.startDate,
        endDate: data.endDate,
        color: data.color,
        createdBy: 'system',
      })
      const campaignId = created.id

      // Create quests from playbook templates if enabled
      if (data.createQuestsFromPlaybook && questTemplates.length > 0) {
        questTemplates.forEach((template) => {
          const mappedStatus = 'Backlog' as const
          const dueDate = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000)
            .toISOString()
          createQuest({
            campaignId,
            title: template.title,
            description: template.description,
            xp: template.xp,
            status: mappedStatus,
            priority: template.priority,
            assigneeId: '',
            dueDate,
            tags: [template.category],
          })
        })
      }

      toast({
        title: 'Campaign created! 🎉',
        description: `${data.name} has been created successfully${data.createQuestsFromPlaybook && questTemplates.length > 0 ? ` with ${questTemplates.length} quests` : ''}.`,
      })

      // Navigate back to campaigns and preselect the newly created one
      router.push(`/campaigns?campaign=${encodeURIComponent(campaignId)}`)
    } catch (error) {
      console.error('Failed to create campaign:', error)
      toast({
        title: 'Error',
        description: 'Failed to create campaign. Please try again.',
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
          title={selectedPlaybook ? `Create Campaign from ${selectedPlaybook.name}` : 'Create New Campaign'}
          description={selectedPlaybook ? 'Using the selected playbook template with pre-configured quests and content' : 'Set up a new quest-based marketing campaign'}
        />
      </div>

      {/* Enhanced Playbook Info */}
      {selectedPlaybook && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="p-6">
              <div className="grid gap-6 md:grid-cols-[1fr_2fr]">
                <div className="flex items-start gap-3">
                  <div className="text-3xl">{selectedPlaybook.cover}</div>
                  <div>
                    <h3 className="font-semibold text-lg">{selectedPlaybook.name}</h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      {selectedPlaybook.description}
                    </p>
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge variant="secondary">{selectedPlaybook.difficulty}</Badge>
                      <Badge variant="outline">
                        <Clock className="h-3 w-3 mr-1" />
                        {selectedPlaybook.estimatedTime}
                      </Badge>
                      <Badge variant="outline">
                        <Target className="h-3 w-3 mr-1" />
                        {selectedPlaybook.category}
                      </Badge>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="p-3 bg-background rounded-lg border">
                    <div className="text-2xl font-bold text-primary">{questTemplates.length}</div>
                    <div className="text-xs text-muted-foreground">Quest Templates</div>
                  </div>
                  <div className="p-3 bg-background rounded-lg border">
                    <div className="text-2xl font-bold text-primary">{contentBlocks.length}</div>
                    <div className="text-xs text-muted-foreground">Content Blocks</div>
                  </div>
                  <div className="p-3 bg-background rounded-lg border">
                    <div className="text-2xl font-bold text-primary">{widgets.length}</div>
                    <div className="text-xs text-muted-foreground">Widget Options</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Form */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5" />
                Campaign Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                {/* Campaign Name */}
                <div className="space-y-2">
                  <Label htmlFor="name">Campaign Name *</Label>
                  <Input
                    id="name"
                    placeholder="Enter campaign name..."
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

                {/* Campaign Type */}
                <div className="space-y-2">
                  <Label>Campaign Type *</Label>
                  <Select
                    value={watchedValues.type}
                    onValueChange={(value) =>
                      form.setValue('type', value as CampaignFormData['type'])
                    }
                  >
                    <SelectTrigger
                      className={cn(
                        form.formState.errors.type && 'border-destructive'
                      )}
                    >
                      <SelectValue placeholder="Select campaign type" />
                    </SelectTrigger>
                    <SelectContent>
                      {campaignTypes.map((type) => (
                        <SelectItem key={type.value} value={type.value}>
                          <div className="flex items-center gap-2">
                            <div className={cn('h-2 w-2 rounded-full', type.color)} />
                            <div>
                              <div className="font-medium">{type.label}</div>
                              <div className="text-xs text-muted-foreground">
                                {type.description}
                              </div>
                            </div>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {form.formState.errors.type && (
                    <p className="text-sm text-destructive">
                      {form.formState.errors.type.message}
                    </p>
                  )}
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe your campaign goals and strategy..."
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

                {/* Date Range */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="startDate">Start Date *</Label>
                    <Input
                      id="startDate"
                      type="date"
                      {...form.register('startDate')}
                      className={cn(
                        form.formState.errors.startDate && 'border-destructive'
                      )}
                    />
                    {form.formState.errors.startDate && (
                      <p className="text-sm text-destructive">
                        {form.formState.errors.startDate.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="endDate">End Date *</Label>
                    <Input
                      id="endDate"
                      type="date"
                      {...form.register('endDate')}
                      className={cn(
                        form.formState.errors.endDate && 'border-destructive'
                      )}
                    />
                    {form.formState.errors.endDate && (
                      <p className="text-sm text-destructive">
                        {form.formState.errors.endDate.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Color Selection */}
                <div className="space-y-2">
                  <Label>Campaign Color</Label>
                  <div className="flex items-center gap-2 flex-wrap">
                    {colorOptions.map((color) => (
                      <button
                        key={color.value}
                        type="button"
                        onClick={() => form.setValue('color', color.value)}
                        className={cn(
                          'h-8 w-8 rounded-full border-2 transition-all',
                          color.class,
                          watchedValues.color === color.value
                            ? 'border-foreground scale-110'
                            : 'border-muted-foreground/20 hover:scale-105'
                        )}
                        title={color.name}
                      />
                    ))}
                  </div>
                </div>

                {/* Playbook Integration Options */}
                {selectedPlaybook && (
                  <div className="space-y-4">
                    <Separator />
                    <div>
                      <h4 className="font-medium mb-3 flex items-center gap-2">
                        <Wand2 className="h-4 w-4" />
                        Playbook Integration Options
                      </h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label className="text-sm font-medium">Create Quests from Template</Label>
                            <p className="text-xs text-muted-foreground">
                              Auto-create {questTemplates.length} pre-configured quests
                            </p>
                          </div>
                          <Switch
                            checked={watchedValues.createQuestsFromPlaybook}
                            onCheckedChange={(checked) =>
                              form.setValue('createQuestsFromPlaybook', checked)
                            }
                          />
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label className="text-sm font-medium">Include Content Suggestions</Label>
                            <p className="text-xs text-muted-foreground">
                              Add {contentBlocks.length} content block templates
                            </p>
                          </div>
                          <Switch
                            checked={watchedValues.includeContentBlocks}
                            onCheckedChange={(checked) =>
                              form.setValue('includeContentBlocks', checked)
                            }
                          />
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label className="text-sm font-medium">Widget Recommendations</Label>
                            <p className="text-xs text-muted-foreground">
                              Show {widgets.length} recommended widgets
                            </p>
                          </div>
                          <Switch
                            checked={watchedValues.includeWidgetSuggestions}
                            onCheckedChange={(checked) =>
                              form.setValue('includeWidgetSuggestions', checked)
                            }
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Submit Button */}
                <div className="pt-4">
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="h-4 w-4 animate-spin rounded-full border-2 border-background border-t-transparent" />
                        Creating Campaign...
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4" />
                        Create Campaign
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Preview Panel */}
        <div className="space-y-6">
          {/* Campaign Preview */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Eye className="h-4 w-4" />
                Campaign Preview
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 rounded-lg border bg-muted/50">
                <div className="flex items-center gap-2 mb-2">
                  <div
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: watchedValues.color }}
                  />
                  <h4 className="font-medium truncate">
                    {watchedValues.name || 'Campaign Name'}
                  </h4>
                </div>
                <p className="text-sm text-muted-foreground mb-3">
                  {watchedValues.description || 'Campaign description will appear here...'}
                </p>
                <div className="flex items-center gap-2 text-xs">
                  <Badge variant="outline">{watchedValues.type}</Badge>
                  {watchedValues.startDate && watchedValues.endDate && (
                    <Badge variant="secondary">
                      <Calendar className="h-3 w-3 mr-1" />
                      {Math.ceil(
                        (new Date(watchedValues.endDate).getTime() -
                          new Date(watchedValues.startDate).getTime()) /
                          (1000 * 60 * 60 * 24)
                      )}{' '}
                      days
                    </Badge>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Playbook Content Preview */}
          {selectedPlaybook && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <BookOpen className="h-4 w-4" />
                                                What You&apos;ll Get
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="quests" className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="quests" className="text-xs">Quests</TabsTrigger>
                    <TabsTrigger value="content" className="text-xs">Content</TabsTrigger>
                    <TabsTrigger value="widgets" className="text-xs">Widgets</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="quests" className="space-y-2 mt-4">
                    <ScrollArea className="h-48">
                      {questTemplates.map((quest, index) => (
                        <div key={index} className="p-2 rounded border mb-2">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0 flex-1">
                              <h5 className="font-medium text-sm truncate">{quest.title}</h5>
                              <p className="text-xs text-muted-foreground line-clamp-2">
                                {quest.description}
                              </p>
                              <div className="flex items-center gap-1 mt-1">
                                <Badge variant="outline" className="text-xs">
                                  <Trophy className="h-2 w-2 mr-1" />
                                  {quest.xp} XP
                                </Badge>
                                <Badge variant="secondary" className="text-xs">
                                  {quest.category}
                                </Badge>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </ScrollArea>
                  </TabsContent>
                  
                  <TabsContent value="content" className="space-y-2 mt-4">
                    <ScrollArea className="h-48">
                      {contentBlocks.map((block, index) => (
                        <div key={index} className="flex items-center gap-2 p-2 rounded border mb-1">
                          <FileText className="h-3 w-3 text-muted-foreground flex-shrink-0" />
                          <span className="text-sm">{block}</span>
                        </div>
                      ))}
                    </ScrollArea>
                  </TabsContent>
                  
                  <TabsContent value="widgets" className="space-y-2 mt-4">
                    <ScrollArea className="h-48">
                      {widgets.map((widget, index) => (
                        <div key={index} className="p-2 rounded border mb-2">
                          <div className="flex items-start gap-2">
                            <Puzzle className="h-3 w-3 text-muted-foreground flex-shrink-0 mt-0.5" />
                            <div>
                              <h5 className="font-medium text-sm">{widget.name}</h5>
                              <p className="text-xs text-muted-foreground">{widget.description}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </ScrollArea>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </motion.div>
  )
}