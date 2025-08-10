'use client'

import * as React from 'react'
import { SectionHeader } from '@/components/ui/section-header'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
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
  Lightbulb,
  Briefcase,
  Smile,
  AlertCircle,
  Save,
  History,
  Wand2,
  Brain,
  BarChart3,
  MessageSquare,
  BookOpen,
  Plus,
  Filter,
} from 'lucide-react'
import { cn } from '@/lib/utils'

type ContentType = 'email' | 'twitter' | 'linkedin' | 'changelog'

interface BriefData {
  product: string
  audience: string
  tone: 'professional' | 'casual' | 'playful' | 'urgent'
  wordGoal: number
  keyPoints: string
  industry: string
  objective: string
  includeStats: boolean
  includeEmojis: boolean
}

interface ContentStats {
  wordCount: number
  charCount: number
  readingTime: number
  scannability: number
  sentiment: 'positive' | 'neutral' | 'negative'
  engagement: number
}

interface ContentTemplate {
  id: string
  name: string
  description: string
  category: string
  type: ContentType
  brief: Partial<BriefData>
  content: string
  tags: string[]
}

interface SavedContent {
  id: string
  title: string
  type: ContentType
  content: string
  brief: BriefData
  createdAt: string
  stats: ContentStats
}

const toneOptions = [
  {
    value: 'professional',
    label: 'Professional',
    icon: Briefcase,
    color: 'bg-blue-100 text-blue-800',
  },
  {
    value: 'casual',
    label: 'Casual',
    icon: Smile,
    color: 'bg-green-100 text-green-800',
  },
  {
    value: 'playful',
    label: 'Playful',
    icon: Sparkles,
    color: 'bg-purple-100 text-purple-800',
  },
  {
    value: 'urgent',
    label: 'Urgent',
    icon: AlertCircle,
    color: 'bg-red-100 text-red-800',
  },
]

const industryOptions = [
  'SaaS/Technology',
  'E-commerce',
  'Healthcare',
  'Finance',
  'Education',
  'Marketing',
  'Real Estate',
  'Other',
]

const objectiveOptions = [
  'Product Launch',
  'Feature Announcement',
  'User Onboarding',
  'Lead Generation',
  'Brand Awareness',
  'User Retention',
  'Event Promotion',
  'Thought Leadership',
]

const contentTemplates: ContentTemplate[] = [
  {
    id: 'product-launch-email',
    name: 'Product Launch Email',
    description: 'Announce a new product with compelling benefits',
    category: 'Product',
    type: 'email',
    brief: {
      tone: 'professional',
      wordGoal: 200,
      objective: 'Product Launch',
      includeStats: true,
    },
    content: `Subject: 🚀 Introducing [Product Name]: [Key Benefit]

Hi [Name],

We're thrilled to announce [Product Name] - a game-changing solution that [primary value proposition].

**What makes it special?**
• [Benefit 1 with metric]
• [Benefit 2 with metric]  
• [Benefit 3 with metric]

**Early Results:**
Our beta users are already seeing [impressive stat] improvement in [key metric].

Ready to [desired action]?

[CTA Button]

Best regards,
[Your Name]

P.S. [Urgency or bonus offer]`,
    tags: ['product', 'launch', 'announcement'],
  },
  {
    id: 'social-proof-linkedin',
    name: 'Social Proof Post',
    description: 'Share customer success story for credibility',
    category: 'Social Proof',
    type: 'linkedin',
    brief: {
      tone: 'professional',
      wordGoal: 300,
      objective: 'Brand Awareness',
      includeStats: true,
    },
    content: `🎉 Customer Success Story Alert!

Just received this incredible feedback from [Customer Name] at [Company]:

"[Compelling customer quote about results]"

The numbers speak for themselves:
📈 [Metric 1]: [Improvement]
⚡ [Metric 2]: [Improvement]
🎯 [Metric 3]: [Improvement]

What I love most about this story is [personal insight about the customer's journey].

This reminds me why we built [Product] in the first place - to [mission statement].

Curious about similar results for your team? Let's connect!

#CustomerSuccess #[Industry] #[RelevantHashtag]`,
    tags: ['social-proof', 'customer-success', 'linkedin'],
  },
  {
    id: 'feature-twitter-thread',
    name: 'Feature Announcement Thread',
    description: 'Multi-tweet thread announcing new feature',
    category: 'Feature',
    type: 'twitter',
    brief: {
      tone: 'casual',
      wordGoal: 150,
      objective: 'Feature Announcement',
      includeEmojis: true,
    },
    content: `🧵 THREAD: Just dropped a game-changing feature! 

1/5 Meet [Feature Name] - the [description] that [main benefit] 🚀

2/5 The problem: [Pain point your audience faces] 😤

3/5 Our solution: [How feature solves it] ✨
• [Specific benefit 1]
• [Specific benefit 2] 
• [Specific benefit 3]

4/5 Early results are 🔥:
📊 [Metric] improved by [%]
⚡ [Another metric] 
🎯 [Third metric]

5/5 Ready to try it? [CTA with link] 

What feature should we build next? 👇`,
    tags: ['feature', 'twitter', 'thread'],
  },
]

