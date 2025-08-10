'use client'

import * as React from 'react'
import { SectionHeader } from '@/components/ui/section-header'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Slider } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { motion, AnimatePresence } from 'framer-motion'
import { toast } from '@/hooks/use-toast'
import { triggerWidgetConfetti } from '@/lib/confetti'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import {
  Palette,
  Layout,
  Gift,
  Settings,
  Monitor,
  Tablet,
  Smartphone,
  Code,
  Copy,
  Check,
  Sparkles,
  Target,
  Users,
  Trophy,
  Star,
  Zap,
  ChevronRight,
  Eye,
  EyeOff,
  RefreshCw,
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
  desktop: { width: '100%', height: '1200px', scale: 1, maxWidth: '900px' },
  tablet: { width: '768px', height: '1024px', scale: 0.6 },
  mobile: { width: '375px', height: '667px', scale: 0.6 },
}

// Memoized widget preview to prevent unnecessary re-renders
const WidgetPreview = React.memo(
  ({
    watchedValues,
    device,
  }: {
    watchedValues: WidgetFormData
    device: DeviceType
  }) => {
    return (
      <motion.div
        layout
        key={watchedValues.position}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className={cn(
          'absolute z-10',
          watchedValues.position === 'bottom-right' && 'bottom-4 right-4',
          watchedValues.position === 'bottom-left' && 'bottom-4 left-4',
          watchedValues.position === 'top-right' && 'right-4 top-4',
          watchedValues.position === 'top-left' && 'left-4 top-4',
          watchedValues.position === 'center' &&
            'left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2'
        )}
      >
        <div
          className={cn(
            'relative overflow-hidden shadow-xl',
            watchedValues.padding === 'compact' && 'p-4',
            watchedValues.padding === 'comfortable' && 'p-6',
            watchedValues.padding === 'spacious' && 'p-8'
          )}
          style={{
            borderRadius: `${watchedValues.cornerRadius}px`,
            background: watchedValues.gradient
              ? `linear-gradient(135deg, ${watchedValues.backgroundColor} 0%, ${watchedValues.accentColor}20 100%)`
              : watchedValues.backgroundColor,
            minWidth: device === 'mobile' ? '280px' : '320px',
            maxWidth: device === 'mobile' ? '320px' : '400px',
          }}
        >
          {/* Test Mode Badge */}
          {watchedValues.testMode && (
            <Badge className="absolute right-2 top-2 text-xs">TEST MODE</Badge>
          )}

          <div className="space-y-4">
            <div>
              <h3
                className="text-lg font-semibold"
                style={{ color: watchedValues.brandColor }}
              >
                {watchedValues.title}
              </h3>
              <p className="mt-1 text-sm opacity-80">
                {watchedValues.description}
              </p>
            </div>

            {watchedValues.type === 'challenge' ? (
              <div className="space-y-3">
                <div className="flex items-center gap-2 rounded-lg bg-black/5 p-3">
                  <Target
                    className="h-5 w-5"
                    style={{ color: watchedValues.brandColor }}
                  />
                  <span className="text-sm font-medium">
                    Complete 3 actions
                  </span>
                </div>
                <div className="flex items-center gap-2 rounded-lg bg-black/5 p-3">
                  <Trophy
                    className="h-5 w-5"
                    style={{ color: watchedValues.accentColor }}
                  />
                  <span className="text-sm font-medium">
                    {watchedValues.rewardDescription}
                  </span>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center gap-2 rounded-lg bg-black/5 p-3">
                  <Users
                    className="h-5 w-5"
                    style={{ color: watchedValues.brandColor }}
                  />
                  <span className="text-sm font-medium">Invite 3 friends</span>
                </div>
                <div className="flex items-center gap-2 rounded-lg bg-black/5 p-3">
                  <Gift
                    className="h-5 w-5"
                    style={{ color: watchedValues.accentColor }}
                  />
                  <span className="text-sm font-medium">
                    {watchedValues.rewardDescription}
                  </span>
                </div>
              </div>
            )}

            <Button
              className="w-full"
              style={{
                backgroundColor: watchedValues.brandColor,
                color: '#ffffff',
              }}
            >
              Get Started
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </motion.div>
    )
  }
)

WidgetPreview.displayName = 'WidgetPreview'

