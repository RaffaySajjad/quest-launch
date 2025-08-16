'use client'

import * as React from 'react'
import { useRouter } from 'next/navigation'
import { SectionHeader } from '@/components/ui/section-header'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Slider } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { toast } from '@/hooks/use-toast'
import { triggerWidgetConfetti } from '@/lib/confetti'
import { useEnterpriseStore } from '@/lib/enterprise-store'
import {
  ArrowLeft,
  Palette,
  Layout,
  Gift,
  Settings,
  Monitor,
  Tablet,
  Smartphone,
  Save,
} from 'lucide-react'
import { cn } from '@/lib/utils'

// Widget types
type WidgetType = 'challenge' | 'referral'
type DeviceType = 'desktop' | 'tablet' | 'mobile'

// Form schema using Zod
const widgetFormSchema = z.object({
  // General
  name: z.string().min(1, 'Widget name is required'),
  type: z.enum(['challenge', 'referral']),
  title: z.string().min(1, 'Title is required'),
  description: z.string().min(1, 'Description is required'),

  // Appearance
  brandColor: z.string(),
  accentColor: z.string(),
  backgroundColor: z.string(),
  textColor: z.string(),
  cornerRadius: z.number().min(0).max(24),
  padding: z.enum(['compact', 'comfortable', 'spacious']),
  gradient: z.boolean(),

  // Rewards
  rewardType: z.enum(['points', 'discount', 'custom']),
  rewardAmount: z.number().min(0),
  rewardDescription: z.string(),

  // Behavior
  position: z.enum([
    'bottom-right',
    'bottom-left',
    'top-right',
    'top-left',
    'center',
  ]),
  trigger: z.enum(['immediate', 'delay', 'scroll', 'exit-intent']),
  triggerDelay: z.number().min(0).max(60),
  showOnMobile: z.boolean(),
  testMode: z.boolean(),
})

type WidgetFormData = z.infer<typeof widgetFormSchema>

// Default form values
const defaultValues: WidgetFormData = {
  name: '',
  type: 'challenge',
  title: 'Complete the Challenge!',
  description: 'Unlock exclusive rewards by completing this quick challenge.',
  brandColor: '#3b82f6',
  accentColor: '#8b5cf6',
  backgroundColor: '#ffffff',
  textColor: '#111827',
  cornerRadius: 12,
  padding: 'comfortable',
  gradient: true,
  rewardType: 'points',
  rewardAmount: 100,
  rewardDescription: 'Earn 100 XP points',
  position: 'bottom-right',
  trigger: 'delay',
  triggerDelay: 5,
  showOnMobile: true,
  testMode: true,
}

// Device frames
const deviceFrames = {
  desktop: { width: '100%', height: '600px', scale: 1, maxWidth: '800px' },
  tablet: { width: '768px', height: '500px', scale: 0.7 },
  mobile: { width: '375px', height: '400px', scale: 0.8 },
}

// Widget Preview Component
const WidgetPreview = ({ watchedValues, device }: { watchedValues: WidgetFormData; device: DeviceType }) => {
  const getPositionClasses = (position: string) => {
    switch (position) {
      case 'bottom-right':
        return 'bottom-4 right-4'
      case 'bottom-left':
        return 'bottom-4 left-4'
      case 'top-right':
        return 'top-4 right-4'
      case 'top-left':
        return 'top-4 left-4'
      case 'center':
        return 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'
      default:
        return 'bottom-4 right-4'
    }
  }

  const getPaddingClasses = (padding: string) => {
    switch (padding) {
      case 'compact':
        return 'p-3'
      case 'comfortable':
        return 'p-4'
      case 'spacious':
        return 'p-6'
      default:
        return 'p-4'
    }
  }

  return (
    <div
      className={cn(
        'absolute z-10 max-w-sm rounded-lg shadow-lg',
        getPositionClasses(watchedValues.position),
        getPaddingClasses(watchedValues.padding)
      )}
      style={{
        backgroundColor: watchedValues.backgroundColor,
        color: watchedValues.textColor,
        borderRadius: `${watchedValues.cornerRadius}px`,
        background: watchedValues.gradient
          ? `linear-gradient(135deg, ${watchedValues.brandColor} 0%, ${watchedValues.accentColor} 100%)`
          : watchedValues.backgroundColor,
      }}
    >
      <div className="space-y-3">
        <div>
          <h3 className="font-semibold text-sm">{watchedValues.title}</h3>
          <p className="text-xs opacity-90">{watchedValues.description}</p>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium">
            {watchedValues.rewardDescription}
          </span>
          <Button
            size="sm"
            className="h-6 px-2 text-xs"
            style={{ backgroundColor: watchedValues.accentColor }}
          >
            {watchedValues.type === 'challenge' ? 'Start' : 'Refer'}
          </Button>
        </div>
      </div>
    </div>
  )
}

