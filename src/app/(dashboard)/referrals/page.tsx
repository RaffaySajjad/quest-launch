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
} from 'lucide-react'
import { cn } from '@/lib/utils'

// Types
interface ReferralTier {
  id: string
  referralsRequired: number
  rewardType: 'percentage' | 'credit' | 'custom'
  rewardAmount: number
  rewardDescription: string
  color: string
  icon: 'crown' | 'star' | 'trophy' | 'zap'
}

interface FraudGuardSettings {
  perIpLimit: number
  perIpTimeWindow: number
  emailDomainBlacklist: string[]
  cooldownPeriod: number
  requireEmailVerification: boolean
  minimumAccountAge: number
  suspiciousPatternDetection: boolean
}

// Mock data
const defaultTiers: ReferralTier[] = [
  {
    id: '1',
    referralsRequired: 3,
    rewardType: 'percentage',
    rewardAmount: 10,
    rewardDescription: '10% off next purchase',
    color: '#10b981',
    icon: 'star',
  },
  {
    id: '2',
    referralsRequired: 5,
    rewardType: 'credit',
    rewardAmount: 25,
    rewardDescription: '$25 account credit',
    color: '#3b82f6',
    icon: 'trophy',
  },
  {
    id: '3',
    referralsRequired: 10,
    rewardType: 'custom',
    rewardAmount: 0,
    rewardDescription: 'Exclusive swag pack',
    color: '#8b5cf6',
    icon: 'crown',
  },
]

const mockStats = {
  totalReferrals: 1247,
  activeReferrers: 423,
  conversionRate: 32.5,
  avgReferralsPerUser: 2.95,
  fraudulentBlocked: 87,
}

