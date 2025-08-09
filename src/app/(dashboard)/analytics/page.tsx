import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Analytics | Fun Marketing',
  description: 'View marketing analytics and insights',
}

export default function AnalyticsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold">Analytics</h1>
      <p className="mt-2 text-muted-foreground">
        Track engagement, activation, and campaign performance
      </p>
    </div>
  )
}
