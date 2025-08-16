import { create } from 'zustand'
import { enableMapSet } from 'immer'
import { persist, createJSONStorage, devtools } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'
import {
  User,
  Team,
  Quest,
  Campaign,
  Widget,
  Playbook,
  ActivityEvent,
  ReferralTier,
  Referral,
  ReferralSettings,
  Achievement,
  Notification,
  Integration,
  ContentGeneration,
  AnalyticsData,
  WorkspaceSettings,
  AuditLog,
  UserPreferences,
  NotificationSettings,
} from './store-types'

interface EnterpriseStore {
  // Core entities
  users: User[]
  teams: Team[]
  currentUser: User | null
  workspaceSettings: WorkspaceSettings
  
  // Marketing entities
  quests: Quest[]
  campaigns: Campaign[]
  widgets: Widget[]
  playbooks: Playbook[]
  
  // Engagement entities
  referralTiers: ReferralTier[]
  referrals: Referral[]
  referralSettings: ReferralSettings
  achievements: Achievement[]
  
  // System entities
  activityEvents: ActivityEvent[]
  notifications: Notification[]
  integrations: Integration[]
  contentGenerations: ContentGeneration[]
  analyticsData: AnalyticsData | null
  auditLogs: AuditLog[]
  
  // UI State
  selectedCampaignId: string | null
  selectedQuestId: string | null
  searchQuery: string
  filterOptions: FilterOptions
  sortOptions: SortOptions
  viewMode: 'board' | 'list' | 'calendar' | 'timeline'
  sidebarCollapsed: boolean
  tourCompleted: boolean
  
  // Actions - User Management
  setCurrentUser: (user: User | null) => void
  updateUserPreferences: (preferences: Partial<UserPreferences>) => void
  updateNotificationSettings: (settings: Partial<NotificationSettings>) => void
  
  // Actions - Team Management
  createTeam: (team: Omit<Team, 'id' | 'createdAt' | 'updatedAt'>) => Team
  updateTeam: (id: string, updates: Partial<Team>) => void
  deleteTeam: (id: string) => void
  addTeamMember: (teamId: string, userId: string) => void
  removeTeamMember: (teamId: string, userId: string) => void
  
  // Actions - Quest Management
  createQuest: (quest: Omit<Quest, 'id' | 'createdAt'>) => Quest
  updateQuest: (id: string, updates: Partial<Quest>) => void
  deleteQuest: (id: string) => void
  moveQuest: (id: string, newStatus: Quest['status']) => void
  assignQuest: (questId: string, userId: string) => void
  completeQuest: (questId: string) => void
  blockQuest: (questId: string, reason: string) => void
  unblockQuest: (questId: string) => void
  addQuestComment: (questId: string, content: string, mentions?: string[]) => void
  addQuestAttachment: (questId: string, file: File) => Promise<void>
  
  // Actions - Campaign Management
  createCampaign: (campaign: Omit<Campaign, 'id' | 'createdAt'>) => Campaign
  updateCampaign: (id: string, updates: Partial<Campaign>) => void
  deleteCampaign: (id: string) => void
  launchCampaign: (id: string) => void
  pauseCampaign: (id: string) => void
  completeCampaign: (id: string) => void
  duplicateCampaign: (id: string) => Campaign
  
  // Actions - Widget Management
  createWidget: (widget: Omit<Widget, 'id' | 'createdAt' | 'version'>) => Widget
  updateWidget: (id: string, updates: Partial<Widget>) => void
  deleteWidget: (id: string) => void
  publishWidget: (id: string) => void
  archiveWidget: (id: string) => void
  duplicateWidget: (id: string) => Widget
  createABTest: (widgetId: string, variants: any[]) => void
  
  // Actions - Playbook Management
  createPlaybook: (playbook: Omit<Playbook, 'id'>) => Playbook
  updatePlaybook: (id: string, updates: Partial<Playbook>) => void
  deletePlaybook: (id: string) => void
  usePlaybook: (id: string, campaignId: string) => void
  ratePlaybook: (id: string, rating: number) => void
  
  // Actions - Referral Management
  createReferralTier: (tier: Omit<ReferralTier, 'id' | 'createdAt'>) => ReferralTier
  updateReferralTier: (id: string, updates: Partial<ReferralTier>) => void
  deleteReferralTier: (id: string) => void
  createReferral: (referral: Omit<Referral, 'id' | 'createdAt'>) => Referral
  updateReferral: (id: string, updates: Partial<Referral>) => void
  validateReferralCode: (code: string) => boolean
  generateReferralCode: (userId: string) => string
  
  // Actions - Achievement Management
  unlockAchievement: (userId: string, achievementId: string) => void
  createAchievement: (achievement: Omit<Achievement, 'id' | 'createdAt'>) => Achievement
  
  // Actions - Notification Management
  createNotification: (notification: Omit<Notification, 'id' | 'createdAt'>) => void
  markNotificationAsRead: (id: string) => void
  markAllNotificationsAsRead: () => void
  deleteNotification: (id: string) => void
  
  // Actions - Integration Management
  connectIntegration: (integration: Omit<Integration, 'id'>) => Promise<void>
  disconnectIntegration: (id: string) => void
  syncIntegration: (id: string) => Promise<void>
  
