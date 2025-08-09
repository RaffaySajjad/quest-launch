import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Dashboard | Fun Marketing',
  description: 'Marketing gamification dashboard',
}

export default function DashboardPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold">Dashboard</h1>
      <p className="mt-2 text-muted-foreground">
        Welcome to your marketing gamification dashboard
      </p>
    </div>
  )
}