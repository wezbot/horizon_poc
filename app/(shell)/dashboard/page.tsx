'use client'

import { useRouter } from 'next/navigation'
import { Dashboard } from '@/app/components/dashboard'
import sampleData from '@/app/components/dashboard/sample-data.json'
import type { DashboardProps, Task } from '@/app/components/dashboard/types'

export default function DashboardPage() {
  const router = useRouter()

  const openTasks = (sampleData.tasks as Task[]).filter((t) => t.status !== 'done')

  return (
    <Dashboard
      spendSummary={sampleData.spendSummary}
      agentStatusCounts={sampleData.agentStatusCounts}
      tasks={openTasks}
      scheduledJobs={sampleData.scheduledJobs as DashboardProps['scheduledJobs']}
      recentActivity={sampleData.recentActivity as DashboardProps['recentActivity']}
      onNavigateToAgents={() => router.push('/agents')}
      onNavigateToTasks={() => router.push('/tasks')}
      onNavigateToJobs={() => router.push('/jobs')}
      onNavigateToActivity={() => router.push('/activity')}
      onTaskClick={() => router.push('/tasks')}
      onJobClick={() => router.push('/jobs')}
      onAgentStatusClick={() => router.push('/agents')}
    />
  )
}
