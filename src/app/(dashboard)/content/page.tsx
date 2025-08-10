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
import { motion, AnimatePresence } from 'framer-motion'
import { toast } from '@/hooks/use-toast'
import {
  Mail,
  Twitter,
  Linkedin,
  FileText,
  Sparkles,
  RotateCcw,
  Zap,
  Target,
  Copy,
  Check,
  Clock,
  Eye,
  Hash,
  ChevronRight,
  Lightbulb,
  TrendingUp,
  Users,
  Briefcase,
  Smile,
  AlertCircle,
} from 'lucide-react'
import { cn } from '@/lib/utils'

type ContentType = 'email' | 'twitter' | 'linkedin' | 'changelog'

interface BriefData {
  product: string
  audience: string
  tone: 'professional' | 'casual' | 'playful' | 'urgent'
  wordGoal: number
  keyPoints: string
}

interface ContentStats {
  wordCount: number
  charCount: number
  readingTime: number
  scannability: number
}

const toneOptions = [
  { value: 'professional', label: 'Professional', icon: Briefcase },
  { value: 'casual', label: 'Casual', icon: Smile },
  { value: 'playful', label: 'Playful', icon: Sparkles },
  { value: 'urgent', label: 'Urgent', icon: AlertCircle },
]

const suggestionChips = {
  email: [
    'More engaging subject',
    'Add CTA',
    'Personalize opening',
    'Shorten paragraphs',
  ],
  twitter: ['Add hashtags', 'Include @mentions', 'Add emoji', 'Create thread'],
  linkedin: [
    'Professional tone',
    'Add statistics',
    'Industry keywords',
    'Thought leadership',
  ],
  changelog: [
    'User benefits',
    'Technical details',
    'Before/after',
    'Migration guide',
  ],
}

// Mock generated content
const mockGeneratedContent = {
  email: `Subject: 🚀 Introducing Quest Mode: Turn Your Marketing Into An Adventure

Hi there,

We're thrilled to announce Quest Mode - a game-changing feature that transforms your marketing campaigns into engaging adventures your users will love.

**What's Quest Mode?**
Quest Mode gamifies your user journey by turning key actions into rewarding quests. Users earn XP, unlock achievements, and compete on leaderboards - all while engaging deeper with your product.

**Key Benefits:**
• 3x higher engagement rates
• 85% quest completion on average  
• Built-in viral mechanics
• Zero developer effort required

**Get Started in Minutes**
Simply choose a playbook, customize your quests, and watch engagement soar. Our AI helps craft compelling copy while you focus on strategy.

Ready to level up your marketing?

[Start Your First Quest →]

Best regards,
The Fun Marketing Team

P.S. Early adopters are seeing 250% increases in activation. Don't miss out!`,
  twitter: `🎮 Just launched Quest Mode!

Turn your marketing campaigns into epic adventures:
• Create engaging quests ⚔️
• Reward users with XP 🌟  
• Drive 3x more engagement 📈
• Zero code required 🚀

See how @acmecorp increased activation by 250% with gamified onboarding

Try it free → fun.marketing/quest-mode`,
  linkedin: `🚀 Exciting News: Introducing Quest Mode for Marketing Teams

I'm thrilled to share that we've just launched Quest Mode - a revolutionary approach to marketing engagement that's already driving incredible results for our early adopters.

The Challenge:
Traditional marketing campaigns struggle with engagement. Users ignore emails, skip tutorials, and abandon onboarding flows. Sound familiar?

Our Solution:
Quest Mode transforms these touchpoints into rewarding adventures. By applying game design principles to marketing, we're seeing:

📊 Key Metrics:
• 3x higher engagement rates
• 85% average quest completion
• 250% increase in user activation
• 45% improvement in retention

How It Works:
1. Choose from proven playbooks
2. Customize quests for your audience  
3. Deploy in minutes (no code required)
4. Watch engagement metrics soar

The psychology is simple: humans love progress, achievement, and friendly competition. Quest Mode taps into these motivations to create marketing experiences users actually enjoy.

Curious to learn more? I'd love to hear your thoughts on gamification in marketing. Have you experimented with similar approaches?

#Marketing #Gamification #UserEngagement #GrowthHacking #ProductLaunch`,
  changelog: `## 🎮 Quest Mode: Transform Your Marketing Into Adventures

**Released:** March 15, 2024  
**Version:** 2.0.0

### What's New

We're excited to introduce **Quest Mode** - our biggest feature release yet! Quest Mode brings the engagement power of gaming to your marketing campaigns.

### ✨ Key Features

**🎯 Quest Builder**
- Drag-and-drop quest creation
- 20+ pre-built quest templates
- Custom XP and reward configuration
- Multi-step quest journeys

**🏆 Leaderboards & Achievements**  
- Real-time leaderboards
- Custom achievement badges
- Team competitions
- Weekly/monthly seasons

**📊 Analytics Dashboard**
- Quest completion rates
- User engagement metrics
- A/B testing built-in
- ROI calculator

### 🔧 Improvements

- **Performance**: 3x faster quest loading
- **Mobile**: Fully responsive quest widgets
- **Accessibility**: WCAG AA compliant
- **API**: New endpoints for quest management

### 🐛 Bug Fixes

- Fixed quest progress not syncing across devices
- Resolved XP calculation errors in team mode
- Corrected timezone issues in daily quests
- Fixed notification delays for quest completion

### 💡 Coming Next

- Quest templates marketplace
- Advanced branching logic
- Integration with Zapier
- Custom quest animations

### 📚 Resources

- [Quest Mode Guide →](https://docs.fun.marketing/quest-mode)
- [Video Tutorial →](https://fun.marketing/quest-tutorial)
- [API Documentation →](https://api.fun.marketing/quests)

Questions? Reach out to support@fun.marketing or join our [Discord community](https://discord.gg/funmarketing).`,
}

