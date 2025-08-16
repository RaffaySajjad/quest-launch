'use client'

import * as React from 'react'
import { useRouter } from 'next/navigation'
import { SectionHeader } from '@/components/ui/section-header'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ScrollArea } from '@/components/ui/scroll-area'
import { motion } from 'framer-motion'
import { useEnterpriseStore } from '@/lib/enterprise-store'
import { toast } from '@/hooks/use-toast'
import {
  Plus,
  Search,
  MoreHorizontal,
  Edit,
  Copy,
  Trash2,
  Code,
  ExternalLink,
  Zap,
  Check,
  Users,
} from 'lucide-react'

// Widget status colors
const statusColors = {
  Draft: 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200',
  Published:
    'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-200',
  Archived: 'bg-red-100 text-red-800 dark:bg-red-800 dark:text-red-200',
}

// Widget type icons
const typeIcons = {
  'Interactive Challenge': Zap,
  'Referral Quest': Users,
}

export default function WidgetsPage() {
  const router = useRouter()
  const { widgets, deleteWidget, publishWidget } = useEnterpriseStore()
  const [searchQuery, setSearchQuery] = React.useState('')
  const [selectedWidget, setSelectedWidget] = React.useState<string | null>(
    null
  )
  const [embedModalOpen, setEmbedModalOpen] = React.useState(false)
  const [copiedCode, setCopiedCode] = React.useState<'script' | 'react' | null>(
    null
  )

  // Filter widgets based on search
  const filteredWidgets = React.useMemo(() => {
    if (!searchQuery) return widgets
    return widgets.filter(
      (widget) =>
        widget.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        widget.type.toLowerCase().includes(searchQuery.toLowerCase())
    )
  }, [widgets, searchQuery])

  const handleCreateWidget = () => {
    router.push('/widgets/new')
  }

  const handleEditWidget = (widgetId: string) => {
    // For now, redirect to new widget page
    // In the future, we could create an edit page with pre-filled data
    router.push(`/widgets/new?edit=${widgetId}`)
  }

  const handlePublishWidget = (widgetId: string) => {
    publishWidget(widgetId)
    toast({
      title: 'Widget published! 🚀',
      description: 'Your widget is now live and ready to embed.',
    })
  }

  const handleDeleteWidget = (widgetId: string) => {
    deleteWidget(widgetId)
    toast({
      title: 'Widget deleted',
      description: 'The widget has been removed from your collection.',
    })
  }

  const handleCopyCode = async (type: 'script' | 'react', widget: any) => {
    const code =
      type === 'script'
        ? generateScriptEmbed(widget)
        : generateReactEmbed(widget)

    await navigator.clipboard.writeText(code)
    setCopiedCode(type)

    toast({
      title: 'Code copied!',
      description: `${type === 'script' ? 'Script' : 'React'} embed code copied to clipboard.`,
    })

    setTimeout(() => setCopiedCode(null), 2000)
  }

  const generateScriptEmbed = (widget: any) => {
    return `<!-- QuestLaunch Widget -->
<script>
  (function() {
    const config = ${JSON.stringify(
      {
        type: widget.type.toLowerCase().replace(' ', '_'),
        title: widget.settings?.title || 'Complete the Challenge!',
        description: widget.settings?.description || 'Unlock exclusive rewards',
        theme: widget.theme,
        settings: widget.settings,
      },
      null,
      2
    )};
    
    const script = document.createElement('script');
    script.src = 'https://cdn.questlaunch.com/widget.js';
    script.async = true;
    script.dataset.config = JSON.stringify(config);
    document.head.appendChild(script);
  })();
</script>`
  }

  const generateReactEmbed = (widget: any) => {
    return `import { QuestWidget } from '@questlaunch/react';

export function MyWidget() {
  return (
    <QuestWidget
      type="${widget.type.toLowerCase().replace(' ', '_')}"
      title="${widget.settings?.title || 'Complete the Challenge!'}"
      description="${widget.settings?.description || 'Unlock exclusive rewards'}"
      theme={${JSON.stringify(widget.theme, null, 6)}}
      settings={${JSON.stringify(widget.settings, null, 6)}}
    />
  );
}`
  }

  const selectedWidgetData = widgets.find((w) => w.id === selectedWidget)

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Widgets"
        description="Manage your interactive widgets and embed codes"
        action={
          <Button onClick={handleCreateWidget}>
            <Plus className="mr-2 h-4 w-4" />
            Create Widget
          </Button>
        }
      />

      {/* Search and Stats */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative max-w-sm flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search widgets..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <span>{widgets.length} total widgets</span>
          <span>
            {widgets.filter((w) => w.status === 'Published').length} published
          </span>
        </div>
      </div>

      {/* Widgets Grid */}
      {filteredWidgets.length === 0 ? (
        <Card className="p-12 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
            <Zap className="h-6 w-6 text-muted-foreground" />
          </div>
          <h3 className="mb-2 text-lg font-semibold">
            {searchQuery ? 'No widgets found' : 'No widgets yet'}
          </h3>
          <p className="mb-4 text-muted-foreground">
            {searchQuery
              ? 'Try adjusting your search terms.'
              : 'Create your first interactive widget to engage users on your website.'}
          </p>
          {!searchQuery && (
            <Button onClick={handleCreateWidget}>
              <Plus className="mr-2 h-4 w-4" />
              Create Your First Widget
            </Button>
          )}
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredWidgets.map((widget, index) => {
            const TypeIcon =
              typeIcons[widget.type as keyof typeof typeIcons] || Zap

            return (
              <motion.div
                key={widget.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.3 }}
              >
                <Card className="group transition-all duration-200 hover:shadow-md">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className="flex h-10 w-10 items-center justify-center rounded-lg"
                          style={{
                            backgroundColor:
                              widget.theme?.primaryColor + '20' || '#3b82f620',
                          }}
                        >
                          <TypeIcon
                            className="h-5 w-5"
                            style={{
                              color: widget.theme?.primaryColor || '#3b82f6',
                            }}
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <CardTitle className="truncate text-base">
                            {widget.name}
                          </CardTitle>
                          <p className="text-sm text-muted-foreground">
                            {widget.type}
                          </p>
                        </div>
                      </div>

                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 w-8 p-0"
                          >
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            onClick={() => handleEditWidget(widget.id)}
                          >
                            <Edit className="mr-2 h-4 w-4" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onClick={() => {
                              setSelectedWidget(widget.id)
                              setEmbedModalOpen(true)
                            }}
                          >
                            <Code className="mr-2 h-4 w-4" />
                            Get Embed Code
                          </DropdownMenuItem>
                          {widget.status === 'Draft' && (
                            <DropdownMenuItem
                              onClick={() => handlePublishWidget(widget.id)}
                            >
                              <ExternalLink className="mr-2 h-4 w-4" />
                              Publish
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuSeparator />
                          <DropdownMenuItem
                            onClick={() => handleDeleteWidget(widget.id)}
                            className="text-destructive"
                          >
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </CardHeader>

                  <CardContent className="pt-0">
                    <div className="space-y-3">
                      {/* Status and Date */}
                      <div className="flex items-center justify-between">
                        <Badge
                          variant="secondary"
                          className={
                            statusColors[
                              widget.status as keyof typeof statusColors
                            ]
                          }
                        >
                          {widget.status}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {new Date(widget.createdAt).toLocaleDateString()}
                        </span>
                      </div>

                      {/* Widget Preview */}
                      <div className="relative rounded-md border bg-muted/30 p-3 text-center">
                        <div className="mb-1 text-xs font-medium">
                          {widget.settings?.title || 'Widget Preview'}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {widget.settings?.description ||
                            'Interactive widget preview'}
                        </div>
                        <div className="absolute inset-0 rounded-md bg-gradient-to-br from-transparent to-black/5" />
                      </div>

                      {/* Quick Actions */}
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1"
                          onClick={() => {
                            setSelectedWidget(widget.id)
                            setEmbedModalOpen(true)
                          }}
                        >
                          <Code className="mr-1 h-3 w-3" />
                          Embed
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1"
                          onClick={() => handleEditWidget(widget.id)}
                        >
                          <Edit className="mr-1 h-3 w-3" />
                          Edit
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )
          })}
        </div>
      )}

      {/* Embed Modal */}
      <Dialog open={embedModalOpen} onOpenChange={setEmbedModalOpen}>
        <DialogContent className="max-h-[90vh] max-w-4xl overflow-hidden">
          <DialogHeader>
            <DialogTitle>Embed Your Widget</DialogTitle>
            <DialogDescription>
              Choose your preferred method to add this widget to your website.
            </DialogDescription>
          </DialogHeader>

          {selectedWidgetData && (
            <ScrollArea className="max-h-[70vh] pr-4">
              <Tabs defaultValue="script" className="mt-4">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="script">Script Tag</TabsTrigger>
                  <TabsTrigger value="react">React Component</TabsTrigger>
                </TabsList>

                <TabsContent value="script" className="mt-4 space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="script-code"
                        className="text-sm font-medium"
                      >
                        Script Embed Code
                      </label>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() =>
                          handleCopyCode('script', selectedWidgetData)
                        }
                      >
                        {copiedCode === 'script' ? (
                          <>
                            <Check className="mr-2 h-3.5 w-3.5" />
                            Copied!
                          </>
                        ) : (
                          <>
                            <Copy className="mr-2 h-3.5 w-3.5" />
                            Copy
                          </>
                        )}
                      </Button>
                    </div>
                    <div className="relative w-full">
                      <pre className="w-full overflow-x-auto whitespace-pre-wrap break-all rounded-lg bg-muted p-4 text-xs leading-relaxed">
                        <code id="script-code" className="block w-full">
                          {generateScriptEmbed(selectedWidgetData)}
                        </code>
                      </pre>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Add this script to your HTML head or before the closing
                      body tag.
                    </p>
                  </div>
                </TabsContent>

                <TabsContent value="react" className="mt-4 space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="react-code"
                        className="text-sm font-medium"
                      >
                        React Component Code
                      </label>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() =>
                          handleCopyCode('react', selectedWidgetData)
                        }
                      >
                        {copiedCode === 'react' ? (
                          <>
                            <Check className="mr-2 h-3.5 w-3.5" />
                            Copied!
                          </>
                        ) : (
                          <>
                            <Copy className="mr-2 h-3.5 w-3.5" />
                            Copy
                          </>
                        )}
                      </Button>
                    </div>
                    <div className="relative w-full">
                      <pre className="w-full overflow-x-auto whitespace-pre-wrap break-all rounded-lg bg-muted p-4 text-xs leading-relaxed">
                        <code id="react-code" className="block w-full">
                          {generateReactEmbed(selectedWidgetData)}
                        </code>
                      </pre>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Import and use this component in your React application.
                    </p>
                  </div>
                </TabsContent>
              </Tabs>
            </ScrollArea>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}