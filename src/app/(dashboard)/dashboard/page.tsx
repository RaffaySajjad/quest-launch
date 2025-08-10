'use client'

import { MetricCard } from '@/components/ui/metric-card'
import { SectionHeader } from '@/components/ui/section-header'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { SkeletonBlock } from '@/components/ui/skeleton-block'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import {
  staggerContainer,
  staggerItem,
  cardHover,
  getMotionSafeVariants,
} from '@/lib/motion'
import { useDemoStore } from '@/lib/store'
import {
  TrendingUp,
  Users,
  Target,
  Sparkles,
  Plus,
  Puzzle,
  FileText,
  Trophy,
  CheckCircle,
  Clock,
  ArrowRight,
} from 'lucide-react'
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import React from 'react'

// Mock data for charts
const engagementData = [
  { day: 'Mon', value: 65 },
  { day: 'Tue', value: 72 },
  { day: 'Wed', value: 78 },
  { day: 'Thu', value: 82 },
  { day: 'Fri', value: 91 },
  { day: 'Sat', value: 84 },
  { day: 'Sun', value: 88 },
]

const activationData = [
  { month: 'Jan', rate: 42 },
  { month: 'Feb', rate: 48 },
  { month: 'Mar', rate: 56 },
  { month: 'Apr', rate: 63 },
  { month: 'May', rate: 71 },
  { month: 'Jun', rate: 78 },
]

// Mock activity data
const recentActivity = [
  {
    id: 1,
    type: 'quest_completed',
    user: 'Sarah Chen',
    avatar: 'SC',
    action: 'completed quest',
    target: '"Launch Week Sprint"',
    xp: 500,
    time: '2 minutes ago',
  },
  {
    id: 2,
    type: 'widget_published',
    user: 'Alex Kim',
    avatar: 'AK',
    action: 'published widget',
    target: '"Summer Challenge"',
    time: '15 minutes ago',
  },
  {
    id: 3,
    type: 'campaign_created',
    user: 'Jordan Lee',
    avatar: 'JL',
    action: 'created campaign',
    target: '"Product Hunt Launch"',
    time: '1 hour ago',
  },
  {
    id: 4,
    type: 'referral_milestone',
    user: 'Maya Patel',
    avatar: 'MP',
    action: 'reached milestone',
    target: '50 referrals',
    time: '3 hours ago',
  },
]

export default function DashboardPage() {
  const [isLoading, setIsLoading] = React.useState(true)
  const router = useRouter()
  const { activityEvents, quests, campaigns, users } = useDemoStore()

  React.useEffect(() => {
    // Simulate data loading
    const timer = setTimeout(() => setIsLoading(false), 1000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <motion.div
      variants={getMotionSafeVariants(staggerContainer)}
      initial="initial"
      animate="animate"
      className="space-y-6"
    >
      {/* Header */}
      <motion.div variants={getMotionSafeVariants(staggerItem)} data-tour="dashboard-welcome">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="mt-1 text-muted-foreground">
          Track your marketing gamification performance at a glance
        </p>
      </motion.div>

      {/* Key Metrics */}
      <motion.div
        variants={getMotionSafeVariants(staggerItem)}
        className="grid gap-4 md:grid-cols-2 lg:grid-cols-4"
      >
        <MetricCard
          title="Campaigns Active"
          value={isLoading ? <SkeletonBlock lines={1} /> : '12'}
          change={{ value: 15, label: 'vs last month' }}
          chart={
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={engagementData}>
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          }
        />

        <MetricCard
          title="Engagement Rate"
          value={isLoading ? <SkeletonBlock lines={1} /> : '84%'}
          change={{ value: 8, label: 'increase' }}
          chart={
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={engagementData}>
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="hsl(var(--primary))"
                  fill="hsl(var(--primary) / 0.2)"
                />
              </AreaChart>
            </ResponsiveContainer>
          }
        />

        <MetricCard
          title="Activation Uplift"
          value={isLoading ? <SkeletonBlock lines={1} /> : '+32%'}
          change={{ value: 12, label: 'improvement' }}
          chart={
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={activationData}>
                <Line
                  type="monotone"
                  dataKey="rate"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          }
        />

        <MetricCard
          title="Referrals This Week"
          value={isLoading ? <SkeletonBlock lines={1} /> : '234'}
          change={{ value: 23, label: 'growth' }}
          chart={
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={engagementData}>
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="hsl(var(--primary))"
                  fill="hsl(var(--primary) / 0.2)"
                />
              </AreaChart>
            </ResponsiveContainer>
          }
        />
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Activity */}
        <motion.div variants={staggerItem}>
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Recent Activity</span>
                <Button variant="ghost" size="sm">
                  View All
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <motion.div
                    key={activity.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-4"
                  >
                    <Avatar className="h-9 w-9">
                      <AvatarImage src={`/avatar-${activity.id}.png`} />
                      <AvatarFallback className="text-xs">
                        {activity.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 space-y-1">
                      <p className="text-sm">
                        <span className="font-medium">{activity.user}</span>{' '}
                        <span className="text-muted-foreground">
                          {activity.action}
                        </span>{' '}
                        <span className="font-medium">{activity.target}</span>
                      </p>
                      <div className="flex items-center gap-2">
                        <p className="text-xs text-muted-foreground">
                          {activity.time}
                        </p>
                        {activity.xp && (
                          <Badge variant="secondary" className="text-xs">
                            +{activity.xp} XP
                          </Badge>
                        )}
                      </div>
                    </div>
                    {activity.type === 'quest_completed' && (
                      <CheckCircle className="h-4 w-4 text-green-600" />
                    )}
                    {activity.type === 'referral_milestone' && (
                      <Trophy className="h-4 w-4 text-yellow-600" />
                    )}
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Quick Actions */}
        <motion.div variants={staggerItem}>
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3">
                <Button
                  variant="outline"
                  className="h-auto justify-start gap-3 p-4"
                  onClick={() => router.push('/campaigns/new')}
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Target className="h-5 w-5 text-primary" />
                  </div>
                  <div className="text-left">
                    <div className="font-medium">New Campaign</div>
                    <div className="text-xs text-muted-foreground">
                      Create a quest-based campaign
                    </div>
                  </div>
                </Button>

                <Button
                  variant="outline"
                  className="h-auto justify-start gap-3 p-4"
                  onClick={() => router.push('/widgets/new')}
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Puzzle className="h-5 w-5 text-primary" />
                  </div>
                  <div className="text-left">
                    <div className="font-medium">Create Widget</div>
                    <div className="text-xs text-muted-foreground">
                      Build an interactive challenge
                    </div>
                  </div>
                </Button>

                <Button
                  variant="outline"
                  className="h-auto justify-start gap-3 p-4"
                  onClick={() => router.push('/playbooks')}
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                  <div className="text-left">
                    <div className="font-medium">Browse Playbooks</div>
                    <div className="text-xs text-muted-foreground">
                      Use pre-built templates
                    </div>
                  </div>
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  )
}
