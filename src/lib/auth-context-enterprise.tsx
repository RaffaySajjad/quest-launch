'use client'

import * as React from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { useEnterpriseStore } from './enterprise-store'
import { seedEnterpriseData } from './demo-data-seeder'
import { useFeatureFlags } from './feature-flags'
import type { User } from './store-types'

interface AuthContextType {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
  
  // Authentication methods
  login: (email: string, password: string) => Promise<LoginResult>
  signup: (data: SignupData) => Promise<LoginResult>
  loginWithSSO: (provider: 'google' | 'microsoft' | 'github') => Promise<LoginResult>
  logout: () => void
  
  // Session management
  refreshSession: () => Promise<void>
  updatePassword: (currentPassword: string, newPassword: string) => Promise<void>
  requestPasswordReset: (email: string) => Promise<void>
  
  // Two-factor authentication
  enable2FA: () => Promise<{ qrCode: string; secret: string }>
  verify2FA: (code: string) => Promise<boolean>
  disable2FA: (password: string) => Promise<void>
  
  // Permission checking
  hasPermission: (resource: string, action: string) => boolean
  hasRole: (role: 'Admin' | 'Editor' | 'Viewer') => boolean
  canAccess: (path: string) => boolean
  
  // User preference management
  updateUserProfile: (updates: Partial<User>) => Promise<void>
  uploadAvatar: (file: File) => Promise<string>
  
  // Team context
  currentTeamId: string | null
  switchTeam: (teamId: string) => void
  
  // Session info
  sessionExpiresAt: Date | null
  lastActivity: Date | null
  deviceInfo: DeviceInfo | null
}

interface LoginResult {
  success: boolean
  user?: User
  error?: string
  requires2FA?: boolean
  redirectUrl?: string
}

interface SignupData {
  firstName: string
  lastName: string
  email: string
  password: string
  company?: string
  department?: string
  acceptTerms: boolean
  marketingEmails?: boolean
}

interface DeviceInfo {
  browser: string
  os: string
  device: string
  ip?: string
  location?: string
}

// Role-based route permissions
const ROUTE_PERMISSIONS: Record<string, { roles: string[]; permissions?: string[] }> = {
  '/settings': { roles: ['Admin'] },
  '/analytics': { roles: ['Admin', 'Editor'] },
  '/campaigns/new': { roles: ['Admin', 'Editor'] },
  '/widgets/new': { roles: ['Admin', 'Editor'] },
  '/playbooks/new': { roles: ['Admin', 'Editor'] },
  '/referrals': { roles: ['Admin', 'Editor'] },
}

// Protected routes that require authentication
const PROTECTED_ROUTES = [
  '/dashboard',
  '/campaigns',
  '/widgets',
  '/playbooks',
  '/content',
  '/referrals',
  '/analytics',
  '/settings',
]

const AuthContext = React.createContext<AuthContextType | undefined>(undefined)

// Session storage keys
const SESSION_KEY = 'quest-launch-session'
const DEVICE_KEY = 'quest-launch-device'
const TEAM_KEY = 'quest-launch-team'

// Session duration (24 hours)
const SESSION_DURATION = 24 * 60 * 60 * 1000

