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
} from 'lucide-react'

interface CommandDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CommandDialog({ open, onOpenChange }: CommandDialogProps) {
  const router = useRouter()

  const runCommand = React.useCallback((command: () => void) => {
    onOpenChange(false)
    command()
  }, [onOpenChange])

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
            onSelect={() => runCommand(() => router.push('/playbooks/new'))}
          >
            <FileText className="mr-2 h-4 w-4" />
            <span>Add Playbook</span>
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
            onSelect={() => runCommand(() => router.push('/playbooks'))}
          >
            <BookOpen className="mr-2 h-4 w-4" />
            <span>Playbooks</span>
          </CommandItem>
          <CommandItem
            onSelect={() => runCommand(() => router.push('/widgets'))}
          >
            <Puzzle className="mr-2 h-4 w-4" />
            <span>Widgets</span>
          </CommandItem>
          <CommandItem
            onSelect={() => runCommand(() => router.push('/referrals'))}
          >
            <Users className="mr-2 h-4 w-4" />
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
      </CommandList>
    </CommandDialogPrimitive>
  )
}