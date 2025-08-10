'use client'

import * as React from 'react'
import { SectionHeader } from '@/components/ui/section-header'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { KanbanBoard, type KanbanColumn } from '@/components/kanban-board'
import { TeamLeaderboard, type TeamMember } from '@/components/team-leaderboard'
import { QuestListView } from '@/components/quest-list-view'
import { type Quest } from '@/components/quest-card'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Search, Users, LayoutGrid, List } from 'lucide-react'
import { toast } from '@/hooks/use-toast'
import { triggerQuestConfetti } from '@/lib/confetti'
import {
  staggerContainer,
  staggerItem,
  getMotionSafeVariants,
} from '@/lib/motion'

// Mock data
const mockQuests: Quest[] = [
  {
    id: '1',
    title: 'Create landing page copy',
    description:
      'Write compelling copy for the new product launch landing page',
    assignee: { name: 'Sarah Chen', initials: 'SC' },
    xp: 300,
    dueDate: 'Dec 15',
    tags: ['copywriting', 'launch'],
    status: 'in_progress',
    priority: 'high',
  },
  {
    id: '2',
    title: 'Design social media campaign',
    description: 'Create visuals and copy for Instagram and Twitter campaign',
    assignee: { name: 'Alex Kim', initials: 'AK' },
    xp: 500,
    dueDate: 'Dec 18',
    tags: ['social', 'design'],
    status: 'backlog',
    priority: 'medium',
  },
  {
    id: '3',
    title: 'Set up email automation',
    description: 'Configure drip campaign for new user onboarding',
    assignee: { name: 'Jordan Lee', initials: 'JL' },
    xp: 400,
    dueDate: 'Dec 20',
    tags: ['email', 'automation'],
    status: 'review',
  },
  {
    id: '4',
    title: 'Write blog post series',
    description: 'Create 3-part blog series on product features',
    assignee: { name: 'Maya Patel', initials: 'MP' },
    xp: 600,
    dueDate: 'Dec 22',
    tags: ['content', 'blog'],
    status: 'in_progress',
    priority: 'medium',
  },
]

const mockTeamMembers: TeamMember[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    initials: 'SC',
    xp: 4500,
    weeklyXp: 1200,
    rank: 1,
    streak: 5,
    badges: ['Fast Finisher', 'Quality Champion', 'Team Player'],
  },
  {
    id: '2',
    name: 'Alex Kim',
    initials: 'AK',
    xp: 4200,
    weeklyXp: 1100,
    rank: 2,
    streak: 3,
    badges: ['Creative Genius', 'Deadline Hero'],
  },
  {
    id: '3',
    name: 'Jordan Lee',
    initials: 'JL',
    xp: 3800,
    weeklyXp: 950,
    rank: 3,
    streak: 7,
    badges: ['Consistency King', 'Automation Master'],
  },
  {
    id: '4',
    name: 'Maya Patel',
    initials: 'MP',
    xp: 3600,
    weeklyXp: 800,
    rank: 4,
    streak: 2,
    badges: ['Content Creator'],
  },
]

