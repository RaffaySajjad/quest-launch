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
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { toast } from '@/hooks/use-toast'
import { useDemoStore } from '@/lib/store'
import {
  ArrowLeft,
  Calendar,
  Target,
  Palette,
  Sparkles,
  CheckCircle,
  AlertCircle,
} from 'lucide-react'
import { cn } from '@/lib/utils'

// Campaign form schema
const campaignFormSchema = z.object({
  name: z.string().min(1, 'Campaign name is required').max(100, 'Name too long'),
  type: z.enum(['Launch', 'Feature', 'Referral', 'Content'], {
    required_error: 'Please select a campaign type',
  }),
  description: z
    .string()
    .min(10, 'Description must be at least 10 characters')
    .max(500, 'Description too long'),
  startDate: z.string().min(1, 'Start date is required'),
  endDate: z.string().min(1, 'End date is required'),
  color: z.string().min(1, 'Please select a color'),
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

export default function NewCampaignPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const playbookId = searchParams.get('playbook')
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const { playbooks, addCampaign } = useDemoStore()

  // Find the selected playbook if coming from playbooks page
  const selectedPlaybook = React.useMemo(() => {
    if (!playbookId) return null
    return playbooks.find((p) => p.id === playbookId) || null
  }, [playbookId, playbooks])

  const form = useForm<CampaignFormData>({
    resolver: zodResolver(campaignFormSchema),
    defaultValues: {
      ...defaultValues,
      // Pre-fill from playbook if available
      name: selectedPlaybook ? `${selectedPlaybook.name} Campaign` : '',
      type: selectedPlaybook?.category as CampaignFormData['type'] || 'Launch',
      description: selectedPlaybook?.description || '',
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
        return
      }

      // Create campaign
      const newCampaign = {
        id: `campaign-${Date.now()}`,
        name: data.name,
        type: data.type,
        status: 'Active' as const,
        description: data.description,
        startDate: data.startDate,
        endDate: data.endDate,
        color: data.color,
        createdAt: new Date().toISOString(),
      }

      addCampaign(newCampaign)

      toast({
        title: 'Campaign created! 🎉',
        description: `${data.name} has been created successfully.`,
      })

      // Navigate back to campaigns
      router.push('/campaigns')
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
          description={selectedPlaybook ? 'Using the selected playbook template' : 'Set up a new quest-based marketing campaign'}
        />
      </div>

      {/* Playbook Info */}
      {selectedPlaybook && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="text-2xl">{selectedPlaybook.cover}</div>
                <div>
                  <h3 className="font-semibold">{selectedPlaybook.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {selectedPlaybook.description}
                  </p>
                  <div className="mt-2 flex items-center gap-2">
                    <Badge variant="secondary">{selectedPlaybook.difficulty}</Badge>
                    <Badge variant="outline">{selectedPlaybook.estimatedTime}</Badge>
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
              <CardTitle>Campaign Details</CardTitle>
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
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="startDate"
                        type="date"
                        {...form.register('startDate')}
                        className={cn(
                          'pl-10',
                          form.formState.errors.startDate && 'border-destructive'
                        )}
                      />
                    </div>
                    {form.formState.errors.startDate && (
                      <p className="text-sm text-destructive">
                        {form.formState.errors.startDate.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="endDate">End Date *</Label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="endDate"
                        type="date"
                        {...form.register('endDate')}
                        className={cn(
                          'pl-10',
                          form.formState.errors.endDate && 'border-destructive'
                        )}
                      />
                    </div>
                    {form.formState.errors.endDate && (
                      <p className="text-sm text-destructive">
                        {form.formState.errors.endDate.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Color Selection */}
                <div className="space-y-2">
                  <Label>Campaign Color *</Label>
                  <div className="flex flex-wrap gap-2">
                    {colorOptions.map((color) => (
                      <button
                        key={color.value}
                        type="button"
                        onClick={() => form.setValue('color', color.value)}
                        className={cn(
                          'flex h-10 w-10 items-center justify-center rounded-lg border-2 transition-all',
                          watchedValues.color === color.value
                            ? 'border-primary ring-2 ring-primary/20'
                            : 'border-transparent hover:border-border'
                        )}
                      >
                        <div
                          className={cn('h-6 w-6 rounded-full', color.class)}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Form Actions */}
                <div className="flex gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => router.back()}
                    disabled={isSubmitting}
                  >
                    Cancel
                  </Button>
                  <Button type="submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Creating...' : 'Create Campaign'}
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
                <Palette className="h-4 w-4" />
                Preview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Campaign Card Preview */}
                <div
                  className="rounded-lg border p-4"
                  style={{
                    borderLeftColor: watchedValues.color,
                    borderLeftWidth: '4px',
                  }}
                >
                  <div className="flex items-center gap-2">
                    <div
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: watchedValues.color }}
                    />
                    <h3 className="font-semibold">
                      {watchedValues.name || 'Campaign Name'}
                    </h3>
                  </div>
                  <Badge variant="secondary" className="mt-2">
                    {watchedValues.type}
                  </Badge>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {watchedValues.description || 'Campaign description...'}
                  </p>
                  {watchedValues.startDate && watchedValues.endDate && (
                    <div className="mt-3 text-xs text-muted-foreground">
                      {new Date(watchedValues.startDate).toLocaleDateString()} -{' '}
                      {new Date(watchedValues.endDate).toLocaleDateString()}
                    </div>
                  )}
                </div>

                {/* Stats Preview */}
                <div className="space-y-2">
                  <h4 className="text-sm font-medium">Campaign Stats</h4>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="rounded bg-muted p-2">
                      <div className="font-medium">0</div>
                      <div className="text-muted-foreground">Quests</div>
                    </div>
                    <div className="rounded bg-muted p-2">
                      <div className="font-medium">0</div>
                      <div className="text-muted-foreground">Members</div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Next Steps */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Next Steps</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-muted-foreground" />
                <span>Create campaign</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-4 w-4 rounded-full border-2 border-muted-foreground" />
                <span className="text-muted-foreground">Add team members</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-4 w-4 rounded-full border-2 border-muted-foreground" />
                <span className="text-muted-foreground">Create quests</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-4 w-4 rounded-full border-2 border-muted-foreground" />
                <span className="text-muted-foreground">Launch campaign</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </motion.div>
  )
}