const suggestionChips = {
  email: [
    { text: 'Add personalization', action: 'personalize' },
    { text: 'Stronger subject line', action: 'subject' },
    { text: 'Clear CTA', action: 'cta' },
    { text: 'Social proof', action: 'social-proof' },
    { text: 'Urgency', action: 'urgency' },
    { text: 'Benefits over features', action: 'benefits' },
  ],
  twitter: [
    { text: 'Add hashtags', action: 'hashtags' },
    { text: 'Include @mentions', action: 'mentions' },
    { text: 'Thread it', action: 'thread' },
    { text: 'Add emoji', action: 'emoji' },
    { text: 'Hook opener', action: 'hook' },
    { text: 'Visual elements', action: 'visual' },
  ],
  linkedin: [
    { text: 'Professional tone', action: 'professional' },
    { text: 'Add statistics', action: 'stats' },
    { text: 'Industry insights', action: 'insights' },
    { text: 'Call for engagement', action: 'engagement' },
    { text: 'Thought leadership', action: 'leadership' },
    { text: 'Story format', action: 'story' },
  ],
  changelog: [
    { text: 'User benefits', action: 'benefits' },
    { text: 'Migration guide', action: 'migration' },
    { text: 'Before/after', action: 'comparison' },
    { text: 'Technical details', action: 'technical' },
    { text: 'Visual examples', action: 'examples' },
    { text: 'Next steps', action: 'next-steps' },
  ],
}

// Enhanced mock content generation with more variety
const generateContentVariations = (type: ContentType, brief: BriefData) => {
  const variations = {
    email: [
      `Subject: ${getEmojiPrefix(brief.includeEmojis, '🚀')}${brief.product}: ${getRandomBenefit()} for ${brief.audience}

Hi there,

${getPersonalizedOpening(brief.tone)}

${brief.product} is designed specifically for ${brief.audience} who want to ${getRandomObjective(brief.objective)}.

${getKeyBenefits(brief.keyPoints, brief.includeStats)}

${getCallToAction(brief.tone)}

${getClosing(brief.tone)}

${brief.tone === 'urgent' ? "P.S. Limited time offer - don't miss out!" : 'P.S. Questions? Just reply to this email.'}`,

      `Subject: ${getEmojiPrefix(brief.includeEmojis, '✨')}Transform your ${brief.industry.toLowerCase()} with ${brief.product}

Hello ${brief.audience},

${getStoryOpening(brief.product)}

Here's what makes ${brief.product} different:
${getFeatureList(brief.keyPoints, brief.includeStats)}

${getResultsSection(brief.includeStats)}

Ready to get started?
${getCallToAction(brief.tone)}

Best,
The Team`,
    ],
    twitter: [
      `${getEmojiPrefix(brief.includeEmojis, '🎯')}${brief.product} is changing how ${brief.audience} ${getRandomAction()}

${getTwitterHook(brief.tone)}:
${getTwitterBenefits(brief.keyPoints, brief.includeEmojis)}

${brief.includeStats ? getTwitterStats() : ''}

Try it free → [link]

${getHashtags(brief.industry)}`,

      `${getEmojiPrefix(brief.includeEmojis, '🧵')}THREAD: Why ${brief.audience} love ${brief.product}

1/${getThreadLength()} ${getThreadOpener(brief.product, brief.tone)}

2/${getThreadLength()} The problem: ${getCommonProblem(brief.audience)}

3/${getThreadLength()} Our solution: ${brief.product} ${getSolutionDescription()}

${getThreadConclusion(brief.tone)}`,
    ],
    linkedin: [
      `${getLinkedInHook(brief.product, brief.audience)}

${getLinkedInStory(brief.industry, brief.objective)}

Key insights I've learned:
${getInsightsList(brief.keyPoints)}

${brief.includeStats ? getLinkedInMetrics() : ''}

What's your experience with ${brief.industry.toLowerCase()}? Would love to hear your thoughts in the comments.

${getHashtags(brief.industry)}`,

      `Just shipped ${brief.product} and the response has been incredible ${brief.includeEmojis ? '🚀' : ''}

The journey started when we realized ${brief.audience} were struggling with ${getIndustryProblem(brief.industry)}.

${getLinkedInResults(brief.includeStats)}

Here's what I learned building this:
${getLearningsList(brief.keyPoints)}

Curious to hear from fellow ${brief.industry.toLowerCase()} professionals - what challenges are you facing?`,
    ],
    changelog: [
      `## ${getEmojiPrefix(brief.includeEmojis, '🎉')}${brief.product} Release Notes

**Version 2.0** | ${new Date().toLocaleDateString()}

### What's New

${getChangelogFeatures(brief.keyPoints)}

### Improvements

${getChangelogImprovements(brief.includeStats)}

### Bug Fixes

${getChangelogBugFixes()}

### Coming Next

${getChangelogRoadmap()}

### Resources

- [Documentation →](link)
- [Video Tutorial →](link)
- [API Reference →](link)`,
    ],
  }

  return variations[type][Math.floor(Math.random() * variations[type].length)]
}