export default function ReferralsPage() {
  const [tiers, setTiers] = React.useState<ReferralTier[]>(defaultTiers)
  const [editingTier, setEditingTier] = React.useState<string | null>(null)
  const [showAdvancedFraud, setShowAdvancedFraud] = React.useState(false)
  const [testMode, setTestMode] = React.useState(true)
  const [hasChanges, setHasChanges] = React.useState(false)

  const [fraudSettings, setFraudSettings] = React.useState<FraudGuardSettings>({
    perIpLimit: 5,
    perIpTimeWindow: 24,
    emailDomainBlacklist: ['temp-mail.org', 'guerrillamail.com'],
    cooldownPeriod: 7,
    requireEmailVerification: true,
    minimumAccountAge: 0,
    suspiciousPatternDetection: true,
  })

  const [newBlacklistDomain, setNewBlacklistDomain] = React.useState('')

  const handleAddTier = () => {
    const newTier: ReferralTier = {
      id: Date.now().toString(),
      referralsRequired:
        tiers.length > 0 ? tiers[tiers.length - 1].referralsRequired + 5 : 1,
      rewardType: 'percentage',
      rewardAmount: 5,
      rewardDescription: '5% off',
      color: '#6b7280',
      icon: 'star',
    }
    setTiers([...tiers, newTier])
    setEditingTier(newTier.id)
    setHasChanges(true)
  }

  const handleDeleteTier = (id: string) => {
    setTiers(tiers.filter((tier) => tier.id !== id))
    setHasChanges(true)
    toast({
      title: 'Tier deleted',
      description: 'The referral tier has been removed.',
      action: (
        <Button
          variant="outline"
          size="sm"
          onClick={() => window.location.reload()}
        >
          Undo
        </Button>
      ),
    })
  }

  const handleUpdateTier = (id: string, updates: Partial<ReferralTier>) => {
    setTiers(
      tiers.map((tier) => (tier.id === id ? { ...tier, ...updates } : tier))
    )
    setHasChanges(true)
  }

  const handleReorderTiers = (fromIndex: number, toIndex: number) => {
    const newTiers = [...tiers]
    const [movedTier] = newTiers.splice(fromIndex, 1)
    newTiers.splice(toIndex, 0, movedTier)
    setTiers(newTiers)
    setHasChanges(true)
  }

  const handleAddBlacklistDomain = () => {
    if (
      newBlacklistDomain &&
      !fraudSettings.emailDomainBlacklist.includes(newBlacklistDomain)
    ) {
      setFraudSettings({
        ...fraudSettings,
        emailDomainBlacklist: [
          ...fraudSettings.emailDomainBlacklist,
          newBlacklistDomain,
        ],
      })
      setNewBlacklistDomain('')
      setHasChanges(true)
    }
  }

  const handleRemoveBlacklistDomain = (domain: string) => {
    setFraudSettings({
      ...fraudSettings,
      emailDomainBlacklist: fraudSettings.emailDomainBlacklist.filter(
        (d) => d !== domain
      ),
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

  return (
    <div className="space-y-6">
      <h1 className="mb-2 text-3xl font-bold">Referrals</h1>
      <SectionHeader
        title="Referral System"
        description="Configure tiers, rewards, and fraud-guard limits"
        action={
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
        }
      />

      {/* Stats Overview */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Referrals
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockStats.totalReferrals.toLocaleString()}
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              <TrendingUp className="mr-1 inline h-3 w-3 text-green-500" />
              +23% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Active Referrers
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockStats.activeReferrers}
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Currently referring
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Conversion Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockStats.conversionRate}%
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Referral to signup
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Avg per User
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {mockStats.avgReferralsPerUser}
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Successful referrals
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Fraud Blocked
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {mockStats.fraudulentBlocked}
            </div>
            <p className="mt-1 text-xs text-muted-foreground">This month</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="tiers" className="space-y-4">
        <TabsList>
          <TabsTrigger value="tiers" className="gap-1.5">
            <Gift className="h-4 w-4" />
            Reward Tiers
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
              {tiers.length === 0 ? (
                <div className="py-8 text-center text-muted-foreground">
                  <Gift className="mx-auto mb-4 h-12 w-12 opacity-20" />
                  <p>No referral tiers configured</p>
                  <p className="mt-1 text-sm">Add a tier to get started</p>
                </div>
              ) : (
                <div className="space-y-2">
                  <AnimatePresence>
                    {tiers.map((tier, index) => (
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
                            editingTier === tier.id && 'ring-2 ring-primary'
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
                              {tier.icon === 'crown' && (
                                <Crown
                                  className="h-6 w-6"
                                  style={{ color: tier.color }}
                                />
                              )}
                              {tier.icon === 'star' && (
                                <Target
                                  className="h-6 w-6"
                                  style={{ color: tier.color }}
                                />
                              )}
                              {tier.icon === 'trophy' && (
                                <Gift
                                  className="h-6 w-6"
                                  style={{ color: tier.color }}
                                />
                              )}
                              {tier.icon === 'zap' && (
                                <Users
                                  className="h-6 w-6"
                                  style={{ color: tier.color }}
                                />
                              )}
                            </div>

                            {/* Tier Details */}
                            <div className="flex-1 space-y-3">
                              {editingTier === tier.id ? (
                                <>
                                  <div className="grid gap-3 sm:grid-cols-2">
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
                                  </div>
                                  <div className="grid gap-3 sm:grid-cols-2">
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
                                        disabled={tier.rewardType === 'custom'}
                                      />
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
                                  </div>
                                </>
                              ) : (
                                <div className="flex items-center justify-between">
                                  <div>
                                    <h4 className="font-medium">
                                      {tier.referralsRequired}{' '}
                                      {tier.referralsRequired === 1
                                        ? 'Referral'
                                        : 'Referrals'}
                                    </h4>
                                    <p className="mt-0.5 text-sm text-muted-foreground">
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
                                    onClick={() => {
                                      setTiers(defaultTiers)
                                      setEditingTier(null)
                                    }}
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
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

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
                        value={fraudSettings.perIpLimit}
                        onChange={(e) => {
                          setFraudSettings({
                            ...fraudSettings,
                            perIpLimit: parseInt(e.target.value) || 1,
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
                        value={fraudSettings.perIpTimeWindow}
                        onChange={(e) => {
                          setFraudSettings({
                            ...fraudSettings,
                            perIpTimeWindow: parseInt(e.target.value) || 1,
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
                      {fraudSettings.cooldownPeriod} days
                    </span>
                  </div>
                  <Slider
                    value={[fraudSettings.cooldownPeriod]}
                    onValueChange={([value]) => {
                      setFraudSettings({
                        ...fraudSettings,
                        cooldownPeriod: value,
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
                  {fraudSettings.emailDomainBlacklist.map((domain) => (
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
                  ))}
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
                            checked={fraudSettings.requireEmailVerification}
                            onCheckedChange={(checked) => {
                              setFraudSettings({
                                ...fraudSettings,
                                requireEmailVerification: checked,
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
                            checked={fraudSettings.suspiciousPatternDetection}
                            onCheckedChange={(checked) => {
                              setFraudSettings({
                                ...fraudSettings,
                                suspiciousPatternDetection: checked,
                              })
                              setHasChanges(true)
                            }}
                          />
                        </div>

                        <div className="space-y-2">
                          <Label>Minimum Account Age</Label>
                          <Select
                            value={fraudSettings.minimumAccountAge.toString()}
                            onValueChange={(value) => {
                              setFraudSettings({
                                ...fraudSettings,
                                minimumAccountAge: parseInt(value),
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
              {mockStats.fraudulentBlocked > 50 && (
                <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-4">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="mt-0.5 h-5 w-5 text-yellow-600" />
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-yellow-900">
                        High fraud activity detected
                      </h4>
                      <p className="mt-1 text-sm text-yellow-700">
                        {mockStats.fraudulentBlocked} referral attempts were
                        blocked this month. Consider tightening your fraud
                        prevention settings.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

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
                  <Input defaultValue="Refer a Friend" />
                </div>
                <div className="space-y-2">
                  <Label>Referral Link Prefix</Label>
                  <div className="flex">
                    <span className="inline-flex items-center rounded-l-md border border-r-0 border-input bg-muted px-3 text-sm text-muted-foreground">
                      app.fun.marketing/ref/
                    </span>
                    <Input
                      className="rounded-l-none"
                      placeholder="custom-slug"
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
                    <Select defaultValue="30">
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
                    <Select defaultValue="first-touch">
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
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Email referee welcome message</Label>
                      <p className="text-sm text-muted-foreground">
                        Send welcome email to newly referred users
                      </p>
                    </div>
                    <Switch defaultChecked />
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
