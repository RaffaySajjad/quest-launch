'use client'

import React from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEnterpriseStore } from '@/lib/enterprise-store'
import { SectionHeader } from '@/components/ui/section-header'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  Target,
  Sparkles,
  Puzzle,
  Trophy,
  Share2,
  CheckCircle,
  Activity,
  Plug,
  LogIn,
  LogOut,
  ArrowLeft,
  ArrowRight,
} from 'lucide-react'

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
      return ArrowRight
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

export default function ActivityPage() {
  const router = useRouter()
  const params = useSearchParams()
  const userFilter = params.get('user') || ''
  const { activityEvents, users } = useEnterpriseStore()

  const events = React.useMemo(() => {
    if (!userFilter) return activityEvents
    return activityEvents.filter((e) => e.userId === userFilter)
  }, [activityEvents, userFilter])

  const selectedUser = userFilter ? users.find((u) => u.id === userFilter) : undefined

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Activity"
        description={selectedUser ? `Filtered by ${selectedUser.name}` : 'All recent activity across your workspace'}
      />

      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" onClick={() => router.push('/dashboard')}>
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to Dashboard
        </Button>
        {selectedUser && (
          <Button variant="ghost" size="sm" onClick={() => router.push('/activity')}>
            Clear filter
          </Button>
        )}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Activity ({events.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {events.map((evt) => {
              const user = users.find((u) => u.id === evt.userId)
              const name = evt.userName || user?.name || 'Someone'
              const initials = getInitials(name)
              const xp = evt.metadata?.xpEarned as number | undefined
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
                      aria-label={`Filter activity by ${name}`}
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
                          {name}
                        </a>
                      ) : (
                        <span className="font-medium">{name}</span>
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
                </div>
              )
            })}

            {events.length === 0 && (
              <div className="text-sm text-muted-foreground">No activity to show.</div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}


