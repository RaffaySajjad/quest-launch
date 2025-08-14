'use client'

import * as React from 'react'
import { SectionHeader } from '@/components/ui/section-header'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import { Slider } from '@/components/ui/slider'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { motion, AnimatePresence } from 'framer-motion'
import { toast } from '@/hooks/use-toast'
import { useDemoStore } from '@/lib/store'
import type { ReferralTier } from '@/lib/store'
import {
  Users,
  Gift,
  Shield,
  Plus,
  Trash2,
  GripVertical,
  Save,
  AlertCircle,
  DollarSign,
  Package,
  Percent,
  Crown,
  Target,
  TrendingUp,
  Settings,
  Mail,
  Globe,
  Clock,
  Ban,
  Info,
  Check,
  X,
  ChevronUp,
  ChevronDown,
  RefreshCw,
  Eye,
  EyeOff,
  Copy,
  ExternalLink,
  Filter,
  Download,
  Calendar,
  UserCheck,
  AlertTriangle,
  Star,
  Trophy,
  Zap,
} from 'lucide-react'
import { cn } from '@/lib/utils'

export default function ReferralsPage() {
  const {
    referralTiers,
    referrals,
    referralSettings,
    users,
    addReferralTier,
    updateReferralTier,
    deleteReferralTier,
    reorderReferralTiers,
    updateReferralSettings,
    generateReferralCode,
  } = useDemoStore()

  const [editingTier, setEditingTier] = React.useState<string | null>(null)
  const [showAdvancedFraud, setShowAdvancedFraud] = React.useState(false)
  const [testMode, setTestMode] = React.useState(true)
  const [hasChanges, setHasChanges] = React.useState(false)
  const [newBlacklistDomain, setNewBlacklistDomain] = React.useState('')
  const [selectedTimeRange, setSelectedTimeRange] = React.useState('30d')

  // Calculate real-time stats from store data
  const stats = React.useMemo(() => {
    const totalReferrals = referrals.length
    const activeReferrers = new Set(referrals.map((r) => r.referrerId)).size
    const completedReferrals = referrals.filter(
      (r) => r.status === 'completed'
    ).length
    const conversionRate =
      totalReferrals > 0 ? (completedReferrals / totalReferrals) * 100 : 0
    const avgReferralsPerUser =
      activeReferrers > 0 ? completedReferrals / activeReferrers : 0
    const fraudBlocked = referrals.filter((r) => r.status === 'fraud').length

    return {
      totalReferrals,
      activeReferrers,
      conversionRate: Math.round(conversionRate * 10) / 10,
      avgReferralsPerUser: Math.round(avgReferralsPerUser * 100) / 100,
      fraudulentBlocked: fraudBlocked,
    }
  }, [referrals])

  // Get top referrers
  const topReferrers = React.useMemo(() => {
    const referrerStats = referrals.reduce(
      (acc, referral) => {
        if (!acc[referral.referrerId]) {
          acc[referral.referrerId] = {
            userId: referral.referrerId,
            total: 0,
            completed: 0,
            pending: 0,
            fraud: 0,
          }
        }
        acc[referral.referrerId].total++
        acc[referral.referrerId][referral.status]++
        return acc
      },
      {} as Record<string, any>
    )

    return Object.values(referrerStats)
      .map((stats: any) => {
        const user = users.find((u) => u.id === stats.userId)
        return {
          ...stats,
          user,
          conversionRate:
            stats.total > 0 ? (stats.completed / stats.total) * 100 : 0,
        }
      })
      .filter((stats) => stats.user)
      .sort((a, b) => b.completed - a.completed)
      .slice(0, 10)
  }, [referrals, users])

  const handleAddTier = () => {
    const newTier: Omit<ReferralTier, 'id' | 'createdAt'> = {
      name: `Tier ${referralTiers.length + 1}`,
      referralsRequired:
        referralTiers.length > 0
          ? referralTiers[referralTiers.length - 1].referralsRequired + 5
          : 1,
      rewardType: 'percentage',
      rewardAmount: 5,
      rewardDescription: '5% off next purchase',
      color: '#6b7280',
      icon: 'star',
      isActive: true,
    }
    addReferralTier(newTier)
    setEditingTier(referralTiers.length.toString()) // Will be the new tier's index
    setHasChanges(true)
  }

  const handleDeleteTier = (id: string) => {
    deleteReferralTier(id)
    setHasChanges(true)
    toast({
      title: 'Tier deleted',
      description: 'The referral tier has been removed.',
    })
  }

  const handleUpdateTier = (id: string, updates: Partial<ReferralTier>) => {
    updateReferralTier(id, updates)
    setHasChanges(true)
  }

  const handleAddBlacklistDomain = () => {
    if (
      newBlacklistDomain &&
      !referralSettings.fraudSettings.emailDomainBlacklist.includes(
        newBlacklistDomain
      )
    ) {
      updateReferralSettings({
        fraudSettings: {
          ...referralSettings.fraudSettings,
          emailDomainBlacklist: [
            ...referralSettings.fraudSettings.emailDomainBlacklist,
            newBlacklistDomain,
          ],
        },
      })
      setNewBlacklistDomain('')
      setHasChanges(true)
    }
  }

  const handleRemoveBlacklistDomain = (domain: string) => {
    updateReferralSettings({
      fraudSettings: {
        ...referralSettings.fraudSettings,
        emailDomainBlacklist:
          referralSettings.fraudSettings.emailDomainBlacklist.filter(
            (d) => d !== domain
          ),
      },
    })
    setHasChanges(true)
  }

  const handleSave = () => {
    toast({
      title: 'Settings saved! 🎯',
      description: 'Your referral system configuration has been updated.',
    })
    setHasChanges(false)
  }

  const handleCopyReferralLink = (userId: string) => {
    const code = generateReferralCode(userId)
    const link = `https://app.questlaunch.com/ref/${code}`
    navigator.clipboard.writeText(link)
    toast({
      title: 'Referral link copied!',
      description: 'Share this link to start earning rewards.',
    })
  }

  const getIconComponent = (iconName: string) => {
    switch (iconName) {
      case 'crown':
        return Crown
      case 'star':
        return Star
      case 'trophy':
        return Trophy
      case 'zap':
        return Zap
      default:
        return Target
    }
  }

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'completed':
        return 'default'
      case 'pending':
        return 'secondary'
      case 'fraud':
        return 'destructive'
      case 'expired':
        return 'outline'
      default:
        return 'secondary'
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="mb-2 text-3xl font-bold">Referrals</h1>
          <SectionHeader
            title="Referral System"
            description="Manage tiers, track performance, and prevent fraud with advanced controls"
          />
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <Label htmlFor="test-mode" className="text-sm">
              Test Mode
            </Label>
            <Switch
              id="test-mode"
              checked={testMode}
              onCheckedChange={setTestMode}
            />
          </div>
          <Button onClick={handleSave} disabled={!hasChanges}>
            <Save className="mr-2 h-4 w-4" />
            Save Changes
          </Button>
        </div>
      </div>

      {/* Enhanced Stats Overview */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <Users className="h-4 w-4" />
              Total Referrals
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {stats.totalReferrals.toLocaleString()}
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              <TrendingUp className="mr-1 inline h-3 w-3 text-green-500" />
              Live tracking
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <UserCheck className="h-4 w-4" />
              Active Referrers
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.activeReferrers}</div>
            <p className="mt-1 text-xs text-muted-foreground">
              Currently referring
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <Target className="h-4 w-4" />
              Conversion Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.conversionRate}%</div>
            <p className="mt-1 text-xs text-muted-foreground">
              Referral to signup
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <Gift className="h-4 w-4" />
              Avg per User
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {stats.avgReferralsPerUser}
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Successful referrals
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
              <Shield className="h-4 w-4" />
              Fraud Blocked
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {stats.fraudulentBlocked}
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              {stats.fraudulentBlocked > 0 ? 'Threats detected' : 'All clear'}
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview" className="gap-1.5">
            <Users className="h-4 w-4" />
            Overview
          </TabsTrigger>
          <TabsTrigger value="tiers" className="gap-1.5">
            <Gift className="h-4 w-4" />
            Reward Tiers
          </TabsTrigger>
          <TabsTrigger value="tracking" className="gap-1.5">
            <Eye className="h-4 w-4" />
            Tracking
          </TabsTrigger>
          <TabsTrigger value="fraud" className="gap-1.5">
            <Shield className="h-4 w-4" />
            Fraud Guards
          </TabsTrigger>
          <TabsTrigger value="settings" className="gap-1.5">
            <Settings className="h-4 w-4" />
            Settings
          </TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 lg:grid-cols-2">
            {/* Top Referrers */}
            <Card>
              <CardHeader>
                <CardTitle>Top Referrers</CardTitle>
                <CardDescription>
                  Users driving the most successful referrals
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {topReferrers.length === 0 ? (
                    <div className="py-8 text-center text-muted-foreground">
                      <Users className="mx-auto mb-2 h-8 w-8 opacity-50" />
                      <p>No referrals yet</p>
                      <p className="text-xs">
                        Referrers will appear here once they start sharing
                      </p>
                    </div>
                  ) : (
                    topReferrers.map((referrer, index) => (
                      <div
                        key={referrer.userId}
                        className="flex items-center justify-between rounded-lg border p-3"
                      >
                        <div className="flex items-center gap-3">
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-medium text-primary">
                            #{index + 1}
                          </div>
                          <div>
                            <p className="font-medium">{referrer.user.name}</p>
                            <p className="text-xs text-muted-foreground">
                              {referrer.user.email}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-2">
                            <Badge variant="default">
                              {referrer.completed} completed
                            </Badge>
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() =>
                                handleCopyReferralLink(referrer.userId)
                              }
                            >
                              <Copy className="h-3 w-3" />
                            </Button>
                          </div>
                          <p className="mt-1 text-xs text-muted-foreground">
                            {referrer.conversionRate.toFixed(1)}% conversion
                          </p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Referrals</CardTitle>
                <CardDescription>
                  Latest referral activity and status updates
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-[300px]">
                  <div className="space-y-3">
                    {referrals.slice(0, 10).map((referral) => {
                      const referrer = users.find(
                        (u) => u.id === referral.referrerId
                      )
                      return (
                        <div
                          key={referral.id}
                          className="flex items-center justify-between rounded-lg border p-3"
                        >
                          <div>
                            <p className="font-medium">
                              {referrer?.name || 'Unknown User'}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              → {referral.refereeEmail}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {new Date(
                                referral.createdAt
                              ).toLocaleDateString()}
                            </p>
                          </div>
                          <Badge
                            variant={getStatusBadgeVariant(referral.status)}
                          >
                            {referral.status}
                          </Badge>
                        </div>
                      )
                    })}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Tiers Tab */}
        <TabsContent value="tiers" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Referral Tiers</CardTitle>
                  <CardDescription>
                    Set up milestone rewards for different referral counts
                  </CardDescription>
                </div>
                <Button onClick={handleAddTier} size="sm">
                  <Plus className="mr-2 h-4 w-4" />
                  Add Tier
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              {referralTiers.length === 0 ? (
                <div className="py-8 text-center text-muted-foreground">
                  <Gift className="mx-auto mb-4 h-12 w-12 opacity-20" />
                  <p>No referral tiers configured</p>
                  <p className="mt-1 text-sm">Add a tier to get started</p>
                </div>
              ) : (
                <div className="space-y-2">
                  <AnimatePresence>
                    {referralTiers.map((tier, index) => {
                      const IconComponent = getIconComponent(tier.icon)
                      return (
                        <motion.div
                          key={tier.id}
                          layout
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: -100 }}
                          transition={{ duration: 0.2 }}
                        >
                          <div
                            className={cn(
                              'group relative rounded-lg border p-4 transition-all',
                              editingTier === tier.id && 'ring-2 ring-primary',
                              !tier.isActive && 'opacity-50'
                            )}
                          >
                            <div className="flex items-start gap-4">
                              {/* Drag Handle */}
                              <div className="cursor-move pt-1 opacity-0 transition-opacity group-hover:opacity-100">
                                <GripVertical className="h-5 w-5 text-muted-foreground" />
                              </div>

                              {/* Tier Badge */}
                              <div
                                className="flex h-12 w-12 items-center justify-center rounded-full"
                                style={{ backgroundColor: `${tier.color}20` }}
                              >
                                <IconComponent
                                  className="h-6 w-6"
                                  style={{ color: tier.color }}
                                />
                              </div>

                              {/* Tier Details */}
                              <div className="flex-1 space-y-3">
                                {editingTier === tier.id ? (
                                  <>
                                    <div className="grid gap-3 sm:grid-cols-2">
                                      <div className="space-y-2">
                                        <Label>Tier Name</Label>
                                        <Input
                                          value={tier.name}
                                          onChange={(e) =>
                                            handleUpdateTier(tier.id, {
                                              name: e.target.value,
                                            })
                                          }
                                          placeholder="e.g., Bronze Tier"
                                        />
                                      </div>
                                      <div className="space-y-2">
                                        <Label>Referrals Required</Label>
                                        <Input
                                          type="number"
                                          min={1}
                                          value={tier.referralsRequired}
                                          onChange={(e) =>
                                            handleUpdateTier(tier.id, {
                                              referralsRequired:
                                                parseInt(e.target.value) || 1,
                                            })
                                          }
                                        />
                                      </div>
                                    </div>
                                    <div className="grid gap-3 sm:grid-cols-2">
                                      <div className="space-y-2">
                                        <Label>Reward Type</Label>
                                        <Select
                                          value={tier.rewardType}
                                          onValueChange={(value: any) =>
                                            handleUpdateTier(tier.id, {
                                              rewardType: value,
                                            })
                                          }
                                        >
                                          <SelectTrigger>
                                            <SelectValue />
                                          </SelectTrigger>
                                          <SelectContent>
                                            <SelectItem value="percentage">
                                              <div className="flex items-center gap-2">
                                                <Percent className="h-4 w-4" />
                                                Percentage Off
                                              </div>
                                            </SelectItem>
                                            <SelectItem value="credit">
                                              <div className="flex items-center gap-2">
                                                <DollarSign className="h-4 w-4" />
                                                Account Credit
                                              </div>
                                            </SelectItem>
                                            <SelectItem value="custom">
                                              <div className="flex items-center gap-2">
                                                <Package className="h-4 w-4" />
                                                Custom Reward
                                              </div>
                                            </SelectItem>
                                          </SelectContent>
                                        </Select>
                                      </div>
                                      <div className="space-y-2">
                                        <Label>
                                          {tier.rewardType === 'percentage'
                                            ? 'Discount %'
                                            : tier.rewardType === 'credit'
                                              ? 'Credit Amount'
                                              : 'Reward Value'}
                                        </Label>
                                        <Input
                                          type="number"
                                          min={0}
                                          value={tier.rewardAmount}
                                          onChange={(e) =>
                                            handleUpdateTier(tier.id, {
                                              rewardAmount:
                                                parseFloat(e.target.value) || 0,
                                            })
                                          }
                                          disabled={
                                            tier.rewardType === 'custom'
                                          }
                                        />
                                      </div>
                                    </div>
                                    <div className="space-y-2">
                                      <Label>Description</Label>
                                      <Input
                                        value={tier.rewardDescription}
                                        onChange={(e) =>
                                          handleUpdateTier(tier.id, {
                                            rewardDescription: e.target.value,
                                          })
                                        }
                                        placeholder="e.g., 10% off next purchase"
                                      />
                                    </div>
                                  </>
                                ) : (
                                  <div className="flex items-center justify-between">
                                    <div>
                                      <h4 className="flex items-center gap-2 font-medium">
                                        {tier.name}
                                        {!tier.isActive && (
                                          <Badge
                                            variant="outline"
                                            className="text-xs"
                                          >
                                            Inactive
                                          </Badge>
                                        )}
                                      </h4>
                                      <p className="text-sm text-muted-foreground">
                                        {tier.referralsRequired}{' '}
                                        {tier.referralsRequired === 1
                                          ? 'referral'
                                          : 'referrals'}{' '}
                                        required
                                      </p>
                                      <p className="text-sm text-muted-foreground">
                                        {tier.rewardDescription}
                                      </p>
                                    </div>
                                    <Badge variant="secondary">
                                      {tier.rewardType === 'percentage' &&
                                        `${tier.rewardAmount}% OFF`}
                                      {tier.rewardType === 'credit' &&
                                        `$${tier.rewardAmount}`}
                                      {tier.rewardType === 'custom' && 'CUSTOM'}
                                    </Badge>
                                  </div>
                                )}
                              </div>

                              {/* Actions */}
                              <div className="flex items-center gap-1">
                                {editingTier === tier.id ? (
                                  <>
                                    <Button
                                      size="icon"
                                      variant="ghost"
                                      onClick={() => setEditingTier(null)}
                                    >
                                      <Check className="h-4 w-4" />
                                    </Button>
                                    <Button
                                      size="icon"
                                      variant="ghost"
                                      onClick={() => setEditingTier(null)}
                                    >
                                      <X className="h-4 w-4" />
                                    </Button>
                                  </>
                                ) : (
                                  <>
                                    <Button
                                      size="icon"
                                      variant="ghost"
                                      onClick={() => setEditingTier(tier.id)}
                                    >
                                      <Eye className="h-4 w-4" />
                                    </Button>
                                    <Button
                                      size="icon"
                                      variant="ghost"
                                      onClick={() =>
                                        handleUpdateTier(tier.id, {
                                          isActive: !tier.isActive,
                                        })
                                      }
                                    >
                                      {tier.isActive ? (
                                        <EyeOff className="h-4 w-4" />
                                      ) : (
                                        <Eye className="h-4 w-4" />
                                      )}
                                    </Button>
                                    <Button
                                      size="icon"
                                      variant="ghost"
                                      onClick={() => handleDeleteTier(tier.id)}
                                    >
                                      <Trash2 className="h-4 w-4" />
                                    </Button>
                                  </>
                                )}
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )
                    })}
                  </AnimatePresence>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tracking Tab */}
        <TabsContent value="tracking" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Referral Tracking</CardTitle>
                  <CardDescription>
                    Monitor all referral activity and performance
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Select
                    value={selectedTimeRange}
                    onValueChange={setSelectedTimeRange}
                  >
                    <SelectTrigger className="w-[120px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="7d">Last 7 days</SelectItem>
                      <SelectItem value="30d">Last 30 days</SelectItem>
                      <SelectItem value="90d">Last 90 days</SelectItem>
                      <SelectItem value="all">All time</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="outline" size="sm">
                    <Download className="mr-2 h-4 w-4" />
                    Export
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Referrer</TableHead>
                    <TableHead>Referee Email</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Referral Code</TableHead>
                    <TableHead>Created</TableHead>
                    <TableHead>Reward</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {referrals.map((referral) => {
                    const referrer = users.find(
                      (u) => u.id === referral.referrerId
                    )
                    return (
                      <TableRow key={referral.id}>
                        <TableCell>
                          <div>
                            <p className="font-medium">
                              {referrer?.name || 'Unknown'}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {referrer?.email}
                            </p>
                          </div>
                        </TableCell>
                        <TableCell>{referral.refereeEmail}</TableCell>
                        <TableCell>
                          <Badge
                            variant={getStatusBadgeVariant(referral.status)}
                          >
                            {referral.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-mono text-sm">
                          {referral.referralCode}
                        </TableCell>
                        <TableCell>
                          {new Date(referral.createdAt).toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                          {referral.rewardClaimed ? (
                            <div className="flex items-center gap-1 text-green-600">
                              <Check className="h-3 w-3" />
                              <span className="text-xs">
                                {referral.rewardType === 'percentage' &&
                                  `${referral.rewardAmount}%`}
                                {referral.rewardType === 'credit' &&
                                  `$${referral.rewardAmount}`}
                                {referral.rewardType === 'custom' && 'Custom'}
                              </span>
                            </div>
                          ) : (
                            <span className="text-xs text-muted-foreground">
                              Pending
                            </span>
                          )}
                        </TableCell>
                        <TableCell>
                          <Button variant="ghost" size="sm">
                            <ExternalLink className="h-3 w-3" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Fraud Tab */}
        <TabsContent value="fraud" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Fraud Prevention</CardTitle>
                  <CardDescription>
                    Configure limits and filters to prevent referral abuse
                  </CardDescription>
                </div>
                <Badge variant={testMode ? 'secondary' : 'default'}>
                  {testMode ? 'Test Mode' : 'Live Mode'}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Basic Fraud Settings */}
              <div className="space-y-4">
                <h3 className="flex items-center gap-2 text-sm font-semibold">
                  <Shield className="h-4 w-4" />
                  Rate Limiting
                </h3>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                      Per IP Limit
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger>
                            <Info className="h-3.5 w-3.5 text-muted-foreground" />
                          </TooltipTrigger>
                          <TooltipContent>
                            <p className="max-w-xs text-sm">
                              Maximum referrals allowed from a single IP address
                            </p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </Label>
                    <div className="flex items-center gap-2">
                      <Input
                        type="number"
                        min={1}
                        max={50}
                        value={referralSettings.fraudSettings.perIpLimit}
                        onChange={(e) => {
                          updateReferralSettings({
                            fraudSettings: {
                              ...referralSettings.fraudSettings,
                              perIpLimit: parseInt(e.target.value) || 1,
                            },
                          })
                          setHasChanges(true)
                        }}
                        className="w-24"
                      />
                      <span className="text-sm text-muted-foreground">
                        referrals
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                      Time Window
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger>
                            <Info className="h-3.5 w-3.5 text-muted-foreground" />
                          </TooltipTrigger>
                          <TooltipContent>
                            <p className="max-w-xs text-sm">
                              Time period for the IP limit to reset
                            </p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </Label>
                    <div className="flex items-center gap-2">
                      <Input
                        type="number"
                        min={1}
                        max={168}
                        value={referralSettings.fraudSettings.perIpTimeWindow}
                        onChange={(e) => {
                          updateReferralSettings({
                            fraudSettings: {
                              ...referralSettings.fraudSettings,
                              perIpTimeWindow: parseInt(e.target.value) || 1,
                            },
                          })
                          setHasChanges(true)
                        }}
                        className="w-24"
                      />
                      <span className="text-sm text-muted-foreground">
                        hours
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label>Cooldown Period</Label>
                    <span className="text-sm text-muted-foreground">
                      {referralSettings.fraudSettings.cooldownPeriod} days
                    </span>
                  </div>
                  <Slider
                    value={[referralSettings.fraudSettings.cooldownPeriod]}
                    onValueChange={([value]) => {
                      updateReferralSettings({
                        fraudSettings: {
                          ...referralSettings.fraudSettings,
                          cooldownPeriod: value,
                        },
                      })
                      setHasChanges(true)
                    }}
                    min={0}
                    max={30}
                    step={1}
                  />
                  <p className="text-xs text-muted-foreground">
                    Days before a referred user can make their own referrals
                  </p>
                </div>
              </div>

              <Separator />

              {/* Email Domain Blacklist */}
              <div className="space-y-4">
                <h3 className="flex items-center gap-2 text-sm font-semibold">
                  <Mail className="h-4 w-4" />
                  Email Domain Blacklist
                </h3>

                <div className="flex gap-2">
                  <Input
                    placeholder="Add domain (e.g., temp-mail.org)"
                    value={newBlacklistDomain}
                    onChange={(e) => setNewBlacklistDomain(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        handleAddBlacklistDomain()
                      }
                    }}
                  />
                  <Button
                    onClick={handleAddBlacklistDomain}
                    disabled={!newBlacklistDomain}
                  >
                    <Plus className="mr-2 h-4 w-4" />
                    Add
                  </Button>
                </div>

                <div className="flex flex-wrap gap-2">
                  {referralSettings.fraudSettings.emailDomainBlacklist.map(
                    (domain) => (
                      <Badge
                        key={domain}
                        variant="secondary"
                        className="gap-1 pr-1"
                      >
                        <Ban className="h-3 w-3" />
                        {domain}
                        <Button
                          size="icon"
                          variant="ghost"
                          className="ml-1 h-4 w-4 hover:bg-destructive/20"
                          onClick={() => handleRemoveBlacklistDomain(domain)}
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      </Badge>
                    )
                  )}
                </div>
              </div>

              <Separator />

              {/* Advanced Settings */}
              <div className="space-y-4">
                <Button
                  variant="ghost"
                  onClick={() => setShowAdvancedFraud(!showAdvancedFraud)}
                  className="w-full justify-between"
                >
                  <span className="flex items-center gap-2">
                    <Settings className="h-4 w-4" />
                    Advanced Settings
                  </span>
                  {showAdvancedFraud ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                </Button>

                <AnimatePresence>
                  {showAdvancedFraud && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="space-y-4"
                    >
                      <div className="space-y-4 rounded-lg border bg-muted/50 p-4">
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label htmlFor="email-verification">
                              Require Email Verification
                            </Label>
                            <p className="text-sm text-muted-foreground">
                              Referred users must verify their email before
                              counting
                            </p>
                          </div>
                          <Switch
                            id="email-verification"
                            checked={
                              referralSettings.fraudSettings
                                .requireEmailVerification
                            }
                            onCheckedChange={(checked) => {
                              updateReferralSettings({
                                fraudSettings: {
                                  ...referralSettings.fraudSettings,
                                  requireEmailVerification: checked,
                                },
                              })
                              setHasChanges(true)
                            }}
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label htmlFor="pattern-detection">
                              Suspicious Pattern Detection
                            </Label>
                            <p className="text-sm text-muted-foreground">
                              AI-powered detection of unusual referral patterns
                            </p>
                          </div>
                          <Switch
                            id="pattern-detection"
                            checked={
                              referralSettings.fraudSettings
                                .suspiciousPatternDetection
                            }
                            onCheckedChange={(checked) => {
                              updateReferralSettings({
                                fraudSettings: {
                                  ...referralSettings.fraudSettings,
                                  suspiciousPatternDetection: checked,
                                },
                              })
                              setHasChanges(true)
                            }}
                          />
                        </div>

                        <div className="space-y-2">
                          <Label>Minimum Account Age</Label>
                          <Select
                            value={referralSettings.fraudSettings.minimumAccountAge.toString()}
                            onValueChange={(value) => {
                              updateReferralSettings({
                                fraudSettings: {
                                  ...referralSettings.fraudSettings,
                                  minimumAccountAge: parseInt(value),
                                },
                              })
                              setHasChanges(true)
                            }}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="0">No minimum</SelectItem>
                              <SelectItem value="1">1 day</SelectItem>
                              <SelectItem value="7">7 days</SelectItem>
                              <SelectItem value="30">30 days</SelectItem>
                              <SelectItem value="90">90 days</SelectItem>
                            </SelectContent>
                          </Select>
                          <p className="text-xs text-muted-foreground">
                            Account age required before users can refer others
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Fraud Alert */}
              {stats.fraudulentBlocked > 0 && (
                <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-4">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="mt-0.5 h-5 w-5 text-yellow-600" />
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-yellow-900">
                        Fraud activity detected
                      </h4>
                      <p className="mt-1 text-sm text-yellow-700">
                        {stats.fraudulentBlocked} referral attempts were
                        blocked. Review your fraud prevention settings if this
                        seems excessive.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Settings Tab */}
        <TabsContent value="settings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>General Settings</CardTitle>
              <CardDescription>
                Configure how your referral program works
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>Program Name</Label>
                  <Input
                    value={referralSettings.programName}
                    onChange={(e) => {
                      updateReferralSettings({ programName: e.target.value })
                      setHasChanges(true)
                    }}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Referral Link Prefix</Label>
                  <div className="flex">
                    <span className="inline-flex items-center rounded-l-md border border-r-0 border-input bg-muted px-3 text-sm text-muted-foreground">
                      app.questlaunch.com/ref/
                    </span>
                    <Input
                      className="rounded-l-none"
                      placeholder="custom-slug"
                      value={referralSettings.customSlug || ''}
                      onChange={(e) => {
                        updateReferralSettings({ customSlug: e.target.value })
                        setHasChanges(true)
                      }}
                    />
                  </div>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h3 className="text-sm font-semibold">Attribution Settings</h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label>Cookie Duration</Label>
                    <Select
                      value={referralSettings.cookieDuration.toString()}
                      onValueChange={(value) => {
                        updateReferralSettings({
                          cookieDuration: parseInt(value),
                        })
                        setHasChanges(true)
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="7">7 days</SelectItem>
                        <SelectItem value="14">14 days</SelectItem>
                        <SelectItem value="30">30 days</SelectItem>
                        <SelectItem value="60">60 days</SelectItem>
                        <SelectItem value="90">90 days</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Attribution Model</Label>
                    <Select
                      value={referralSettings.attributionModel}
                      onValueChange={(value: any) => {
                        updateReferralSettings({ attributionModel: value })
                        setHasChanges(true)
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="first-touch">First Touch</SelectItem>
                        <SelectItem value="last-touch">Last Touch</SelectItem>
                        <SelectItem value="linear">Linear</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h3 className="text-sm font-semibold">Notifications</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Email referrer on successful referral</Label>
                      <p className="text-sm text-muted-foreground">
                        Send confirmation when someone uses their referral link
                      </p>
                    </div>
                    <Switch
                      checked={
                        referralSettings.notifications.emailReferrerOnSuccess
                      }
                      onCheckedChange={(checked) => {
                        updateReferralSettings({
                          notifications: {
                            ...referralSettings.notifications,
                            emailReferrerOnSuccess: checked,
                          },
                        })
                        setHasChanges(true)
                      }}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Email referee welcome message</Label>
                      <p className="text-sm text-muted-foreground">
                        Send welcome email to newly referred users
                      </p>
                    </div>
                    <Switch
                      checked={
                        referralSettings.notifications.emailRefereeWelcome
                      }
                      onCheckedChange={(checked) => {
                        updateReferralSettings({
                          notifications: {
                            ...referralSettings.notifications,
                            emailRefereeWelcome: checked,
                          },
                        })
                        setHasChanges(true)
                      }}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}