export default function WidgetsPage() {
  const [device, setDevice] = React.useState<DeviceType>('desktop')
  const [embedModalOpen, setEmbedModalOpen] = React.useState(false)
  const [copiedCode, setCopiedCode] = React.useState<'script' | 'react' | null>(
    null
  )

  const form = useForm<WidgetFormData>({
    resolver: zodResolver(widgetFormSchema),
    defaultValues,
    mode: 'onChange',
  })

  const watchedValues = form.watch()

  const handleCopyCode = async (type: 'script' | 'react') => {
    const code =
      type === 'script'
        ? generateScriptEmbed(watchedValues)
        : generateReactEmbed(watchedValues)

    await navigator.clipboard.writeText(code)
    setCopiedCode(type)

    toast({
      title: 'Code copied!',
      description: `${type === 'script' ? 'Script' : 'React'} embed code copied to clipboard.`,
    })

    setTimeout(() => setCopiedCode(null), 2000)
  }

  const generateScriptEmbed = (data: WidgetFormData) => {
    return `<!-- Fun Marketing Widget -->
<script>
  (function() {
    const config = ${JSON.stringify(
      {
        type: data.type,
        title: data.title,
        description: data.description,
        theme: {
          brandColor: data.brandColor,
          accentColor: data.accentColor,
          backgroundColor: data.backgroundColor,
          textColor: data.textColor,
          cornerRadius: data.cornerRadius + 'px',
          padding: data.padding,
        },
        reward: {
          type: data.rewardType,
          amount: data.rewardAmount,
          description: data.rewardDescription,
        },
        behavior: {
          position: data.position,
          trigger: data.trigger,
          triggerDelay: data.triggerDelay,
          showOnMobile: data.showOnMobile,
        },
        testMode: data.testMode,
      },
      null,
      2
    )};
    
    const script = document.createElement('script');
    script.src = 'https://cdn.fun.marketing/widget.js';
    script.async = true;
    script.dataset.config = JSON.stringify(config);
    document.head.appendChild(script);
  })();
</script>`
  }

  const generateReactEmbed = (data: WidgetFormData) => {
    return `import { FunWidget } from '@fun-marketing/react';

export function MyWidget() {
  return (
    <FunWidget
      type="${data.type}"
      title="${data.title}"
      description="${data.description}"
      theme={{
        brandColor: "${data.brandColor}",
        accentColor: "${data.accentColor}",
        backgroundColor: "${data.backgroundColor}",
        textColor: "${data.textColor}",
        cornerRadius: "${data.cornerRadius}px",
        padding: "${data.padding}"
      }}
      reward={{
        type: "${data.rewardType}",
        amount: ${data.rewardAmount},
        description: "${data.rewardDescription}"
      }}
      behavior={{
        position: "${data.position}",
        trigger: "${data.trigger}",
        triggerDelay: ${data.triggerDelay},
        showOnMobile: ${data.showOnMobile}
      }}
      testMode={${data.testMode}}
    />
  );
}`
  }

  const onSubmit = (data: WidgetFormData) => {
    triggerWidgetConfetti()
    toast({
      title: 'Widget published! 🚀',
      description: 'Your widget is now live and ready to embed.',
    })
    setEmbedModalOpen(true)
  }

  return (
    <div className="space-y-6">
      <h1 className="mb-2 text-3xl font-bold">Widgets</h1>
      <SectionHeader
        title="Widget Builder"
        description="WYSIWYG builder for Interactive Challenge & Referral Quest widgets"
        action={
          <Button onClick={() => setEmbedModalOpen(true)} variant="outline">
            <Code className="mr-2 h-4 w-4" />
            Get Embed Code
          </Button>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[400px_1fr]">
        {/* Config Form */}
        <Card className="h-fit">
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <ScrollArea className="h-[calc(100vh-200px)]">
              <div className="space-y-6 p-6">
                {/* General Section */}
                <div>
                  <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold">
                    <Layout className="h-4 w-4" />
                    General
                  </h3>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Widget Name</Label>
                      <Input
                        id="name"
                        placeholder="My Awesome Widget"
                        {...form.register('name')}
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
                        onValueChange={(value) =>
                          form.setValue('type', value as WidgetType)
                        }
                      >
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="challenge" id="challenge" />
                          <Label
                            htmlFor="challenge"
                            className="flex cursor-pointer items-center gap-2"
                          >
                            <Target className="h-4 w-4" />
                            Interactive Challenge
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="referral" id="referral" />
                          <Label
                            htmlFor="referral"
                            className="flex cursor-pointer items-center gap-2"
                          >
                            <Users className="h-4 w-4" />
                            Referral Quest
                          </Label>
                        </div>
                      </RadioGroup>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="title">Title</Label>
                      <Input
                        id="title"
                        placeholder="Complete the Challenge!"
                        {...form.register('title')}
                      />
                      {form.formState.errors.title && (
                        <p className="text-sm text-destructive">
                          {form.formState.errors.title.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="description">Description</Label>
                      <Textarea
                        id="description"
                        placeholder="Unlock exclusive rewards..."
                        className="h-20 resize-none"
                        {...form.register('description')}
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
                <div>
                  <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold">
                    <Palette className="h-4 w-4" />
                    Appearance
                  </h3>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="brandColor">Brand Color</Label>
                        <div className="flex gap-2">
                          <Input
                            id="brandColor"
                            type="color"
                            className="h-10 w-16 p-1"
                            {...form.register('brandColor')}
                          />
                          <Input
                            value={watchedValues.brandColor}
                            onChange={(e) =>
                              form.setValue('brandColor', e.target.value)
                            }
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
                            className="h-10 w-16 p-1"
                            {...form.register('accentColor')}
                          />
                          <Input
                            value={watchedValues.accentColor}
                            onChange={(e) =>
                              form.setValue('accentColor', e.target.value)
                            }
                            className="flex-1"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label>Corner Radius</Label>
                        <span className="text-sm text-muted-foreground">
                          {watchedValues.cornerRadius}px
                        </span>
                      </div>
                      <Slider
                        value={[watchedValues.cornerRadius]}
                        onValueChange={([value]) =>
                          form.setValue('cornerRadius', value)
                        }
                        min={0}
                        max={24}
                        step={1}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Density</Label>
                      <RadioGroup
                        value={watchedValues.padding}
                        onValueChange={(value) =>
                          form.setValue('padding', value as any)
                        }
                      >
                        <div className="grid grid-cols-3 gap-2">
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="compact" id="compact" />
                            <Label
                              htmlFor="compact"
                              className="cursor-pointer text-xs"
                            >
                              Compact
                            </Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem
                              value="comfortable"
                              id="comfortable"
                            />
                            <Label
                              htmlFor="comfortable"
                              className="cursor-pointer text-xs"
                            >
                              Comfortable
                            </Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="spacious" id="spacious" />
                            <Label
                              htmlFor="spacious"
                              className="cursor-pointer text-xs"
                            >
                              Spacious
                            </Label>
                          </div>
                        </div>
                      </RadioGroup>
                    </div>

                    <div className="flex items-center justify-between">
                      <Label htmlFor="gradient">Gradient Background</Label>
                      <Switch
                        id="gradient"
                        checked={watchedValues.gradient}
                        onCheckedChange={(checked) =>
                          form.setValue('gradient', checked)
                        }
                      />
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Rewards Section */}
                <div>
                  <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold">
                    <Gift className="h-4 w-4" />
                    Rewards
                  </h3>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>Reward Type</Label>
                      <Select
                        value={watchedValues.rewardType}
                        onValueChange={(value: any) =>
                          form.setValue('rewardType', value)
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="points">
                            <div className="flex items-center gap-2">
                              <Star className="h-4 w-4" />
                              Points/XP
                            </div>
                          </SelectItem>
                          <SelectItem value="discount">
                            <div className="flex items-center gap-2">
                              <Trophy className="h-4 w-4" />
                              Discount
                            </div>
                          </SelectItem>
                          <SelectItem value="custom">
                            <div className="flex items-center gap-2">
                              <Zap className="h-4 w-4" />
                              Custom Reward
                            </div>
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="rewardAmount">Reward Amount</Label>
                      <Input
                        id="rewardAmount"
                        type="number"
                        min={0}
                        {...form.register('rewardAmount', {
                          valueAsNumber: true,
                        })}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="rewardDescription">
                        Reward Description
                      </Label>
                      <Input
                        id="rewardDescription"
                        placeholder="Earn 100 XP points"
                        {...form.register('rewardDescription')}
                      />
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Behavior Section */}
                <div>
                  <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold">
                    <Settings className="h-4 w-4" />
                    Behavior
                  </h3>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>Position</Label>
                      <Select
                        value={watchedValues.position}
                        onValueChange={(value: any) =>
                          form.setValue('position', value)
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="bottom-right">
                            Bottom Right
                          </SelectItem>
                          <SelectItem value="bottom-left">
                            Bottom Left
                          </SelectItem>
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
                        onValueChange={(value: any) =>
                          form.setValue('trigger', value)
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="immediate">Immediate</SelectItem>
                          <SelectItem value="delay">After Delay</SelectItem>
                          <SelectItem value="scroll">On Scroll</SelectItem>
                          <SelectItem value="exit-intent">
                            Exit Intent
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {watchedValues.trigger === 'delay' && (
                      <div className="space-y-2">
                        <Label htmlFor="triggerDelay">Delay (seconds)</Label>
                        <Input
                          id="triggerDelay"
                          type="number"
                          min={0}
                          max={60}
                          {...form.register('triggerDelay', {
                            valueAsNumber: true,
                          })}
                        />
                      </div>
                    )}

                    <div className="flex items-center justify-between">
                      <Label htmlFor="showOnMobile">Show on Mobile</Label>
                      <Switch
                        id="showOnMobile"
                        checked={watchedValues.showOnMobile}
                        onCheckedChange={(checked) =>
                          form.setValue('showOnMobile', checked)
                        }
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <Label
                        htmlFor="testMode"
                        className="flex items-center gap-2"
                      >
                        Test Mode
                        <Badge variant="secondary" className="text-xs">
                          Shows test badge
                        </Badge>
                      </Label>
                      <Switch
                        id="testMode"
                        checked={watchedValues.testMode}
                        onCheckedChange={(checked) =>
                          form.setValue('testMode', checked)
                        }
                      />
                    </div>
                  </div>
                </div>

                <Button type="submit" className="w-full">
                  Save Widget
                </Button>
              </div>
            </ScrollArea>
          </form>
        </Card>

        {/* Live Preview */}
        <Card className="flex flex-col">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Live Preview</CardTitle>
              <div className="flex items-center gap-2">
                <Tabs
                  value={device}
                  onValueChange={(v) => setDevice(v as DeviceType)}
                >
                  <TabsList>
                    <TabsTrigger value="desktop" className="gap-1.5">
                      <Monitor className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Desktop</span>
                    </TabsTrigger>
                    <TabsTrigger value="tablet" className="gap-1.5">
                      <Tablet className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Tablet</span>
                    </TabsTrigger>
                    <TabsTrigger value="mobile" className="gap-1.5">
                      <Smartphone className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Mobile</span>
                    </TabsTrigger>
                  </TabsList>
                </Tabs>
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
                  'border-8 border-gray-800'
                )}
              >
                {/* Website Content Mock */}
                <div className="absolute inset-0 bg-gradient-to-b from-gray-50 to-white p-6">
                  <div className="space-y-4">
                    <div className="h-12 animate-pulse rounded bg-gray-200" />
                    <div className="grid grid-cols-3 gap-4">
                      <div className="h-32 animate-pulse rounded bg-gray-200" />
                      <div className="h-32 animate-pulse rounded bg-gray-200" />
                      <div className="h-32 animate-pulse rounded bg-gray-200" />
                    </div>
                    <div className="space-y-2">
                      <div className="h-4 animate-pulse rounded bg-gray-200" />
                      <div className="h-4 w-3/4 animate-pulse rounded bg-gray-200" />
                      <div className="h-4 w-1/2 animate-pulse rounded bg-gray-200" />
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

      {/* Embed Modal */}
      <Dialog open={embedModalOpen} onOpenChange={setEmbedModalOpen}>
        <DialogContent className="max-h-[90vh] max-w-4xl overflow-hidden">
          <DialogHeader>
            <DialogTitle>Embed Your Widget</DialogTitle>
            <DialogDescription>
              Choose your preferred method to add this widget to your website.
            </DialogDescription>
          </DialogHeader>

          <ScrollArea className="max-h-[70vh] pr-4">
            <Tabs defaultValue="script" className="mt-4">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="script">Script Tag</TabsTrigger>
                <TabsTrigger value="react">React Component</TabsTrigger>
              </TabsList>

              <TabsContent value="script" className="mt-4 space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label>Script Embed Code</Label>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleCopyCode('script')}
                    >
                      {copiedCode === 'script' ? (
                        <>
                          <Check className="mr-2 h-3.5 w-3.5" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="mr-2 h-3.5 w-3.5" />
                          Copy
                        </>
                      )}
                    </Button>
                  </div>
                  <div className="relative w-full">
                    <pre className="w-full overflow-x-auto whitespace-pre-wrap break-all rounded-lg bg-muted p-4 text-xs leading-relaxed">
                      <code className="block w-full">
                        {generateScriptEmbed(watchedValues)}
                      </code>
                    </pre>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Add this script to your HTML head or before the closing body
                    tag.
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="react" className="mt-4 space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label>React Component</Label>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleCopyCode('react')}
                    >
                      {copiedCode === 'react' ? (
                        <>
                          <Check className="mr-2 h-3.5 w-3.5" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="mr-2 h-3.5 w-3.5" />
                          Copy
                        </>
                      )}
                    </Button>
                  </div>
                  <div className="relative w-full">
                    <pre className="w-full overflow-x-auto whitespace-pre-wrap break-all rounded-lg bg-muted p-4 text-xs leading-relaxed">
                      <code className="block w-full">
                        {generateReactEmbed(watchedValues)}
                      </code>
                    </pre>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Install the package with:{' '}
                    <code className="rounded bg-muted px-1 py-0.5 text-xs">
                      npm install @fun-marketing/react
                    </code>
                  </p>
                </div>
              </TabsContent>
            </Tabs>
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </div>
  )
}
