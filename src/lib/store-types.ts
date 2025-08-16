// Enhanced type definitions for enterprise-grade store
export interface User {
  id: string
  name: string
  email: string
  avatar: string
  role: 'Admin' | 'Editor' | 'Viewer'
  xp: number
  department?: string
  timezone?: string
  preferences?: UserPreferences
  permissions?: Permission[]
  lastActive?: string
  createdAt: string
  teams?: string[]
  achievementIds?: string[]
  notificationSettings?: NotificationSettings
}

export interface UserPreferences {
  theme: 'light' | 'dark' | 'system'
  density: 'compact' | 'comfortable' | 'spacious'
  emailNotifications: boolean
  desktopNotifications: boolean
  soundEnabled: boolean
  language: string
  dateFormat: string
  timeFormat: '12h' | '24h'
  weekStartsOn: 0 | 1 | 6
  defaultView?: 'board' | 'list' | 'calendar'
}

export interface Permission {
  resource: string
  actions: ('create' | 'read' | 'update' | 'delete')[]
}

export interface NotificationSettings {
  questCompleted: boolean
  questAssigned: boolean
  campaignUpdates: boolean
  weeklyReport: boolean
  achievementUnlocked: boolean
  mentionedInComment: boolean
  referralMilestone: boolean
}

export interface Team {
  id: string
  name: string
  description?: string
  memberIds: string[]
  leaderId: string
  departmentId?: string
  color: string
  icon?: string
  createdAt: string
  updatedAt: string
  metrics?: TeamMetrics
}

export interface TeamMetrics {
  totalXp: number
  weeklyXp: number
  completedQuests: number
  averageCompletionTime: number
  velocity: number
  streakDays: number
}

export interface Quest {
  id: string
  title: string
  description: string
  assigneeId: string
  assigneeTeamId?: string
  status: 'Backlog' | 'In Progress' | 'Review' | 'Done' | 'Blocked'
  xp: number
  dueDate: string
  tags: string[]
  campaignId: string
  priority: 'Low' | 'Medium' | 'High' | 'Critical'
  createdAt: string
  updatedAt?: string
  completedAt?: string
  createdBy: string
  blockedReason?: string
  dependencies?: string[]
  subtasks?: Subtask[]
  attachments?: Attachment[]
  comments?: Comment[]
  timeTracking?: TimeTracking
  customFields?: Record<string, any>
  automations?: QuestAutomation[]
}

export interface Subtask {
  id: string
  title: string
  completed: boolean
  assigneeId?: string
  dueDate?: string
  xp?: number
}

export interface Attachment {
  id: string
  name: string
  url: string
  type: string
  size: number
  uploadedBy: string
  uploadedAt: string
}

export interface Comment {
  id: string
  content: string
  authorId: string
  createdAt: string
  updatedAt?: string
  mentions?: string[]
  reactions?: Reaction[]
}

export interface Reaction {
  emoji: string
  userId: string
}

export interface TimeTracking {
  estimated: number // in hours
  logged: number
  remaining: number
  sessions: TimeSession[]
}

export interface TimeSession {
  id: string
  userId: string
  startTime: string
  endTime?: string
  duration?: number
  description?: string
}

export interface QuestAutomation {
  id: string
  trigger: 'status_change' | 'due_date' | 'assignment' | 'completion'
  action: 'notify' | 'assign' | 'create_task' | 'update_field'
  config: Record<string, any>
  enabled: boolean
}

export interface Campaign {
  id: string
  name: string
  type: 'Launch' | 'Feature' | 'Referral' | 'Content' | 'Event' | 'Seasonal'
  status: 'Draft' | 'Active' | 'Paused' | 'Completed' | 'Archived'
  startDate: string
  endDate: string
  color: string
  description: string
  createdAt: string
  updatedAt?: string
  createdBy: string
  goals?: CampaignGoal[]
  budget?: Budget
  targetAudience?: TargetAudience
  channels?: MarketingChannel[]
  metrics?: CampaignMetrics
  milestones?: Milestone[]
  stakeholders?: string[]
  templates?: string[]
  automations?: CampaignAutomation[]
}