function calculateStats(content: string): ContentStats {
  const words = content.trim().split(/\s+/).length
  const chars = content.length
  const readingTime = Math.ceil(words / 200) // 200 words per minute
  const sentences = content.split(/[.!?]+/).length - 1
  const avgWordsPerSentence = sentences > 0 ? words / sentences : 0
  const scannability = Math.min(
    100,
    Math.round(100 - (avgWordsPerSentence - 15) * 5)
  )

  return {
    wordCount: words,
    charCount: chars,
    readingTime,
    scannability: Math.max(0, scannability),
  }
}

export default function ContentPage() {
  const [activeTab, setActiveTab] = React.useState<ContentType>('email')
  const [brief, setBrief] = React.useState<BriefData>({
    product: '',
    audience: '',
    tone: 'professional',
    wordGoal: 150,
    keyPoints: '',
  })
  const [content, setContent] = React.useState('')
  const [isGenerating, setIsGenerating] = React.useState(false)
  const [hasCopied, setHasCopied] = React.useState(false)
  const [stats, setStats] = React.useState<ContentStats>({
    wordCount: 0,
    charCount: 0,
    readingTime: 0,
    scannability: 100,
  })

  React.useEffect(() => {
    setStats(calculateStats(content))
  }, [content])

  const handleGenerate = async () => {
    setIsGenerating(true)

    // Simulate AI generation
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const generatedContent = mockGeneratedContent[activeTab]
    setContent(generatedContent)
    setIsGenerating(false)

    toast({
      title: 'Content Generated! ✨',
      description: 'Your AI-powered copy is ready for review.',
    })
  }

  const handleRegenerate = () => {
    handleGenerate()
  }

  const handleTighten = () => {
    // Simulate tightening content
    const tightened = content
      .replace(/\s+/g, ' ')
      .replace(/\n{3,}/g, '\n\n')
      .trim()
    setContent(tightened)

    toast({
      title: 'Content Tightened',
      description: 'Removed extra spaces and condensed formatting.',
    })
  }

  const handleMakePunchy = () => {
    // Simulate making content punchier
    const punchy = content
      .replace(/We're /g, "We're ")
      .replace(/\. /g, '! ')
      .substring(0, Math.floor(content.length * 0.8))
    setContent(punchy + '! 🚀')

    toast({
      title: 'Punched Up! 💪',
      description: 'Made your content more dynamic and engaging.',
    })
  }

  const handleCopy = async () => {
    await navigator.clipboard.writeText(content)
    setHasCopied(true)

    toast({
      title: 'Copied to clipboard! 📋',
      description: 'Your content is ready to paste.',
    })

    setTimeout(() => setHasCopied(false), 2000)
  }

  const handleSuggestionClick = (suggestion: string) => {
    toast({
      title: 'Applying suggestion...',
      description: suggestion,
    })
  }

  return (
    <div className="space-y-6">
      <h1 className="mb-2 text-3xl font-bold">Content</h1>
      <SectionHeader
        title="Content Studio"
        description="Beautiful editor to generate and edit marketing copy with AI"
      />

      <div className="grid gap-6 lg:grid-cols-[400px_1fr]">
        {/* Brief Panel */}
        <Card className="h-fit">
          <CardHeader>
            <CardTitle className="text-lg">Content Brief</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="product">Product/Feature</Label>
              <Input
                id="product"
                placeholder="e.g., Quest Mode, Referral System"
                value={brief.product}
                onChange={(e) =>
                  setBrief({ ...brief, product: e.target.value })
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="audience">Target Audience</Label>
              <Input
                id="audience"
                placeholder="e.g., Marketing teams, developers"
                value={brief.audience}
                onChange={(e) =>
                  setBrief({ ...brief, audience: e.target.value })
                }
              />
            </div>

            <div className="space-y-2">
              <Label>Tone</Label>
              <RadioGroup
                value={brief.tone}
                onValueChange={(value: any) =>
                  setBrief({ ...brief, tone: value })
                }
              >
                <div className="grid grid-cols-2 gap-2">
                  {toneOptions.map((option) => (
                    <div
                      key={option.value}
                      className="flex items-center space-x-2"
                    >
                      <RadioGroupItem value={option.value} id={option.value} />
                      <Label
                        htmlFor={option.value}
                        className="flex cursor-pointer items-center gap-1.5"
                      >
                        <option.icon className="h-3.5 w-3.5" />
                        {option.label}
                      </Label>
                    </div>
                  ))}
                </div>
              </RadioGroup>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Word Goal</Label>
                <span className="text-sm text-muted-foreground">
                  {brief.wordGoal} words
                </span>
              </div>
              <Slider
                value={[brief.wordGoal]}
                onValueChange={([value]) =>
                  setBrief({ ...brief, wordGoal: value })
                }
                min={50}
                max={500}
                step={10}
                className="py-4"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="keyPoints">Key Points</Label>
              <Textarea
                id="keyPoints"
                placeholder="Main points to cover..."
                className="h-24 resize-none"
                value={brief.keyPoints}
                onChange={(e) =>
                  setBrief({ ...brief, keyPoints: e.target.value })
                }
              />
            </div>

            <Button
              onClick={handleGenerate}
              className="w-full"
              disabled={!brief.product || !brief.audience || isGenerating}
            >
              {isGenerating ? (
                <>
                  <Sparkles className="mr-2 h-4 w-4 animate-pulse" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Generate Content
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Editor Panel */}
        <Card className="flex flex-col">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <Tabs
                value={activeTab}
                onValueChange={(v) => setActiveTab(v as ContentType)}
              >
                <TabsList>
                  <TabsTrigger value="email" className="gap-1.5">
                    <Mail className="h-3.5 w-3.5" />
                    Email
                  </TabsTrigger>
                  <TabsTrigger value="twitter" className="gap-1.5">
                    <Twitter className="h-3.5 w-3.5" />X
                  </TabsTrigger>
                  <TabsTrigger value="linkedin" className="gap-1.5">
                    <Linkedin className="h-3.5 w-3.5" />
                    LinkedIn
                  </TabsTrigger>
                  <TabsTrigger value="changelog" className="gap-1.5">
                    <FileText className="h-3.5 w-3.5" />
                    Changelog
                  </TabsTrigger>
                </TabsList>
              </Tabs>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleRegenerate}
                  disabled={!content || isGenerating}
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span className="ml-1.5 hidden sm:inline">Regenerate</span>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleTighten}
                  disabled={!content}
                >
                  <Target className="h-3.5 w-3.5" />
                  <span className="ml-1.5 hidden sm:inline">Tighten</span>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleMakePunchy}
                  disabled={!content}
                >
                  <Zap className="h-3.5 w-3.5" />
                  <span className="ml-1.5 hidden sm:inline">More Punchy</span>
                </Button>
              </div>
            </div>
          </CardHeader>

          <CardContent className="flex flex-1 flex-col p-0">
            {/* Suggestion Chips */}
            <div className="px-6 pb-3">
              <ScrollArea className="w-full">
                <div className="flex gap-2">
                  {suggestionChips[activeTab].map((suggestion, index) => (
                    <motion.div
                      key={suggestion}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Badge
                        variant="secondary"
                        className="cursor-pointer transition-colors hover:bg-secondary/80"
                        onClick={() => handleSuggestionClick(suggestion)}
                      >
                        <Lightbulb className="mr-1 h-3 w-3" />
                        {suggestion}
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              </ScrollArea>
            </div>

            <Separator />

            {/* Editor */}
            <div className="flex-1 px-6 py-4">
              <AnimatePresence mode="wait">
                {isGenerating ? (
                  <motion.div
                    key="generating"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex h-full items-center justify-center"
                  >
                    <div className="space-y-4 text-center">
                      <div className="relative">
                        <div className="h-16 w-16 animate-pulse rounded-full border-4 border-primary/20" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Sparkles className="h-8 w-8 animate-pulse text-primary" />
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Crafting your content...
                      </p>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="editor"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="h-full"
                  >
                    <Textarea
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      placeholder={`Start writing your ${activeTab} content here...`}
                      className="h-full min-h-[400px] resize-none border-0 p-0 text-base focus-visible:ring-0"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Separator />

            {/* Status Bar */}
            <div className="bg-muted/50 px-6 py-3">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-4 text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Hash className="h-3.5 w-3.5" />
                    <span>{stats.wordCount} words</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <FileText className="h-3.5 w-3.5" />
                    <span>{stats.charCount} chars</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    <span>{stats.readingTime} min read</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Eye className="h-3.5 w-3.5" />
                    <span>{stats.scannability}% scannable</span>
                  </div>
                </div>

                <Button size="sm" onClick={handleCopy} disabled={!content}>
                  {hasCopied ? (
                    <>
                      <Check className="mr-1.5 h-3.5 w-3.5" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="mr-1.5 h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