export function AuthProviderEnterprise({ children }: Readonly<{ children: React.ReactNode }>) {
  const router = useRouter()
  const pathname = usePathname()
  
  const {
    currentUser,
    setCurrentUser,
    teams,
    logActivity,
    createNotification,
  } = useEnterpriseStore()
  
  const [isLoading, setIsLoading] = React.useState(true)
  const [sessionExpiresAt, setSessionExpiresAt] = React.useState<Date | null>(null)
  const [lastActivity, setLastActivity] = React.useState<Date | null>(null)
  const [deviceInfo, setDeviceInfo] = React.useState<DeviceInfo | null>(null)
  const [currentTeamId, setCurrentTeamId] = React.useState<string | null>(null)
  const [isDataSeeded, setIsDataSeeded] = React.useState(false)
  
  // Read once from feature flags
  const { enableMocks } = useFeatureFlags()

  // Initialize enterprise demo data on first load (or if store is empty)
  React.useEffect(() => {
    const initializeDemoData = () => {
      const store = useEnterpriseStore.getState()
      const seededKey = 'quest-launch-enterprise-data-seeded'
      const isSeeded = localStorage.getItem(seededKey)
      if (enableMocks && (!isSeeded || (store.users?.length ?? 0) === 0)) {
        console.log('🌱 Seeding enterprise demo data...')
        seedEnterpriseData()
        localStorage.setItem(seededKey, 'true')
        setIsDataSeeded(true)
      } else {
        setIsDataSeeded(true)
      }
    }

    initializeDemoData()
  }, [enableMocks])
  
  // Check for existing session on mount
  React.useEffect(() => {
    if (!isDataSeeded) return
    
    const checkSession = async () => {
      try {
        const savedSession = localStorage.getItem(SESSION_KEY)
        const savedDevice = localStorage.getItem(DEVICE_KEY)
        const savedTeam = localStorage.getItem(TEAM_KEY)
        
        if (savedSession) {
          const session = JSON.parse(savedSession)
          const expires = new Date(session.expiresAt)
          
          if (expires > new Date()) {
            // Session is still valid
            const store = useEnterpriseStore.getState()
            const user = store.users.find(u => u.id === session.userId)
            
            if (user) {
              setCurrentUser(user)
              setSessionExpiresAt(expires)
              setLastActivity(new Date())
              
              if (savedDevice) {
                setDeviceInfo(JSON.parse(savedDevice))
              }
              
              if (savedTeam) {
                setCurrentTeamId(savedTeam)
              }
              
              logActivity({
                type: 'user_login',
                userId: user.id,
                userName: user.name,
                title: 'Session restored',
                description: 'User session restored from storage',
              })
            } else {
              // User not found, clear session
              clearSession()
            }
          } else {
            // Session expired
            clearSession()
            createNotification({
              userId: session.userId,
              type: 'system',
              title: 'Session expired',
              message: 'Your session has expired. Please log in again.',
              priority: 'medium',
              read: false,
            })
          }
        }
      } catch (error) {
        console.error('Error restoring session:', error)
        clearSession()
      } finally {
        setIsLoading(false)
      }
    }
    
    checkSession()
  }, [isDataSeeded])
  
  // Update last activity on user interaction
  React.useEffect(() => {
    const updateActivity = () => {
      setLastActivity(new Date())
    }
    
    window.addEventListener('mousemove', updateActivity)
    window.addEventListener('keypress', updateActivity)
    
    return () => {
      window.removeEventListener('mousemove', updateActivity)
      window.removeEventListener('keypress', updateActivity)
    }
  }, [])
  
  // Check for session expiry periodically
  React.useEffect(() => {
    const interval = setInterval(() => {
      if (sessionExpiresAt && sessionExpiresAt < new Date()) {
        logout()
        createNotification({
          userId: currentUser?.id || '',
          type: 'system',
          title: 'Session expired',
          message: 'Your session has expired. Please log in again.',
          priority: 'medium',
          read: false,
        })
      }
    }, 60000) // Check every minute
    
    return () => clearInterval(interval)
  }, [sessionExpiresAt, currentUser])
  
  // Detect device info
  React.useEffect(() => {
    const detectDevice = () => {
      const userAgent = navigator.userAgent
      const platform = navigator.platform
      
      // Detect browser
      let browser = 'Unknown'
      if (userAgent.includes('Chrome')) browser = 'Chrome'
      else if (userAgent.includes('Safari')) browser = 'Safari'
      else if (userAgent.includes('Firefox')) browser = 'Firefox'
      else if (userAgent.includes('Edge')) browser = 'Edge'
      
      // Detect OS
      let os = 'Unknown'
      if (platform.includes('Win')) os = 'Windows'
      else if (platform.includes('Mac')) os = 'macOS'
      else if (platform.includes('Linux')) os = 'Linux'
      else if (userAgent.includes('Android')) os = 'Android'
      else if (userAgent.includes('iOS')) os = 'iOS'
      
      // Detect device type
      let device = 'Desktop'
      if (userAgent.includes('Mobile')) device = 'Mobile'
      else if (userAgent.includes('Tablet')) device = 'Tablet'
      
      const info: DeviceInfo = { browser, os, device }
      setDeviceInfo(info)
      localStorage.setItem(DEVICE_KEY, JSON.stringify(info))
      
      return info
    }
    
    if (!deviceInfo) {
      detectDevice()
    }
  }, [deviceInfo])
  
  const clearSession = () => {
    localStorage.removeItem(SESSION_KEY)
    localStorage.removeItem(DEVICE_KEY)
    localStorage.removeItem(TEAM_KEY)
    setCurrentUser(null)
    setSessionExpiresAt(null)
    setLastActivity(null)
    setCurrentTeamId(null)
  }
  
  const createSession = (user: User) => {
    const expires = new Date(Date.now() + SESSION_DURATION)
    const session = {
      userId: user.id,
      expiresAt: expires.toISOString(),
      createdAt: new Date().toISOString(),
    }
    
    localStorage.setItem(SESSION_KEY, JSON.stringify(session))
    setSessionExpiresAt(expires)
    setLastActivity(new Date())
    
    // Set default team
    const userTeams = teams.filter(t => t.memberIds.includes(user.id))
    if (userTeams.length > 0) {
      const defaultTeam = userTeams[0]
      setCurrentTeamId(defaultTeam.id)
      localStorage.setItem(TEAM_KEY, defaultTeam.id)
    }
  }
  
  const login = async (email: string, password: string): Promise<LoginResult> => {
    setIsLoading(true)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      // For demo: find user by email (must exist)
      const store = useEnterpriseStore.getState()
      const user = store.users.find(u => u.email.toLowerCase() === email.toLowerCase())
      if (!user) {
        return {
          success: false,
          error: 'Invalid email or password',
        }
      }
      
      // For demo: accept 'demo' or 'password' as valid passwords
      if (password !== 'demo' && password !== 'password' && password !== 'admin') {
        return {
          success: false,
          error: 'Invalid email or password',
        }
      }
      
      // Check if 2FA is required (for demo, require for admins unless password is 'admin')
      if (user.role === 'Admin' && password !== 'admin') {
        return {
          success: false,
          requires2FA: true,
        }
      }
      
      // Successful login
      setCurrentUser(user)
      createSession(user)
      
      logActivity({
        type: 'user_login',
        userId: user.id,
        userName: user.name,
        title: 'User logged in',
        description: `${user.name} logged in successfully`,
        metadata: {
          device: deviceInfo?.device,
          browser: deviceInfo?.browser,
        },
      })
      
      createNotification({
        userId: user.id,
        type: 'system',
        title: 'Welcome back!',
        message: `You\'ve logged in successfully from ${deviceInfo?.browser} on ${deviceInfo?.os}`,
        priority: 'low',
        read: false,
      })
      
      return {
        success: true,
        user,
        redirectUrl: '/dashboard',
      }
    } catch (error) {
      console.error('Login error:', error)
      return {
        success: false,
        error: 'An error occurred during login',
      }
    } finally {
      setIsLoading(false)
    }
  }
  
  const signup = async (data: SignupData): Promise<LoginResult> => {
    setIsLoading(true)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Check if email already exists
      const store = useEnterpriseStore.getState()
      const existingUser = store.users.find(u => u.email.toLowerCase() === data.email.toLowerCase())
      
      if (existingUser) {
        return {
          success: false,
          error: 'An account with this email already exists',
        }
      }
      
      // Create new user
      const newUser: User = {
        id: `usr_${Date.now()}`,
        name: `${data.firstName} ${data.lastName}`,
        email: data.email,
        avatar: '👤',
        role: 'Viewer', // New users start as viewers
        xp: 0,
        department: data.department,
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        createdAt: new Date().toISOString(),
        lastActive: new Date().toISOString(),
        preferences: {
          theme: 'system',
          density: 'comfortable',
          emailNotifications: data.marketingEmails || false,
          desktopNotifications: true,
          soundEnabled: true,
          language: 'en',
          dateFormat: 'MM/DD/YYYY',
          timeFormat: '12h',
          weekStartsOn: 0,
          defaultView: 'board',
        },
        notificationSettings: {
          questCompleted: true,
          questAssigned: true,
          campaignUpdates: true,
          weeklyReport: data.marketingEmails || false,
          achievementUnlocked: true,
          mentionedInComment: true,
          referralMilestone: true,
        },
      }
      
      // Add user to store
      store.users.push(newUser)
      
      // Log them in
      setCurrentUser(newUser)
      createSession(newUser)
      
      // Unlock first achievement
      store.unlockAchievement(newUser.id, 'ach_1')
      
      // Send welcome notification
      createNotification({
        userId: newUser.id,
        type: 'system',
        title: 'Welcome to QuestLaunch! 🎉',
        message: 'Your account has been created successfully. Start by exploring the dashboard.',
        priority: 'high',
        read: false,
        actionUrl: '/dashboard',
        actionLabel: 'Go to Dashboard',
      })
      
      logActivity({
        type: 'user_signup',
        userId: newUser.id,
        userName: newUser.name,
        title: 'New user signup',
        description: `${newUser.name} created an account`,
      })
      
      return {
        success: true,
        user: newUser,
        redirectUrl: '/onboarding',
      }
    } catch (error) {
      console.error('Signup error:', error)
      return {
        success: false,
        error: 'An error occurred during signup',
      }
    } finally {
      setIsLoading(false)
    }
  }
  
  const loginWithSSO = async (provider: 'google' | 'microsoft' | 'github'): Promise<LoginResult> => {
    setIsLoading(true)
    
    try {
      // Simulate SSO flow
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // For demo, use a predefined user
      const store = useEnterpriseStore.getState()
      const user = store.users[0] // Use first user for demo
      
      if (user) {
        setCurrentUser(user)
        createSession(user)
        
        logActivity({
          type: 'user_login',
          userId: user.id,
          userName: user.name,
          title: 'SSO login',
          description: `${user.name} logged in via ${provider}`,
          metadata: { provider },
        })
        
        return {
          success: true,
          user,
          redirectUrl: '/dashboard',
        }
      }
      
      return {
        success: false,
        error: 'SSO login failed',
      }
    } catch (error) {
      console.error('SSO login error:', error)
      return {
        success: false,
        error: 'An error occurred during SSO login',
      }
    } finally {
      setIsLoading(false)
    }
  }
  
  const logout = () => {
    if (currentUser) {
      logActivity({
        type: 'user_logout',
        userId: currentUser.id,
        userName: currentUser.name,
        title: 'User logged out',
        description: `${currentUser.name} logged out`,
      })
    }
    
    clearSession()
    router.push('/')
  }
  
  const refreshSession = async () => {
    if (currentUser) {
      createSession(currentUser)
    }
  }
  
  const updatePassword = async (currentPassword: string, newPassword: string) => {
    // Simulate password update
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    if (currentUser) {
      createNotification({
        userId: currentUser.id,
        type: 'system',
        title: 'Password updated',
        message: 'Your password has been changed successfully',
        priority: 'medium',
        read: false,
      })
      
      logActivity({
        type: 'password_changed',
        userId: currentUser.id,
        userName: currentUser.name,
        title: 'Password changed',
        description: 'User changed their password',
      })
    }
  }
  
  const requestPasswordReset = async (email: string) => {
    // Simulate password reset request
    await new Promise(resolve => setTimeout(resolve, 1000))
    console.log('Password reset requested for:', email)
  }
  
  const enable2FA = async () => {
    // Simulate 2FA setup
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    return {
      qrCode: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
      secret: 'JBSWY3DPEHPK3PXP',
    }
  }
  
  const verify2FA = async (code: string) => {
    // Simulate 2FA verification
    await new Promise(resolve => setTimeout(resolve, 500))
    return code === '123456' // For demo
  }
  
  const disable2FA = async (password: string) => {
    // Simulate disabling 2FA
    await new Promise(resolve => setTimeout(resolve, 1000))
    console.log('2FA disabled')
  }
  
  const hasPermission = (resource: string, action: string): boolean => {
    if (!currentUser) return false
    
    // Admins have all permissions
    if (currentUser.role === 'Admin') return true
    
    // Check specific permissions
    if (currentUser.permissions) {
      const permission = currentUser.permissions.find(p => p.resource === resource)
      if (permission && permission.actions.includes(action as any)) {
        return true
      }
    }
    
    // Default role-based permissions
    if (currentUser.role === 'Editor') {
      return ['create', 'read', 'update'].includes(action)
    }
    
    if (currentUser.role === 'Viewer') {
      return action === 'read'
    }
    
    return false
  }
  
  const hasRole = (role: 'Admin' | 'Editor' | 'Viewer'): boolean => {
    if (!currentUser) return false
    
    const roleHierarchy = { Admin: 3, Editor: 2, Viewer: 1 }
    return roleHierarchy[currentUser.role] >= roleHierarchy[role]
  }
  
  const canAccess = (path: string): boolean => {
    if (!currentUser) return false
    const routeConfig = ROUTE_PERMISSIONS[path]
    if (!routeConfig) return true // No restrictions
    return routeConfig.roles.includes(currentUser.role)
  }
  
  const updateUserProfile = async (updates: Partial<User>) => {
    if (!currentUser) return
    
    // Update in store
    const store = useEnterpriseStore.getState()
    const userIndex = store.users.findIndex(u => u.id === currentUser.id)
    if (userIndex !== -1) {
      store.users[userIndex] = {
        ...store.users[userIndex],
        ...updates,
      }
      setCurrentUser(store.users[userIndex])
    }
    
    logActivity({
      type: 'profile_updated',
      userId: currentUser.id,
      userName: currentUser.name,
      title: 'Profile updated',
      description: 'User updated their profile',
    })
  }
  
  const uploadAvatar = async (file: File): Promise<string> => {
    // Simulate upload
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    // Create object URL for demo
    const url = URL.createObjectURL(file)
    
    if (currentUser) {
      await updateUserProfile({ avatar: url })
    }
    
    return url
  }
  
  const switchTeam = (teamId: string) => {
    setCurrentTeamId(teamId)
    localStorage.setItem(TEAM_KEY, teamId)
    
    if (currentUser) {
      const team = teams.find(t => t.id === teamId)
      if (team) {
        createNotification({
          userId: currentUser.id,
          type: 'system',
          title: 'Team switched',
          message: `You are now viewing ${team.name}`,
          priority: 'low',
          read: false,
        })
      }
    }
  }
  
  // Protect routes
  React.useEffect(() => {
    if (isLoading || !isDataSeeded) return
    
    const isProtectedRoute = PROTECTED_ROUTES.some(route => pathname.startsWith(route))
    
    if (isProtectedRoute && !currentUser) {
      router.push('/auth?redirect=' + encodeURIComponent(pathname))
    } else if (currentUser && !canAccess(pathname)) {
      // User doesn't have permission for this route
      createNotification({
        userId: currentUser.id,
        type: 'system',
        title: 'Access denied',
        message: 'You do not have permission to access this page',
        priority: 'high',
        read: false,
      })
      router.push('/dashboard')
    }
  }, [pathname, currentUser, isLoading, isDataSeeded])
  
  const contextValue = React.useMemo(
    () => ({
      user: currentUser,
      isLoading,
      isAuthenticated: !!currentUser,
      login,
      signup,
      loginWithSSO,
      logout,
      refreshSession,
      updatePassword,
      requestPasswordReset,
      enable2FA,
      verify2FA,
      disable2FA,
      hasPermission,
      hasRole,
      canAccess,
      updateUserProfile,
      uploadAvatar,
      currentTeamId,
      switchTeam,
      sessionExpiresAt,
      lastActivity,
      deviceInfo,
    }),
    [currentUser, isLoading, currentTeamId, sessionExpiresAt, lastActivity, deviceInfo]
  )
  
  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = React.useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProviderEnterprise')
  }
  return context
}

