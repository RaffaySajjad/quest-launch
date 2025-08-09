'use client'

import * as React from 'react'
import { SectionHeader } from '@/components/ui/section-header'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { motion } from 'framer-motion'
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadialBarChart,
  RadialBar,
  Treemap,
} from 'recharts'
import {
  TrendingUp,
  TrendingDown,
  Calendar,
  Download,
  Filter,
  Users,
  Target,
  Zap,
  Trophy,
  ArrowUp,
  ArrowDown,
  Minus,
  Activity,
  MousePointer,
  UserCheck,
  Clock,
  ChevronRight,
  Info,
  Camera,
  Share2,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { toast } from '@/hooks/use-toast'

// Mock data for charts
const engagementData = [
  { date: 'Jan 1', quests: 245, widgets: 180, referrals: 120 },
  { date: 'Jan 8', quests: 320, widgets: 220, referrals: 150 },
  { date: 'Jan 15', quests: 290, widgets: 260, referrals: 180 },
  { date: 'Jan 22', quests: 380, widgets: 290, referrals: 210 },
  { date: 'Jan 29', quests: 420, widgets: 340, referrals: 240 },
  { date: 'Feb 5', quests: 460, widgets: 380, referrals: 280 },
  { date: 'Feb 12', quests: 510, widgets: 420, referrals: 320 },
]

const activationData = [
  { name: 'Week 1', withGameification: 68, withoutGameification: 32 },
  { name: 'Week 2', withGameification: 75, withoutGameification: 35 },
  { name: 'Week 3', withGameification: 82, withoutGameification: 38 },
  { name: 'Week 4', withGameification: 88, withoutGameification: 41 },
]

const questCompletionData = [
  { name: 'Onboarding Quest', value: 92, fill: '#10b981' },
  { name: 'Feature Discovery', value: 78, fill: '#3b82f6' },
  { name: 'Power User Challenge', value: 65, fill: '#8b5cf6' },
  { name: 'Team Collaboration', value: 85, fill: '#f59e0b' },
  { name: 'Referral Quest', value: 71, fill: '#ef4444' },
]

const cohortData = [
  {
    cohort: 'Jan 1-7',
    week1: 100,
    week2: 85,
    week3: 72,
    week4: 65,
    week5: 58,
    week6: 52,
  },
  {
    cohort: 'Jan 8-14',
    week1: 100,
    week2: 88,
    week3: 76,
    week4: 69,
    week5: 62,
    week6: 56,
  },
  {
    cohort: 'Jan 15-21',
    week1: 100,
    week2: 90,
    week3: 78,
    week4: 71,
    week5: 64,
    week6: null,
  },
  {
    cohort: 'Jan 22-28',
    week1: 100,
    week2: 91,
    week3: 80,
    week4: 73,
    week5: null,
    week6: null,
  },
  {
    cohort: 'Jan 29-Feb 4',
    week1: 100,
    week2: 92,
    week3: 82,
    week4: null,
    week5: null,
    week6: null,
  },
  {
    cohort: 'Feb 5-11',
    week1: 100,
    week2: 93,
    week3: null,
    week4: null,
    week5: null,
    week6: null,
  },
]

const channelData = [
  { channel: 'Email', users: 3420, conversion: 12.5 },
  { channel: 'In-App Widget', users: 2850, conversion: 28.3 },
  { channel: 'Social Share', users: 1920, conversion: 8.7 },
  { channel: 'Referral Link', users: 1560, conversion: 32.1 },
  { channel: 'Direct', users: 890, conversion: 15.2 },
]

const treemapData = [
  { name: 'Quests', size: 4500, growth: 23 },
  { name: 'Widgets', size: 3200, growth: 18 },
  { name: 'Referrals', size: 2100, growth: 45 },
  { name: 'Leaderboards', size: 1800, growth: 12 },
  { name: 'Badges', size: 1500, growth: 8 },
  { name: 'Challenges', size: 1200, growth: 32 },
]

// Custom tooltip for charts
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border bg-popover p-3 shadow-lg">
        <p className="font-medium">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-sm" style={{ color: entry.color }}>
            {entry.name}: {entry.value}
          </p>
        ))}
      </div>
    )
  }
  return null
}