// Helper functions for content generation
const getRandomBenefit = () => {
  const benefits = [
    'Boost Productivity',
    'Save Time',
    'Increase Revenue',
    'Improve Efficiency',
    'Drive Growth',
  ]
  return benefits[Math.floor(Math.random() * benefits.length)]
}

const getRandomAction = () => {
  const actions = [
    'work',
    'collaborate',
    'manage projects',
    'track progress',
    'achieve goals',
  ]
  return actions[Math.floor(Math.random() * actions.length)]
}

const getEngagementColor = (engagement: number) => {
  if (engagement >= 80) return 'text-green-600'
  if (engagement >= 60) return 'text-yellow-600'
  return 'text-red-600'
}

const getSentimentColor = (sentiment: string) => {
  if (sentiment === 'positive') return 'text-green-600'
  if (sentiment === 'negative') return 'text-red-600'
  return 'text-gray-600'
}

const getEmojiPrefix = (includeEmojis: boolean, emoji: string) => {
  return includeEmojis ? `${emoji} ` : ''
}

const getPersonalizedOpening = (tone: string) => {
  const openings = {
    professional: 'I hope this email finds you well.',
    casual: "Hope you're having a great day!",
    playful: 'Ready for something exciting?',
    urgent: 'This is important - please read.',
  }
  return openings[tone as keyof typeof openings]
}

const getRandomObjective = (objective: string) => {
  return objective
    .toLowerCase()
    .replace(/([A-Z])/g, ' $1')
    .trim()
}

const getKeyBenefits = (keyPoints: string, includeStats: boolean) => {
  const points = keyPoints
    ? keyPoints.split(',').map((p) => p.trim())
    : [
        'Streamline workflows',
        'Reduce manual tasks',
        'Improve team collaboration',
      ]
  const stats = includeStats
    ? [' (40% faster)', ' (60% reduction)', ' (3x improvement)']
    : ['', '', '']

  return points
    .slice(0, 3)
    .map((point, i) => `• ${point}${stats[i] || ''}`)
    .join('\n')
}

const getCallToAction = (tone: string) => {
  const ctas = {
    professional: '[Start Free Trial →]',
    casual: '[Try It Now →]',
    playful: "[Let's Go! →]",
    urgent: '[Claim Your Spot →]',
  }
  return ctas[tone as keyof typeof ctas]
}

const getClosing = (tone: string) => {
  const closings = {
    professional: 'Best regards,\nThe Team',
    casual: 'Cheers,\nThe Team',
    playful: 'Stay awesome!\nThe Team',
    urgent: "Don't wait,\nThe Team",
  }
  return closings[tone as keyof typeof closings]
}