export interface CampaignGoal {
  id: string
  metric: string
  target: number
  current: number
  unit: string
  deadline?: string
}

export interface Budget {
  total: number
  spent: number
  allocated: Record<string, number>
  currency: string
}

export interface TargetAudience {
  segments: string[]
  demographics: Record<string, any>
  interests: string[]
  behaviors: string[]
}

export interface MarketingChannel {
  type: 'email' | 'social' | 'web' | 'mobile' | 'print' | 'event'
  platform?: string
  budget?: number
  metrics?: Record<string, number>
}

export interface CampaignMetrics {
  reach: number
  engagement: number
  conversions: number
  roi: number
  ctr: number
  completionRate: number
}

export interface Milestone {
  id: string
  name: string
  date: string
  completed: boolean
  questIds?: string[]
}

export interface CampaignAutomation {
  id: string
  name: string
  trigger: string
  actions: AutomationAction[]
  enabled: boolean
  lastRun?: string
  nextRun?: string
}

export interface AutomationAction {
  type: string
  config: Record<string, any>
  delay?: number
}

export interface Widget {
  id: string
  name: string
  type: 'Interactive Challenge' | 'Referral Quest' | 'Survey' | 'Quiz' | 'Countdown' | 'Leaderboard'
  status: 'Draft' | 'Published' | 'Archived' | 'A/B Testing'
  version: number
  theme: WidgetTheme
  settings: WidgetSettings
  createdAt: string
  publishedAt?: string
  updatedAt?: string
  createdBy: string
  analytics?: WidgetAnalytics
  abTests?: ABTest[]
  embedLocations?: EmbedLocation[]
  triggers?: WidgetTrigger[]
  integrations?: WidgetIntegration[]
}

export interface WidgetTheme {
  primaryColor: string
  secondaryColor?: string
  backgroundColor?: string
  textColor?: string
  fontFamily?: string
  cornerRadius: number
  density: 'compact' | 'comfortable' | 'spacious'
  animation?: 'none' | 'subtle' | 'playful'
  customCss?: string
}

export interface WidgetSettings {
  title?: string
  description?: string
  reward?: string
  fields?: FormField[]
  logic?: ConditionalLogic[]
  validation?: ValidationRule[]
  limits?: WidgetLimits
  tracking?: TrackingSettings
  localization?: Record<string, any>
}

export interface FormField {
  id: string
  type: string
  label: string
  required: boolean
  options?: string[]
  validation?: string
  placeholder?: string
}

export interface ConditionalLogic {
  id: string
  if: LogicCondition
  then: LogicAction
}

export interface LogicCondition {
  field: string
  operator: string
  value: any
}

export interface LogicAction {
  action: string
  target?: string
  value?: any
}

export interface ValidationRule {
  field: string
  rule: string
  message: string
}

export interface WidgetLimits {
  maxSubmissions?: number
  perUserLimit?: number
  timeWindow?: number
  cooldownPeriod?: number
}

export interface TrackingSettings {
  googleAnalytics?: boolean
  customEvents?: string[]
  conversionGoal?: string
}

export interface WidgetAnalytics {
  views: number
  interactions: number
  completions: number
  conversionRate: number
  avgTimeSpent: number
  bounceRate: number
  devices: Record<string, number>
  locations: Record<string, number>
  referrers: Record<string, number>
}

export interface ABTest {
  id: string
  name: string
  variants: WidgetVariant[]
  status: 'running' | 'completed' | 'paused'
  winner?: string
  startDate: string
  endDate?: string
  metrics: Record<string, any>
}

export interface WidgetVariant {
  id: string
  name: string
  weight: number
  changes: Record<string, any>
  metrics?: Record<string, number>
}

