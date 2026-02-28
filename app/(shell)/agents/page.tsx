'use client'

import { useRouter } from 'next/navigation'
import { Agents } from '@/app/components/agents'
import sampleData from '@/app/components/agents/sample-data.json'
import type { AgentsProps } from '@/app/components/agents/types'

export default function AgentsPage() {
  const router = useRouter()

  return (
    <Agents
      agents={sampleData.agents as AgentsProps['agents']}
      onTaskClick={() => router.push('/tasks')}
      onJobClick={() => router.push('/jobs')}
    />
  )
}