// Cohort heatmap cell
const CohortCell = ({ value, max }: { value: number | null; max: number }) => {
  if (value === null) return <div className="h-8 w-full" />

  const intensity = value / max
  const bgColor = `rgba(59, 130, 246, ${intensity * 0.8})`

  return (
    <div
      className="flex h-8 w-full items-center justify-center text-xs font-medium"
      style={{
        backgroundColor: bgColor,
        color: intensity > 0.5 ? '#fff' : '#000',
      }}
    >
      {value}%
    </div>
  )
}

export default function AnalyticsPage() {
  const [dateRange, setDateRange] = React.useState('last-30-days')
  const [compareMode, setCompareMode] = React.useState(false)
  const [selectedMetric, setSelectedMetric] = React.useState('all')

  const handleExportPNG = () => {
    toast({
      title: 'Exporting dashboard...',
      description: 'Your analytics dashboard will be downloaded as a PNG.',
    })
  }

  const handleShare = () => {
    toast({
      title: 'Share link copied!',
      description: 'Analytics dashboard link copied to clipboard.',
    })
  }

  return (
    <div className="space-y-6">
      <h1 className="mb-2 text-3xl font-bold">Analytics</h1>
      <SectionHeader
        title="Performance Analytics"
        description="Track engagement, activation, referrals, and A/B deltas with visual insights"
        action={
          <div className="flex items-center gap-3">
            <Select value={dateRange} onValueChange={setDateRange}>
              <SelectTrigger className="w-[180px]">
                <Calendar className="mr-2 h-4 w-4" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="last-7-days">Last 7 days</SelectItem>
                <SelectItem value="last-30-days">Last 30 days</SelectItem>
                <SelectItem value="last-90-days">Last 90 days</SelectItem>
                <SelectItem value="last-6-months">Last 6 months</SelectItem>
                <SelectItem value="custom">Custom range</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="icon" onClick={handleExportPNG}>
              <Camera className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" onClick={handleShare}>
              <Share2 className="h-4 w-4" />
            </Button>
          </div>
        }
      />

      {/* KPI Overview */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Engagement
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-2">
              <div className="text-2xl font-bold">12,847</div>
              <Badge variant="secondary" className="gap-1">
                <TrendingUp className="h-3 w-3" />
                +23%
              </Badge>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              vs. previous period
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Activation Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-2">
              <div className="text-2xl font-bold">68.5%</div>
              <Badge variant="secondary" className="gap-1">
                <TrendingUp className="h-3 w-3" />
                +12%
              </Badge>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Users completing first quest
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Avg. Quest Completion
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-2">
              <div className="text-2xl font-bold">4.2</div>
              <Badge variant="outline" className="gap-1">
                <Minus className="h-3 w-3" />
                0%
              </Badge>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Quests per active user
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Referral Velocity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline gap-2">
              <div className="text-2xl font-bold">327</div>
              <Badge variant="secondary" className="gap-1">
                <TrendingUp className="h-3 w-3" />
                +45%
              </Badge>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              New referrals this week
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview" className="gap-1.5">
            <Activity className="h-4 w-4" />
            Overview
          </TabsTrigger>
          <TabsTrigger value="attribution" className="gap-1.5">
            <Target className="h-4 w-4" />
            Attribution
          </TabsTrigger>
          <TabsTrigger value="cohorts" className="gap-1.5">
            <Users className="h-4 w-4" />
            Cohorts
          </TabsTrigger>
          <TabsTrigger value="funnels" className="gap-1.5">
            <Filter className="h-4 w-4" />
            Funnels
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          {/* Engagement Trends */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Engagement Trends</CardTitle>
                  <CardDescription>
                    User interactions across different gamification features
                  </CardDescription>
                </div>
                <Select
                  value={selectedMetric}
                  onValueChange={setSelectedMetric}
                >
                  <SelectTrigger className="w-[140px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Metrics</SelectItem>
                    <SelectItem value="quests">Quests Only</SelectItem>
                    <SelectItem value="widgets">Widgets Only</SelectItem>
                    <SelectItem value="referrals">Referrals Only</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={engagementData}>
                  <defs>
                    <linearGradient
                      id="colorQuests"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient
                      id="colorWidgets"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient
                      id="colorReferrals"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    className="stroke-muted"
                  />
                  <XAxis dataKey="date" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend />
                  {(selectedMetric === 'all' ||
                    selectedMetric === 'quests') && (
                    <Area
                      type="monotone"
                      dataKey="quests"
                      stroke="#10b981"
                      fillOpacity={1}
                      fill="url(#colorQuests)"
                    />
                  )}
                  {(selectedMetric === 'all' ||
                    selectedMetric === 'widgets') && (
                    <Area
                      type="monotone"
                      dataKey="widgets"
                      stroke="#3b82f6"
                      fillOpacity={1}
                      fill="url(#colorWidgets)"
                    />
                  )}
                  {(selectedMetric === 'all' ||
                    selectedMetric === 'referrals') && (
                    <Area
                      type="monotone"
                      dataKey="referrals"
                      stroke="#8b5cf6"
                      fillOpacity={1}
                      fill="url(#colorReferrals)"
                    />
                  )}
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid gap-4 lg:grid-cols-2">
            {/* Quest Completion Rates */}
            <Card>
              <CardHeader>
                <CardTitle>Quest Completion Rates</CardTitle>
                <CardDescription>
                  Performance of different quest types
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <RadialBarChart
                    cx="50%"
                    cy="50%"
                    innerRadius="10%"
                    outerRadius="90%"
                    data={questCompletionData}
                  >
                    <RadialBar dataKey="value" cornerRadius={10} />
                    <Tooltip />
                    <Legend
                      iconSize={10}
                      layout="vertical"
                      verticalAlign="middle"
                      align="right"
                    />
                  </RadialBarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Channel Performance */}
            <Card>
              <CardHeader>
                <CardTitle>Channel Performance</CardTitle>
                <CardDescription>
                  User acquisition and conversion by channel
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {channelData.map((channel, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium">{channel.channel}</span>
                        <div className="flex items-center gap-4">
                          <span className="text-muted-foreground">
                            {channel.users.toLocaleString()} users
                          </span>
                          <Badge variant="outline">
                            {channel.conversion}% CVR
                          </Badge>
                        </div>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-muted">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{
                            width: `${(channel.users / 3420) * 100}%`,
                          }}
                          transition={{ duration: 0.5, delay: index * 0.1 }}
                          className="h-full bg-primary"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Feature Impact Treemap */}
          <Card>
            <CardHeader>
              <CardTitle>Feature Impact Analysis</CardTitle>
              <CardDescription>
                Relative engagement and growth by feature
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
                {treemapData.map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                    className="relative cursor-pointer rounded-lg border p-4 transition-shadow hover:shadow-lg"
                    style={{
                      backgroundColor: `rgba(59, 130, 246, ${0.1 + (item.size / 4500) * 0.3})`,
                      borderColor: `rgba(59, 130, 246, ${0.3 + (item.size / 4500) * 0.4})`,
                    }}
                  >
                    <div className="space-y-1">
                      <p className="text-sm font-medium">{item.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {item.size} users
                      </p>
                      <Badge variant="secondary" className="text-xs">
                        {item.growth > 20 ? (
                          <TrendingUp className="mr-1 h-3 w-3" />
                        ) : (
                          <ArrowUp className="mr-1 h-3 w-3" />
                        )}
                        +{item.growth}%
                      </Badge>
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="attribution" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Attribution Comparison</CardTitle>
                  <CardDescription>
                    Activation rates with vs without gamification
                  </CardDescription>
                </div>
                <Badge variant="secondary" className="gap-1">
                  <Info className="h-3 w-3" />
                  95% Confidence
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={activationData}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    className="stroke-muted"
                  />
                  <XAxis dataKey="name" className="text-xs" />
                  <YAxis className="text-xs" />
                  <Tooltip content={<CustomTooltip />} />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="withGameification"
                    stroke="#10b981"
                    strokeWidth={3}
                    name="With Gamification"
                  />
                  <Line
                    type="monotone"
                    dataKey="withoutGameification"
                    stroke="#ef4444"
                    strokeWidth={3}
                    name="Without Gamification"
                  />
                  {/* Confidence band */}
                  <defs>
                    <linearGradient
                      id="confidenceBand"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                      <stop
                        offset="95%"
                        stopColor="#10b981"
                        stopOpacity={0.1}
                      />
                    </linearGradient>
                  </defs>
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid gap-4 lg:grid-cols-3">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Lift Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Activation</span>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary">+114%</Badge>
                      <ArrowUp className="h-4 w-4 text-green-500" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Retention (Day 7)</span>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary">+67%</Badge>
                      <ArrowUp className="h-4 w-4 text-green-500" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Feature Adoption</span>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary">+89%</Badge>
                      <ArrowUp className="h-4 w-4 text-green-500" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Time to Value</span>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary">-42%</Badge>
                      <ArrowDown className="h-4 w-4 text-green-500" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">
                  Statistical Significance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span>Sample Size</span>
                      <span className="font-medium">12,485 users</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Control Group</span>
                      <span className="font-medium">6,242 users</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Test Group</span>
                      <span className="font-medium">6,243 users</span>
                    </div>
                  </div>
                  <Separator />
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span>P-value</span>
                      <Badge variant="secondary">{'< 0.001'}</Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span>Power</span>
                      <Badge variant="secondary">99.2%</Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Segment Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>New Users</span>
                      <span className="font-medium text-green-600">+128%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-muted">
                      <div className="h-full w-[85%] bg-green-500" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Returning Users</span>
                      <span className="font-medium text-green-600">+92%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-muted">
                      <div className="h-full w-[72%] bg-green-500" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Power Users</span>
                      <span className="font-medium text-green-600">+45%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-muted">
                      <div className="h-full w-[55%] bg-green-500" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="cohorts" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Cohort Retention Analysis</CardTitle>
              <CardDescription>
                User retention by weekly cohorts
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <div className="min-w-[600px]">
                  <div className="mb-2 grid grid-cols-7 gap-1">
                    <div className="text-sm font-medium">Cohort</div>
                    <div className="text-center text-sm text-muted-foreground">
                      Week 1
                    </div>
                    <div className="text-center text-sm text-muted-foreground">
                      Week 2
                    </div>
                    <div className="text-center text-sm text-muted-foreground">
                      Week 3
                    </div>
                    <div className="text-center text-sm text-muted-foreground">
                      Week 4
                    </div>
                    <div className="text-center text-sm text-muted-foreground">
                      Week 5
                    </div>
                    <div className="text-center text-sm text-muted-foreground">
                      Week 6
                    </div>
                  </div>
                  {cohortData.map((cohort, index) => (
                    <motion.div
                      key={cohort.cohort}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="mb-1 grid grid-cols-7 gap-1"
                    >
                      <div className="py-2 text-sm">{cohort.cohort}</div>
                      <CohortCell value={cohort.week1} max={100} />
                      <CohortCell value={cohort.week2} max={100} />
                      <CohortCell value={cohort.week3} max={100} />
                      <CohortCell value={cohort.week4} max={100} />
                      <CohortCell value={cohort.week5} max={100} />
                      <CohortCell value={cohort.week6} max={100} />
                    </motion.div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Retention Insights</CardTitle>
                <CardDescription>
                  Key retention metrics and trends
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">
                        Day 1 Retention
                      </span>
                      <Badge variant="secondary">92%</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">
                        Day 7 Retention
                      </span>
                      <Badge variant="secondary">78%</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">
                        Day 30 Retention
                      </span>
                      <Badge variant="secondary">52%</Badge>
                    </div>
                  </div>
                  <Separator />
                  <div className="space-y-2">
                    <p className="text-sm font-medium">Retention Drivers</p>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm">
                        <Trophy className="h-4 w-4 text-yellow-500" />
                        <span>Quest completion: +24% retention</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Users className="h-4 w-4 text-blue-500" />
                        <span>Referral made: +31% retention</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Zap className="h-4 w-4 text-purple-500" />
                        <span>Widget interaction: +18% retention</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Cohort Comparison</CardTitle>
                <CardDescription>
                  Performance trends across cohorts
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart
                    data={[
                      {
                        metric: 'Activation',
                        current: 88,
                        previous: 72,
                        average: 75,
                      },
                      {
                        metric: 'Week 1',
                        current: 82,
                        previous: 68,
                        average: 70,
                      },
                      {
                        metric: 'Week 2',
                        current: 71,
                        previous: 55,
                        average: 58,
                      },
                      {
                        metric: 'Week 4',
                        current: 58,
                        previous: 42,
                        average: 45,
                      },
                    ]}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      className="stroke-muted"
                    />
                    <XAxis dataKey="metric" className="text-xs" />
                    <YAxis className="text-xs" />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend />
                    <Bar
                      dataKey="current"
                      fill="#10b981"
                      name="Current Cohort"
                    />
                    <Bar
                      dataKey="previous"
                      fill="#3b82f6"
                      name="Previous Cohort"
                    />
                    <Bar dataKey="average" fill="#6b7280" name="6-Month Avg" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="funnels" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Conversion Funnels</CardTitle>
              <CardDescription>
                User journey through key conversion points
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Onboarding Funnel */}
                <div>
                  <h4 className="mb-3 text-sm font-semibold">
                    Onboarding Flow
                  </h4>
                  <div className="space-y-2">
                    {[
                      { step: 'Sign Up', users: 10000, rate: 100 },
                      { step: 'Profile Setup', users: 8500, rate: 85 },
                      { step: 'First Quest Started', users: 7200, rate: 72 },
                      { step: 'First Quest Completed', users: 6100, rate: 61 },
                      { step: 'Second Quest Started', users: 4800, rate: 48 },
                    ].map((step, index) => (
                      <div key={index} className="relative">
                        <div className="mb-1 flex items-center justify-between">
                          <span className="text-sm font-medium">
                            {step.step}
                          </span>
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-muted-foreground">
                              {step.users.toLocaleString()} users
                            </span>
                            <Badge variant="outline">{step.rate}%</Badge>
                          </div>
                        </div>
                        <div className="h-8 overflow-hidden rounded bg-muted">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${step.rate}%` }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="h-full bg-gradient-to-r from-green-500 to-green-600"
                          />
                        </div>
                        {index < 4 && (
                          <div className="absolute -bottom-1 left-[50%] -translate-x-1/2 transform text-xs text-muted-foreground">
                            <ChevronRight className="h-4 w-4" />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Referral Funnel */}
                <div>
                  <h4 className="mb-3 text-sm font-semibold">Referral Flow</h4>
                  <div className="space-y-2">
                    {[
                      { step: 'Referral Page Viewed', users: 5000, rate: 100 },
                      {
                        step: 'Referral Link Generated',
                        users: 3200,
                        rate: 64,
                      },
                      { step: 'Link Shared', users: 2100, rate: 42 },
                      { step: 'Friend Clicked', users: 1500, rate: 30 },
                      { step: 'Friend Signed Up', users: 480, rate: 9.6 },
                    ].map((step, index) => (
                      <div key={index} className="relative">
                        <div className="mb-1 flex items-center justify-between">
                          <span className="text-sm font-medium">
                            {step.step}
                          </span>
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-muted-foreground">
                              {step.users.toLocaleString()} users
                            </span>
                            <Badge variant="outline">{step.rate}%</Badge>
                          </div>
                        </div>
                        <div className="h-8 overflow-hidden rounded bg-muted">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${step.rate}%` }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="h-full bg-gradient-to-r from-purple-500 to-purple-600"
                          />
                        </div>
                        {index < 4 && (
                          <div className="absolute -bottom-1 left-[50%] -translate-x-1/2 transform text-xs text-muted-foreground">
                            <ChevronRight className="h-4 w-4" />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Drop-off Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Sign Up → Profile</span>
                      <Badge variant="destructive">-15%</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Consider simplifying profile setup or making it optional
                    </p>
                  </div>
                  <Separator />
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">First → Second Quest</span>
                      <Badge variant="destructive">-21%</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Add more guidance or incentives for quest continuation
                    </p>
                  </div>
                  <Separator />
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Link Generated → Shared</span>
                      <Badge variant="destructive">-34%</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Improve sharing UX and add social proof elements
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">
                  Conversion Optimization
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">
                        Time to First Quest
                      </span>
                      <span className="text-sm">3.2 min avg</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-muted">
                      <div className="h-full w-[68%] bg-green-500" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">
                        Quest Completion Time
                      </span>
                      <span className="text-sm">8.5 min avg</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-muted">
                      <div className="h-full w-[82%] bg-blue-500" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">
                        Referral Conversion
                      </span>
                      <span className="text-sm">32% rate</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-muted">
                      <div className="h-full w-[32%] bg-purple-500" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
