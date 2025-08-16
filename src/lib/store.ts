import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// Types for our demo entities
export interface User {
  id: string
  name: string
  email: string
  avatar: string
  role: 'Admin' | 'Editor' | 'Viewer'
  xp: number
}

export interface Quest {
  id: string
  title: string
  description: string
  assigneeId: string
  status: 'Backlog' | 'In Progress' | 'Review' | 'Done' | 'Blocked'
  xp: number
  dueDate: string
  tags: string[]
  campaignId: string
  priority: 'Low' | 'Medium' | 'High' | 'Critical'
  createdAt: string
  createdBy?: string
}

export interface Campaign {
  id: string
  name: string
  type: 'Launch' | 'Feature' | 'Referral' | 'Content' | 'Event' | 'Seasonal'
  status: 'Active' | 'Paused' | 'Completed' | 'Draft' | 'Archived'
  startDate: string
  endDate: string
  color: string
  description: string
  createdAt: string
}

export interface Widget {
  id: string
  name: string
  type: 'Interactive Challenge' | 'Referral Quest'
  status: 'Draft' | 'Published' | 'Archived'
  theme: {
    primaryColor: string
    cornerRadius: number
    density: 'compact' | 'comfortable' | 'spacious'
  }
  settings: Record<string, any>
  createdAt: string
  publishedAt?: string
}

export interface Playbook {
  id: string
  name: string
  description: string
  category: 'Launch' | 'Feature' | 'Referral' | 'Content Marketing'
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced'
  estimatedTime: string
  cover: string
  questTemplates: number
  contentBlocks: number
  widgets: number
}

export interface ActivityEvent {
  id: string
  type:
    | 'quest_completed'
    | 'widget_published'
    | 'campaign_created'
    | 'playbook_used'
    | 'referral_made'
    | 'referral_completed'
    | 'tier_achieved'
  userId: string
  title: string
  description: string
  timestamp: string
  metadata?: Record<string, any>
}

export interface ReferralTier {
  id: string
  name: string
  referralsRequired: number
  rewardType: 'percentage' | 'credit' | 'custom'
  rewardAmount: number
  rewardDescription: string
  color: string
  icon: 'crown' | 'star' | 'trophy' | 'zap'
  isActive: boolean
  createdAt: string
}

export interface Referral {
  id: string
  referrerId: string // User who made the referral
  refereeId?: string // User who was referred (null if not signed up yet)
  refereeEmail: string
  status: 'pending' | 'completed' | 'expired' | 'fraud'
  referralCode: string
  ipAddress?: string
  userAgent?: string
  createdAt: string
  completedAt?: string
  rewardClaimed: boolean
  rewardAmount?: number
  rewardType?: 'percentage' | 'credit' | 'custom'
  metadata?: Record<string, any>
}

export interface ReferralSettings {
  programName: string
  isActive: boolean
  cookieDuration: number // days
  attributionModel: 'first-touch' | 'last-touch' | 'linear'
  fraudSettings: {
    perIpLimit: number
    perIpTimeWindow: number // hours
    emailDomainBlacklist: string[]
    cooldownPeriod: number // days
    requireEmailVerification: boolean
    minimumAccountAge: number // days
    suspiciousPatternDetection: boolean
  }
  notifications: {
    emailReferrerOnSuccess: boolean
    emailRefereeWelcome: boolean
  }
  customSlug?: string
}

interface DemoStore {
  // State
  users: User[]
  quests: Quest[]
  campaigns: Campaign[]
  widgets: Widget[]
  playbooks: Playbook[]
  activityEvents: ActivityEvent[]
  referralTiers: ReferralTier[]
  referrals: Referral[]
  referralSettings: ReferralSettings

  // Actions
  addQuest: (quest: Omit<Quest, 'id' | 'createdAt'>) => void
  updateQuest: (id: string, updates: Partial<Quest>) => void
  deleteQuest: (id: string) => void
  moveQuest: (id: string, newStatus: Quest['status']) => void

  addCampaign: (campaign: Omit<Campaign, 'id' | 'createdAt'>) => void
  updateCampaign: (id: string, updates: Partial<Campaign>) => void
  deleteCampaign: (id: string) => void

