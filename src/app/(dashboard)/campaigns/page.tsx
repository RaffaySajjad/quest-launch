import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Campaigns | Fun Marketing',
  description: 'Manage your marketing campaigns',
}

export default function CampaignsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold">Campaigns</h1>
      <p className="mt-2 text-muted-foreground">
        Create and manage quest-based marketing campaigns
      </p>
    </div>
  )
}