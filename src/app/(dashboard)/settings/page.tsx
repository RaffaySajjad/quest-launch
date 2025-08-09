import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Settings | Fun Marketing',
  description: 'Configure your workspace settings',
}

export default function SettingsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold">Settings</h1>
      <p className="mt-2 text-muted-foreground">
        Configure workspace, appearance, and integrations
      </p>
    </div>
  )
}
