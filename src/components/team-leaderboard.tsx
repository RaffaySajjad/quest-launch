'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Crown, TrendingUp, Award } from 'lucide-react'
import { cn } from '@/lib/utils'
import { motion } from 'framer-motion'

export interface TeamMember {
  id: string
  name: string
  avatar?: string
  initials: string
  xp: number
  weeklyXp: number
  rank: number
  streak: number
  badges: string[]
}

interface TeamLeaderboardProps {
  members: TeamMember[]
  timeframe?: 'week' | 'month' | 'all'
}

export function TeamLeaderboard({
  members,
  timeframe = 'week',
}: TeamLeaderboardProps) {
  const sortedMembers = [...members].sort((a, b) => b.weeklyXp - a.weeklyXp)
  const maxXp = Math.max(...members.map((m) => m.weeklyXp))

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Team Leaderboard</span>
          <Badge variant="secondary" className="font-normal">
            This {timeframe}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {sortedMembers.map((member, index) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className={cn(
                'flex items-center gap-3 rounded-lg p-3 transition-colors',
                index === 0 && 'border border-primary/20 bg-primary/5'
              )}
            >
              <div className="relative">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={member.avatar} />
                  <AvatarFallback>{member.initials}</AvatarFallback>
                </Avatar>
                {index === 0 && (
                  <div className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-yellow-500">
                    <Crown className="h-2.5 w-2.5 text-white" />
                  </div>
                )}
              </div>

              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium">{member.name}</p>
                  <div className="flex items-center gap-2">
                    {member.streak > 0 && (
                      <Badge variant="outline" className="gap-1 text-xs">
                        <TrendingUp className="h-3 w-3" />
                        {member.streak} day streak
                      </Badge>
                    )}
                    <Badge
                      variant={index === 0 ? 'default' : 'secondary'}
                      className="text-xs font-bold"
                    >
                      {member.weeklyXp.toLocaleString()} XP
                    </Badge>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Progress
                    value={(member.weeklyXp / maxXp) * 100}
                    className="h-1.5 flex-1"
                  />
                  <span className="text-xs text-muted-foreground">
                    #{index + 1}
                  </span>
                </div>

                {member.badges.length > 0 && (
                  <div className="flex gap-1 pt-1">
                    {member.badges.slice(0, 3).map((badge, i) => (
                      <div
                        key={i}
                        className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/10"
                        title={badge}
                      >
                        <Award className="h-3 w-3 text-primary" />
                      </div>
                    ))}
                    {member.badges.length > 3 && (
                      <span className="text-xs text-muted-foreground">
                        +{member.badges.length - 3}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