  // Actions - Content Generation
  generateContent: (type: string, prompt: string) => Promise<ContentGeneration>
  saveContent: (content: ContentGeneration) => void
  rateContent: (id: string, rating: number) => void
  
  // Actions - Analytics
  fetchAnalytics: (period: string, metrics: string[]) => Promise<void>
  exportAnalytics: (format: 'csv' | 'pdf' | 'json') => Promise<Blob>
  
  // Actions - Workspace Management
  updateWorkspaceSettings: (settings: Partial<WorkspaceSettings>) => void
  
  // Actions - Audit & Activity
  logActivity: (event: Omit<ActivityEvent, 'id' | 'timestamp'>) => void
  logAudit: (log: Omit<AuditLog, 'id' | 'timestamp'>) => void
  
  // Actions - Data Management
  exportData: () => Promise<Blob>
  importData: (file: File) => Promise<void>
  resetStore: () => void
  
  // Actions - Search & Filter
  search: (query: string, scope?: SearchScope) => SearchResults
  applyFilters: (filters: FilterOptions) => void
  applySorting: (sort: SortOptions) => void
  
  // Computed Properties
  getActiveQuests: () => Quest[]
  getUpcomingDeadlines: () => Quest[]
  getTeamLeaderboard: () => LeaderboardEntry[]
  getCampaignProgress: (campaignId: string) => number
  getWidgetAnalytics: (widgetId: string) => WidgetAnalytics
  getReferralStats: (userId: string) => ReferralStats
  
  // Subscription Management
  subscriptions: Set<() => void>
  subscribe: (callback: () => void) => () => void
}

interface FilterOptions {
  status?: string[]
  priority?: string[]
  assignee?: string[]
  tags?: string[]
  dateRange?: { start: Date; end: Date }
  campaigns?: string[]
}

interface SortOptions {
  field: string
  direction: 'asc' | 'desc'
}

interface SearchScope {
  entities?: ('quests' | 'campaigns' | 'widgets' | 'users' | 'teams')[]
  fields?: string[]
  fuzzy?: boolean
}

interface SearchResults {
  quests?: Quest[]
  campaigns?: Campaign[]
  widgets?: Widget[]
  users?: User[]
  teams?: Team[]
  total: number
}

interface LeaderboardEntry {
  userId: string
  name: string
  avatar: string
  xp: number
  weeklyXp: number
  rank: number
  trend: 'up' | 'down' | 'stable'
  achievements: string[]
}

interface WidgetAnalytics {
  views: number
  interactions: number
  completions: number
  conversionRate: number
  trends: {
    daily: number[]
    weekly: number[]
    monthly: number[]
  }
}

interface ReferralStats {
  totalReferrals: number
  completedReferrals: number
  pendingReferrals: number
  totalRewards: number
  currentTier: string
  nextTierProgress: number
}

// Helper functions
const generateId = () => Math.random().toString(36).substring(2) + Date.now().toString(36)
const generateCode = (prefix: string) => `${prefix}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`

