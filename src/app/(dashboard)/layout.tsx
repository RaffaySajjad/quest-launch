'use client'

import * as React from 'react'
import { AppSidebar } from '@/components/app-sidebar'
import { TopBar } from '@/components/top-bar'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { usePathname } from 'next/navigation'
import { Sheet, SheetContent } from '@/components/ui/sheet'
import { motion, AnimatePresence } from 'framer-motion'
import { pageTransition, getMotionSafeVariants } from '@/lib/motion'
import { SkipNav } from '@/components/skip-nav'
import { InteractiveTour } from '@/components/interactive-tour'
import { RequireAuth } from '@/lib/auth-context-enterprise'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [sidebarCollapsed, setSidebarCollapsed] = React.useState(false)
  const [mobileSidebarOpen, setMobileSidebarOpen] = React.useState(false)
  const pathname = usePathname()

  // Generate breadcrumbs from pathname
  const segments = pathname.split('/').filter(Boolean)
  const breadcrumbs = segments.map((segment, index) => {
    const href = '/' + segments.slice(0, index + 1).join('/')
    const label = segment.charAt(0).toUpperCase() + segment.slice(1)
    return { href, label, isLast: index === segments.length - 1 }
  })

  return (
    <RequireAuth>
      <SkipNav />
      <div className="flex h-screen overflow-hidden">
        {/* Desktop Sidebar */}
        <div className="hidden lg:block">
          <AppSidebar
            isCollapsed={sidebarCollapsed}
            onCollapse={setSidebarCollapsed}
          />
        </div>

        {/* Mobile Sidebar */}
        <Sheet open={mobileSidebarOpen} onOpenChange={setMobileSidebarOpen}>
          <SheetContent side="left" className="w-[240px] p-0">
            <AppSidebar
              isCollapsed={false}
              onCollapse={() => setMobileSidebarOpen(false)}
              isMobile
            />
          </SheetContent>
        </Sheet>

        <div className="flex flex-1 flex-col overflow-hidden">
          <TopBar onMenuClick={() => setMobileSidebarOpen(true)} />

          {breadcrumbs.length > 0 && (
            <div className="overflow-x-auto border-b px-4 py-2 sm:px-6">
              <Breadcrumb>
                <BreadcrumbList className="flex-nowrap">
                  {breadcrumbs.map((crumb, index) => (
                    <React.Fragment key={crumb.href}>
                      {index > 0 && <BreadcrumbSeparator />}
                      <BreadcrumbItem>
                        {crumb.isLast ? (
                          <BreadcrumbPage className="max-w-[150px] truncate">
                            {crumb.label}
                          </BreadcrumbPage>
                        ) : (
                          <BreadcrumbLink
                            href={crumb.href}
                            className="max-w-[150px] truncate"
                          >
                            {crumb.label}
                          </BreadcrumbLink>
                        )}
                      </BreadcrumbItem>
                    </React.Fragment>
                  ))}
                </BreadcrumbList>
              </Breadcrumb>
            </div>
          )}

          <main
            id="main-content"
            className="flex-1 overflow-y-auto bg-background"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={pathname}
                variants={getMotionSafeVariants(pageTransition)}
                initial="initial"
                animate="animate"
                exit="exit"
                className="h-full p-4 sm:p-6"
              >
                {children}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </div>
      <InteractiveTour />
    </RequireAuth>
  )
}