export interface EmbedLocation {
  url: string
  placement: string
  active: boolean
  impressions: number
}

export interface WidgetTrigger {
  type: 'time' | 'scroll' | 'exit_intent' | 'click' | 'page_view'
  config: Record<string, any>
  enabled: boolean
}

export interface WidgetIntegration {
  type: 'crm' | 'email' | 'analytics' | 'payment'
  platform: string
  config: Record<string, any>
  enabled: boolean
}

export interface Playbook {
  id: string
  name: string
  description: string
  category: 'Launch' | 'Feature' | 'Referral' | 'Content Marketing' | 'Growth' | 'Retention'
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert'
  estimatedTime: string
  cover: string
  questTemplates: QuestTemplate[]
  contentBlocks: ContentBlock[]
  widgetTemplates: string[]
  author?: string
  rating?: number
  usageCount?: number
  tags?: string[]
  prerequisites?: string[]
  outcomes?: string[]
  resources?: Resource[]
  version?: number
  updatedAt?: string
}

export interface QuestTemplate {
  id: string
  title: string
  description: string
  xp: number
  duration: string
  dependencies?: string[]
  category?: string
  requiredSkills?: string[]
}

export interface ContentBlock {
  id: string
  type: 'email' | 'social' | 'blog' | 'landing' | 'ad'
  title: string
  template: string
  variables?: string[]
  examples?: string[]
}

export interface Resource {
  id: string
  type: 'guide' | 'video' | 'template' | 'tool'
  title: string
  url: string
  description?: string
}

export interface ActivityEvent {
  id: string
  type: ActivityEventType
  userId: string
  userName?: string
  title: string
  description: string
  timestamp: string
  metadata?: Record<string, any>
  importance?: 'low' | 'medium' | 'high'
  readBy?: string[]
  relatedItems?: RelatedItem[]
}

export type ActivityEventType =
  | 'quest_completed'
  | 'quest_created'
  | 'quest_updated'
  | 'quest_assigned'
  | 'quest_blocked'
  | 'quest_deleted'
  | 'widget_created'
  | 'widget_published'
  | 'widget_updated'
  | 'campaign_created'
  | 'campaign_launched'
  | 'campaign_completed'
  | 'playbook_used'
  | 'content_generated'
  | 'referral_made'
  | 'referral_completed'
  | 'tier_achieved'
  | 'milestone_reached'
  | 'goal_achieved'
  | 'team_created'
  | 'team_joined'
  | 'achievement_unlocked'
  | 'integration_connected'
  | 'automation_triggered'
  | 'user_login'
  | 'user_logout'
  | 'user_signup'
  | 'password_changed'
  | 'profile_updated'

export interface RelatedItem {
  type: 'quest' | 'campaign' | 'widget' | 'user' | 'team'
  id: string
  name: string
}

export interface ReferralTier {
  id: string
  name: string
  referralsRequired: number
  rewardType: 'percentage' | 'credit' | 'custom' | 'points' | 'product'
  rewardAmount: number
  rewardDescription: string
  color: string
  icon: 'crown' | 'star' | 'trophy' | 'zap' | 'gem' | 'rocket'
  isActive: boolean
  createdAt: string
  expiresAt?: string
  maxRedemptions?: number
  currentRedemptions?: number
  requirements?: TierRequirement[]
}

export interface TierRequirement {
  type: 'account_age' | 'purchase_amount' | 'engagement_score'
  value: number
  operator: 'gte' | 'lte' | 'eq'
}

export interface Referral {
  id: string
  referrerId: string
  refereeId?: string
  refereeEmail: string
  status: 'pending' | 'completed' | 'expired' | 'fraud' | 'cancelled'
  referralCode: string
  ipAddress?: string
  userAgent?: string
  createdAt: string
  completedAt?: string
  expiresAt?: string
  rewardClaimed: boolean
  rewardAmount?: number
  rewardType?: 'percentage' | 'credit' | 'custom' | 'points' | 'product'
  metadata?: ReferralMetadata
  fraudScore?: number
  verificationStatus?: 'pending' | 'verified' | 'failed'
}