  addWidget: (widget: Omit<Widget, 'id' | 'createdAt'>) => void
  updateWidget: (id: string, updates: Partial<Widget>) => void
  deleteWidget: (id: string) => void
  publishWidget: (id: string) => void

  addPlaybook: (playbook: Omit<Playbook, 'id'>) => void
  updatePlaybook: (id: string, updates: Partial<Playbook>) => void
  deletePlaybook: (id: string) => void

  addActivityEvent: (event: Omit<ActivityEvent, 'id'>) => void

  // Referral methods
  addReferralTier: (tier: Omit<ReferralTier, 'id' | 'createdAt'>) => void
  updateReferralTier: (id: string, updates: Partial<ReferralTier>) => void
  deleteReferralTier: (id: string) => void
  reorderReferralTiers: (tiers: ReferralTier[]) => void

  addReferral: (referral: Omit<Referral, 'id' | 'createdAt'>) => void
  updateReferral: (id: string, updates: Partial<Referral>) => void

  updateReferralSettings: (settings: Partial<ReferralSettings>) => void
  generateReferralCode: (userId: string) => string

  // Reset demo data
  resetDemoData: () => void
}

// Generate demo data
const generateDemoData = () => {
  const users: User[] = [
    {
      id: '1',
      name: 'Sarah Chen',
      email: 'sarah@acme.com',
      avatar: '👩‍💼',
      role: 'Admin',
      xp: 2850,
    },
    {
      id: '2',
      name: 'Marcus Rodriguez',
      email: 'marcus@acme.com',
      avatar: '👨‍💻',
      role: 'Editor',
      xp: 2240,
    },
    {
      id: '3',
      name: 'Emily Johnson',
      email: 'emily@acme.com',
      avatar: '👩‍🎨',
      role: 'Editor',
      xp: 1890,
    },
    {
      id: '4',
      name: 'David Kim',
      email: 'david@acme.com',
      avatar: '👨‍📊',
      role: 'Viewer',
      xp: 1650,
    },
  ]

  const campaigns: Campaign[] = [
    {
      id: '1',
      name: 'Product Launch Q4',
      type: 'Launch',
      status: 'Active',
      startDate: '2024-01-01',
      endDate: '2024-03-31',
      color: '#3b82f6',
      description: 'Transform your product launch into an engaging team quest',
      createdAt: '2024-01-01T00:00:00Z',
    },
    {
      id: '2',
      name: 'Feature Adoption Drive',
      type: 'Feature',
      status: 'Active',
      startDate: '2024-02-01',
      endDate: '2024-04-30',
      color: '#10b981',
      description: 'Gamify feature adoption with interactive challenges',
      createdAt: '2024-02-01T00:00:00Z',
    },
    {
      id: '3',
      name: 'Referral Boost Campaign',
      type: 'Referral',
      status: 'Paused',
      startDate: '2024-01-15',
      endDate: '2024-02-15',
      color: '#f59e0b',
      description: 'Incentivize customer referrals with rewards',
      createdAt: '2024-01-15T00:00:00Z',
    },
  ]

  const quests: Quest[] = [
    {
      id: '1',
      title: 'Design landing page hero section',
      description: 'Create compelling hero section for the new product launch',
      assigneeId: '3',
      status: 'In Progress',
      xp: 150,
      dueDate: '2024-02-15',
      tags: ['design', 'landing-page'],
      campaignId: '1',
      priority: 'High',
      createdAt: '2024-01-10T00:00:00Z',
    },
    {
      id: '2',
      title: 'Write product announcement copy',
      description:
        'Craft engaging announcement copy for social media and email',
      assigneeId: '1',
      status: 'Review',
      xp: 100,
      dueDate: '2024-02-12',
      tags: ['copywriting', 'announcement'],
      campaignId: '1',
      priority: 'High',
      createdAt: '2024-01-08T00:00:00Z',
    },
    {
      id: '3',
      title: 'Set up analytics tracking',
      description: 'Implement conversion tracking for the landing page',
      assigneeId: '2',
      status: 'Done',
      xp: 120,
      dueDate: '2024-02-10',
      tags: ['analytics', 'tracking'],
      campaignId: '1',
      priority: 'Medium',
      createdAt: '2024-01-05T00:00:00Z',
    },
    {
      id: '4',
      title: 'Create demo video',
      description: 'Produce a 2-minute product demo video',
      assigneeId: '4',
      status: 'Backlog',
      xp: 200,
      dueDate: '2024-02-20',
      tags: ['video', 'demo'],
      campaignId: '1',
      priority: 'Medium',
      createdAt: '2024-01-12T00:00:00Z',
    },
    {
      id: '5',
      title: 'Design feature tooltip',
      description: 'Create interactive tooltip for new feature',
      assigneeId: '3',
      status: 'In Progress',
      xp: 80,
      dueDate: '2024-02-18',
      tags: ['design', 'tooltip'],
      campaignId: '2',
      priority: 'Low',
      createdAt: '2024-02-01T00:00:00Z',
    },
    {
      id: '6',
      title: 'A/B test feature onboarding',
      description: 'Set up A/B test for feature adoption flow',
      assigneeId: '2',
      status: 'Backlog',
      xp: 160,
      dueDate: '2024-02-25',
      tags: ['testing', 'onboarding'],
      campaignId: '2',
      priority: 'High',
      createdAt: '2024-02-03T00:00:00Z',
    },
    {
      id: '7',
      title: 'Update referral email template',
      description: 'Refresh the referral invitation email design',
      assigneeId: '1',
      status: 'Done',
      xp: 90,
      dueDate: '2024-02-08',
      tags: ['email', 'referral'],
      campaignId: '3',
      priority: 'Medium',
      createdAt: '2024-01-20T00:00:00Z',
    },
    {
      id: '8',
      title: 'Implement referral tracking',
      description: 'Build backend tracking for referral attribution',
      assigneeId: '2',
      status: 'Done',
      xp: 180,
      dueDate: '2024-02-05',
      tags: ['backend', 'tracking'],
      campaignId: '3',
      priority: 'High',
      createdAt: '2024-01-18T00:00:00Z',
    },
    {
      id: '9',
      title: 'Create social media campaign assets',
      description: 'Design Instagram and Twitter graphics for product launch',
      assigneeId: '3',
      status: 'Backlog',
      xp: 110,
      dueDate: '2024-02-22',
      tags: ['design', 'social-media'],
      campaignId: '1',
      priority: 'High',
      createdAt: '2024-02-08T00:00:00Z',
    },
    {
      id: '10',
      title: 'Implement feature usage analytics',
      description:
        'Add tracking to measure feature adoption and usage patterns',
      assigneeId: '2',
      status: 'Backlog',
      xp: 140,
      dueDate: '2024-02-28',
      tags: ['analytics', 'tracking'],
      campaignId: '2',
      priority: 'High',
      createdAt: '2024-02-10T00:00:00Z',
    },
    {
      id: '11',
      title: 'Design referral sharing interface',
      description: 'Create intuitive UI for users to share referral links',
      assigneeId: '3',
      status: 'Review',
      xp: 95,
      dueDate: '2024-02-16',
      tags: ['design', 'ui'],
      campaignId: '3',
      priority: 'Medium',
      createdAt: '2024-02-01T00:00:00Z',
    },
    {
      id: '12',
      title: 'Write feature announcement blog post',
      description:
        'Craft compelling blog post announcing new feature capabilities',
      assigneeId: '1',
      status: 'Backlog',
      xp: 85,
      dueDate: '2024-03-05',
      tags: ['content', 'blog'],
      campaignId: '2',
      priority: 'Low',
      createdAt: '2024-02-12T00:00:00Z',
    },
  ]

  const widgets: Widget[] = [
    {
      id: '1',
      name: 'Product Launch Challenge',
      type: 'Interactive Challenge',
      status: 'Published',
      theme: {
        primaryColor: '#3b82f6',
        cornerRadius: 12,
        density: 'comfortable',
      },
      settings: {
        title: 'Join the Launch Challenge!',
        description: 'Complete tasks and earn rewards',
        reward: '20% discount',
      },
      createdAt: '2024-01-15T00:00:00Z',
      publishedAt: '2024-01-20T00:00:00Z',
    },
    {
      id: '2',
      name: 'Referral Quest Widget',
      type: 'Referral Quest',
      status: 'Draft',
      theme: {
        primaryColor: '#10b981',
        cornerRadius: 8,
        density: 'compact',
      },
      settings: {
        title: 'Refer & Earn',
        description: 'Invite friends and unlock rewards',
        tiers: [
          { referrals: 1, reward: '$10 credit' },
          { referrals: 5, reward: '$50 credit' },
          { referrals: 10, reward: '$120 credit' },
        ],
      },
      createdAt: '2024-02-01T00:00:00Z',
    },
  ]

  const playbooks: Playbook[] = [
    {
      id: '1',
      name: 'SaaS Product Launch',
      description:
        'Complete playbook for launching a new SaaS product with gamified marketing',
      category: 'Launch',
      difficulty: 'Intermediate',
      estimatedTime: '4-6 weeks',
      cover: '🚀',
      questTemplates: 12,
      contentBlocks: 8,
      widgets: 3,
    },
    {
      id: '2',
      name: 'Feature Adoption Campaign',
      description:
        'Drive adoption of new features through interactive challenges',
      category: 'Feature',
      difficulty: 'Beginner',
      estimatedTime: '2-3 weeks',
      cover: '⚡',
      questTemplates: 6,
      contentBlocks: 4,
      widgets: 2,
    },
    {
      id: '3',
      name: 'Referral Program Setup',
      description:
        'Build and launch a successful referral program with tiered rewards',
      category: 'Referral',
      difficulty: 'Advanced',
      estimatedTime: '3-4 weeks',
      cover: '🎯',
      questTemplates: 10,
      contentBlocks: 6,
      widgets: 4,
    },
    {
      id: '4',
      name: 'Content Marketing Gamification',
      description: 'Transform your content marketing with engagement mechanics',
      category: 'Content Marketing',
      difficulty: 'Intermediate',
      estimatedTime: '6-8 weeks',
      cover: '📝',
      questTemplates: 15,
      contentBlocks: 12,
      widgets: 2,
    },
  ]

  const activityEvents: ActivityEvent[] = [
    {
      id: '1',
      type: 'quest_completed',
      userId: '1',
      title: 'Sarah Chen completed a quest',
      description: 'Write product announcement copy',
      timestamp: '2024-02-12T14:30:00Z',
      metadata: { questId: '2', xpEarned: 100 },
    },
    {
      id: '2',
      type: 'widget_published',
      userId: '2',
      title: 'Marcus Rodriguez published a widget',
      description: 'Product Launch Challenge widget is now live',
      timestamp: '2024-02-11T10:15:00Z',
      metadata: { widgetId: '1' },
    },
    {
      id: '3',
      type: 'quest_completed',
      userId: '2',
      title: 'Marcus Rodriguez completed a quest',
      description: 'Set up analytics tracking',
      timestamp: '2024-02-10T16:45:00Z',
      metadata: { questId: '3', xpEarned: 120 },
    },
    {
      id: '4',
      type: 'campaign_created',
      userId: '1',
      title: 'Sarah Chen created a campaign',
      description: 'Feature Adoption Drive campaign launched',
      timestamp: '2024-02-01T09:00:00Z',
      metadata: { campaignId: '2' },
    },
    {
      id: '5',
      type: 'playbook_used',
      userId: '3',
      title: 'Emily Johnson used a playbook',
      description: 'Applied SaaS Product Launch playbook',
      timestamp: '2024-01-28T11:20:00Z',
      metadata: { playbookId: '1' },
    },
  ]

  // Default referral tiers
  const referralTiers: ReferralTier[] = [
    {
      id: '1',
      name: 'Bronze Tier',
      referralsRequired: 3,
      rewardType: 'percentage',
      rewardAmount: 10,
      rewardDescription: '10% off next purchase',
      color: '#10b981',
      icon: 'star',
      isActive: true,
      createdAt: '2024-01-01T00:00:00Z',
    },
    {
      id: '2',
      name: 'Silver Tier',
      referralsRequired: 5,
      rewardType: 'credit',
      rewardAmount: 25,
      rewardDescription: '$25 account credit',
      color: '#3b82f6',
      icon: 'trophy',
      isActive: true,
      createdAt: '2024-01-01T00:00:00Z',
    },
    {
      id: '3',
      name: 'Gold Tier',
      referralsRequired: 10,
      rewardType: 'custom',
      rewardAmount: 0,
      rewardDescription: 'Exclusive swag pack + Premium features',
      color: '#8b5cf6',
      icon: 'crown',
      isActive: true,
      createdAt: '2024-01-01T00:00:00Z',
    },
  ]

  // Sample referrals
  const referrals: Referral[] = [
    {
      id: '1',
      referrerId: '1', // Alex Chen
      refereeEmail: 'john.doe@example.com',
      refereeId: '4',
      status: 'completed',
      referralCode: 'ALEX2024A',
      ipAddress: '192.168.1.100',
      userAgent: 'Mozilla/5.0...',
      createdAt: '2024-01-15T10:30:00Z',
      completedAt: '2024-01-16T14:22:00Z',
      rewardClaimed: true,
      rewardAmount: 10,
      rewardType: 'percentage',
      metadata: { source: 'email' },
    },
    {
      id: '2',
      referrerId: '1', // Alex Chen
      refereeEmail: 'jane.smith@example.com',
      status: 'completed',
      referralCode: 'ALEX2024B',
      ipAddress: '192.168.1.101',
      createdAt: '2024-01-18T09:15:00Z',
      completedAt: '2024-01-19T11:45:00Z',
      rewardClaimed: true,
      rewardAmount: 10,
      rewardType: 'percentage',
      metadata: { source: 'social' },
    },
    {
      id: '3',
      referrerId: '2', // Sarah Kim
      refereeEmail: 'mike.wilson@example.com',
      status: 'pending',
      referralCode: 'SARAH2024A',
      ipAddress: '192.168.1.102',
      createdAt: '2024-01-20T16:30:00Z',
      rewardClaimed: false,
      metadata: { source: 'direct' },
    },
    {
      id: '4',
      referrerId: '1', // Alex Chen
      refereeEmail: 'spam@temp-mail.org',
      status: 'fraud',
      referralCode: 'ALEX2024C',
      ipAddress: '192.168.1.100', // Same IP as first referral
      createdAt: '2024-01-21T12:00:00Z',
      rewardClaimed: false,
      metadata: { fraudReason: 'suspicious_domain' },
    },
  ]

  // Default referral settings
  const referralSettings: ReferralSettings = {
    programName: 'Refer a Friend',
    isActive: true,
    cookieDuration: 30,
    attributionModel: 'first-touch',
    fraudSettings: {
      perIpLimit: 5,
      perIpTimeWindow: 24,
      emailDomainBlacklist: [
        'temp-mail.org',
        'guerrillamail.com',
        '10minutemail.com',
      ],
      cooldownPeriod: 7,
      requireEmailVerification: true,
      minimumAccountAge: 0,
      suspiciousPatternDetection: true,
    },
    notifications: {
      emailReferrerOnSuccess: true,
      emailRefereeWelcome: true,
    },
    customSlug: 'friends',
  }

  return {
    users,
    campaigns,
    quests,
    widgets,
    playbooks,
    activityEvents,
    referralTiers,
    referrals,
    referralSettings,
  }
}

