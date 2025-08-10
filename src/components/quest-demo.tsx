'use client'

import * as React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { motion } from 'framer-motion'
import { 

  Users, 
  Clock, 
  CheckCircle, 
  Zap,
  Target
} from 'lucide-react'

interface Quest {
  id: number
  title: string
  description: string
  xp: number
  progress: number
  status: 'active' | 'completed'
  participants: number
  deadline: string
}

interface QuestDemoProps {
  quests: Quest[]
}

export function QuestDemo({ quests }: Readonly<QuestDemoProps>) {
  const [selectedQuest, setSelectedQuest] = React.useState(0)

  React.useEffect(() => {
    const interval = setInterval(() => {
      setSelectedQuest((prev) => (prev + 1) % quests.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [quests.length])

  return (
    <div className="space-y-4">
      {/* Quest Cards */}
      <div className="space-y-3">
        {quests.map((quest, index) => (
          <motion.div
            key={quest.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ 
              opacity: 1, 
              x: 0,
              scale: selectedQuest === index ? 1.02 : 1,
            }}
            transition={{ delay: index * 0.1, duration: 0.3 }}
            className={`cursor-pointer transition-all duration-300 ${
              selectedQuest === index ? 'ring-2 ring-primary/20' : ''
            }`}
            onClick={() => setSelectedQuest(index)}
          >
            <Card className={`hover:shadow-md transition-all duration-300 ${
              quest.status === 'completed' ? 'bg-green-50/50 dark:bg-green-950/20' : ''
            }`}>
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${
                      quest.status === 'completed' 
                        ? 'bg-green-100 dark:bg-green-900/30' 
                        : 'bg-primary/10'
                    }`}>
                      {quest.status === 'completed' ? (
                        <CheckCircle className="h-4 w-4 text-green-600" />
                      ) : (
                        <Target className="h-4 w-4 text-primary" />
                      )}
                    </div>
                    <div>
                      <CardTitle className="text-sm font-medium">
                        {quest.title}
                      </CardTitle>
                      <p className="text-xs text-muted-foreground mt-1">
                        {quest.description}
                      </p>
                    </div>
                  </div>
                  <Badge variant={quest.status === 'completed' ? 'default' : 'secondary'} className="text-xs">
                    <Zap className="h-3 w-3 mr-1" />
                    {quest.xp} XP
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-3">
                  {/* Progress Bar */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-medium">{quest.progress}%</span>
                    </div>
                    <Progress 
                      value={quest.progress} 
                      className="h-2"
                    />
                  </div>

                  {/* Quest Stats */}
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Users className="h-3 w-3" />
                        <span>{quest.participants} team members</span>
                      </div>
                      <div className="flex items-center gap-1 text-muted-foreground">
                        <Clock className="h-3 w-3" />
                        <span>{quest.deadline}</span>
                      </div>
                    </div>
                  </div>

                  {/* Team Avatars */}
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-2">
                      {Array.from({ length: Math.min(quest.participants, 4) }).map((_, i) => (
                        <Avatar key={`avatar-${quest.id}-${i}`} className="h-6 w-6 border-2 border-background">
                          <AvatarFallback className="text-xs">
                            {String.fromCharCode(65 + i)}
                          </AvatarFallback>
                        </Avatar>
                      ))}
                      {quest.participants > 4 && (
                        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-muted text-xs font-medium border-2 border-background">
                          +{quest.participants - 4}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Demo Indicators */}
      <div className="flex justify-center gap-2 pt-2">
        {quests.map((_, index) => (
          <button
            key={`indicator-${index}`}
            className={`h-2 w-2 rounded-full transition-all duration-300 ${
              selectedQuest === index 
                ? 'bg-primary w-6' 
                : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
            }`}
            onClick={() => setSelectedQuest(index)}
          />
        ))}
      </div>
    </div>
  )
}