const getStoryOpening = (product: string) => {
  const openings = [
    `Last week, we launched ${product} and the response has been incredible.`,
    `After months of development, ${product} is finally here.`,
    `We built ${product} to solve a problem we faced ourselves.`,
  ]
  return openings[Math.floor(Math.random() * openings.length)]
}

const getFeatureList = (keyPoints: string, includeStats: boolean) => {
  const points = keyPoints
    ? keyPoints.split(',').map((p) => p.trim())
    : ['Advanced analytics', 'Seamless integration', 'Real-time collaboration']
  return points
    .slice(0, 3)
    .map((point) => {
      const statsSuffix = includeStats
        ? ` (${Math.floor(Math.random() * 50) + 20}% improvement)`
        : ''
      return `• ${point}${statsSuffix}`
    })
    .join('\n')
}

const getResultsSection = (includeStats: boolean) => {
  if (!includeStats) return ''
  return `\nEarly results:\n• ${Math.floor(Math.random() * 200) + 100}% increase in productivity\n• ${Math.floor(Math.random() * 50) + 30}% time savings\n• ${Math.floor(Math.random() * 80) + 90}% user satisfaction`
}

const getTwitterHook = (tone: string) => {
  const hooks = {
    professional: "Here's what you need to know",
    casual: 'This is pretty cool',
    playful: 'Mind = blown',
    urgent: 'Stop everything',
  }
  return hooks[tone as keyof typeof hooks]
}

const getTwitterBenefits = (keyPoints: string, includeEmojis: boolean) => {
  const points = keyPoints
    ? keyPoints.split(',').map((p) => p.trim())
    : ['Faster workflows', 'Better results', 'Happier teams']
  const emojis = includeEmojis ? ['⚡', '🎯', '🚀'] : ['•', '•', '•']
  return points
    .slice(0, 3)
    .map((point, i) => `${emojis[i]} ${point}`)
    .join('\n')
}

const getTwitterStats = () => {
  return `\n📊 ${Math.floor(Math.random() * 300) + 100}% improvement in first week\n⏱️ ${Math.floor(Math.random() * 10) + 5} hours saved per user\n💰 $${Math.floor(Math.random() * 50) + 10}k additional revenue`
}

const getHashtags = (industry: string) => {
  const industryTags = {
    'SaaS/Technology': '#SaaS #Tech #Productivity',
    'E-commerce': '#Ecommerce #Retail #Growth',
    Healthcare: '#HealthTech #Healthcare #Innovation',
    Finance: '#FinTech #Finance #Banking',
    Education: '#EdTech #Education #Learning',
    Marketing: '#Marketing #Growth #Digital',
    'Real Estate': '#RealEstate #PropTech #Investment',
    Other: '#Innovation #Business #Growth',
  }
  return (
    industryTags[industry as keyof typeof industryTags] ||
    '#Business #Innovation'
  )
}

const getThreadLength = () => Math.floor(Math.random() * 3) + 4

const getThreadOpener = (product: string, tone: string) => {
  const openers = {
    professional: `${product} is transforming how teams work`,
    casual: `Just tried ${product} and wow`,
    playful: `${product} is absolutely incredible`,
    urgent: `You need to see ${product} right now`,
  }
  return openers[tone as keyof typeof openers]
}

const getCommonProblem = (audience: string) => {
  return `${audience} spend too much time on manual tasks`
}

const getSolutionDescription = () => {
  return 'automates the boring stuff so you can focus on what matters'
}

const getThreadConclusion = (tone: string) => {
  const conclusions = {
    professional: `${getThreadLength()}/${getThreadLength()} Questions? Drop them below 👇`,
    casual: `${getThreadLength()}/${getThreadLength()} What do you think? 🤔`,
    playful: `${getThreadLength()}/${getThreadLength()} Mind blown yet? 🤯`,
    urgent: `${getThreadLength()}/${getThreadLength()} Don't wait - try it now! ⏰`,
  }
  return conclusions[tone as keyof typeof conclusions]
}

const getLinkedInHook = (product: string, audience: string) => {
  const hooks = [
    `🚀 Just launched ${product} and ${audience} are loving it!`,
    `💡 Insight: ${audience} are changing how they work with ${product}`,
    `📈 Case study: How ${product} helped ${audience} achieve incredible results`,
  ]
  return hooks[Math.floor(Math.random() * hooks.length)]
}

