import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Playbooks | Fun Marketing',
  description: 'Browse marketing playbook templates',
}

export default function PlaybooksPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold">Playbooks</h1>
      <p className="mt-2 text-muted-foreground">
        Browse and use pre-built marketing playbook templates
      </p>
    </div>
  )
}
