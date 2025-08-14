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
  BookOpen,
  BarChart3,
  Wand2,
  PenTool,
  Share2,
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
    time: '2 hours ago',
  },
  {
    id: 5,
    type: 'playbook_used',
    user: 'Tom Wilson',
    avatar: 'TW',
    action: 'used playbook',
    target: '"Community Activation"',
    time: '3 hours ago',
  },
]

export default function DashboardPage() {
  const router = useRouter()
  const { campaigns, quests, widgets, users } = useDemoStore()

  // Calculate metrics
  const activeCampaigns = campaigns.filter((c) => c.status === 'Active').length
  const completedQuests = quests.filter((q) => q.status === 'DONE').length
  const totalUsers = users.length
  const engagementRate = 78 // Mock calculation

  return (
    <motion.div
      variants={getMotionSafeVariants(staggerContainer)}
      initial="hidden"
      animate="show"
      className="space-y-8"
    >
      <SectionHeader
        title="Dashboard"
        description="Monitor your quest-based marketing campaigns and user engagement"
        data-tour="dashboard-welcome"
      />

      {/* Metrics Grid */}
      <motion.div
        variants={staggerItem}
        className="grid gap-6 md:grid-cols-2 lg:grid-cols-4"
      >
        <MetricCard
          title="Active Campaigns"
          value={activeCampaigns.toString()}
          icon={Target}
          trend={{ value: 12, isPositive: true }}
          description="Running campaigns"
        />
        <MetricCard
          title="Completed Quests"
          value={completedQuests.toString()}
          icon={Trophy}
          trend={{ value: 8, isPositive: true }}
          description="This week"
        />
        <MetricCard
          title="Total Users"
          value={totalUsers.toString()}
          icon={Users}
          trend={{ value: 15, isPositive: true }}
          description="Active participants"
        />
        <MetricCard
          title="Engagement Rate"
          value={`${engagementRate}%`}
          icon={TrendingUp}
          trend={{ value: 5, isPositive: true }}
          description="7-day average"
        />
      </motion.div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Engagement Chart */}
        <motion.div variants={staggerItem}>
          <Card>
            <CardHeader>
              <CardTitle>Weekly Engagement</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={engagementData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="hsl(var(--primary))"
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Activation Rate Chart */}
        <motion.div variants={staggerItem}>
          <Card>
            <CardHeader>
              <CardTitle>User Activation Rate</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={activationData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="rate"
                    stroke="hsl(var(--primary))"
                    fill="hsl(var(--primary))"
                    fillOpacity={0.3}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Bottom Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent Activity */}
        <motion.div variants={staggerItem} className="lg:col-span-2">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback className="text-xs">
                        {activity.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 space-y-1">
                      <p className="text-sm">
                        <span className="font-medium">{activity.user}</span>{' '}
                        {activity.action}{' '}
                        <span className="font-medium">{activity.target}</span>
                        {activity.xp && (
                          <Badge variant="secondary" className="ml-2">
                            +{activity.xp} XP
                          </Badge>
                        )}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {activity.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Enhanced Quick Actions */}
        <motion.div variants={staggerItem}>
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5" />
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3">
                {/* Primary Actions */}
                <Button
                  variant="outline"
                  className="h-auto justify-start gap-3 p-4 hover:border-primary/20 hover:bg-primary/5"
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
                  <ArrowRight className="ml-auto h-4 w-4 opacity-50" />
                </Button>

                <Button
                  variant="outline"
                  className="h-auto justify-start gap-3 p-4 hover:border-primary/20 hover:bg-primary/5"
                  onClick={() => router.push('/widgets/new')}
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-500/10">
                    <Puzzle className="h-5 w-5 text-purple-500" />
                  </div>
                  <div className="text-left">
                    <div className="font-medium">Create Widget</div>
                    <div className="text-xs text-muted-foreground">
                      Build an interactive challenge
                    </div>
                  </div>
                  <ArrowRight className="ml-auto h-4 w-4 opacity-50" />
                </Button>

                <Button
                  variant="outline"
                  className="h-auto justify-start gap-3 p-4 hover:border-primary/20 hover:bg-primary/5"
                  onClick={() => router.push('/content')}
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10">
                    <PenTool className="h-5 w-5 text-blue-500" />
                  </div>
                  <div className="text-left">
                    <div className="font-medium">Content Studio</div>
                    <div className="text-xs text-muted-foreground">
                      Generate AI-powered copy
                    </div>
                  </div>
                  <ArrowRight className="ml-auto h-4 w-4 opacity-50" />
                </Button>

                {/* Secondary Actions Grid */}
                <div className="grid grid-cols-2 gap-2 pt-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-auto flex-col gap-1 p-3"
                    onClick={() => router.push('/playbooks')}
                  >
                    <BookOpen className="h-4 w-4 text-orange-500" />
                    <span className="text-xs font-medium">Playbooks</span>
                  </Button>

                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-auto flex-col gap-1 p-3"
                    onClick={() => router.push('/analytics')}
                  >
                    <BarChart3 className="h-4 w-4 text-green-500" />
                    <span className="text-xs font-medium">Analytics</span>
                  </Button>

                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-auto flex-col gap-1 p-3"
                    onClick={() => router.push('/referrals')}
                  >
                    <Share2 className="h-4 w-4 text-pink-500" />
                    <span className="text-xs font-medium">Referrals</span>
                  </Button>

                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-auto flex-col gap-1 p-3"
                    onClick={() => router.push('/widgets')}
                  >
                    <Wand2 className="h-4 w-4 text-indigo-500" />
                    <span className="text-xs font-medium">Widgets</span>
                  </Button>
                </div>

                {/* Quick Stats */}
                <div className="mt-4 border-t pt-3">
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div>
                      <div className="text-lg font-bold text-primary">
                        {activeCampaigns}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Active
                      </div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-green-600">
                        {widgets.length}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        Widgets
                      </div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-orange-600">
                        {completedQuests}
                      </div>
                      <div className="text-xs text-muted-foreground">Done</div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  )
}