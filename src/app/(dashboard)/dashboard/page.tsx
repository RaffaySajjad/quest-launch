'use client'

import { MetricCard } from '@/components/ui/metric-card'
import { SectionHeader } from '@/components/ui/section-header'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import {
  staggerContainer,
  staggerItem,
  getMotionSafeVariants,
} from '@/lib/motion'
import { useEnterpriseStore } from '@/lib/enterprise-store'
import {
  TrendingUp,
  Users,
  Target,
  Sparkles,
  Puzzle,
  Trophy,
  ArrowRight,
  BookOpen,
  BarChart3,
  Wand2,
  PenTool,
  Share2,
  CheckCircle,
  Activity,
  Plug,
  LogIn,
  LogOut,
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

function formatTimeAgo(iso: string) {
  const time = new Date(iso).getTime()
  if (Number.isNaN(time)) return ''
  const diffSeconds = Math.floor((Date.now() - time) / 1000)
  if (diffSeconds < 60) return 'just now'
  const diffMinutes = Math.floor(diffSeconds / 60)
  if (diffMinutes < 60) return `${diffMinutes} minute${diffMinutes === 1 ? '' : 's'} ago`
  const diffHours = Math.floor(diffMinutes / 60)
  if (diffHours < 24) return `${diffHours} hour${diffHours === 1 ? '' : 's'} ago`
  const diffDays = Math.floor(diffHours / 24)
  return `${diffDays} day${diffDays === 1 ? '' : 's'} ago`
}

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/)
  if (parts.length === 0) return ''
  const first = parts[0]?.[0] || ''
  const last = parts.length > 1 ? parts[parts.length - 1]?.[0] || '' : ''
  return (first + last).toUpperCase()
}

function getEventIcon(type: string) {
  switch (type) {
    case 'quest_completed':
      return CheckCircle
    case 'quest_created':
    case 'quest_updated':
    case 'quest_assigned':
      return PenTool
    case 'campaign_created':
    case 'campaign_launched':
    case 'campaign_completed':
      return Target
    case 'widget_created':
    case 'widget_updated':
    case 'widget_published':
      return Puzzle
    case 'content_generated':
      return Sparkles
    case 'referral_made':
    case 'referral_completed':
    case 'tier_achieved':
      return Share2
    case 'achievement_unlocked':
      return Trophy
    case 'integration_connected':
      return Plug
    case 'user_login':
      return LogIn
    case 'user_logout':
      return LogOut
    default:
      return Activity
  }
}

function getEventLink(evt: any) {
  const m = evt.metadata || {}
  if (m.questId) return `/campaigns?quest=${m.questId}`
  if (m.campaignId) return `/campaigns?campaign=${m.campaignId}`
  if (m.widgetId) return `/widgets?widget=${m.widgetId}`
  if (m.playbookId) return `/playbooks?playbook=${m.playbookId}`
  if (m.integrationId) return `/settings`
  return undefined
}

function getEventColorClasses(type: string): { container: string; icon: string } {
  switch (type) {
    case 'quest_completed':
      return { container: 'bg-green-500/10', icon: 'text-green-600' }
    case 'quest_created':
    case 'quest_updated':
    case 'quest_assigned':
      return { container: 'bg-blue-500/10', icon: 'text-blue-600' }
    case 'campaign_created':
    case 'campaign_launched':
    case 'campaign_completed':
      return { container: 'bg-purple-500/10', icon: 'text-purple-600' }
    case 'widget_created':
    case 'widget_updated':
    case 'widget_published':
      return { container: 'bg-indigo-500/10', icon: 'text-indigo-600' }
    case 'content_generated':
      return { container: 'bg-amber-500/10', icon: 'text-amber-600' }
    case 'referral_made':
    case 'referral_completed':
    case 'tier_achieved':
      return { container: 'bg-pink-500/10', icon: 'text-pink-600' }
    case 'achievement_unlocked':
      return { container: 'bg-yellow-500/10', icon: 'text-yellow-600' }
    case 'integration_connected':
      return { container: 'bg-teal-500/10', icon: 'text-teal-600' }
    case 'user_login':
    case 'user_logout':
      return { container: 'bg-slate-500/10', icon: 'text-slate-600' }
    default:
      return { container: 'bg-primary/10', icon: 'text-primary' }
  }
}

export default function DashboardPage() {
  const router = useRouter()
  const { campaigns, quests, widgets, users, activityEvents } = useEnterpriseStore()

  // Calculate metrics
  const activeCampaigns = campaigns.filter((c) => c.status === 'Active').length
  const completedQuests = quests.filter((q) => q.status === 'Done').length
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
              <div className="flex items-center justify-between">
                <CardTitle>Recent Activity</CardTitle>
                <Button variant="ghost" size="sm" onClick={() => router.push('/activity')}>
                  View all
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {activityEvents.slice(0, 8).map((evt) => {
                  const user = users.find((u) => u.id === evt.userId)
                  const displayName = evt.userName || user?.name || 'Someone'
                  const initials = getInitials(displayName)
                  const xp = evt.metadata?.xpEarned as number | undefined
                  const link = getEventLink(evt)
                  const Icon = getEventIcon(evt.type)
                  const colors = getEventColorClasses(evt.type)
                  return (
                    <div key={evt.id} className="flex items-center gap-3 rounded-md p-2 hover:bg-muted/40">
                      <div className={`flex h-8 w-8 items-center justify-center rounded-md ${colors.container}`}>
                        <Icon className={`h-4 w-4 ${colors.icon}`} />
                      </div>
                      {user?.id ? (
                        <a
                          href={`/activity?user=${user.id}`}
                          onClick={(e) => { e.preventDefault(); router.push(`/activity?user=${user.id}`) }}
                          aria-label={`Filter activity by ${displayName}`}
                          className="rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
                        >
                          <Avatar className="h-8 w-8">
                            <AvatarFallback className="text-xs">{initials}</AvatarFallback>
                          </Avatar>
                        </a>
                      ) : (
                        <Avatar className="h-8 w-8">
                            <AvatarFallback className="text-xs">{initials}</AvatarFallback>
                          </Avatar>
                      )}
                      <div className="flex-1 space-y-1">
                        <p className="text-sm">
                          {user?.id ? (
                            <a
                              href={`/activity?user=${user.id}`}
                              onClick={(e) => { e.preventDefault(); router.push(`/activity?user=${user.id}`) }}
                              className="font-medium underline-offset-2 hover:underline"
                            >
                              {displayName}
                            </a>
                          ) : (
                            <span className="font-medium">{displayName}</span>
                          )}{' '}
                          {evt.title ? evt.title.toLowerCase() : ''}
                          {evt.description && (
                            <>
                              {': '}
                              <span className="font-medium">{evt.description}</span>
                            </>
                          )}
                          {typeof xp === 'number' && xp > 0 && (
                            <Badge variant="secondary" className="ml-2">+{xp} XP</Badge>
                          )}
                        </p>
                        <p className="text-xs text-muted-foreground">{formatTimeAgo(evt.timestamp)}</p>
                      </div>
                      {link && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          aria-label="Open"
                          onClick={() => router.push(link)}
                        >
                          <ArrowRight className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  )
                })}
                {activityEvents.length === 0 && (
                  <div className="text-sm text-muted-foreground">No recent activity yet.</div>
                )}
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