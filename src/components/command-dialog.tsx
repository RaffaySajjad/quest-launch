'use client'

import * as React from 'react'
import { useRouter } from 'next/navigation'
import {
  CommandDialog as CommandDialogPrimitive,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from '@/components/ui/command'
import {
  Home,
  Target,
  BookOpen,
  Puzzle,
  Users,
  BarChart3,
  Settings,
  Plus,
  FileText,
  Sparkles,
  RotateCcw,
  PenTool,
  Share2,
  Wand2,
  Calendar,
  Search,
} from 'lucide-react'
import { useEnterpriseStore } from '@/lib/enterprise-store'
import { toast } from '@/hooks/use-toast'

interface CommandDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CommandDialog({ open, onOpenChange }: CommandDialogProps) {
  const router = useRouter()
  const { resetStore, campaigns, quests, widgets } = useEnterpriseStore()

  const runCommand = React.useCallback(
    (command: () => void) => {
      onOpenChange(false)
      command()
    },
    [onOpenChange]
  )

  const handleResetDemoData = React.useCallback(() => {
    // First seed new data
    const { seedEnterpriseData } = require('@/lib/demo-data-seeder')
    seedEnterpriseData()
    toast({
      title: 'Demo data reset! 🔄',
      description: 'All demo data has been restored to default values.',
    })
  }, [])

  // Get recent campaigns for quick access
  const recentCampaigns = campaigns.slice(0, 3)

  // Get active quests for quick access
  const activeQuests = quests.filter((q) => q.status !== 'Done').slice(0, 3)

  return (
    <CommandDialogPrimitive open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>

        <CommandGroup heading="Quick Actions">
          <CommandItem
            onSelect={() => runCommand(() => router.push('/campaigns/new'))}
          >
            <Plus className="mr-2 h-4 w-4" />
            <span>New Campaign</span>
          </CommandItem>
          <CommandItem
            onSelect={() => runCommand(() => router.push('/widgets/new'))}
          >
            <Sparkles className="mr-2 h-4 w-4" />
            <span>Create Widget</span>
          </CommandItem>
          <CommandItem
            onSelect={() => runCommand(() => router.push('/content'))}
          >
            <PenTool className="mr-2 h-4 w-4" />
            <span>Content Studio</span>
          </CommandItem>
          <CommandItem
            onSelect={() => runCommand(() => router.push('/playbooks'))}
          >
            <FileText className="mr-2 h-4 w-4" />
            <span>Browse Playbooks</span>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Navigation">
          <CommandItem
            onSelect={() => runCommand(() => router.push('/dashboard'))}
          >
            <Home className="mr-2 h-4 w-4" />
            <span>Dashboard</span>
          </CommandItem>
          <CommandItem
            onSelect={() => runCommand(() => router.push('/campaigns'))}
          >
            <Target className="mr-2 h-4 w-4" />
            <span>Campaigns</span>
          </CommandItem>
          <CommandItem
            onSelect={() => runCommand(() => router.push('/widgets'))}
          >
            <Puzzle className="mr-2 h-4 w-4" />
            <span>Widgets</span>
          </CommandItem>
          <CommandItem
            onSelect={() => runCommand(() => router.push('/playbooks'))}
          >
            <BookOpen className="mr-2 h-4 w-4" />
            <span>Playbooks</span>
          </CommandItem>
          <CommandItem
            onSelect={() => runCommand(() => router.push('/content'))}
          >
            <PenTool className="mr-2 h-4 w-4" />
            <span>Content Studio</span>
          </CommandItem>
          <CommandItem
            onSelect={() => runCommand(() => router.push('/referrals'))}
          >
            <Share2 className="mr-2 h-4 w-4" />
            <span>Referrals</span>
          </CommandItem>
          <CommandItem
            onSelect={() => runCommand(() => router.push('/analytics'))}
          >
            <BarChart3 className="mr-2 h-4 w-4" />
            <span>Analytics</span>
          </CommandItem>
          <CommandItem
            onSelect={() => runCommand(() => router.push('/settings'))}
          >
            <Settings className="mr-2 h-4 w-4" />
            <span>Settings</span>
          </CommandItem>
        </CommandGroup>

        {recentCampaigns.length > 0 && (
          <>
            <CommandSeparator />
            <CommandGroup heading="Recent Campaigns">
              {recentCampaigns.map((campaign) => (
                <CommandItem
                  key={campaign.id}
                  onSelect={() =>
                    runCommand(() =>
                      router.push(`/campaigns?campaign=${campaign.id}`)
                    )
                  }
                >
                  <div
                    className="mr-2 h-3 w-3 rounded-full"
                    style={{ backgroundColor: campaign.color }}
                  />
                  <span>{campaign.name}</span>
                  <span className="ml-auto text-xs text-muted-foreground">
                    {campaign.type}
                  </span>
                </CommandItem>
              ))}
            </CommandGroup>
          </>
        )}

        {activeQuests.length > 0 && (
          <>
            <CommandSeparator />
            <CommandGroup heading="Active Quests">
              {activeQuests.map((quest) => (
                <CommandItem
                  key={quest.id}
                  onSelect={() =>
                    runCommand(() =>
                      router.push(`/campaigns?quest=${quest.id}`)
                    )
                  }
                >
                  <Calendar className="mr-2 h-4 w-4" />
                  <span>{quest.title}</span>
                  <span className="ml-auto text-xs text-muted-foreground">
                    {quest.xp} XP
                  </span>
                </CommandItem>
              ))}
            </CommandGroup>
          </>
        )}

        <CommandSeparator />

        <CommandGroup heading="Search">
          <CommandItem
            onSelect={() => runCommand(() => router.push('/campaigns'))}
          >
            <Search className="mr-2 h-4 w-4" />
            <span>Search Campaigns</span>
          </CommandItem>
          <CommandItem
            onSelect={() => runCommand(() => router.push('/widgets'))}
          >
            <Search className="mr-2 h-4 w-4" />
            <span>Search Widgets</span>
          </CommandItem>
          <CommandItem
            onSelect={() => runCommand(() => router.push('/playbooks'))}
          >
            <Search className="mr-2 h-4 w-4" />
            <span>Search Playbooks</span>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Demo Controls">
          <CommandItem onSelect={() => runCommand(handleResetDemoData)}>
            <RotateCcw className="mr-2 h-4 w-4" />
            <span>Reset Demo Data</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialogPrimitive>
  )
}