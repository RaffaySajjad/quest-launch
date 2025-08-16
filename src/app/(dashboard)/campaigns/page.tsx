'use client'

import * as React from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { SectionHeader } from '@/components/ui/section-header'
import { Button } from '@/components/ui/button'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { KanbanBoard, type KanbanColumn } from '@/components/kanban-board'
import { TeamLeaderboard, type TeamMember } from '@/components/team-leaderboard'
import { QuestListView } from '@/components/quest-list-view'
import { QuestEditForm } from '@/components/quest-edit-form'
import { QuestCreateForm } from '@/components/quest-create-form'
import { type Quest as QuestCardQuest } from '@/components/quest-card'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Search, Users, LayoutGrid, List, Target } from 'lucide-react'
import { toast } from '@/hooks/use-toast'
import { triggerQuestConfetti } from '@/lib/confetti'
import { useEnterpriseStore } from '@/lib/enterprise-store'
import { seedEnterpriseData } from '@/lib/demo-data-seeder'
import { useFeatureFlags } from '@/lib/feature-flags'
import type { Quest } from '@/lib/store-types'
import {
  staggerContainer,
  staggerItem,
  getMotionSafeVariants,
} from '@/lib/motion'

// Mock team members for leaderboard (will be replaced with real data later)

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
  const router = useRouter()
  const searchParams = useSearchParams()
  const {
    campaigns,
    quests: allQuests,
    users,
    createQuest,
    moveQuest,
    updateQuest,
    deleteQuest,
  } = useEnterpriseStore()
  const [selectedCampaignId, setSelectedCampaignId] = React.useState<
    string | null
  >(null)
  const [searchQuery, setSearchQuery] = React.useState('')
  const [showLeaderboard, setShowLeaderboard] = React.useState(true)
  const [createModalOpen, setCreateModalOpen] = React.useState(false)
  const [editingQuest, setEditingQuest] = React.useState<Quest | null>(null)
  const [viewMode, setViewMode] = React.useState<'board' | 'list'>('board')
  const { enableMocks } = useFeatureFlags()

  // Ensure users exist for the assignee dropdown in quest modal
  React.useEffect(() => {
    if (enableMocks && users.length === 0) {
      try {
        seedEnterpriseData()
      } catch (e) {
        // no-op
      }
    }
  }, [users.length])

  // Select the first campaign by default or from query param
  const selectedCampaign = React.useMemo(() => {
    if (campaigns.length === 0) return null
    if (selectedCampaignId) {
      return campaigns.find((c) => c.id === selectedCampaignId) || campaigns[0]
    }
    return campaigns[0]
  }, [campaigns, selectedCampaignId])

  // Auto-select first campaign when campaigns are loaded
  React.useEffect(() => {
    const paramId = searchParams.get('campaign')
    if (paramId && campaigns.some((c) => c.id === paramId)) {
      setSelectedCampaignId(paramId)
      return
    }
    if (campaigns.length > 0 && !selectedCampaignId) {
      setSelectedCampaignId(campaigns[0].id)
    }
  }, [campaigns, selectedCampaignId, searchParams])

  // Filter quests for the selected campaign
  const campaignQuests = React.useMemo(() => {
    if (!selectedCampaign) return []
    return allQuests.filter((quest) => quest.campaignId === selectedCampaign.id)
  }, [allQuests, selectedCampaign])

  // Transform store quests to quest-card format
  const transformQuest = React.useCallback(
    (quest: Quest): QuestCardQuest => {
      const assignee = users.find((u) => u.id === quest.assigneeId)
      return {
        ...quest,
        assignee: {
          name: assignee?.name || 'Unassigned',
          initials:
            assignee?.name
              .split(' ')
              .map((n) => n[0])
              .join('') || 'U',
        },
        status: quest.status
          .toLowerCase()
          .replace(' ', '_') as QuestCardQuest['status'],
        priority: quest.priority.toLowerCase() as QuestCardQuest['priority'],
      }
    },
    [users]
  )

  // Filter quests by search query
  const filteredQuests = React.useMemo(() => {
    const searchFiltered = !searchQuery
      ? campaignQuests
      : campaignQuests.filter(
          (quest) =>
            quest.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            quest.description
              .toLowerCase()
              .includes(searchQuery.toLowerCase()) ||
            quest.tags.some((tag) =>
              tag.toLowerCase().includes(searchQuery.toLowerCase())
            )
        )

    return searchFiltered.map(transformQuest)
  }, [campaignQuests, searchQuery, transformQuest])

  const columns: KanbanColumn[] = [
    {
      id: 'backlog',
      title: 'Backlog',
      count: filteredQuests.filter((q) => q.status === 'backlog').length,
      quests: filteredQuests.filter((q) => q.status === 'backlog'),
    },
    {
      id: 'in_progress',
      title: 'In Progress',
      count: filteredQuests.filter((q) => q.status === 'in_progress').length,
      quests: filteredQuests.filter((q) => q.status === 'in_progress'),
    },
    {
      id: 'review',
      title: 'Review',
      count: filteredQuests.filter((q) => q.status === 'review').length,
      quests: filteredQuests.filter((q) => q.status === 'review'),
    },
    {
      id: 'done',
      title: 'Done',
      count: filteredQuests.filter((q) => q.status === 'done').length,
      quests: filteredQuests.filter((q) => q.status === 'done'),
    },
  ]

  // Transform quest card status to store status
  const transformStatusToStore = (
    status: QuestCardQuest['status']
  ): Quest['status'] => {
    switch (status) {
      case 'backlog':
        return 'Backlog'
      case 'in_progress':
        return 'In Progress'
      case 'review':
        return 'Review'
      case 'done':
        return 'Done'
      default:
        return 'Backlog'
    }
  }

  const handleQuestMove = (
    questId: string,
    newStatus: QuestCardQuest['status']
  ) => {
    const storeStatus = transformStatusToStore(newStatus)
    moveQuest(questId, storeStatus)

    // Trigger confetti if quest is marked as done
    if (newStatus === 'done') {
      triggerQuestConfetti()

      const quest = allQuests.find((q) => q.id === questId)
      toast({
        title: 'Quest Completed! 🎉',
        description: `${quest?.title} marked as done. +${quest?.xp || 500} XP earned!`,
      })
    }
  }

  const handleQuestDelete = (questId: string) => {
    deleteQuest(questId)
    toast({
      title: 'Quest deleted',
      description: 'The quest has been removed from the campaign',
    })
  }

  const handleQuestEdit = (questCardQuest: QuestCardQuest) => {
    // Find the original quest from store
    const originalQuest = allQuests.find((q) => q.id === questCardQuest.id)
    if (originalQuest) {
      setEditingQuest(originalQuest)
    }
  }

  const handleQuestCreate = (questData: Omit<Quest, 'id' | 'createdAt'>) => {
    createQuest(questData)
    setCreateModalOpen(false)
    toast({
      title: 'Quest created! 🎯',
      description: `${questData.title} has been added to ${selectedCampaign?.name}.`,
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
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold">Campaigns</h1>
          <Button onClick={() => router.push('/campaigns/new')}>
            <Plus className="mr-2 h-4 w-4" />
            New Campaign
          </Button>
        </div>

        {/* Campaign Selector */}
        {campaigns.length > 0 ? (
          <div className="mt-6">
            <div className="flex items-center gap-4">
              <Select
                value={selectedCampaign?.id || ''}
                onValueChange={setSelectedCampaignId}
              >
                <SelectTrigger className="w-80">
                  <SelectValue placeholder="Select a campaign">
                    {selectedCampaign && (
                      <div className="flex items-center gap-3">
                        <div
                          className="h-3 w-3 rounded-full"
                          style={{ backgroundColor: selectedCampaign.color }}
                        />
                        <div className="flex flex-col items-start">
                          <span className="font-medium">
                            {selectedCampaign.name}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {selectedCampaign.type} • {selectedCampaign.status}
                          </span>
                        </div>
                      </div>
                    )}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {campaigns.map((campaign) => (
                    <SelectItem key={campaign.id} value={campaign.id}>
                      <div className="flex items-center gap-3">
                        <div
                          className="h-3 w-3 rounded-full"
                          style={{ backgroundColor: campaign.color }}
                        />
                        <div className="flex flex-col items-start">
                          <span className="font-medium">{campaign.name}</span>
                          <span className="text-xs text-muted-foreground">
                            {campaign.type} • {campaign.status}
                          </span>
                        </div>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {selectedCampaign && (
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">{selectedCampaign.type}</Badge>
                  <Badge
                    variant={
                      selectedCampaign.status === 'Active'
                        ? 'default'
                        : 'secondary'
                    }
                  >
                    {selectedCampaign.status}
                  </Badge>
                </div>
              )}
            </div>

            {selectedCampaign && (
              <div className="mt-4">
                <SectionHeader
                  title={selectedCampaign.name}
                  description={selectedCampaign.description}
                  action={
                    <Button onClick={() => setCreateModalOpen(true)}>
                      <Plus className="mr-2 h-4 w-4" />
                      Add Quest
                    </Button>
                  }
                />
              </div>
            )}
          </div>
        ) : (
          /* Empty State */
          <Card className="mt-6">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Target className="mb-4 h-12 w-12 text-muted-foreground" />
              <h3 className="mb-2 text-lg font-semibold">No campaigns yet</h3>
              <p className="mb-6 max-w-md text-center text-muted-foreground">
                Create your first campaign to start organizing your marketing
                quests and track team progress.
              </p>
              <Button onClick={() => router.push('/campaigns/new')}>
                <Plus className="mr-2 h-4 w-4" />
                Create Your First Campaign
              </Button>
            </CardContent>
          </Card>
        )}
      </motion.div>

      {/* Quest Management - Only show when campaign is selected */}
      {selectedCampaign && (
        <>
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
                  onQuestEdit={handleQuestEdit}
                  onQuestDelete={handleQuestDelete}
                  onAddQuest={(status) => {
                    // Open create modal with the specific status pre-selected
                    setCreateModalOpen(true)
                    // TODO: Pass initial status to form
                  }}
                />
              ) : (
                <QuestListView
                  quests={filteredQuests}
                  onQuestMove={handleQuestMove}
                  onQuestEdit={handleQuestEdit}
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
        </>
      )}

      {/* Create Quest Modal */}
      <Dialog open={createModalOpen} onOpenChange={setCreateModalOpen}>
        <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Create New Quest</DialogTitle>
            <DialogDescription>
              Add a new quest to your campaign and assign XP rewards
            </DialogDescription>
          </DialogHeader>

          {selectedCampaign && (
            <QuestCreateForm
              campaign={selectedCampaign}
              users={users}
              onSave={handleQuestCreate}
              onCancel={() => setCreateModalOpen(false)}
            />
          )}
        </DialogContent>
      </Dialog>

      {/* Edit Quest Modal */}
      <Dialog
        open={!!editingQuest}
        onOpenChange={(open) => !open && setEditingQuest(null)}
      >
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Quest</DialogTitle>
            <DialogDescription>
              Update quest details, assignment, and progress
            </DialogDescription>
          </DialogHeader>

          {editingQuest && (
            <QuestEditForm
              quest={editingQuest}
              users={users}
              onSave={(updates) => {
                updateQuest(editingQuest.id, updates)
                setEditingQuest(null)
                toast({
                  title: 'Quest updated',
                  description: 'Changes have been saved successfully',
                })
              }}
              onCancel={() => setEditingQuest(null)}
            />
          )}
        </DialogContent>
      </Dialog>
    </motion.div>
  )
}