export const useDemoStore = create<DemoStore>()(
  persist(
    (set, get) => ({
      ...generateDemoData(),

      addQuest: (quest) => {
        const newQuest: Quest = {
          ...quest,
          id: Math.random().toString(36).substr(2, 9),
          createdAt: new Date().toISOString(),
        }
        set((state) => ({
          quests: [...state.quests, newQuest],
          activityEvents: [
            {
              id: Math.random().toString(36).substr(2, 9),
              type: 'quest_completed',
              userId: quest.assigneeId,
              title: `Quest created: ${quest.title}`,
              description: quest.description,
              timestamp: new Date().toISOString(),
            },
            ...state.activityEvents,
          ],
        }))
      },

      updateQuest: (id, updates) => {
        set((state) => ({
          quests: state.quests.map((quest) =>
            quest.id === id ? { ...quest, ...updates } : quest
          ),
        }))
      },

      deleteQuest: (id) => {
        set((state) => ({
          quests: state.quests.filter((quest) => quest.id !== id),
        }))
      },

      moveQuest: (id, newStatus) => {
        set((state) => {
          const quest = state.quests.find((q) => q.id === id)
          const updatedQuests = state.quests.map((q) =>
            q.id === id ? { ...q, status: newStatus } : q
          )

          const newEvents =
            newStatus === 'Done' && quest
              ? [
                  {
                    id: Math.random().toString(36).substr(2, 9),
                    type: 'quest_completed' as const,
                    userId: quest.assigneeId,
                    title: `${state.users.find((u) => u.id === quest.assigneeId)?.name} completed a quest`,
                    description: quest.title,
                    timestamp: new Date().toISOString(),
                    metadata: { questId: id, xpEarned: quest.xp },
                  },
                  ...state.activityEvents,
                ]
              : state.activityEvents

          return {
            quests: updatedQuests,
            activityEvents: newEvents,
          }
        })
      },

      addCampaign: (campaign) => {
        const newCampaign: Campaign = {
          ...campaign,
          id: Math.random().toString(36).substr(2, 9),
          createdAt: new Date().toISOString(),
        }
        set((state) => ({
          campaigns: [...state.campaigns, newCampaign],
          activityEvents: [
            {
              id: Math.random().toString(36).substr(2, 9),
              type: 'campaign_created',
              userId: '1', // Default to first user
              title: `Campaign created: ${campaign.name}`,
              description: campaign.description,
              timestamp: new Date().toISOString(),
              metadata: { campaignId: newCampaign.id },
            },
            ...state.activityEvents,
          ],
        }))
      },

      updateCampaign: (id, updates) => {
        set((state) => ({
          campaigns: state.campaigns.map((campaign) =>
            campaign.id === id ? { ...campaign, ...updates } : campaign
          ),
        }))
      },

      deleteCampaign: (id) => {
        set((state) => ({
          campaigns: state.campaigns.filter((campaign) => campaign.id !== id),
          quests: state.quests.filter((quest) => quest.campaignId !== id),
        }))
      },

      addWidget: (widget) => {
        const newWidget: Widget = {
          ...widget,
          id: Math.random().toString(36).substr(2, 9),
          createdAt: new Date().toISOString(),
        }
        set((state) => ({ widgets: [...state.widgets, newWidget] }))
      },

      updateWidget: (id, updates) => {
        set((state) => ({
          widgets: state.widgets.map((widget) =>
            widget.id === id ? { ...widget, ...updates } : widget
          ),
        }))
      },

      deleteWidget: (id) => {
        set((state) => ({
          widgets: state.widgets.filter((widget) => widget.id !== id),
        }))
      },

      publishWidget: (id) => {
        set((state) => {
          const widget = state.widgets.find((w) => w.id === id)
          return {
            widgets: state.widgets.map((w) =>
              w.id === id
                ? {
                    ...w,
                    status: 'Published' as const,
                    publishedAt: new Date().toISOString(),
                  }
                : w
            ),
            activityEvents: widget
              ? [
                  {
                    id: Math.random().toString(36).substr(2, 9),
                    type: 'widget_published',
                    userId: '1', // Default to first user
                    title: `Widget published: ${widget.name}`,
                    description: `${widget.name} widget is now live`,
                    timestamp: new Date().toISOString(),
                    metadata: { widgetId: id },
                  },
                  ...state.activityEvents,
                ]
              : state.activityEvents,
          }
        })
      },

      addPlaybook: (playbook) => {
        const newPlaybook: Playbook = {
          ...playbook,
          id: Math.random().toString(36).substr(2, 9),
        }
        set((state) => ({ playbooks: [...state.playbooks, newPlaybook] }))
      },

      updatePlaybook: (id, updates) => {
        set((state) => ({
          playbooks: state.playbooks.map((playbook) =>
            playbook.id === id ? { ...playbook, ...updates } : playbook
          ),
        }))
      },

      deletePlaybook: (id) => {
        set((state) => ({
          playbooks: state.playbooks.filter((playbook) => playbook.id !== id),
        }))
      },

      addActivityEvent: (event) => {
        const newEvent: ActivityEvent = {
          ...event,
          id: Math.random().toString(36).substr(2, 9),
          timestamp: new Date().toISOString(),
        }
        set((state) => ({
          activityEvents: [newEvent, ...state.activityEvents],
        }))
      },

      // Referral methods
      addReferralTier: (tier) => {
        const newTier: ReferralTier = {
          ...tier,
          id: Math.random().toString(36).substr(2, 9),
          createdAt: new Date().toISOString(),
        }
        set((state) => ({
          referralTiers: [...state.referralTiers, newTier],
        }))
      },

      updateReferralTier: (id, updates) => {
        set((state) => ({
          referralTiers: state.referralTiers.map((tier) =>
            tier.id === id ? { ...tier, ...updates } : tier
          ),
        }))
      },

      deleteReferralTier: (id) => {
        set((state) => ({
          referralTiers: state.referralTiers.filter((tier) => tier.id !== id),
        }))
      },

      reorderReferralTiers: (tiers) => {
        set({ referralTiers: tiers })
      },

      addReferral: (referral) => {
        const newReferral: Referral = {
          ...referral,
          id: Math.random().toString(36).substr(2, 9),
          createdAt: new Date().toISOString(),
        }
        set((state) => ({
          referrals: [...state.referrals, newReferral],
        }))

        // Add activity event
        const referrer = get().users.find((u) => u.id === referral.referrerId)
        if (referrer) {
          get().addActivityEvent({
            type: 'referral_made',
            userId: referral.referrerId,
            title: 'New referral sent',
            description: `Sent referral to ${referral.refereeEmail}`,
            timestamp: new Date().toISOString(),
            metadata: { referralId: newReferral.id },
          })
        }
      },

      updateReferral: (id, updates) => {
        set((state) => ({
          referrals: state.referrals.map((referral) =>
            referral.id === id ? { ...referral, ...updates } : referral
          ),
        }))

        // If referral completed, add activity event and check for tier achievements
        if (updates.status === 'completed') {
          const referral = get().referrals.find((r) => r.id === id)
          if (referral) {
            const referrer = get().users.find(
              (u) => u.id === referral.referrerId
            )
            if (referrer) {
              get().addActivityEvent({
                type: 'referral_completed',
                userId: referral.referrerId,
                title: 'Referral completed',
                description: `${referral.refereeEmail} joined successfully`,
                timestamp: new Date().toISOString(),
                metadata: { referralId: id },
              })

              // Check for tier achievements
              const completedReferrals = get().referrals.filter(
                (r) =>
                  r.referrerId === referral.referrerId &&
                  r.status === 'completed'
              ).length

              const achievedTier = get()
                .referralTiers.filter(
                  (t) => t.isActive && t.referralsRequired <= completedReferrals
                )
                .sort((a, b) => b.referralsRequired - a.referralsRequired)[0]

              if (achievedTier) {
                get().addActivityEvent({
                  type: 'tier_achieved',
                  userId: referral.referrerId,
                  title: `Tier achieved: ${achievedTier.name}`,
                  description: achievedTier.rewardDescription,
                  timestamp: new Date().toISOString(),
                  metadata: {
                    tierId: achievedTier.id,
                    referralCount: completedReferrals,
                  },
                })
              }
            }
          }
        }
      },

      updateReferralSettings: (settings) => {
        set((state) => ({
          referralSettings: { ...state.referralSettings, ...settings },
        }))
      },

      generateReferralCode: (userId) => {
        const user = get().users.find((u) => u.id === userId)
        if (!user) return ''

        // Generate a unique code based on user name and timestamp
        const timestamp = Date.now().toString(36)
        const nameCode = user.name
          .toLowerCase()
          .replace(/[^a-z]/g, '')
          .substring(0, 4)
        return `${nameCode}${timestamp}`.toUpperCase()
      },

      resetDemoData: () => {
        set(generateDemoData())
      },
    }),
    {
      name: 'quest-launch-demo-store',
      version: 1,
    }
  )
)
