'use client'

import * as React from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { AppContainer } from '@/components/ui/app-container'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'
import { ThemeToggle } from '@/components/theme-toggle'
import { AuthDialog } from '@/components/auth/auth-dialog'
import { motion, useInView } from 'framer-motion'
import {
  ArrowRight,
  Sparkles,
  Target,
  Users,
  Trophy,
  TrendingUp,
  Shield,
  Puzzle,
  BarChart3,
  Rocket,
  CheckCircle,
  Star,
  Globe,
  Smartphone,
  Play,
  Code,
  Zap,
  DollarSign,
  BookOpen,
  Calculator,
  Check,
  X,
} from 'lucide-react'
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from 'recharts'

// Enhanced mock data for hero charts
const heroData = [
  { day: 'Week 1', engagement: 45, conversion: 12, traditional: 25 },
  { day: 'Week 2', engagement: 52, conversion: 18, traditional: 28 },
  { day: 'Week 3', engagement: 61, conversion: 24, traditional: 30 },
  { day: 'Week 4', engagement: 78, conversion: 32, traditional: 32 },
  { day: 'Week 5', engagement: 84, conversion: 41, traditional: 35 },
  { day: 'Week 6', engagement: 92, conversion: 48, traditional: 38 },
]

const roiData = [
  { metric: 'Engagement Rate', before: 15, after: 68, improvement: 340 },
  { metric: 'Team Productivity', before: 45, after: 86, improvement: 92 },
  { metric: 'Campaign Success', before: 32, after: 89, improvement: 178 },
  { metric: 'Time to Launch', before: 14, after: 6, improvement: -57 },
]

const industryData = [
  { name: 'SaaS', usage: 35, color: '#3b82f6' },
  { name: 'E-commerce', usage: 28, color: '#10b981' },
  { name: 'Fintech', usage: 18, color: '#f59e0b' },
  { name: 'Healthcare', usage: 12, color: '#ef4444' },
  { name: 'Other', usage: 7, color: '#8b5cf6' },
]

const integrationLogos = [
  { name: 'Shopify', logo: '🛒' },
  { name: 'WordPress', logo: '📝' },
  { name: 'Webflow', logo: '🌊' },
  { name: 'React', logo: '⚛️' },
  { name: 'Vue', logo: '💚' },
  { name: 'Angular', logo: '🅰️' },
]

const featureDetails = [
  {
    id: 'campaigns',
    title: 'Quest-Based Campaigns',
    description:
      'Transform marketing initiatives into engaging team adventures',
    icon: Target,
    color: 'bg-blue-500',
    features: [
      'Drag & drop campaign builder',
      'Pre-built playbook templates',
      'Real-time collaboration',
      'Progress tracking & analytics',
      'Automated milestone celebrations',
    ],
    demo: 'Interactive kanban board with quest cards',
  },
  {
    id: 'widgets',
    title: 'Interactive Widgets',
    description: 'Embed gamified experiences directly on your website',
    icon: Puzzle,
    color: 'bg-purple-500',
    features: [
      'No-code widget builder',
      'Customizable themes & branding',
      'Multi-trigger options',
      'A/B testing capabilities',
      'Conversion tracking',
    ],
    demo: 'Live widget preview with customization',
  },
  {
    id: 'analytics',
    title: 'Performance Analytics',
    description: 'Deep insights into team performance and user engagement',
    icon: BarChart3,
    color: 'bg-green-500',
    features: [
      'Real-time dashboards',
      'Engagement heatmaps',
      'ROI calculations',
      'Team leaderboards',
      'Custom reporting',
    ],
    demo: 'Interactive charts and metrics',
  },
  {
    id: 'playbooks',
    title: 'Marketing Playbooks',
    description: 'Proven templates for successful marketing campaigns',
    icon: BookOpen,
    color: 'bg-orange-500',
    features: [
      'Industry-specific templates',
      'Best practice workflows',
      'Customizable quest chains',
      'Success metrics included',
      'Community contributions',
    ],
    demo: 'Playbook library with preview',
  },
]

