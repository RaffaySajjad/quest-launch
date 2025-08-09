import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Referrals | Fun Marketing',
  description: 'Manage your referral program',
}

export default function ReferralsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold">Referrals</h1>
      <p className="mt-2 text-muted-foreground">
        Configure and manage your referral rewards program
      </p>
    </div>
  )
}