export default function NewWidgetPage() {
  const router = useRouter()
  const { createWidget } = useEnterpriseStore()
  const [device, setDevice] = React.useState<DeviceType>('desktop')
  const [isSubmitting, setIsSubmitting] = React.useState(false)

  const form = useForm<WidgetFormData>({
    resolver: zodResolver(widgetFormSchema),
    defaultValues,
    mode: 'onChange',
  })

  const watchedValues = form.watch()

  const onSubmit = async (data: WidgetFormData) => {
    setIsSubmitting(true)
    
    try {
      // Create widget object for store
      const newWidget = {
        name: data.name,
        type: data.type === 'challenge' ? 'Interactive Challenge' as const : 'Referral Quest' as const,
        status: 'Draft' as const,
        theme: {
          primaryColor: data.brandColor,
          cornerRadius: data.cornerRadius,
          density: data.padding,
        },
        settings: {
          title: data.title,
          description: data.description,
          brandColor: data.brandColor,
          accentColor: data.accentColor,
          backgroundColor: data.backgroundColor,
          textColor: data.textColor,
          gradient: data.gradient,
          rewardType: data.rewardType,
          rewardAmount: data.rewardAmount,
          rewardDescription: data.rewardDescription,
          position: data.position,
          trigger: data.trigger,
          triggerDelay: data.triggerDelay,
          showOnMobile: data.showOnMobile,
          testMode: data.testMode,
        },
      }

      createWidget(newWidget as any)

      triggerWidgetConfetti()
      toast({
        title: 'Widget created! 🚀',
        description: `${data.name} has been created successfully.`,
      })

      // Navigate back to widgets page
      router.push('/widgets')
    } catch (error) {
      console.error('Failed to create widget:', error)
      toast({
        title: 'Error',
        description: 'Failed to create widget. Please try again.',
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
          title="Create New Widget"
          description="Build an interactive challenge or referral widget for your website"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-[400px_1fr]">
        {/* Config Form */}
        <Card className="h-fit">
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <ScrollArea className="h-[calc(100vh-200px)]">
              <CardHeader>
                <CardTitle>Widget Configuration</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* General Section */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Layout className="h-4 w-4" />
                    <Label className="text-sm font-medium">General</Label>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="space-y-2">
                      <Label htmlFor="name">Widget Name *</Label>
                      <Input
                        id="name"
                        placeholder="Enter widget name..."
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
                      <Label>Widget Type</Label>
                      <RadioGroup
                        value={watchedValues.type}
                        onValueChange={(value) => form.setValue('type', value as WidgetType)}
                      >
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="challenge" id="challenge" />
                          <Label htmlFor="challenge">Interactive Challenge</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="referral" id="referral" />
                          <Label htmlFor="referral">Referral Quest</Label>
                        </div>
                      </RadioGroup>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="title">Title *</Label>
                      <Input
                        id="title"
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
                </div>

                <Separator />

                {/* Appearance Section */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Palette className="h-4 w-4" />
                    <Label className="text-sm font-medium">Appearance</Label>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-2">
                      <Label htmlFor="brandColor">Brand Color</Label>
                      <div className="flex gap-2">
                        <Input
                          id="brandColor"
                          type="color"
                          {...form.register('brandColor')}
                          className="w-12 h-8 p-1 border rounded"
                        />
                        <Input
                          value={watchedValues.brandColor}
                          onChange={(e) => form.setValue('brandColor', e.target.value)}
                          className="flex-1"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="accentColor">Accent Color</Label>
                      <div className="flex gap-2">
                        <Input
                          id="accentColor"
                          type="color"
                          {...form.register('accentColor')}
                          className="w-12 h-8 p-1 border rounded"
                        />
                        <Input
                          value={watchedValues.accentColor}
                          onChange={(e) => form.setValue('accentColor', e.target.value)}
                          className="flex-1"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Corner Radius: {watchedValues.cornerRadius}px</Label>
                    <Slider
                      value={[watchedValues.cornerRadius]}
                      onValueChange={([value]) => form.setValue('cornerRadius', value)}
                      max={24}
                      step={1}
                      className="w-full"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Padding</Label>
                    <Select
                      value={watchedValues.padding}
                      onValueChange={(value) => form.setValue('padding', value as any)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="compact">Compact</SelectItem>
                        <SelectItem value="comfortable">Comfortable</SelectItem>
                        <SelectItem value="spacious">Spacious</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Switch
                      id="gradient"
                      checked={watchedValues.gradient}
                      onCheckedChange={(checked) => form.setValue('gradient', checked)}
                    />
                    <Label htmlFor="gradient">Enable gradient background</Label>
                  </div>
                </div>

                <Separator />

                {/* Rewards Section */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Gift className="h-4 w-4" />
                    <Label className="text-sm font-medium">Rewards</Label>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="space-y-2">
                      <Label>Reward Type</Label>
                      <Select
                        value={watchedValues.rewardType}
                        onValueChange={(value) => form.setValue('rewardType', value as any)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="points">Points/XP</SelectItem>
                          <SelectItem value="discount">Discount</SelectItem>
                          <SelectItem value="custom">Custom Reward</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="rewardAmount">Reward Amount</Label>
                      <Input
                        id="rewardAmount"
                        type="number"
                        {...form.register('rewardAmount', { valueAsNumber: true })}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="rewardDescription">Reward Description</Label>
                      <Input
                        id="rewardDescription"
                        {...form.register('rewardDescription')}
                      />
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Behavior Section */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Settings className="h-4 w-4" />
                    <Label className="text-sm font-medium">Behavior</Label>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="space-y-2">
                      <Label>Position</Label>
                      <Select
                        value={watchedValues.position}
                        onValueChange={(value) => form.setValue('position', value as any)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="bottom-right">Bottom Right</SelectItem>
                          <SelectItem value="bottom-left">Bottom Left</SelectItem>
                          <SelectItem value="top-right">Top Right</SelectItem>
                          <SelectItem value="top-left">Top Left</SelectItem>
                          <SelectItem value="center">Center</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Trigger</Label>
                      <Select
                        value={watchedValues.trigger}
                        onValueChange={(value) => form.setValue('trigger', value as any)}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="immediate">Immediate</SelectItem>
                          <SelectItem value="delay">Delay</SelectItem>
                          <SelectItem value="scroll">On Scroll</SelectItem>
                          <SelectItem value="exit-intent">Exit Intent</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {watchedValues.trigger === 'delay' && (
                      <div className="space-y-2">
                        <Label>Delay: {watchedValues.triggerDelay}s</Label>
                        <Slider
                          value={[watchedValues.triggerDelay]}
                          onValueChange={([value]) => form.setValue('triggerDelay', value)}
                          max={60}
                          step={1}
                          className="w-full"
                        />
                      </div>
                    )}

                    <div className="flex items-center space-x-2">
                      <Switch
                        id="showOnMobile"
                        checked={watchedValues.showOnMobile}
                        onCheckedChange={(checked) => form.setValue('showOnMobile', checked)}
                      />
                      <Label htmlFor="showOnMobile">Show on mobile devices</Label>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Switch
                        id="testMode"
                        checked={watchedValues.testMode}
                        onCheckedChange={(checked) => form.setValue('testMode', checked)}
                      />
                      <Label htmlFor="testMode">Test mode (for development)</Label>
                    </div>
                  </div>
                </div>
              </CardContent>
            </ScrollArea>

            <div className="border-t p-4">
              <div className="flex gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => router.back()}
                  disabled={isSubmitting}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={isSubmitting} className="flex-1">
                  <Save className="mr-2 h-4 w-4" />
                  {isSubmitting ? 'Creating...' : 'Create Widget'}
                </Button>
              </div>
            </div>
          </form>
        </Card>

        {/* Preview */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Live Preview</CardTitle>
              <div className="flex items-center gap-2">
                <Button
                  variant={device === 'desktop' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setDevice('desktop')}
                >
                  <Monitor className="h-4 w-4" />
                </Button>
                <Button
                  variant={device === 'tablet' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setDevice('tablet')}
                >
                  <Tablet className="h-4 w-4" />
                </Button>
                <Button
                  variant={device === 'mobile' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setDevice('mobile')}
                >
                  <Smartphone className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>

          <CardContent className="flex flex-1 items-center justify-center overflow-hidden bg-muted/30 p-6">
            {/* Device Frame */}
            <div className="relative w-full max-w-full">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                style={{
                  width:
                    device === 'desktop' ? '100%' : deviceFrames[device].width,
                  height: deviceFrames[device].height,
                  transform:
                    device !== 'desktop'
                      ? `scale(${deviceFrames[device].scale})`
                      : undefined,
                  maxWidth:
                    device === 'desktop'
                      ? deviceFrames[device].maxWidth
                      : undefined,
                }}
                className={cn(
                  'relative mx-auto overflow-hidden rounded-lg bg-white shadow-2xl',
                  'border-4 border-gray-300'
                )}
              >
                {/* Website Content Mock */}
                <div className="absolute inset-0 bg-gradient-to-b from-gray-50 to-white p-4">
                  <div className="space-y-3">
                    <div className="h-8 animate-pulse rounded bg-gray-200" />
                    <div className="grid grid-cols-3 gap-3">
                      <div className="h-20 animate-pulse rounded bg-gray-200" />
                      <div className="h-20 animate-pulse rounded bg-gray-200" />
                      <div className="h-20 animate-pulse rounded bg-gray-200" />
                    </div>
                    <div className="space-y-2">
                      <div className="h-3 animate-pulse rounded bg-gray-200" />
                      <div className="h-3 w-3/4 animate-pulse rounded bg-gray-200" />
                      <div className="h-3 w-1/2 animate-pulse rounded bg-gray-200" />
                    </div>
                  </div>
                </div>

                {/* Widget Preview */}
                <WidgetPreview watchedValues={watchedValues} device={device} />
              </motion.div>
            </div>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  )
}