export interface ReferralMetadata {
  source?: 'email' | 'social' | 'direct' | 'qr' | 'sms'
  campaign?: string
  device?: string
  location?: string
  customAttributes?: Record<string, any>
}

export interface ReferralSettings {
  programName: string
  isActive: boolean
  cookieDuration: number
  attributionModel: 'first-touch' | 'last-touch' | 'linear' | 'time-decay'
  fraudSettings: FraudSettings
  notifications: ReferralNotifications
  customSlug?: string
  landingPage?: string
  terms?: string
  sharing?: SharingSettings
  rewards?: RewardSettings
}

export interface FraudSettings {
  perIpLimit: number
  perIpTimeWindow: number
  emailDomainBlacklist: string[]
  emailDomainWhitelist?: string[]
  cooldownPeriod: number
  requireEmailVerification: boolean
  requirePhoneVerification?: boolean
  minimumAccountAge: number
  suspiciousPatternDetection: boolean
  vpnDetection?: boolean
  geoRestrictions?: string[]
  deviceFingerprinting?: boolean
}

export interface ReferralNotifications {
  emailReferrerOnSuccess: boolean
  emailRefereeWelcome: boolean
  smsNotifications?: boolean
  inAppNotifications?: boolean
  webhooks?: WebhookConfig[]
}

export interface WebhookConfig {
  url: string
  events: string[]
  secret?: string
  enabled: boolean
}

export interface SharingSettings {
  channels: ('email' | 'facebook' | 'twitter' | 'linkedin' | 'whatsapp' | 'sms')[]
  defaultMessage?: string
  customMessages?: Record<string, string>
  shortLinks?: boolean
  qrCodes?: boolean
}

export interface RewardSettings {
  instantRewards?: boolean
  stackable?: boolean
  expirationDays?: number
  minimumPurchase?: number
  excludedProducts?: string[]
}

export interface Achievement {
  id: string
  name: string
  description: string
  icon: string
  category: 'quest' | 'referral' | 'engagement' | 'milestone' | 'special'
  criteria: AchievementCriteria
  xpReward: number
  badgeColor: string
  rarity: 'common' | 'rare' | 'epic' | 'legendary'
  unlockedBy?: string[]
  totalUnlocks: number
  createdAt: string
}

export interface AchievementCriteria {
  type: string
  target: number
  current?: number
  timeframe?: string
}

export interface Notification {
  id: string
  userId: string
  type: NotificationType
  title: string
  message: string
  read: boolean
  actionUrl?: string
  actionLabel?: string
  priority: 'low' | 'medium' | 'high' | 'urgent'
  createdAt: string
  readAt?: string
  expiresAt?: string
  metadata?: Record<string, any>
}

export type NotificationType =
  | 'quest'
  | 'campaign'
  | 'achievement'
  | 'referral'
  | 'team'
  | 'system'
  | 'alert'
  | 'reminder'

export interface Integration {
  id: string
  name: string
  type: 'crm' | 'email' | 'analytics' | 'payment' | 'social' | 'storage' | 'communication'
  platform: string
  status: 'connected' | 'disconnected' | 'error' | 'pending'
  config?: Record<string, any>
  credentials?: EncryptedCredentials
  lastSync?: string
  syncFrequency?: string
  permissions?: string[]
  webhooks?: string[]
  rateLimits?: RateLimits
  errorLog?: IntegrationError[]
}

export interface EncryptedCredentials {
  encrypted: string
  keyId: string
}

export interface RateLimits {
  requests: number
  period: string
  remaining?: number
  resetAt?: string
}

export interface IntegrationError {
  timestamp: string
  error: string
  context?: Record<string, any>
}

