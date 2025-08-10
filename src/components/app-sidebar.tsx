'use client'

import * as React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  TooltipProvider,
} from '@/components/ui/tooltip'
import { motion } from 'framer-motion'
import {
  Home,
  Target,
  BookOpen,
  Puzzle,
  Users,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight,
  PenTool,
  FileText,
} from 'lucide-react'

const sidebarItems = [
  {
    title: 'Dashboard',
    icon: Home,
    href: '/dashboard',
  },
  {
    title: 'Campaigns',
    icon: Target,
    href: '/campaigns',
  },
  {
    title: 'Playbooks',
    icon: BookOpen,
    href: '/playbooks',
  },
  {
    title: 'Content',
    icon: PenTool,
    href: '/content',
  },
  {
    title: 'Widgets',
    icon: Puzzle,
    href: '/widgets',
  },
  {
    title: 'Referrals',
    icon: Users,
    href: '/referrals',
  },
  {
    title: 'Analytics',
    icon: BarChart3,
    href: '/analytics',
  },
  {
    title: 'Settings',
    icon: Settings,
    href: '/settings',
  },
  {
    title: 'Changelog',
    icon: FileText,
    href: '/changelog',
  },
]

interface AppSidebarProps {
  isCollapsed: boolean
  onCollapse: (collapsed: boolean) => void
  isMobile?: boolean
}

export function AppSidebar({
  isCollapsed,
  onCollapse,
  isMobile = false,
}: AppSidebarProps) {
  const pathname = usePathname()

  return (
    <TooltipProvider delayDuration={0}>
      <motion.aside
        role="navigation"
        aria-label="Main navigation"
        initial={false}
        animate={{ width: isMobile ? 240 : isCollapsed ? 64 : 240 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="relative flex h-full flex-col border-r bg-card"
      >
        <div className="flex h-14 items-center justify-between px-4">
          {(!isCollapsed || isMobile) && (
            <h2 className="text-lg font-semibold">Fun Marketing</h2>
          )}
          {!isMobile && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onCollapse(!isCollapsed)}
              className="h-8 w-8"
              aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              {isCollapsed ? (
                <ChevronRight className="h-4 w-4" />
              ) : (
                <ChevronLeft className="h-4 w-4" />
              )}
            </Button>
          )}
        </div>

        <ScrollArea className="flex-1 px-3">
          <div className="space-y-1 py-2">
            {sidebarItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <Tooltip key={item.href}>
                  <TooltipTrigger asChild>
                    <Link
                      href={item.href}
                      aria-current={isActive ? 'page' : undefined}
                      data-tour-target={item.href === '/campaigns' ? 'campaigns' : item.href === '/widgets' ? 'widgets' : item.href === '/analytics' ? 'analytics' : item.href === '/settings' ? 'settings' : undefined}
                      className={cn(
                        'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                        isActive
                          ? 'bg-primary text-primary-foreground'
                          : 'hover:bg-accent hover:text-accent-foreground',
                        isCollapsed && 'justify-center px-2'
                      )}
                    >
                      <item.icon className="h-4 w-4 flex-shrink-0" />
                      {(!isCollapsed || isMobile) && <span>{item.title}</span>}
                    </Link>
                  </TooltipTrigger>
                  {isCollapsed && (
                    <TooltipContent
                      side="right"
                      className="flex items-center gap-4"
                    >
                      <span>{item.title}</span>
                    </TooltipContent>
                  )}
                </Tooltip>
              )
            })}
          </div>
        </ScrollArea>
      </motion.aside>
    </TooltipProvider>
  )
}