const pricingPlans = [
  {
    name: 'Starter',
    price: 49,
    description: 'Perfect for small teams getting started',
    features: [
      'Up to 5 team members',
      '3 active campaigns',
      'Basic widgets',
      'Email support',
      'Core analytics',
    ],
    limitations: [
      'Limited customization',
      'No API access',
      'Basic integrations only',
    ],
    cta: 'Start Free Trial',
    popular: false,
  },
  {
    name: 'Professional',
    price: 149,
    description: 'For growing teams that need more power',
    features: [
      'Up to 25 team members',
      'Unlimited campaigns',
      'Advanced widgets',
      'Priority support',
      'Advanced analytics',
      'Custom branding',
      'API access',
      'All integrations',
    ],
    limitations: [],
    cta: 'Start Free Trial',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 499,
    description: 'For large organizations with complex needs',
    features: [
      'Unlimited team members',
      'Everything in Professional',
      'Dedicated success manager',
      'Custom integrations',
      'White-label options',
      'Advanced security',
      'SLA guarantee',
      'Training & onboarding',
    ],
    limitations: [],
    cta: 'Contact Sales',
    popular: false,
  },
]

const testimonialsFull = [
  {
    quote:
      'QuestLaunch transformed our product launch. Engagement increased 340% and our team was more motivated than ever. The gamification approach made complex campaigns feel like fun challenges.',
    author: 'Sarah Chen',
    role: 'Head of Marketing',
    company: 'TechFlow',
    avatar: 'SC',
    rating: 5,
    metrics: {
      engagement: '+340%',
      productivity: '+92%',
      satisfaction: '9.8/10',
    },
  },
  {
    quote:
      'The referral program widgets are incredible. We hit our user acquisition targets 3 months early and our referral rate increased by 280%. The setup was surprisingly easy.',
    author: 'Marcus Rodriguez',
    role: 'Growth Lead',
    company: 'StartupCo',
    avatar: 'MR',
    rating: 5,
    metrics: { referrals: '+280%', acquisition: '+156%', retention: '+67%' },
  },
  {
    quote:
      'Finally, a platform that makes marketing fun again. Our team productivity has never been higher, and the analytics help us optimize campaigns in real-time.',
    author: 'Emily Watson',
    role: 'Marketing Director',
    company: 'InnovateLab',
    avatar: 'EW',
    rating: 5,
    metrics: { productivity: '+115%', campaigns: '+89%', roi: '+234%' },
  },
  {
    quote:
      'The playbook templates saved us weeks of planning. We launched our biggest campaign ever with half the usual prep time and double the results.',
    author: 'David Kim',
    role: 'VP Marketing',
    company: 'GrowthTech',
    avatar: 'DK',
    rating: 5,
    metrics: { speed: '+200%', results: '+185%', efficiency: '+145%' },
  },
]

const coreFeatures = [
  {
    icon: Target,
    title: 'Quest-Based Campaigns',
    description:
      'Transform marketing tasks into engaging adventures with XP, badges, and leaderboards',
  },
  {
    icon: Trophy,
    title: 'Team Gamification',
    description:
      'Motivate with competitive scoring, achievements, and celebration moments',
  },
  {
    icon: BarChart3,
    title: 'Performance Analytics',
    description:
      'Track engagement, conversion, and ROI with real-time dashboards',
  },
  {
    icon: Puzzle,
    title: 'Interactive Widgets',
    description:
      'Embed gamified experiences on your website with no-code builder',
  },
  {
    icon: BookOpen,
    title: 'Marketing Playbooks',
    description:
      'Pre-built templates for successful campaigns across industries',
  },
  {
    icon: Zap,
    title: 'Smart Automation',
    description: 'Automate celebrations, notifications, and progress tracking',
  },
]

// Mock quest data for demo
const mockQuests = [
  {
    id: 1,
    title: 'Product Hunt Launch',
    description: 'Drive traffic and votes for our PH launch',
    xp: 500,
    progress: 75,
    status: 'active' as const,
    participants: 12,
    deadline: '2 days left',
  },
  {
    id: 2,
    title: 'Social Media Blitz',
    description: 'Create viral content across all platforms',
    xp: 300,
    progress: 100,
    status: 'completed' as const,
    participants: 8,
    deadline: 'Completed',
  },
  {
    id: 3,
    title: 'Email Campaign Optimization',
    description: 'Improve open rates by 25%',
    xp: 400,
    progress: 45,
    status: 'active' as const,
    participants: 6,
    deadline: '5 days left',
  },
]