const getLinkedInStory = (industry: string, objective: string) => {
  return `Working in ${industry}, I've seen firsthand how challenging ${objective.toLowerCase()} can be. That's why we built something different.`
}

const getInsightsList = (keyPoints: string) => {
  const points = keyPoints
    ? keyPoints.split(',').map((p) => p.trim())
    : ['Focus on user value', 'Iterate quickly', 'Listen to feedback']
  return points
    .slice(0, 3)
    .map((point, i) => `${i + 1}. ${point}`)
    .join('\n')
}

const getLinkedInMetrics = () => {
  return `\n📊 The numbers:\n• ${Math.floor(Math.random() * 200) + 100}% productivity increase\n• ${Math.floor(Math.random() * 50) + 20} hours saved per month\n• ${Math.floor(Math.random() * 30) + 85}% user satisfaction`
}

const getIndustryProblem = (industry: string) => {
  const problems = {
    'SaaS/Technology': 'complex workflows and tool fragmentation',
    'E-commerce': 'inventory management and customer experience',
    Healthcare: 'patient data management and compliance',
    Finance: 'regulatory compliance and risk management',
    Education: 'student engagement and learning outcomes',
    Marketing: 'campaign performance and lead generation',
    'Real Estate': 'property management and client communication',
    Other: 'operational efficiency and growth challenges',
  }
  return problems[industry as keyof typeof problems] || 'operational challenges'
}

const getLinkedInResults = (includeStats: boolean) => {
  if (!includeStats) return 'The results have been incredible.'
  return `The results? ${Math.floor(Math.random() * 300) + 100}% improvement in key metrics and ${Math.floor(Math.random() * 50) + 20}% cost reduction.`
}

const getLearningsList = (keyPoints: string) => {
  const learnings = keyPoints
    ? keyPoints.split(',').map((p) => p.trim())
    : [
        'User feedback is everything',
        'Simple solutions win',
        'Consistency beats perfection',
      ]
  return learnings
    .slice(0, 3)
    .map((learning, i) => `${i + 1}. ${learning}`)
    .join('\n')
}

const getChangelogFeatures = (keyPoints: string) => {
  const features = keyPoints
    ? keyPoints.split(',').map((p) => p.trim())
    : ['Advanced dashboard', 'Real-time sync', 'Mobile optimization']
  return features
    .slice(0, 3)
    .map(
      (feature) =>
        `**${feature}**\n- Enhanced user experience\n- Improved performance`
    )
    .join('\n\n')
}

const getChangelogImprovements = (includeStats: boolean) => {
  const improvements = [
    'Faster loading times',
    'Better mobile experience',
    'Enhanced security',
    'Improved accessibility',
  ]
  return improvements
    .map((imp) => {
      const statsSuffix = includeStats
        ? ` (${Math.floor(Math.random() * 50) + 20}% better)`
        : ''
      return `- ${imp}${statsSuffix}`
    })
    .join('\n')
}

const getChangelogBugFixes = () => {
  const fixes = [
    'Fixed notification delivery issues',
    'Resolved data sync conflicts',
    'Corrected timezone calculations',
    'Fixed mobile layout issues',
  ]
  return fixes
    .slice(0, 3)
    .map((fix) => `- ${fix}`)
    .join('\n')
}