export function RequireAuth({ 
  children,
  role,
  permission,
  fallback = null,
}: Readonly<{ 
  children: React.ReactNode
  role?: 'Admin' | 'Editor' | 'Viewer'
  permission?: { resource: string; action: string }
  fallback?: React.ReactNode
}>) {
  const { user, isLoading, hasRole, hasPermission } = useAuth()
  const router = useRouter()
  const pathname = usePathname()
  
  React.useEffect(() => {
    if (!isLoading && !user) {
      router.push('/auth?redirect=' + encodeURIComponent(pathname))
    }
  }, [user, isLoading, router, pathname])
  
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="space-y-4 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }
  
  if (!user) {
    return null
  }
  
  // Check role requirement
  if (role && !hasRole(role)) {
    return fallback ? (
      <>{fallback}</>
    ) : (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center space-y-4 max-w-md">
          <div className="text-6xl">🔒</div>
          <h2 className="text-2xl font-bold">Access Restricted</h2>
          <p className="text-muted-foreground">
            You need {role} permissions to access this content.
          </p>
          <button
            onClick={() => router.push('/dashboard')}
            className="btn btn-primary"
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    )
  }
  
  // Check specific permission
  if (permission && !hasPermission(permission.resource, permission.action)) {
    return fallback ? (
      <>{fallback}</>
    ) : (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center space-y-4 max-w-md">
          <div className="text-6xl">⛔</div>
          <h2 className="text-2xl font-bold">Permission Denied</h2>
          <p className="text-muted-foreground">
              You don&apos;t have permission to {permission.action} {permission.resource}.
          </p>
          <button
            onClick={() => router.push('/dashboard')}
            className="btn btn-primary"
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    )
  }
  
  return <>{children}</>
}