// ROI Calculator Component
function ROICalculator() {
  const [teamSize, setTeamSize] = React.useState(10)
  const [currentEngagement, setCurrentEngagement] = React.useState(25)
  const [campaignsPerMonth, setCampaignsPerMonth] = React.useState(3)

  const calculations = React.useMemo(() => {
    const engagementLift = 340 // 340% average increase
    const productivityBoost = 92 // 92% productivity increase
    const timeReduction = 57 // 57% time reduction

    const newEngagement = Math.min(
      currentEngagement * (1 + engagementLift / 100),
      95
    )
    const timeSaved = campaignsPerMonth * 40 * (timeReduction / 100) // 40 hours per campaign
    const additionalRevenue = teamSize * 5000 * (productivityBoost / 100) // $5k per team member impact

    return {
      engagementIncrease: Math.round(newEngagement - currentEngagement),
      timeSavedHours: Math.round(timeSaved),
      revenueImpact: Math.round(additionalRevenue),
      roiMultiplier: Math.round(additionalRevenue / (teamSize * 149 * 12)), // Professional plan cost
    }
  }, [teamSize, currentEngagement, campaignsPerMonth])

  return (
    <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calculator className="h-5 w-5" />
          ROI Calculator
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="space-y-2">
            <label htmlFor="team-size" className="text-sm font-medium">
              Team Size
            </label>
            <Input
              id="team-size"
              type="number"
              value={teamSize}
              onChange={(e) => setTeamSize(Number(e.target.value))}
              min="1"
              max="100"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="current-engagement" className="text-sm font-medium">
              Current Engagement %
            </label>
            <Input
              id="current-engagement"
              type="number"
              value={currentEngagement}
              onChange={(e) => setCurrentEngagement(Number(e.target.value))}
              min="1"
              max="100"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="campaigns-month" className="text-sm font-medium">
              Campaigns/Month
            </label>
            <Input
              id="campaigns-month"
              type="number"
              value={campaignsPerMonth}
              onChange={(e) => setCampaignsPerMonth(Number(e.target.value))}
              min="1"
              max="20"
            />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">
              +{calculations.engagementIncrease}%
            </div>
            <div className="text-sm text-muted-foreground">
              Engagement Boost
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">
              {calculations.timeSavedHours}h
            </div>
            <div className="text-sm text-muted-foreground">
              Time Saved/Month
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">
              ${calculations.revenueImpact.toLocaleString()}
            </div>
            <div className="text-sm text-muted-foreground">
              Revenue Impact/Year
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600">
              {calculations.roiMultiplier}x
            </div>
            <div className="text-sm text-muted-foreground">ROI Multiplier</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

// Animated Counter Component
function AnimatedCounter({
  value,
  suffix = '',
  duration = 2000,
}: {
  readonly value: number
  readonly suffix?: string
  readonly duration?: number
}) {
  const [count, setCount] = React.useState(0)
  const ref = React.useRef(null)
  const isInView = useInView(ref)

  React.useEffect(() => {
    if (!isInView) return

    let startTime: number
    let animationFrame: number

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)

      setCount(Math.floor(progress * value))

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationFrame)
  }, [isInView, value, duration])

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  )
}