const getChangelogRoadmap = () => {
  const roadmap = [
    'Advanced reporting features',
    'Third-party integrations',
    'Custom branding options',
    'API enhancements',
  ]
  return roadmap
    .slice(0, 3)
    .map((item) => `- ${item}`)
    .join('\n')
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

  // Simulate sentiment analysis
  const positiveWords = (
    content.match(
      /\b(great|amazing|excellent|fantastic|wonderful|incredible|awesome|brilliant)\b/gi
    ) || []
  ).length
  const negativeWords = (
    content.match(
      /\b(bad|terrible|awful|horrible|disappointing|frustrating|difficult)\b/gi
    ) || []
  ).length
  let sentiment: 'positive' | 'neutral' | 'negative' = 'neutral'
  if (positiveWords > negativeWords) sentiment = 'positive'
  else if (negativeWords > positiveWords) sentiment = 'negative'

  // Simulate engagement score
  const hasEmojis =
    /[\u{1F600}-\u{1F64F}]|[\u{1F300}-\u{1F5FF}]|[\u{1F680}-\u{1F6FF}]|[\u{1F1E0}-\u{1F1FF}]/u.test(
      content
    )
  const hasHashtags = /#\w+/.test(content)
  const hasQuestions = /\?/.test(content)
  const hasCTA =
    /\[(.*?)\]|\b(click|try|start|get|join|subscribe|download)\b/i.test(content)

  let engagement = 60 // base score
  if (hasEmojis) engagement += 10
  if (hasHashtags) engagement += 8
  if (hasQuestions) engagement += 12
  if (hasCTA) engagement += 15
  if (sentiment === 'positive') engagement += 10

  return {
    wordCount: words,
    charCount: chars,
    readingTime,
    scannability: Math.max(0, scannability),
    sentiment,
    engagement: Math.min(100, engagement),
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
    industry: 'SaaS/Technology',
    objective: 'Product Launch',
    includeStats: true,
    includeEmojis: false,
  })
  const [content, setContent] = React.useState('')
  const [isGenerating, setIsGenerating] = React.useState(false)
  const [hasCopied, setHasCopied] = React.useState(false)
  const [stats, setStats] = React.useState<ContentStats>({
    wordCount: 0,
    charCount: 0,
    readingTime: 0,
    scannability: 100,
    sentiment: 'neutral',
    engagement: 60,
  })
  const [templatesOpen, setTemplatesOpen] = React.useState(false)
  const [, setSelectedTemplate] = React.useState<ContentTemplate | null>(null)
  const [savedContent, setSavedContent] = React.useState<SavedContent[]>([])
  const [historyOpen, setHistoryOpen] = React.useState(false)

  React.useEffect(() => {
    setStats(calculateStats(content))
  }, [content])

  const handleGenerate = async () => {
    if (!brief.product || !brief.audience) {
      toast({
        title: 'Missing Information',
        description: 'Please fill in product and audience fields.',
        variant: 'destructive',
      })
      return
    }

    setIsGenerating(true)

    // Simulate AI generation with more realistic timing
    await new Promise((resolve) =>
      setTimeout(resolve, 2000 + Math.random() * 1000)
    )

    const generatedContent = generateContentVariations(activeTab, brief)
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

  const handleApplySuggestion = (action: string) => {
    let newContent = content

    switch (action) {
      case 'personalize':
        newContent = content.replace(/Hi there,?/gi, `Hi {{firstName}},`)
        break
      case 'subject':
        if (activeTab === 'email') {
          newContent = content.replace(
            /Subject: (.+)/,
            `Subject: 🚀 $1 [Limited Time]`
          )
        }
        break
      case 'cta':
        newContent = content.replace(/\[(.+?)\]/g, '[$1 - Start Free Trial]')
        break
      case 'hashtags':
        newContent += `\n\n${getHashtags(brief.industry)}`
        break
      case 'emoji':
        newContent = content.replace(/!/g, '! 🎉').replace(/\?/g, '? 🤔')
        break
      case 'stats':
        newContent = content.replace(
          /(\d+)%/g,
          '$1% (verified by independent study)'
        )
        break
      default:
        break
    }

    setContent(newContent)
    toast({
      title: 'Suggestion Applied! 💡',
      description: `Enhanced your content with ${action}.`,
    })
  }

  const handleTighten = () => {
    const tightened = content
      .replace(/\s+/g, ' ')
      .replace(/\n{3,}/g, '\n\n')
      .replace(/\b(very|really|quite|rather|pretty|somewhat)\s+/gi, '')
      .trim()
    setContent(tightened)

    toast({
      title: 'Content Tightened ✂️',
      description: 'Removed unnecessary words and improved flow.',
    })
  }

  const handleMakePunchy = () => {
    const punchy = content
      .replace(/\./g, '!')
      .replace(/We are/gi, "We're")
      .replace(/You will/gi, "You'll")
      .replace(/cannot/gi, "can't")
      .replace(/\b(amazing|incredible|fantastic)\b/gi, '$1 🔥')

    setContent(punchy)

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

  const handleSave = () => {
    const newSavedContent: SavedContent = {
      id: Date.now().toString(),
      title: brief.product || `${activeTab} content`,
      type: activeTab,
      content,
      brief,
      createdAt: new Date().toISOString(),
      stats,
    }

    setSavedContent([newSavedContent, ...savedContent])

    toast({
      title: 'Content Saved! 💾',
      description: 'Added to your content history.',
    })
  }

  const handleUseTemplate = (template: ContentTemplate) => {
    setBrief({ ...brief, ...template.brief })
    setContent(template.content)
    setActiveTab(template.type)
    setTemplatesOpen(false)
    setSelectedTemplate(template)

    toast({
      title: 'Template Applied! 📝',
      description: `Using ${template.name} template.`,
    })
  }

  const filteredTemplates = contentTemplates.filter((t) => t.type === activeTab)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="mb-2 text-3xl font-bold">Content Studio</h1>
          <SectionHeader
            title="AI-Powered Content Creation"
            description="Generate compelling marketing copy with advanced AI assistance"
          />
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={() => setHistoryOpen(true)}>
            <History className="mr-2 h-4 w-4" />
            History ({savedContent.length})
          </Button>
          <Button variant="outline" onClick={() => setTemplatesOpen(true)}>
            <BookOpen className="mr-2 h-4 w-4" />
            Templates
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[400px_1fr]">
        {/* Enhanced Brief Panel */}
        <Card className="h-fit">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5" />
              Content Brief
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="product">Product/Feature *</Label>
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
                <Label htmlFor="audience">Target Audience *</Label>
                <Input
                  id="audience"
                  placeholder="e.g., Marketing teams, developers"
                  value={brief.audience}
                  onChange={(e) =>
                    setBrief({ ...brief, audience: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Industry</Label>
                <Select
                  value={brief.industry}
                  onValueChange={(value) =>
                    setBrief({ ...brief, industry: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {industryOptions.map((industry) => (
                      <SelectItem key={industry} value={industry}>
                        {industry}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Objective</Label>
                <Select
                  value={brief.objective}
                  onValueChange={(value) =>
                    setBrief({ ...brief, objective: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {objectiveOptions.map((objective) => (
                      <SelectItem key={objective} value={objective}>
                        {objective}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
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
                max={800}
                step={25}
                className="py-4"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="keyPoints">Key Points</Label>
              <Textarea
                id="keyPoints"
                placeholder="Main benefits, features, or messages to highlight..."
                className="h-24 resize-none"
                value={brief.keyPoints}
                onChange={(e) =>
                  setBrief({ ...brief, keyPoints: e.target.value })
                }
              />
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Switch
                    id="includeStats"
                    checked={brief.includeStats}
                    onCheckedChange={(checked) =>
                      setBrief({ ...brief, includeStats: checked })
                    }
                  />
                  <Label htmlFor="includeStats" className="text-sm">
                    Include Statistics
                  </Label>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Switch
                    id="includeEmojis"
                    checked={brief.includeEmojis}
                    onCheckedChange={(checked) =>
                      setBrief({ ...brief, includeEmojis: checked })
                    }
                  />
                  <Label htmlFor="includeEmojis" className="text-sm">
                    Include Emojis
                  </Label>
                </div>
              </div>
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
                  <Wand2 className="mr-2 h-4 w-4" />
                  Generate Content
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Enhanced Editor Panel */}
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
                  onClick={handleSave}
                  disabled={!content}
                >
                  <Save className="h-3.5 w-3.5" />
                  <span className="ml-1.5 hidden sm:inline">Save</span>
                </Button>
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
                  <span className="ml-1.5 hidden sm:inline">Punchy</span>
                </Button>
              </div>
            </div>
          </CardHeader>

          <CardContent className="flex flex-1 flex-col p-0">
            {/* Enhanced Suggestion Chips */}
            <div className="px-6 pb-3">
              <ScrollArea className="w-full">
                <div className="flex gap-2">
                  {suggestionChips[activeTab].map((suggestion, index) => (
                    <motion.div
                      key={suggestion.text}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Badge
                        variant="secondary"
                        className="cursor-pointer transition-all hover:bg-primary hover:text-primary-foreground"
                        onClick={() => handleApplySuggestion(suggestion.action)}
                      >
                        <Lightbulb className="mr-1 h-3 w-3" />
                        {suggestion.text}
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              </ScrollArea>
            </div>

            <Separator />

            {/* Enhanced Editor */}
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
                        <div className="h-16 w-16 animate-spin rounded-full border-4 border-primary/20 border-t-primary" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Brain className="h-8 w-8 text-primary" />
                        </div>
                      </div>
                      <div>
                        <p className="text-sm font-medium">
                          AI is crafting your content...
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Analyzing your brief and generating optimized copy
                        </p>
                      </div>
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
                      placeholder={`Start writing your ${activeTab} content here, or use the Generate Content button to get AI assistance...`}
                      className="h-full min-h-[400px] resize-none border-0 p-0 text-base focus-visible:ring-0"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Separator />

            {/* Enhanced Status Bar */}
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
                  <div className="flex items-center gap-1">
                    <BarChart3 className="h-3.5 w-3.5" />
                    <span className={cn(getEngagementColor(stats.engagement))}>
                      {stats.engagement}% engagement
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MessageSquare className="h-3.5 w-3.5" />
                    <span className={cn(getSentimentColor(stats.sentiment))}>
                      {stats.sentiment}
                    </span>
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

      {/* Templates Dialog */}
      <Dialog open={templatesOpen} onOpenChange={setTemplatesOpen}>
        <DialogContent className="max-h-[80vh] max-w-4xl overflow-hidden">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              Content Templates
            </DialogTitle>
            <DialogDescription>
              Choose from proven templates to get started quickly
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">
                Showing templates for {activeTab}
              </span>
            </div>

            <ScrollArea className="h-[400px] pr-4">
              <div className="grid gap-4 md:grid-cols-2">
                {filteredTemplates.map((template) => (
                  <Card
                    key={template.id}
                    className="cursor-pointer transition-shadow hover:shadow-md"
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-base">
                            {template.name}
                          </CardTitle>
                          <p className="mt-1 text-sm text-muted-foreground">
                            {template.description}
                          </p>
                        </div>
                        <Badge variant="outline">{template.category}</Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="space-y-3">
                        <div className="flex flex-wrap gap-1">
                          {template.tags.map((tag) => (
                            <Badge
                              key={tag}
                              variant="secondary"
                              className="text-xs"
                            >
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        <pre className="max-h-20 overflow-hidden rounded bg-muted p-2 text-xs text-muted-foreground">
                          {template.content.substring(0, 150)}...
                        </pre>
                        <Button
                          size="sm"
                          className="w-full"
                          onClick={() => handleUseTemplate(template)}
                        >
                          <Plus className="mr-1 h-3 w-3" />
                          Use Template
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </ScrollArea>
          </div>
        </DialogContent>
      </Dialog>

      {/* History Dialog */}
      <Dialog open={historyOpen} onOpenChange={setHistoryOpen}>
        <DialogContent className="max-h-[80vh] max-w-4xl overflow-hidden">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <History className="h-5 w-5" />
              Content History
            </DialogTitle>
            <DialogDescription>
              View and reuse your previously generated content
            </DialogDescription>
          </DialogHeader>

          <ScrollArea className="h-[400px] pr-4">
            {savedContent.length === 0 ? (
              <div className="flex h-40 flex-col items-center justify-center text-center">
                <FileText className="mb-2 h-8 w-8 text-muted-foreground" />
                <p className="text-muted-foreground">No saved content yet</p>
                <p className="text-sm text-muted-foreground">
                  Generate some content and save it to see it here
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {savedContent.map((item) => (
                  <Card
                    key={item.id}
                    className="cursor-pointer transition-shadow hover:shadow-md"
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <CardTitle className="text-base">
                            {item.title}
                          </CardTitle>
                          <p className="text-sm text-muted-foreground">
                            {new Date(item.createdAt).toLocaleDateString()} •{' '}
                            {item.type}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge
                            variant="outline"
                            className={
                              toneOptions.find(
                                (t) => t.value === item.brief.tone
                              )?.color
                            }
                          >
                            {item.brief.tone}
                          </Badge>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => {
                              setContent(item.content)
                              setBrief(item.brief)
                              setActiveTab(item.type)
                              setHistoryOpen(false)
                            }}
                          >
                            Load
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="space-y-2">
                        <div className="flex items-center gap-4 text-xs text-muted-foreground">
                          <span>{item.stats.wordCount} words</span>
                          <span>{item.stats.readingTime} min read</span>
                          <span>{item.stats.engagement}% engagement</span>
                        </div>
                        <pre className="max-h-16 overflow-hidden rounded bg-muted p-2 text-xs text-muted-foreground">
                          {item.content.substring(0, 200)}...
                        </pre>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </div>
  )
}