export interface ContentGeneration {
  id: string
  type: 'email' | 'social' | 'blog' | 'ad' | 'landing' | 'script'
  prompt: string
  output: string
  status: 'generating' | 'completed' | 'error'
  model?: string
  rating?: number
  edits?: ContentEdit[]
  userId: string
  createdAt: string
  usedInCampaigns?: string[]
  performance?: ContentPerformance
}

export interface ContentEdit {
  id: string
  timestamp: string
  userId: string
  before: string
  after: string
  reason?: string
}

export interface ContentPerformance {
  views?: number
  clicks?: number
  conversions?: number
  engagement?: number
  sentiment?: number
}

export interface AnalyticsData {
  period: string
  metrics: Record<string, MetricData>
  segments: Record<string, SegmentData>
  funnel?: FunnelData
  cohorts?: CohortData[]
  attribution?: AttributionData
}

export interface MetricData {
  value: number
  change: number
  trend: number[]
  forecast?: number[]
  confidence?: number
}

export interface SegmentData {
  name: string
  size: number
  metrics: Record<string, number>
  growth: number
}

export interface FunnelData {
  steps: FunnelStep[]
  overallConversion: number
  dropoffPoints: DropoffPoint[]
}

export interface FunnelStep {
  name: string
  users: number
  conversion: number
  avgTime: number
}

export interface DropoffPoint {
  from: string
  to: string
  rate: number
  reasons?: string[]
}

export interface CohortData {
  name: string
  period: string
  retention: number[]
  ltv?: number
  churn?: number
}

export interface AttributionData {
  channels: ChannelAttribution[]
  model: string
  window: number
}

export interface ChannelAttribution {
  channel: string
  touchpoints: number
  conversions: number
  value: number
  roi: number
}

export interface WorkspaceSettings {
  id: string
  name: string
  logo?: string
  domain?: string
  timezone: string
  currency: string
  language: string
  dateFormat: string
  brandColors?: BrandColors
  emailSettings?: EmailSettings
  securitySettings?: SecuritySettings
  billingInfo?: BillingInfo
  features?: FeatureFlags
  limits?: WorkspaceLimits
  customization?: CustomizationSettings
}

export interface BrandColors {
  primary: string
  secondary: string
  accent: string
  success: string
  warning: string
  error: string
}

export interface EmailSettings {
  fromName: string
  fromEmail: string
  replyTo?: string
  signature?: string
  templates?: Record<string, string>
}

export interface SecuritySettings {
  twoFactorRequired?: boolean
  ssoEnabled?: boolean
  ssoProvider?: string
  ipWhitelist?: string[]
  sessionTimeout?: number
  passwordPolicy?: PasswordPolicy
  auditLogRetention?: number
}

export interface PasswordPolicy {
  minLength: number
  requireUppercase: boolean
  requireLowercase: boolean
  requireNumbers: boolean
  requireSpecialChars: boolean
  expirationDays?: number
  preventReuse?: number
}

export interface BillingInfo {
  plan: 'free' | 'starter' | 'professional' | 'enterprise'
  status: 'active' | 'past_due' | 'cancelled'
  nextBillingDate?: string
  paymentMethod?: string
  invoices?: Invoice[]
}

export interface Invoice {
  id: string
  amount: number
  date: string
  status: 'paid' | 'pending' | 'failed'
  downloadUrl?: string
}

export interface FeatureFlags {
  [key: string]: boolean
}

export interface WorkspaceLimits {
  users?: number
  campaigns?: number
  widgets?: number
  storage?: number
  apiCalls?: number
}

export interface CustomizationSettings {
  customDomain?: boolean
  whiteLabel?: boolean
  customCSS?: string
  customJS?: string
  customTemplates?: boolean
}

export interface AuditLog {
  id: string
  userId: string
  action: string
  resource: string
  resourceId?: string
  changes?: Record<string, any>
  ipAddress?: string
  userAgent?: string
  timestamp: string
  result: 'success' | 'failure'
  errorMessage?: string
}
