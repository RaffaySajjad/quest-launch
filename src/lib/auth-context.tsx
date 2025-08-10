'use client'

import * as React from 'react'
import { useRouter } from 'next/navigation'

interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  company?: string
  avatar?: string
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<void>
  signup: (data: {
    firstName: string
    lastName: string
    email: string
    company?: string
    password: string
  }) => Promise<void>
  loginWithGoogle: () => Promise<void>
  logout: () => void
  isLoading: boolean
}

const AuthContext = React.createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: Readonly<{ children: React.ReactNode }>) {
  const [user, setUser] = React.useState<User | null>(null)
  const [isLoading, setIsLoading] = React.useState(true)
  const router = useRouter()

  // Check for existing session on mount
  React.useEffect(() => {
    const checkAuth = () => {
      const savedUser = localStorage.getItem('quest-launch-user')
      if (savedUser) {
        try {
          setUser(JSON.parse(savedUser))
        } catch (error) {
          console.error('Failed to parse saved user:', error)
          localStorage.removeItem('quest-launch-user')
        }
      }
      setIsLoading(false)
    }

    checkAuth()
  }, [])

  const login = async (email: string, password: string) => {
    setIsLoading(true)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      // For demo purposes, accept any email with password "demo" or "password"
      if (password !== 'demo' && password !== 'password') {
        throw new Error('Invalid credentials')
      }
      
      // Mock successful login
      const mockUser: User = {
        id: '1',
        email,
        firstName: 'Demo',
        lastName: 'User',
        company: 'QuestLaunch',
      }
      
      setUser(mockUser)
      localStorage.setItem('quest-launch-user', JSON.stringify(mockUser))
      setIsLoading(false)
    } catch (error) {
      setIsLoading(false)
      throw error
    }
  }

  const signup = async (data: {
    firstName: string
    lastName: string
    email: string
    company?: string
    password: string
  }) => {
    setIsLoading(true)
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Mock successful signup
      const mockUser: User = {
        id: '1',
        email: data.email,
        firstName: data.firstName,
        lastName: data.lastName,
        company: data.company,
      }
      
      setUser(mockUser)
      localStorage.setItem('quest-launch-user', JSON.stringify(mockUser))
      setIsLoading(false)
    } catch (error) {
      setIsLoading(false)
      throw error
    }
  }

  const loginWithGoogle = async () => {
    setIsLoading(true)
    
    try {
      // Simulate Google OAuth
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Mock successful Google login
      const mockUser: User = {
        id: '1',
        email: 'demo@questlaunch.com',
        firstName: 'Demo',
        lastName: 'User',
        company: 'QuestLaunch',
      }
      
      setUser(mockUser)
      localStorage.setItem('quest-launch-user', JSON.stringify(mockUser))
      setIsLoading(false)
    } catch (error) {
      setIsLoading(false)
      throw error
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('quest-launch-user')
    router.push('/')
  }

  const contextValue = React.useMemo(
    () => ({
      user,
      login,
      signup,
      loginWithGoogle,
      logout,
      isLoading,
    }),
    [user, login, signup, loginWithGoogle, logout, isLoading]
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
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export function RequireAuth({ children }: Readonly<{ children: React.ReactNode }>) {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  React.useEffect(() => {
    if (!isLoading && !user) {
      router.push('/auth')
    }
  }, [user, isLoading, router])

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return <>{children}</>
}