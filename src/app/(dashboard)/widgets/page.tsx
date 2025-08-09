import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Widgets | Fun Marketing',
  description: 'Create interactive marketing widgets',
}

export default function WidgetsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold">Widgets</h1>
      <p className="mt-2 text-muted-foreground">
        Build interactive challenge and referral widgets
      </p>
    </div>
  )
}
