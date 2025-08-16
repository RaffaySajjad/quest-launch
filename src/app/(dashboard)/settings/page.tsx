'use client'

import * as React from 'react'
import Image from 'next/image'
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
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Separator } from '@/components/ui/separator'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { motion } from 'framer-motion'
import { toast } from '@/hooks/use-toast'
import { useTheme } from 'next-themes'
import { useDensity } from '@/lib/density-context'
import {
  Building2,
  Palette,
  Plug,
  Shield,
  Camera,
  Upload,
  User,
  Users,
  Mail,
  Globe,
  Moon,
  Sun,
  Monitor,
  Type,
  Layers,
  Zap,
  ChevronRight,
  Check,
  X,
  AlertTriangle,
  Download,
  Trash2,
  RefreshCcw,
  Code,
  Key,
  Info,
  ExternalLink,
  Sparkles,
  Link2,
  Settings2,
  Activity,
  Database,
  ChartBar,
  Webhook,
  Eye,
  EyeOff,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { InteractiveTourRestartButton } from '@/components/interactive-tour'
import { useEnterpriseStore } from '@/lib/enterprise-store'
import { useFeatureFlags } from '@/lib/feature-flags'

// Integration status types
type IntegrationStatus = 'connected' | 'disconnected' | 'error'

interface Integration {
  id: string
  name: string
  description: string
  icon: React.FC<any>
  status: IntegrationStatus
  category: 'analytics' | 'crm' | 'communication' | 'developer'
  requiresAuth: boolean
}

// Mock integrations data
const integrations: Integration[] = [
  {
    id: 'slack',
    name: 'Slack',
    description: 'Send quest completions and team updates to Slack channels',
    icon: Users,
    status: 'connected',
    category: 'communication',
    requiresAuth: true,
  },
  {
    id: 'hubspot',
    name: 'HubSpot',
    description: 'Sync user data and track engagement in your CRM',
    icon: Database,
    status: 'disconnected',
    category: 'crm',
    requiresAuth: true,
  },
  {
    id: 'google-analytics',
    name: 'Google Analytics',
    description: 'Track widget performance and user behavior',
    icon: ChartBar,
    status: 'connected',
    category: 'analytics',
    requiresAuth: true,
  },
  {
    id: 'posthog',
    name: 'PostHog',
    description: 'Product analytics and feature flags integration',
    icon: Activity,
    status: 'disconnected',
    category: 'analytics',
    requiresAuth: true,
  },
  {
    id: 'webhook',
    name: 'Webhooks',
    description: 'Send events to your custom endpoints',
    icon: Webhook,
    status: 'connected',
    category: 'developer',
    requiresAuth: false,
  },
  {
    id: 'api',
    name: 'API Access',
    description: 'Programmatic access to QuestLaunch data',
    icon: Code,
    status: 'connected',
    category: 'developer',
    requiresAuth: false,
  },
]

// Font options
const fontOptions = [
  { value: 'geist', label: 'Geist', preview: 'font-sans' },
  { value: 'inter', label: 'Inter', preview: 'font-sans' },
  { value: 'system', label: 'System', preview: 'font-sans' },
]

// Density options
const densityOptions = [
  {
    value: 'compact',
    label: 'Compact',
    description: 'High information density',
  },
  {
    value: 'comfortable',
    label: 'Comfortable',
    description: 'Balanced spacing',
  },
  { value: 'spacious', label: 'Spacious', description: 'Extra breathing room' },
]

export default function SettingsPage() {
  const { theme, setTheme } = useTheme()
  const { density, setDensity: setDensityContext } = useDensity()
  const { users } = useEnterpriseStore()
  const { enableMocks } = useFeatureFlags()
  const [workspaceName, setWorkspaceName] = React.useState('Acme Corp')
  const [workspaceDomain, setWorkspaceDomain] = React.useState('acme')
  const [brandColor, setBrandColor] = React.useState('#3b82f6')
  const [font, setFont] = React.useState('geist')
  const [logoUrl, setLogoUrl] = React.useState('')
  const [deleteModalOpen, setDeleteModalOpen] = React.useState(false)
  const [apiKeyVisible, setApiKeyVisible] = React.useState(false)
  const [webhookUrl, setWebhookUrl] = React.useState('')
  const [hasChanges, setHasChanges] = React.useState(false)

  const handleSaveChanges = () => {
    toast({
      title: 'Settings saved! ✨',
      description: 'Your preferences have been updated successfully.',
    })
    setHasChanges(false)
  }

  const handleLogoUpload = () => {
    toast({
      title: 'Logo uploaded',
      description: 'Your workspace logo has been updated.',
    })
    setLogoUrl('/logo-placeholder.png')
    setHasChanges(true)
  }

  const handleIntegrationToggle = (
    integrationId: string,
    newStatus: IntegrationStatus
  ) => {
    toast({
      title:
        newStatus === 'connected'
          ? 'Integration connected'
          : 'Integration disconnected',
      description: `${integrations.find((i) => i.id === integrationId)?.name} has been ${newStatus === 'connected' ? 'connected' : 'disconnected'}.`,
    })
  }

  const handleExportData = () => {
    toast({
      title: 'Export started',
      description: 'You will receive an email when your data export is ready.',
    })
  }

  const handleDeleteWorkspace = () => {
    setDeleteModalOpen(false)
    toast({
      title: 'Workspace deletion scheduled',
      description:
        'Your workspace will be deleted in 7 days. You can cancel this anytime.',
      action: (
        <Button variant="outline" size="sm">
          Cancel deletion
        </Button>
      ),
    })
  }

  return (
    <div className="space-y-6">
      <h1 className="mb-2 text-3xl font-bold">Settings</h1>
      <SectionHeader
        title="Workspace Settings"
        description="Configure your workspace, appearance, and integrations"
        action={
          <div className="flex gap-2">
            <InteractiveTourRestartButton />
            <Button onClick={handleSaveChanges} disabled={!hasChanges}>
              Save Changes
            </Button>
          </div>
        }
      />

      <Tabs defaultValue="workspace" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="workspace" className="gap-1.5">
            <Building2 className="h-4 w-4" />
            <span className="hidden sm:inline">Workspace</span>
          </TabsTrigger>
          <TabsTrigger value="appearance" className="gap-1.5">
            <Palette className="h-4 w-4" />
            <span className="hidden sm:inline">Appearance</span>
          </TabsTrigger>
          <TabsTrigger value="integrations" className="gap-1.5">
            <Plug className="h-4 w-4" />
            <span className="hidden sm:inline">Integrations</span>
          </TabsTrigger>
          <TabsTrigger value="advanced" className="gap-1.5">
            <Shield className="h-4 w-4" />
            <span className="hidden sm:inline">Advanced</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="workspace" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Workspace Details</CardTitle>
              <CardDescription>
                Basic information about your workspace
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="workspace-name">Workspace Name</Label>
                  <Input
                    id="workspace-name"
                    value={workspaceName}
                    onChange={(e) => {
                      setWorkspaceName(e.target.value)
                      setHasChanges(true)
                    }}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="workspace-domain">Workspace Domain</Label>
                  <div className="flex">
                    <span className="inline-flex items-center rounded-l-md border border-r-0 border-input bg-muted px-3 text-sm text-muted-foreground">
                      app.fun.marketing/
                    </span>
                    <Input
                      id="workspace-domain"
                      className="rounded-l-none"
                      value={workspaceDomain}
                      onChange={(e) => {
                        setWorkspaceDomain(e.target.value)
                        setHasChanges(true)
                      }}
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Logo</Label>
                <div className="flex items-center gap-4">
                  <div className="relative h-20 w-20 rounded-lg border-2 border-dashed border-muted-foreground/25">
                    {logoUrl ? (
                      <Image
                        src={logoUrl}
                        alt="Logo"
                        width={80}
                        height={80}
                        className="h-full w-full rounded-lg object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center">
                        <Camera className="h-8 w-8 text-muted-foreground/50" />
                      </div>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Button variant="outline" onClick={handleLogoUpload}>
                      <Upload className="mr-2 h-4 w-4" />
                      Upload Logo
                    </Button>
                    <p className="text-xs text-muted-foreground">
                      Recommended: 512x512px, max 2MB
                    </p>
                  </div>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h3 className="text-sm font-semibold">Team Members</h3>
                <div className="space-y-3">
                  {users.length === 0 ? (
                    <p className="text-sm text-muted-foreground">No team members yet.</p>
                  ) : (
                    users.map((member) => (
                      <div
                        key={member.id}
                        className="flex items-center justify-between"
                      >
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-lg">
                            {member.avatar || '👤'}
                          </div>
                          <div>
                            <p className="text-sm font-medium">{member.name}</p>
                            <p className="text-xs text-muted-foreground">
                              {member.email}
                            </p>
                          </div>
                        </div>
                        <Badge variant="secondary">{member.role}</Badge>
                      </div>
                    ))
                  )}
                </div>
                <Button variant="outline" className="w-full">
                  <User className="mr-2 h-4 w-4" />
                  Invite Team Member
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="appearance" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Theme & Colors</CardTitle>
              <CardDescription>
                Customize the look and feel of your workspace
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <Label>Theme Mode</Label>
                <RadioGroup
                  value={theme}
                  onValueChange={(value) => {
                    setTheme(value)
                    setHasChanges(true)
                  }}
                >
                  <div className="grid grid-cols-3 gap-4">
                    <label className="cursor-pointer">
                      <RadioGroupItem
                        value="light"
                        id="light"
                        className="sr-only"
                      />
                      <div
                        className={cn(
                          'flex flex-col items-center gap-2 rounded-lg border-2 p-4 hover:bg-accent',
                          theme === 'light' && 'border-primary'
                        )}
                      >
                        <Sun className="h-8 w-8" />
                        <span className="text-sm font-medium">Light</span>
                      </div>
                    </label>
                    <label className="cursor-pointer">
                      <RadioGroupItem
                        value="dark"
                        id="dark"
                        className="sr-only"
                      />
                      <div
                        className={cn(
                          'flex flex-col items-center gap-2 rounded-lg border-2 p-4 hover:bg-accent',
                          theme === 'dark' && 'border-primary'
                        )}
                      >
                        <Moon className="h-8 w-8" />
                        <span className="text-sm font-medium">Dark</span>
                      </div>
                    </label>
                    <label className="cursor-pointer">
                      <RadioGroupItem
                        value="system"
                        id="system"
                        className="sr-only"
                      />
                      <div
                        className={cn(
                          'flex flex-col items-center gap-2 rounded-lg border-2 p-4 hover:bg-accent',
                          theme === 'system' && 'border-primary'
                        )}
                      >
                        <Monitor className="h-8 w-8" />
                        <span className="text-sm font-medium">System</span>
                      </div>
                    </label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-2">
                <Label htmlFor="brand-color">Brand Color</Label>
                <div className="flex gap-2">
                  <Input
                    id="brand-color"
                    type="color"
                    className="h-10 w-20 p-1"
                    value={brandColor}
                    onChange={(e) => {
                      setBrandColor(e.target.value)
                      setHasChanges(true)
                    }}
                  />
                  <Input
                    value={brandColor}
                    onChange={(e) => {
                      setBrandColor(e.target.value)
                      setHasChanges(true)
                    }}
                    className="flex-1"
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  Used for primary buttons, links, and accents
                </p>
              </div>

              <Separator />

              <div className="space-y-4">
                <h3 className="text-sm font-semibold">Typography</h3>
                <div className="space-y-2">
                  <Label>Font Family</Label>
                  <Select
                    value={font}
                    onValueChange={(value) => {
                      setFont(value)
                      setHasChanges(true)
                    }}
                  >
                    <SelectTrigger>
                      <div className="flex items-center gap-2">
                        <Type className="h-4 w-4" />
                        <SelectValue />
                      </div>
                    </SelectTrigger>
                    <SelectContent>
                      {fontOptions.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          <span className={cn('font-medium', option.preview)}>
                            {option.label}
                          </span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h3 className="text-sm font-semibold">Density</h3>
                <RadioGroup
                  value={density}
                  onValueChange={(value: any) => {
                    setDensityContext(value)
                    setHasChanges(true)
                  }}
                >
                  <div className="space-y-3">
                    {densityOptions.map((option) => (
                      <label
                        key={option.value}
                        className="flex cursor-pointer items-center space-x-3"
                      >
                        <RadioGroupItem value={option.value} />
                        <div className="flex-1">
                          <p className="text-sm font-medium">{option.label}</p>
                          <p className="text-xs text-muted-foreground">
                            {option.description}
                          </p>
                        </div>
                      </label>
                    ))}
                  </div>
                </RadioGroup>
              </div>

              <div className="rounded-lg border bg-muted/50 p-4">
                <h4 className="mb-3 flex items-center gap-2 text-sm font-medium">
                  <Sparkles className="h-4 w-4" />
                  Live Preview
                </h4>
                <div className="space-y-3">
                  <div className="flex gap-2">
                    <Button size="sm" style={{ backgroundColor: brandColor }}>
                      Primary Button
                    </Button>
                    <Button size="sm" variant="outline">
                      Secondary Button
                    </Button>
                  </div>
                  <div
                    className={cn(
                      'rounded-lg border bg-card p-3',
                      density === 'compact' && 'p-2',
                      density === 'spacious' && 'p-4'
                    )}
                  >
                    <p
                      className={cn(
                        'text-sm',
                        font === 'geist' && 'font-sans',
                        font === 'inter' && 'font-sans',
                        font === 'system' && 'font-sans'
                      )}
                    >
                      This is how your content will look with the selected
                      settings.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="integrations" className="space-y-4">
          {enableMocks ? (
            <>
              <Card>
                <CardHeader>
                  <CardTitle>Connected Integrations</CardTitle>
                  <CardDescription>
                    Manage third-party services and API connections
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {['analytics', 'crm', 'communication', 'developer'].map(
                      (category) => (
                        <div key={category} className="space-y-3">
                          <h3 className="text-sm font-semibold capitalize">
                            {category}
                          </h3>
                          <div className="grid gap-3">
                            {integrations
                              .filter((i) => i.category === category)
                              .map((integration) => (
                                <motion.div
                                  key={integration.id}
                                  initial={{ opacity: 0, y: 10 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  className="flex items-center justify-between rounded-lg border p-4"
                                >
                                  <div className="flex items-center gap-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted">
                                      <integration.icon className="h-5 w-5" />
                                    </div>
                                    <div>
                                      <p className="font-medium">
                                        {integration.name}
                                      </p>
                                      <p className="text-sm text-muted-foreground">
                                        {integration.description}
                                      </p>
                                    </div>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Badge
                                      variant={
                                        integration.status === 'connected'
                                          ? 'secondary'
                                          : integration.status === 'error'
                                            ? 'destructive'
                                            : 'outline'
                                      }
                                    >
                                      {integration.status === 'connected' && (
                                        <Check className="mr-1 h-3 w-3" />
                                      )}
                                      {integration.status === 'error' && (
                                        <X className="mr-1 h-3 w-3" />
                                      )}
                                      {integration.status}
                                    </Badge>
                                    <Button
                                      variant="outline"
                                      size="sm"
                                      onClick={() =>
                                        handleIntegrationToggle(
                                          integration.id,
                                          integration.status === 'connected'
                                            ? 'disconnected'
                                            : 'connected'
                                        )
                                      }
                                    >
                                      {integration.status === 'connected'
                                        ? 'Disconnect'
                                        : 'Connect'}
                                    </Button>
                                  </div>
                                </motion.div>
                              ))}
                          </div>
                        </div>
                      )
                    )}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>API Configuration</CardTitle>
                  <CardDescription>
                    Manage API keys and webhook endpoints
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="api-key">API Key</Label>
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Input
                          id="api-key"
                          type={apiKeyVisible ? 'text' : 'password'}
                          value="sk_test_4242424242424242"
                          readOnly
                          className="pr-10"
                        />
                        <Button
                          variant="ghost"
                          size="icon"
                          className="absolute right-0 top-0 h-full px-3"
                          onClick={() => setApiKeyVisible(!apiKeyVisible)}
                        >
                          {apiKeyVisible ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                        </Button>
                      </div>
                      <Button variant="outline">
                        <RefreshCcw className="mr-2 h-4 w-4" />
                        Regenerate
                      </Button>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Use this key to authenticate API requests
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="webhook-url">Webhook URL</Label>
                    <div className="flex gap-2">
                      <Input
                        id="webhook-url"
                        placeholder="https://your-domain.com/webhooks"
                        value={webhookUrl}
                        onChange={(e) => setWebhookUrl(e.target.value)}
                      />
                      <Button variant="outline">Test</Button>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Receive real-time event notifications
                    </p>
                  </div>

                  <Alert>
                    <Info className="h-4 w-4" />
                    <AlertTitle>API Documentation</AlertTitle>
                    <AlertDescription className="space-y-2">
                      <p>
                        Learn how to integrate QuestLaunch with your applications.
                      </p>
                      <Button variant="link" className="h-auto p-0">
                        View API Documentation
                        <ExternalLink className="ml-1 h-3 w-3" />
                      </Button>
                    </AlertDescription>
                  </Alert>
                </CardContent>
              </Card>
            </>
          ) : (
            <Card>
              <CardHeader>
                <CardTitle>Integrations</CardTitle>
                <CardDescription>Connect tools you use every day</CardDescription>
              </CardHeader>
              <CardContent>
                <Alert>
                  <Info className="h-4 w-4" />
                  <AlertTitle>Coming soon</AlertTitle>
                  <AlertDescription>
                    Production integrations will be available in a future release.
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="advanced" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Data & Privacy</CardTitle>
              <CardDescription>
                Manage your data and privacy settings
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="analytics">Usage Analytics</Label>
                  <p className="text-sm text-muted-foreground">
                    Help us improve by sharing anonymous usage data
                  </p>
                </div>
                <Switch id="analytics" defaultChecked />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="marketing">Marketing Communications</Label>
                  <p className="text-sm text-muted-foreground">
                    Receive tips, updates, and offers via email
                  </p>
                </div>
                <Switch id="marketing" />
              </div>

              <Separator />

              <div className="space-y-3">
                <Label>Export Data</Label>
                <p className="text-sm text-muted-foreground">
                  Download all your workspace data in JSON format
                </p>
                <Button variant="outline" onClick={handleExportData}>
                  <Download className="mr-2 h-4 w-4" />
                  Export All Data
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="border-destructive">
            <CardHeader>
              <CardTitle className="text-destructive">Danger Zone</CardTitle>
              <CardDescription>
                Irreversible actions that affect your entire workspace
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Warning</AlertTitle>
                <AlertDescription>
                  Deleting your workspace will permanently remove all data
                  including campaigns, quests, widgets, and analytics. This
                  action cannot be undone.
                </AlertDescription>
              </Alert>
              <Button
                variant="destructive"
                onClick={() => setDeleteModalOpen(true)}
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Delete Workspace
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Delete Confirmation Modal */}
      <Dialog open={deleteModalOpen} onOpenChange={setDeleteModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Workspace</DialogTitle>
            <DialogDescription>
              This will permanently delete your workspace and all associated
              data. This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <p className="text-sm text-muted-foreground">
              To confirm deletion, please type <strong>{workspaceName}</strong>{' '}
              below:
            </p>
            <Input placeholder="Type workspace name to confirm" />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDeleteWorkspace}>
              Delete Workspace
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