export default function Home() {
  const router = useRouter()
  const [authOpen, setAuthOpen] = React.useState(false)
  const [authMode, setAuthMode] = React.useState<'login' | 'signup'>('login')
  const [activeFeature, setActiveFeature] = React.useState('campaigns')

  const handleGetStarted = () => {
    setAuthMode('signup')
    setAuthOpen(true)
  }

  const handleSignIn = () => {
    setAuthMode('login')
    setAuthOpen(true)
  }

  const handleAuthSuccess = () => {
    router.push('/dashboard')
  }

  return (
    <>
      <main className="min-h-screen">
        <div className="gradient-aurora fixed inset-0 -z-10" />

        {/* Header */}
        <header className="relative z-50">
          <div className="absolute right-6 top-6">
            <ThemeToggle />
          </div>
          <div className="absolute left-6 top-6">
            <Badge variant="outline" className="text-xs">
              <Sparkles className="mr-1 h-3 w-3" />
              Beta
            </Badge>
          </div>
        </header>

        <AppContainer className="relative px-4 py-12 sm:px-6">
          {/* Enhanced Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center justify-center text-center"
          >
            <Badge variant="secondary" className="mb-6">
              <Sparkles className="mr-1 h-3 w-3" />
              #1 Marketing Gamification Platform
            </Badge>

            <h1 className="bg-gradient-to-br from-foreground via-foreground/80 to-foreground/60 bg-clip-text text-5xl font-bold tracking-tight text-transparent sm:text-7xl">
              Turn Marketing Into
              <br />
              <span className="bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent">
                Epic Adventures
              </span>
            </h1>

            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">
              QuestLaunch transforms boring marketing tasks into engaging team
              quests. Boost engagement by{' '}
              <strong className="text-foreground">340%</strong>, increase
              productivity by <strong className="text-foreground">92%</strong>,
              and make your team love marketing again with proven gamification.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button
                size="lg"
                className="h-12 bg-primary px-8 text-base shadow-lg shadow-primary/25 hover:bg-primary/90"
                onClick={handleGetStarted}
              >
                Start Free 14-Day Trial
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="h-12 px-8 text-base"
                onClick={handleSignIn}
              >
                <Play className="mr-2 h-4 w-4" />
                Watch Demo
              </Button>
            </div>

            {/* Enhanced trust indicators */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-green-500" />
                Free 14-day trial
              </div>
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-blue-500" />
                SOC 2 Compliant
              </div>
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-purple-500" />
                <AnimatedCounter value={500} suffix="+ teams" />
              </div>
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4 text-yellow-500" />
                4.9/5 rating
              </div>
            </div>

            {/* Live stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-4"
            >
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">
                  <AnimatedCounter value={340} suffix="%" />
                </div>
                <div className="text-sm text-muted-foreground">
                  Avg. Engagement Lift
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">
                  <AnimatedCounter value={92} suffix="%" />
                </div>
                <div className="text-sm text-muted-foreground">
                  Productivity Boost
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">
                  <AnimatedCounter value={57} suffix="%" />
                </div>
                <div className="text-sm text-muted-foreground">
                  Time Reduction
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600">
                  <AnimatedCounter value={89} suffix="%" />
                </div>
                <div className="text-sm text-muted-foreground">
                  Success Rate
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Enhanced Performance Metrics */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-20"
          >
            <div className="mb-12 text-center">
              <Badge variant="outline" className="mb-4">
                <TrendingUp className="mr-1 h-3 w-3" />
                Proven Results
              </Badge>
              <h2 className="mb-4 text-3xl font-bold">
                Real Impact, Measured Results
              </h2>
              <p className="text-lg text-muted-foreground">
                See how QuestLaunch compares to traditional marketing approaches
              </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              {/* Before/After Comparison Chart */}
              <Card className="p-6">
                <CardHeader className="pb-4">
                  <CardTitle className="text-lg">
                    Performance Comparison
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={roiData}>
                      <XAxis dataKey="metric" tick={{ fontSize: 12 }} />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar
                        dataKey="before"
                        fill="#e5e7eb"
                        name="Before QuestLaunch"
                      />
                      <Bar
                        dataKey="after"
                        fill="hsl(var(--primary))"
                        name="After QuestLaunch"
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Industry Usage */}
              <Card className="p-6">
                <CardHeader className="pb-4">
                  <CardTitle className="text-lg">
                    Trusted Across Industries
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={industryData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={120}
                        paddingAngle={5}
                        dataKey="usage"
                      >
                        {industryData.map((entry, index) => (
                          <Cell key={`cell-${entry.name}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </motion.div>

          {/* Detailed Feature Showcase */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-24"
          >
            <div className="mb-16 text-center">
              <Badge variant="outline" className="mb-4">
                <Rocket className="mr-1 h-3 w-3" />
                Platform Features
              </Badge>
              <h2 className="mb-4 text-3xl font-bold">
                Everything You Need to Gamify Marketing
              </h2>
              <p className="text-lg text-muted-foreground">
                Comprehensive tools to transform your marketing into engaging
                adventures
              </p>
            </div>

            <Tabs
              value={activeFeature}
              onValueChange={setActiveFeature}
              className="w-full"
            >
              <TabsList className="grid w-full grid-cols-2 md:grid-cols-4">
                {featureDetails.map((feature) => (
                  <TabsTrigger
                    key={feature.id}
                    value={feature.id}
                    className="text-xs sm:text-sm"
                  >
                    <feature.icon className="mr-1 h-3 w-3 sm:h-4 sm:w-4" />
                    <span className="hidden sm:inline">{feature.title}</span>
                    <span className="sm:hidden">
                      {feature.title.split(' ')[0]}
                    </span>
                  </TabsTrigger>
                ))}
              </TabsList>

              {featureDetails.map((feature) => (
                <TabsContent
                  key={feature.id}
                  value={feature.id}
                  className="mt-8"
                >
                  <div className="grid gap-8 lg:grid-cols-2">
                    <div className="space-y-6">
                      <div>
                        <div
                          className={`inline-flex h-12 w-12 items-center justify-center rounded-lg ${feature.color} mb-4`}
                        >
                          <feature.icon className="h-6 w-6 text-white" />
                        </div>
                        <h3 className="mb-2 text-2xl font-bold">
                          {feature.title}
                        </h3>
                        <p className="text-lg text-muted-foreground">
                          {feature.description}
                        </p>
                      </div>

                      <div className="space-y-3">
                        {feature.features.map((item) => (
                          <div key={item} className="flex items-center gap-3">
                            <CheckCircle className="h-5 w-5 text-green-500" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>

                      <Button size="lg" className="mt-6">
                        Try {feature.title}
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>

                    <div className="flex items-center justify-center">
                      <Card className="w-full max-w-md p-6">
                        <div className="text-center">
                          <div
                            className={`mx-auto mb-4 h-16 w-16 rounded-full ${feature.color} flex items-center justify-center`}
                          >
                            <feature.icon className="h-8 w-8 text-white" />
                          </div>
                          <h4 className="font-semibold">{feature.demo}</h4>
                          <p className="mt-2 text-sm text-muted-foreground">
                            Interactive preview available in full platform
                          </p>
                          <Badge variant="secondary" className="mt-3">
                            Live Demo
                          </Badge>
                        </div>
                      </Card>
                    </div>
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </motion.div>

          {/* Widget Integration Showcase */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="mt-24"
          >
            <div className="mb-12 text-center">
              <Badge variant="outline" className="mb-4">
                <Code className="mr-1 h-3 w-3" />
                Easy Integration
              </Badge>
              <h2 className="mb-4 text-3xl font-bold">
                Embed Widgets Anywhere
              </h2>
              <p className="text-lg text-muted-foreground">
                One line of code. Works with any website or platform.
              </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-2">
              <div className="space-y-6">
                <div>
                  <h3 className="mb-4 text-xl font-semibold">
                    Supported Platforms
                  </h3>
                  <div className="grid grid-cols-3 gap-4">
                    {integrationLogos.map((platform) => (
                      <Card
                        key={platform.name}
                        className="p-4 text-center transition-shadow hover:shadow-md"
                      >
                        <div className="mb-2 text-2xl">{platform.logo}</div>
                        <div className="text-sm font-medium">
                          {platform.name}
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl font-semibold">Simple Integration</h3>
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                        1
                      </div>
                      <span>Create your widget in the dashboard</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                        2
                      </div>
                      <span>Copy the generated embed code</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                        3
                      </div>
                      <span>Paste it into your website</span>
                    </div>
                  </div>
                </div>
              </div>

              <Card className="p-6">
                <div className="mb-4 flex items-center gap-2">
                  <Code className="h-4 w-4" />
                  <span className="font-medium">Embed Code Example</span>
                </div>
                <pre className="overflow-x-auto rounded bg-muted p-4 text-xs">
                  <code>{`<!-- QuestLaunch Widget -->
<script>
  (function() {
    const script = document.createElement(\'script\');
    script.src = 'https://cdn.questlaunch.com/widget.js';
    script.dataset.config = JSON.stringify({
      type: 'challenge',
      title: 'Complete the Challenge!',
      theme: { brandColor: '#3b82f6' }
    });
    document.head.appendChild(script);
  })();
</script>`}</code>
                </pre>
                <div className="mt-4 text-sm text-muted-foreground">
                  That&apos;s it! Your widget will appear on your website
                  automatically.
                </div>
              </Card>
            </div>
          </motion.div>

          {/* ROI Calculator */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="mt-24"
          >
            <div className="mb-12 text-center">
              <Badge variant="outline" className="mb-4">
                <Calculator className="mr-1 h-3 w-3" />
                Calculate Your ROI
              </Badge>
              <h2 className="mb-4 text-3xl font-bold">
                See Your Potential Impact
              </h2>
              <p className="text-lg text-muted-foreground">
                Calculate how much QuestLaunch could improve your marketing
                results
              </p>
            </div>

            <ROICalculator />
          </motion.div>

          {/* Comprehensive Pricing */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="mt-24"
          >
            <div className="mb-16 text-center">
              <Badge variant="outline" className="mb-4">
                <DollarSign className="mr-1 h-3 w-3" />
                Transparent Pricing
              </Badge>
              <h2 className="mb-4 text-3xl font-bold">Choose Your Adventure</h2>
              <p className="text-lg text-muted-foreground">
                Start free, scale as you grow. No hidden fees, cancel anytime.
              </p>
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
              {pricingPlans.map((plan) => (
                <Card
                  key={plan.name}
                  className={`relative p-6 ${plan.popular ? 'scale-105 border-primary shadow-lg' : ''}`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <Badge className="bg-primary">Most Popular</Badge>
                    </div>
                  )}

                  <CardHeader className="pb-4">
                    <CardTitle className="text-xl">{plan.name}</CardTitle>
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-bold">${plan.price}</span>
                      <span className="text-sm text-muted-foreground">
                        /month
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {plan.description}
                    </p>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      {plan.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-2">
                          <Check className="h-4 w-4 text-green-500" />
                          <span className="text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {plan.limitations.length > 0 && (
                      <div className="space-y-2">
                        {plan.limitations.map((limitation) => (
                          <div
                            key={limitation}
                            className="flex items-center gap-2"
                          >
                            <X className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm text-muted-foreground">
                              {limitation}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    <Button
                      className={`w-full ${plan.popular ? 'bg-primary' : ''}`}
                      variant={plan.popular ? 'default' : 'outline'}
                      onClick={
                        plan.name === 'Enterprise'
                          ? () => console.log('Contact sales')
                          : handleGetStarted
                      }
                    >
                      {plan.cta}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-8 text-center">
              <p className="text-sm text-muted-foreground">
                All plans include 14-day free trial • No credit card required •
                Cancel anytime
              </p>
            </div>
          </motion.div>

          {/* Enhanced Social Proof */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="mt-24"
          >
            <div className="mb-16 text-center">
              <Badge variant="outline" className="mb-4">
                <Star className="mr-1 h-3 w-3" />
                Customer Success Stories
              </Badge>
              <h2 className="mb-4 text-3xl font-bold">
                Join <AnimatedCounter value={500} suffix="+ Teams" /> Already
                Winning
              </h2>
              <p className="text-lg text-muted-foreground">
                See real results from real marketing teams
              </p>
            </div>

            <div className="grid gap-8 md:grid-cols-2">
              {testimonialsFull.map((testimonial, index) => (
                <motion.div
                  key={testimonial.author}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 + index * 0.1, duration: 0.5 }}
                >
                  <Card className="h-full p-6 transition-all duration-300 hover:shadow-lg">
                    <div className="mb-4 flex">
                      {Array.from({ length: testimonial.rating }).map(
                        (_, i) => (
                          <Star
                            key={`rating-${testimonial.author.replace(/\s+/g, '-')}-${i}`}
                            className="h-4 w-4 fill-yellow-400 text-yellow-400"
                          />
                        )
                      )}
                    </div>

                    <blockquote className="mb-6 text-muted-foreground">
                      &ldquo;{testimonial.quote}&rdquo;
                    </blockquote>

                    <div className="mb-4 grid grid-cols-3 gap-4 text-center">
                      {Object.entries(testimonial.metrics).map(
                        ([key, value]) => (
                          <div key={key}>
                            <div className="font-bold text-primary">
                              {value}
                            </div>
                            <div className="text-xs capitalize text-muted-foreground">
                              {key}
                            </div>
                          </div>
                        )
                      )}
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                        <span className="text-sm font-medium text-primary">
                          {testimonial.avatar}
                        </span>
                      </div>
                      <div>
                        <div className="text-sm font-medium">
                          {testimonial.author}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {testimonial.role} at {testimonial.company}
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Enhanced CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.6 }}
            className="mt-24"
          >
            <Card className="border-primary/20 bg-gradient-to-br from-primary/5 via-primary/10 to-primary/5 p-12 text-center">
              <Badge variant="secondary" className="mb-6">
                <Rocket className="mr-1 h-3 w-3" />
                Ready to Transform Your Marketing?
              </Badge>

              <h2 className="mb-4 text-4xl font-bold">
                Start Your Marketing Quest Today
              </h2>

              <p className="mx-auto mb-8 max-w-3xl text-lg text-muted-foreground">
                Join hundreds of teams who&apos;ve transformed their marketing with
                gamification. See <strong>340% engagement increases</strong> and{' '}
                <strong>92% productivity boosts</strong> in your first month.
              </p>

              <div className="mb-8 grid grid-cols-2 gap-6 md:grid-cols-4">
                <div className="text-center">
                  <CheckCircle className="mx-auto mb-2 h-6 w-6 text-green-500" />
                  <div className="text-sm">14-day free trial</div>
                </div>
                <div className="text-center">
                  <Shield className="mx-auto mb-2 h-6 w-6 text-blue-500" />
                  <div className="text-sm">No credit card required</div>
                </div>
                <div className="text-center">
                  <Users className="mx-auto mb-2 h-6 w-6 text-purple-500" />
                  <div className="text-sm">Setup in 5 minutes</div>
                </div>
                <div className="text-center">
                  <Star className="mx-auto mb-2 h-6 w-6 text-yellow-500" />
                  <div className="text-sm">Cancel anytime</div>
                </div>
              </div>

              <div className="flex flex-col justify-center gap-4 sm:flex-row">
                <Button
                  size="lg"
                  className="h-12 bg-primary px-8 text-base shadow-lg shadow-primary/25 hover:bg-primary/90"
                  onClick={handleGetStarted}
                >
                  Start Free Trial Now
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 px-8 text-base"
                  onClick={() => console.log('Demo functionality coming soon')}
                >
                  <Play className="mr-2 h-4 w-4" />
                  Watch 2-Min Demo
                </Button>
              </div>

              <p className="mt-6 text-sm text-muted-foreground">
                Questions?{' '}
                <button className="text-primary underline">
                  Schedule a demo call
                </button>{' '}
                or{' '}
                <button className="text-primary underline">
                  contact our team
                </button>
              </p>
            </Card>
          </motion.div>

          {/* Enhanced Footer */}
          <motion.footer
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="mt-24 border-t border-border/50 pt-12"
          >
            <div className="grid gap-8 md:grid-cols-3">
              <div>
                <h3 className="mb-4 font-semibold">QuestLaunch</h3>
                <p className="text-sm text-muted-foreground">
                  Transform your marketing into epic adventures. Boost
                  engagement, increase productivity, and make your team love
                  marketing again.
                </p>
              </div>

              <div>
                <h3 className="mb-4 font-semibold">Features</h3>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div>Quest-Based Campaigns</div>
                  <div>Interactive Widgets</div>
                  <div>Team Gamification</div>
                  <div>Performance Analytics</div>
                  <div>Marketing Playbooks</div>
                </div>
              </div>

              <div>
                <h3 className="mb-4 font-semibold">Company</h3>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <div>About Us</div>
                  <div>Contact</div>
                  <div>Privacy Policy</div>
                  <div>Terms of Service</div>
                  <div>Security</div>
                </div>
              </div>
            </div>

            <Separator className="my-8" />

            <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row">
              <div className="flex items-center gap-8 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4" />
                  Available Worldwide
                </div>
                <div className="flex items-center gap-2">
                  <Smartphone className="h-4 w-4" />
                  Mobile Optimized
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4" />
                  Enterprise Ready
                </div>
              </div>

              <p className="text-xs text-muted-foreground">
                © 2024 QuestLaunch. All rights reserved. Made with ❤️ for
                marketing teams.
              </p>
            </div>
          </motion.footer>
        </AppContainer>
      </main>

      <AuthDialog
        open={authOpen}
        onOpenChange={setAuthOpen}
        defaultMode={authMode}
        onSuccess={handleAuthSuccess}
      />
    </>
  )
}