// Create the store with all middleware
export const useEnterpriseStore = create<EnterpriseStore>()(
  // Enable Immer support for Map/Set used in store state
  (enableMapSet(),
  devtools(
    persist(
      immer((set, get) => ({
        // Initial state
        users: [],
        teams: [],
        currentUser: null,
        workspaceSettings: {
          id: '1',
          name: 'QuestLaunch',
          timezone: 'UTC',
          currency: 'USD',
          language: 'en',
          dateFormat: 'MM/DD/YYYY',
        },
        
        quests: [],
        campaigns: [],
        widgets: [],
        playbooks: [],
        
        referralTiers: [],
        referrals: [],
        referralSettings: {
          programName: 'Refer a Friend',
          isActive: true,
          cookieDuration: 30,
          attributionModel: 'first-touch',
          fraudSettings: {
            perIpLimit: 5,
            perIpTimeWindow: 24,
            emailDomainBlacklist: [],
            cooldownPeriod: 7,
            requireEmailVerification: true,
            minimumAccountAge: 0,
            suspiciousPatternDetection: true,
          },
          notifications: {
            emailReferrerOnSuccess: true,
            emailRefereeWelcome: true,
          },
        },
        achievements: [],
        
        activityEvents: [],
        notifications: [],
        integrations: [],
        contentGenerations: [],
        analyticsData: null,
        auditLogs: [],
        
        selectedCampaignId: null,
        selectedQuestId: null,
        searchQuery: '',
        filterOptions: {},
        sortOptions: { field: 'createdAt', direction: 'desc' },
        viewMode: 'board',
        sidebarCollapsed: false,
        tourCompleted: false,
        
        subscriptions: new Set(),
        
        // User Management Actions
        setCurrentUser: (user) => set((state) => {
          state.currentUser = user
          if (user) {
            get().logActivity({
              type: 'user_login',
              userId: user.id,
              title: 'User logged in',
              description: `${user.name} logged in`,
            })
          }
        }),
        
        updateUserPreferences: (preferences) => set((state) => {
          if (state.currentUser) {
            const existing = state.currentUser.preferences ?? {
              theme: 'system',
              density: 'comfortable',
              emailNotifications: false,
              desktopNotifications: true,
              soundEnabled: true,
              language: 'en',
              dateFormat: 'MM/DD/YYYY',
              timeFormat: '12h',
              weekStartsOn: 0 as 0 | 1 | 6,
              defaultView: 'board' as 'board' | 'list' | 'calendar' | undefined,
            }

            state.currentUser.preferences = {
              theme: preferences.theme ?? existing.theme,
              density: preferences.density ?? existing.density,
              emailNotifications:
                preferences.emailNotifications ?? existing.emailNotifications,
              desktopNotifications:
                preferences.desktopNotifications ??
                existing.desktopNotifications,
              soundEnabled: preferences.soundEnabled ?? existing.soundEnabled,
              language: preferences.language ?? existing.language,
              dateFormat: preferences.dateFormat ?? existing.dateFormat,
              timeFormat: preferences.timeFormat ?? existing.timeFormat,
              weekStartsOn: preferences.weekStartsOn ?? existing.weekStartsOn,
              defaultView: preferences.defaultView ?? existing.defaultView,
            }
          }
        }),
        
        updateNotificationSettings: (settings) => set((state) => {
          if (state.currentUser) {
            const existing = state.currentUser.notificationSettings ?? {
              questCompleted: true,
              questAssigned: true,
              campaignUpdates: true,
              weeklyReport: false,
              achievementUnlocked: true,
              mentionedInComment: true,
              referralMilestone: true,
            }

            state.currentUser.notificationSettings = {
              questCompleted:
                settings.questCompleted ?? existing.questCompleted,
              questAssigned: settings.questAssigned ?? existing.questAssigned,
              campaignUpdates:
                settings.campaignUpdates ?? existing.campaignUpdates,
              weeklyReport: settings.weeklyReport ?? existing.weeklyReport,
              achievementUnlocked:
                settings.achievementUnlocked ?? existing.achievementUnlocked,
              mentionedInComment:
                settings.mentionedInComment ?? existing.mentionedInComment,
              referralMilestone:
                settings.referralMilestone ?? existing.referralMilestone,
            }
          }
        }),
        
        // Team Management Actions
        createTeam: (teamData) => {
          const team: Team = {
            ...teamData,
            id: generateId(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          }
          
          set((state) => {
            state.teams.push(team)
          })
          
          get().logActivity({
            type: 'team_created',
            userId: get().currentUser?.id || '',
            title: 'Team created',
            description: `Team "${team.name}" was created`,
            metadata: { teamId: team.id },
          })
          
          return team
        },
        
        updateTeam: (id, updates) => set((state) => {
          const index = state.teams.findIndex(t => t.id === id)
          if (index !== -1) {
            state.teams[index] = {
              ...state.teams[index],
              ...updates,
              updatedAt: new Date().toISOString(),
            }
          }
        }),
        
        deleteTeam: (id) => set((state) => {
          state.teams = state.teams.filter(t => t.id !== id)
        }),
        
        addTeamMember: (teamId, userId) => set((state) => {
          const team = state.teams.find(t => t.id === teamId)
          if (team && !team.memberIds.includes(userId)) {
            team.memberIds.push(userId)
            team.updatedAt = new Date().toISOString()
          }
        }),
        
        removeTeamMember: (teamId, userId) => set((state) => {
          const team = state.teams.find(t => t.id === teamId)
          if (team) {
            team.memberIds = team.memberIds.filter(id => id !== userId)
            team.updatedAt = new Date().toISOString()
          }
        }),
        
        // Quest Management Actions
        createQuest: (questData) => {
          const quest: Quest = {
            ...questData,
            id: generateId(),
            createdAt: new Date().toISOString(),
            createdBy: get().currentUser?.id || 'system',
          }
          
          set((state) => {
            state.quests.push(quest)
          })
          
          get().logActivity({
            type: 'quest_created',
            userId: get().currentUser?.id || '',
            title: 'Quest created',
            description: `Quest "${quest.title}" was created`,
            metadata: { questId: quest.id, campaignId: quest.campaignId },
          })
          
          return quest
        },
        
        updateQuest: (id, updates) => set((state) => {
          const index = state.quests.findIndex(q => q.id === id)
          if (index !== -1) {
            state.quests[index] = {
              ...state.quests[index],
              ...updates,
              updatedAt: new Date().toISOString(),
            }
            
            get().logActivity({
              type: 'quest_updated',
              userId: get().currentUser?.id || '',
              title: 'Quest updated',
              description: `Quest "${state.quests[index].title}" was updated`,
              metadata: { questId: id, updates },
            })
          }
        }),
        
        deleteQuest: (id) => set((state) => {
          const quest = state.quests.find(q => q.id === id)
          if (quest) {
            state.quests = state.quests.filter(q => q.id !== id)
            
            get().logActivity({
              type: 'quest_deleted',
              userId: get().currentUser?.id || '',
              title: 'Quest deleted',
              description: `Quest "${quest.title}" was deleted`,
              metadata: { questId: id },
            })
          }
        }),
        
        moveQuest: (id, newStatus) => {
          const quest = get().quests.find(q => q.id === id)
          if (!quest) return
          
          set((state) => {
            const index = state.quests.findIndex(q => q.id === id)
            if (index !== -1) {
              state.quests[index].status = newStatus
              state.quests[index].updatedAt = new Date().toISOString()
              
              if (newStatus === 'Done') {
                state.quests[index].completedAt = new Date().toISOString()
                
                // Award XP to assignee
                const assignee = state.users.find(u => u.id === state.quests[index].assigneeId)
                if (assignee) {
                  assignee.xp += state.quests[index].xp
                }
              }
            }
          })
          
          get().logActivity({
            type: newStatus === 'Done' ? 'quest_completed' : 'quest_updated',
            userId: quest.assigneeId,
            title: newStatus === 'Done' ? 'Quest completed' : 'Quest status changed',
            description: `Quest "${quest.title}" moved to ${newStatus}`,
            metadata: { questId: id, status: newStatus, xpEarned: newStatus === 'Done' ? quest.xp : 0 },
          })
        },
        
        assignQuest: (questId, userId) => set((state) => {
          const quest = state.quests.find(q => q.id === questId)
          if (quest) {
            quest.assigneeId = userId
            quest.updatedAt = new Date().toISOString()
            
            get().logActivity({
              type: 'quest_assigned',
              userId: userId,
              title: 'Quest assigned',
              description: `Quest "${quest.title}" was assigned`,
              metadata: { questId, assigneeId: userId },
            })
            
            get().createNotification({
              userId,
              type: 'quest',
              title: 'New quest assigned',
              message: `You have been assigned to "${quest.title}"`,
              read: false,
              actionUrl: `/campaigns?quest=${questId}`,
              actionLabel: 'View Quest',
              priority: 'medium',
            })
          }
        }),
        
        completeQuest: (questId) => {
          get().moveQuest(questId, 'Done')
        },
        
        blockQuest: (questId, reason) => set((state) => {
          const quest = state.quests.find(q => q.id === questId)
          if (quest) {
            quest.status = 'Blocked'
            quest.blockedReason = reason
            quest.updatedAt = new Date().toISOString()
            
            get().logActivity({
              type: 'quest_blocked',
              userId: get().currentUser?.id || '',
              title: 'Quest blocked',
              description: `Quest "${quest.title}" was blocked: ${reason}`,
              metadata: { questId, reason },
            })
          }
        }),
        
        unblockQuest: (questId) => set((state) => {
          const quest = state.quests.find(q => q.id === questId)
          if (quest && quest.status === 'Blocked') {
            quest.status = 'In Progress'
            quest.blockedReason = undefined
            quest.updatedAt = new Date().toISOString()
          }
        }),
        
        addQuestComment: (questId, content, mentions = []) => set((state) => {
          const quest = state.quests.find(q => q.id === questId)
          if (quest) {
            quest.comments ??= []
            quest.comments.push({
              id: generateId(),
              content,
              authorId: get().currentUser?.id || '',
              createdAt: new Date().toISOString(),
              mentions,
              reactions: [],
            })
            quest.updatedAt = new Date().toISOString()
            
            // Notify mentioned users
            mentions.forEach(userId => {
              get().createNotification({
                userId,
                type: 'quest',
                title: 'Mentioned in comment',
                message: `You were mentioned in a comment on "${quest.title}"`,
                read: false,
                actionUrl: `/campaigns?quest=${questId}`,
                priority: 'medium',
              })
            })
          }
        }),
        
        addQuestAttachment: async (questId, file) => {
          // Simulate file upload
          await new Promise(resolve => setTimeout(resolve, 1000))
          
          set((state) => {
            const quest = state.quests.find(q => q.id === questId)
            if (quest) {
              quest.attachments ??= []
              quest.attachments.push({
                id: generateId(),
                name: file.name,
                url: URL.createObjectURL(file),
                type: file.type,
                size: file.size,
                uploadedBy: get().currentUser?.id || '',
                uploadedAt: new Date().toISOString(),
              })
              quest.updatedAt = new Date().toISOString()
            }
          })
        },
        
        // Campaign Management Actions
        createCampaign: (campaignData) => {
          const campaign: Campaign = {
            ...campaignData,
            id: generateId(),
            createdAt: new Date().toISOString(),
            createdBy: get().currentUser?.id || 'system',
          }
          
          set((state) => {
            state.campaigns.push(campaign)
          })
          
          get().logActivity({
            type: 'campaign_created',
            userId: get().currentUser?.id || '',
            title: 'Campaign created',
            description: `Campaign "${campaign.name}" was created`,
            metadata: { campaignId: campaign.id },
          })
          
          return campaign
        },
        
        updateCampaign: (id, updates) => set((state) => {
          const index = state.campaigns.findIndex(c => c.id === id)
          if (index !== -1) {
            state.campaigns[index] = {
              ...state.campaigns[index],
              ...updates,
              updatedAt: new Date().toISOString(),
            }
          }
        }),
        
        deleteCampaign: (id) => set((state) => {
          state.campaigns = state.campaigns.filter(c => c.id !== id)
          // Also delete associated quests
          state.quests = state.quests.filter(q => q.campaignId !== id)
        }),
        
        launchCampaign: (id) => {
          set((state) => {
            const campaign = state.campaigns.find(c => c.id === id)
            if (campaign) {
              campaign.status = 'Active'
              campaign.updatedAt = new Date().toISOString()
              
              get().logActivity({
                type: 'campaign_launched',
                userId: get().currentUser?.id || '',
                title: 'Campaign launched',
                description: `Campaign "${campaign.name}" is now active`,
                metadata: { campaignId: id },
              })
            }
          })
        },
        
        pauseCampaign: (id) => set((state) => {
          const campaign = state.campaigns.find(c => c.id === id)
          if (campaign) {
            campaign.status = 'Paused'
            campaign.updatedAt = new Date().toISOString()
          }
        }),
        
        completeCampaign: (id) => set((state) => {
          const campaign = state.campaigns.find(c => c.id === id)
          if (campaign) {
            campaign.status = 'Completed'
            campaign.updatedAt = new Date().toISOString()
            
            get().logActivity({
              type: 'campaign_completed',
              userId: get().currentUser?.id || '',
              title: 'Campaign completed',
              description: `Campaign "${campaign.name}" has been completed`,
              metadata: { campaignId: id },
            })
          }
        }),
        
        duplicateCampaign: (id) => {
          const original = get().campaigns.find(c => c.id === id)
          if (!original) throw new Error('Campaign not found')
          
          const duplicate = get().createCampaign({
            ...original,
            name: `${original.name} (Copy)`,
            status: 'Draft',
          })
          
          // Duplicate associated quests
          const quests = get().quests.filter(q => q.campaignId === id)
          quests.forEach(quest => {
            get().createQuest({
              ...quest,
              campaignId: duplicate.id,
              status: 'Backlog',
            })
          })
          
          return duplicate
        },
        
        // Widget Management Actions
        createWidget: (widgetData) => {
          const widget: Widget = {
            ...widgetData,
            id: generateId(),
            version: 1,
            createdAt: new Date().toISOString(),
            createdBy: get().currentUser?.id || 'system',
          }
          
          set((state) => {
            state.widgets.push(widget)
          })
          
          get().logActivity({
            type: 'widget_created',
            userId: get().currentUser?.id || '',
            title: 'Widget created',
            description: `Widget "${widget.name}" was created`,
            metadata: { widgetId: widget.id },
          })
          
          return widget
        },
        
        updateWidget: (id, updates) => set((state) => {
          const index = state.widgets.findIndex(w => w.id === id)
          if (index !== -1) {
            state.widgets[index] = {
              ...state.widgets[index],
              ...updates,
              updatedAt: new Date().toISOString(),
              version: state.widgets[index].version + 1,
            }
            
            get().logActivity({
              type: 'widget_updated',
              userId: get().currentUser?.id || '',
              title: 'Widget updated',
              description: `Widget "${state.widgets[index].name}" was updated`,
              metadata: { widgetId: id, version: state.widgets[index].version },
            })
          }
        }),
        
        deleteWidget: (id) => set((state) => {
          state.widgets = state.widgets.filter(w => w.id !== id)
        }),
        
        publishWidget: (id) => set((state) => {
          const widget = state.widgets.find(w => w.id === id)
          if (widget) {
            widget.status = 'Published'
            widget.publishedAt = new Date().toISOString()
            widget.updatedAt = new Date().toISOString()
            
            get().logActivity({
              type: 'widget_published',
              userId: get().currentUser?.id || '',
              title: 'Widget published',
              description: `Widget "${widget.name}" is now live`,
              metadata: { widgetId: id },
            })
          }
        }),
        
        archiveWidget: (id) => set((state) => {
          const widget = state.widgets.find(w => w.id === id)
          if (widget) {
            widget.status = 'Archived'
            widget.updatedAt = new Date().toISOString()
          }
        }),
        
        duplicateWidget: (id) => {
          const original = get().widgets.find(w => w.id === id)
          if (!original) throw new Error('Widget not found')
          
          return get().createWidget({
            ...original,
            name: `${original.name} (Copy)`,
            status: 'Draft',
          })
        },
        
        createABTest: (widgetId, variants) => {
          // Implementation for A/B testing
          console.log('Creating A/B test for widget', widgetId, variants)
        },
        
        // Playbook Management Actions
        createPlaybook: (playbookData) => {
          const playbook: Playbook = {
            ...playbookData,
            id: generateId(),
          }
          
          set((state) => {
            state.playbooks.push(playbook)
          })
          
          return playbook
        },
        
        updatePlaybook: (id, updates) => set((state) => {
          const index = state.playbooks.findIndex(p => p.id === id)
          if (index !== -1) {
            state.playbooks[index] = {
              ...state.playbooks[index],
              ...updates,
              updatedAt: new Date().toISOString(),
            }
          }
        }),
        
        deletePlaybook: (id) => set((state) => {
          state.playbooks = state.playbooks.filter(p => p.id !== id)
        }),
        
        usePlaybook: (id, campaignId) => {
          const playbook = get().playbooks.find(p => p.id === id)
          if (!playbook) return
          
          // Create quests from templates
          playbook.questTemplates?.forEach(template => {
            get().createQuest({
              title: template.title,
              description: template.description,
              xp: template.xp,
              campaignId,
              assigneeId: '',
              status: 'Backlog',
              priority: 'Medium',
              dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
              tags: [],
              createdBy: get().currentUser?.id || 'system',
            })
          })
          
          set((state) => {
            const index = state.playbooks.findIndex(p => p.id === id)
            if (index !== -1) {
              state.playbooks[index].usageCount = (state.playbooks[index].usageCount || 0) + 1
            }
          })
          
          get().logActivity({
            type: 'playbook_used',
            userId: get().currentUser?.id || '',
            title: 'Playbook applied',
            description: `Playbook "${playbook.name}" was applied to campaign`,
            metadata: { playbookId: id, campaignId },
          })
        },
        
        ratePlaybook: (id, rating) => set((state) => {
          const playbook = state.playbooks.find(p => p.id === id)
          if (playbook) {
            playbook.rating = rating
          }
        }),
        
        // Referral Management Actions
        createReferralTier: (tierData) => {
          const tier: ReferralTier = {
            ...tierData,
            id: generateId(),
            createdAt: new Date().toISOString(),
          }
          
          set((state) => {
            state.referralTiers.push(tier)
          })
          
          return tier
        },
        
        updateReferralTier: (id, updates) => set((state) => {
          const index = state.referralTiers.findIndex(t => t.id === id)
          if (index !== -1) {
            state.referralTiers[index] = {
              ...state.referralTiers[index],
              ...updates,
            }
          }
        }),
        
        deleteReferralTier: (id) => set((state) => {
          state.referralTiers = state.referralTiers.filter(t => t.id !== id)
        }),
        
        createReferral: (referralData) => {
          const referral: Referral = {
            ...referralData,
            id: generateId(),
            createdAt: new Date().toISOString(),
          }
          
          set((state) => {
            state.referrals.push(referral)
          })
          
          get().logActivity({
            type: 'referral_made',
            userId: referral.referrerId,
            title: 'Referral sent',
            description: `Referral sent to ${referral.refereeEmail}`,
            metadata: { referralId: referral.id },
          })
          
          return referral
        },
        
        updateReferral: (id, updates) => set((state) => {
          const index = state.referrals.findIndex(r => r.id === id)
          if (index !== -1) {
            state.referrals[index] = {
              ...state.referrals[index],
              ...updates,
            }
            
            if (updates.status === 'completed') {
              get().logActivity({
                type: 'referral_completed',
                userId: state.referrals[index].referrerId,
                title: 'Referral completed',
                description: `Referral to ${state.referrals[index].refereeEmail} completed`,
                metadata: { referralId: id },
              })
              
              // Check for tier achievement
              const referrerId = state.referrals[index].referrerId
              const completedReferrals = state.referrals.filter(
                r => r.referrerId === referrerId && r.status === 'completed'
              ).length
              
              const achievedTier = state.referralTiers
                .filter(t => t.isActive && t.referralsRequired <= completedReferrals)
                .sort((a, b) => b.referralsRequired - a.referralsRequired)[0]
              
              if (achievedTier) {
                get().logActivity({
                  type: 'tier_achieved',
                  userId: referrerId,
                  title: 'Tier achieved',
                  description: `Achieved ${achievedTier.name}`,
                  metadata: { tierId: achievedTier.id, referralCount: completedReferrals },
                })
              }
            }
          }
        }),
        
        validateReferralCode: (code) => {
          const referral = get().referrals.find(r => r.referralCode === code)
          return !!referral && referral.status === 'pending'
        },
        
        generateReferralCode: (userId) => {
          const user = get().users.find(u => u.id === userId)
          if (!user) return ''
          
          const prefix = user.name.split(' ').map(n => n[0]).join('').toUpperCase()
          return generateCode(prefix)
        },
        
        // Achievement Management Actions
        unlockAchievement: (userId, achievementId) => {
          const achievement = get().achievements.find(a => a.id === achievementId)
          const user = get().users.find(u => u.id === userId)
          
          if (achievement && user) {
            set((state) => {
              user.achievementIds ??= []
              if (!user.achievementIds.includes(achievementId)) {
                user.achievementIds.push(achievementId)
                user.xp += achievement.xpReward
                
                achievement.unlockedBy ??= []
                achievement.unlockedBy.push(userId)
                achievement.totalUnlocks++
              }
            })
            
            get().logActivity({
              type: 'achievement_unlocked',
              userId,
              title: 'Achievement unlocked',
              description: `Unlocked "${achievement.name}"`,
              metadata: { achievementId, xpReward: achievement.xpReward },
            })
            
            get().createNotification({
              userId,
              type: 'achievement',
              title: 'Achievement unlocked!',
              message: `You've unlocked "${achievement.name}" and earned ${achievement.xpReward} XP!`,
              read: false,
              priority: 'high',
            })
          }
        },
        
        createAchievement: (achievementData) => {
          const achievement: Achievement = {
            ...achievementData,
            id: generateId(),
            createdAt: new Date().toISOString(),
            totalUnlocks: 0,
          }
          
          set((state) => {
            state.achievements.push(achievement)
          })
          
          return achievement
        },
        
        // Notification Management Actions
        createNotification: (notificationData) => {
          const notification: Notification = {
            ...notificationData,
            id: generateId(),
            createdAt: new Date().toISOString(),
            read: false,
          }
          
          set((state) => {
            state.notifications.push(notification)
          })
        },
        
        markNotificationAsRead: (id) => set((state) => {
          const notification = state.notifications.find(n => n.id === id)
          if (notification) {
            notification.read = true
            notification.readAt = new Date().toISOString()
          }
        }),
        
        markAllNotificationsAsRead: () => set((state) => {
          const now = new Date().toISOString()
          state.notifications.forEach(n => {
            if (!n.read) {
              n.read = true
              n.readAt = now
            }
          })
        }),
        
        deleteNotification: (id) => set((state) => {
          state.notifications = state.notifications.filter(n => n.id !== id)
        }),
        
        // Integration Management Actions
        connectIntegration: async (integrationData) => {
          // Simulate API call
          await new Promise(resolve => setTimeout(resolve, 2000))
          
          const integration: Integration = {
            ...integrationData,
            id: generateId(),
            status: 'connected',
          }
          
          set((state) => {
            state.integrations.push(integration)
          })
          
          get().logActivity({
            type: 'integration_connected',
            userId: get().currentUser?.id || '',
            title: 'Integration connected',
            description: `Connected to ${integration.platform}`,
            metadata: { integrationId: integration.id, platform: integration.platform },
          })
        },
        
        disconnectIntegration: (id) => set((state) => {
          const integration = state.integrations.find(i => i.id === id)
          if (integration) {
            integration.status = 'disconnected'
          }
        }),
        
        syncIntegration: async (id) => {
          // Simulate sync
          await new Promise(resolve => setTimeout(resolve, 3000))
          
          set((state) => {
            const integration = state.integrations.find(i => i.id === id)
            if (integration) {
              integration.lastSync = new Date().toISOString()
            }
          })
        },
        
        // Content Generation Actions
        generateContent: async (type, prompt) => {
          // Simulate AI generation
          await new Promise(resolve => setTimeout(resolve, 3000))
          
          const content: ContentGeneration = {
            id: generateId(),
            type: type as any,
            prompt,
            output: `Generated ${type} content based on: ${prompt}`,
            status: 'completed',
            userId: get().currentUser?.id || '',
            createdAt: new Date().toISOString(),
          }
          
          set((state) => {
            state.contentGenerations.push(content)
          })
          
          get().logActivity({
            type: 'content_generated',
            userId: get().currentUser?.id || '',
            title: 'Content generated',
            description: `Generated ${type} content`,
            metadata: { contentId: content.id, type },
          })
          
          return content
        },
        
        saveContent: (content) => set((state) => {
          state.contentGenerations.push(content)
        }),
        
        rateContent: (id, rating) => set((state) => {
          const content = state.contentGenerations.find(c => c.id === id)
          if (content) {
            content.rating = rating
          }
        }),
        
        // Analytics Actions
        fetchAnalytics: async (period, metrics) => {
          // Simulate fetching analytics
          await new Promise(resolve => setTimeout(resolve, 2000))
          
          set((state) => {
            state.analyticsData = {
              period,
              metrics: metrics.reduce((acc, metric) => ({
                ...acc,
                [metric]: {
                  value: Math.random() * 1000,
                  change: Math.random() * 20 - 10,
                  trend: Array(7).fill(0).map(() => Math.random() * 100),
                }
              }), {}),
              segments: {},
            }
          })
        },
        
        exportAnalytics: async (format) => {
          // Simulate export
          await new Promise(resolve => setTimeout(resolve, 1000))
          return new Blob(['Analytics data'], { type: 'application/json' })
        },
        
        // Workspace Management Actions
        updateWorkspaceSettings: (settings) => set((state) => {
          state.workspaceSettings = {
            ...state.workspaceSettings,
            ...settings,
          }
        }),
        
        // Activity & Audit Actions
        logActivity: (eventData) => {
          const event: ActivityEvent = {
            ...eventData,
            id: generateId(),
            timestamp: new Date().toISOString(),
          }
          
          set((state) => {
            state.activityEvents.unshift(event)
            // Keep only last 1000 events
            if (state.activityEvents.length > 1000) {
              state.activityEvents = state.activityEvents.slice(0, 1000)
            }
          })
        },
        
        logAudit: (logData) => {
          const log: AuditLog = {
            ...logData,
            id: generateId(),
            timestamp: new Date().toISOString(),
          }
          
          set((state) => {
            state.auditLogs.push(log)
          })
        },
        
        // Data Management Actions
        exportData: async () => {
          const data = {
            version: '1.0.0',
            exportedAt: new Date().toISOString(),
            data: get(),
          }
          
          return new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
        },
        
        importData: async (file) => {
          const text = await file.text()
          const imported = JSON.parse(text)
          
          if (imported.version && imported.data) {
            set(imported.data)
          }
        },
        
        resetStore: () => {
          // Reset to initial state
          set({
            users: [],
            teams: [],
            currentUser: null,
            quests: [],
            campaigns: [],
            widgets: [],
            playbooks: [],
            referralTiers: [],
            referrals: [],
            achievements: [],
            activityEvents: [],
            notifications: [],
            integrations: [],
            contentGenerations: [],
            analyticsData: null,
            auditLogs: [],
            selectedCampaignId: null,
            selectedQuestId: null,
            searchQuery: '',
            filterOptions: {},
            sortOptions: { field: 'createdAt', direction: 'desc' },
            viewMode: 'board',
            sidebarCollapsed: false,
            tourCompleted: false,
          })
        },
        
        // Search & Filter Actions
        search: (query, scope = {}) => {
          const results: SearchResults = {
            total: 0,
          }
          
          const searchIn = scope.entities || ['quests', 'campaigns', 'widgets', 'users', 'teams']
          const lowerQuery = query.toLowerCase()
          
          if (searchIn.includes('quests')) {
            results.quests = get().quests.filter(q =>
              q.title.toLowerCase().includes(lowerQuery) ||
              q.description.toLowerCase().includes(lowerQuery)
            )
            results.total += results.quests.length
          }
          
          if (searchIn.includes('campaigns')) {
            results.campaigns = get().campaigns.filter(c =>
              c.name.toLowerCase().includes(lowerQuery) ||
              c.description.toLowerCase().includes(lowerQuery)
            )
            results.total += results.campaigns.length
          }
          
          if (searchIn.includes('widgets')) {
            results.widgets = get().widgets.filter(w =>
              w.name.toLowerCase().includes(lowerQuery)
            )
            results.total += results.widgets.length
          }
          
          if (searchIn.includes('users')) {
            results.users = get().users.filter(u =>
              u.name.toLowerCase().includes(lowerQuery) ||
              u.email.toLowerCase().includes(lowerQuery)
            )
            results.total += results.users.length
          }
          
          if (searchIn.includes('teams')) {
            results.teams = get().teams.filter(t =>
              t.name.toLowerCase().includes(lowerQuery)
            )
            results.total += results.teams.length
          }
          
          return results
        },
        
        applyFilters: (filters) => set({ filterOptions: filters }),
        
        applySorting: (sort) => set({ sortOptions: sort }),
        
        // Computed Properties
        getActiveQuests: () => {
          return get().quests.filter(q => q.status === 'In Progress')
        },
        
        getUpcomingDeadlines: () => {
          const now = new Date()
          const weekFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000)
          
          return get().quests
            .filter(q => {
              const dueDate = new Date(q.dueDate)
              return dueDate >= now && dueDate <= weekFromNow && q.status !== 'Done'
            })
            .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
        },
        
        getTeamLeaderboard: () => {
          const users = get().users
          const sorted = [...users].sort((a, b) => b.xp - a.xp)
          
          return sorted.map((user, index) => {
            let trend: 'up' | 'down' | 'stable'
            if (index < 3) {
              trend = 'up'
            } else if (index > 5) {
              trend = 'down'
            } else {
              trend = 'stable'
            }
            
            return {
              userId: user.id,
              name: user.name,
              avatar: user.avatar,
              xp: user.xp,
              weeklyXp: Math.floor(user.xp * 0.3), // Mock weekly XP
              rank: index + 1,
              trend,
              achievements: user.achievementIds || [],
            }
          })
        },
        
        getCampaignProgress: (campaignId) => {
          const quests = get().quests.filter(q => q.campaignId === campaignId)
          if (quests.length === 0) return 0
          
          const completed = quests.filter(q => q.status === 'Done').length
          return (completed / quests.length) * 100
        },
        
        getWidgetAnalytics: (widgetId) => {
          // Mock analytics data
          return {
            views: Math.floor(Math.random() * 10000),
            interactions: Math.floor(Math.random() * 5000),
            completions: Math.floor(Math.random() * 1000),
            conversionRate: Math.random() * 30,
            trends: {
              daily: Array(7).fill(0).map(() => Math.floor(Math.random() * 100)),
              weekly: Array(4).fill(0).map(() => Math.floor(Math.random() * 500)),
              monthly: Array(12).fill(0).map(() => Math.floor(Math.random() * 2000)),
            },
          }
        },
        
        getReferralStats: (userId) => {
          const referrals = get().referrals.filter(r => r.referrerId === userId)
          const completed = referrals.filter(r => r.status === 'completed').length
          const pending = referrals.filter(r => r.status === 'pending').length
          
          const tiers = get().referralTiers.filter(t => t.isActive).sort((a, b) => a.referralsRequired - b.referralsRequired)
          const currentTier = tiers.filter(t => t.referralsRequired <= completed).pop()
          const nextTier = tiers.find(t => t.referralsRequired > completed)
          
          return {
            totalReferrals: referrals.length,
            completedReferrals: completed,
            pendingReferrals: pending,
            totalRewards: referrals.filter(r => r.rewardClaimed).reduce((sum, r) => sum + (r.rewardAmount || 0), 0),
            currentTier: currentTier?.name || 'None',
            nextTierProgress: nextTier ? (completed / nextTier.referralsRequired) * 100 : 100,
          }
        },
        
        // Subscription Management
        subscribe: (callback) => {
          get().subscriptions.add(callback)
          return () => {
            get().subscriptions.delete(callback)
          }
        },
      })),
      {
        name: 'quest-launch-enterprise-store',
        version: 2,
        storage: createJSONStorage(() => localStorage),
        partialize: (state) => ({
          // Persist only essential data
          users: state.users,
          teams: state.teams,
          currentUser: state.currentUser,
          workspaceSettings: state.workspaceSettings,
          quests: state.quests,
          campaigns: state.campaigns,
          widgets: state.widgets,
          playbooks: state.playbooks,
          referralTiers: state.referralTiers,
          referrals: state.referrals,
          referralSettings: state.referralSettings,
          achievements: state.achievements,
          tourCompleted: state.tourCompleted,
          // Don't persist UI state or temporary data
        }),
      }
    ),
    { name: 'QuestLaunch' }
  ))
)