export default function CampaignsPage() {
  const [quests, setQuests] = React.useState(mockQuests)
  const [searchQuery, setSearchQuery] = React.useState('')
  const [showLeaderboard, setShowLeaderboard] = React.useState(true)
  const [createModalOpen, setCreateModalOpen] = React.useState(false)
  const [viewMode, setViewMode] = React.useState<'board' | 'list'>('board')

  const columns: KanbanColumn[] = [
    {
      id: 'backlog',
      title: 'Backlog',
      count: quests.filter((q) => q.status === 'backlog').length,
      quests: quests.filter((q) => q.status === 'backlog'),
    },
    {
      id: 'in_progress',
      title: 'In Progress',
      count: quests.filter((q) => q.status === 'in_progress').length,
      quests: quests.filter((q) => q.status === 'in_progress'),
    },
    {
      id: 'review',
      title: 'Review',
      count: quests.filter((q) => q.status === 'review').length,
      quests: quests.filter((q) => q.status === 'review'),
    },
    {
      id: 'done',
      title: 'Done',
      count: quests.filter((q) => q.status === 'done').length,
      quests: quests.filter((q) => q.status === 'done'),
    },
  ]

  const handleQuestMove = (questId: string, newStatus: Quest['status']) => {
    setQuests((prev) =>
      prev.map((quest) =>
        quest.id === questId ? { ...quest, status: newStatus } : quest
      )
    )

    // Trigger confetti if quest is marked as done
    if (newStatus === 'done') {
      triggerQuestConfetti()

      const quest = quests.find((q) => q.id === questId)
      toast({
        title: 'Quest Completed! 🎉',
        description: `${quest?.title} marked as done. +${quest?.xp || 500} XP earned!`,
      })
    }
  }

  const handleQuestDelete = (questId: string) => {
    setQuests((prev) => prev.filter((quest) => quest.id !== questId))
    toast({
      title: 'Quest deleted',
      description: 'The quest has been removed from the campaign',
    })
  }

  return (
    <motion.div
      className="flex h-full flex-col space-y-6"
      variants={getMotionSafeVariants(staggerContainer)}
      initial="initial"
      animate="animate"
    >
      {/* Header */}
      <motion.div variants={getMotionSafeVariants(staggerItem)}>
        <h1 className="mb-2 text-3xl font-bold">Campaigns</h1>
        <SectionHeader
          title="Product Launch Q4"
          description="Transform your product launch into an engaging team quest"
          action={
            <Button onClick={() => setCreateModalOpen(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Add Quest
            </Button>
          }
        />
      </motion.div>

      {/* Toolbar */}
      <motion.div
        className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
        variants={getMotionSafeVariants(staggerItem)}
      >
        <div className="flex w-full flex-col items-stretch gap-2 sm:w-auto sm:flex-row sm:items-center">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search quests..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 sm:w-64"
            />
          </div>

          <Tabs
            value={viewMode}
            onValueChange={(v) => setViewMode(v as 'board' | 'list')}
            className="w-auto"
          >
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="board" className="text-xs">
                <LayoutGrid className="mr-1.5 h-3 w-3" />
                Board
              </TabsTrigger>
              <TabsTrigger value="list" className="text-xs">
                <List className="mr-1.5 h-3 w-3" />
                List
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowLeaderboard(!showLeaderboard)}
        >
          <Users className="mr-2 h-4 w-4" />
          {showLeaderboard ? 'Hide' : 'Show'} Leaderboard
        </Button>
      </motion.div>

      {/* Main Content */}
      <motion.div
        className="flex flex-1 flex-col gap-6 overflow-hidden lg:flex-row"
        variants={getMotionSafeVariants(staggerItem)}
      >
        <div className="min-h-[400px] flex-1 overflow-x-auto lg:min-h-0">
          {viewMode === 'board' ? (
            <KanbanBoard
              columns={columns}
              onQuestMove={handleQuestMove}
              onQuestEdit={(quest) => console.log('Edit quest:', quest)}
              onQuestDelete={handleQuestDelete}
              onAddQuest={(status) => console.log('Add quest to:', status)}
            />
          ) : (
            <QuestListView
              quests={quests}
              onQuestMove={handleQuestMove}
              onQuestEdit={(quest) => console.log('Edit quest:', quest)}
              onQuestDelete={handleQuestDelete}
            />
          )}
        </div>

        <AnimatePresence>
          {showLeaderboard && (
            <motion.div
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 'auto' }}
              exit={{ opacity: 0, width: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="flex-shrink-0 lg:w-80"
            >
              <TeamLeaderboard members={mockTeamMembers} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Create Quest Modal */}
      <Dialog open={createModalOpen} onOpenChange={setCreateModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create New Quest</DialogTitle>
            <DialogDescription>
              Add a new quest to your campaign and assign XP rewards
            </DialogDescription>
          </DialogHeader>
          {/* Form would go here */}
        </DialogContent>
      </Dialog>
    </motion.div>
  )
}
