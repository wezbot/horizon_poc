'use client'

import { useState } from 'react'
import { JobsList, JobDetail } from '@/app/components/jobs'
import sampleData from '@/app/components/jobs/sample-data.json'
import type { Job, JobRun, Skill } from '@/app/components/jobs/types'

// 'list' = show list, string = editing that job id, 'new' = creating new job
type View = 'list' | 'new' | string

export default function JobsPage() {
  const [view, setView] = useState<View>('list')

  const jobs = sampleData.jobs as Job[]
  const completedRuns = sampleData.completedRuns as JobRun[]
  const agents = sampleData.agents
  const skills = sampleData.skills as Skill[]

  if (view === 'list') {
    return (
      <JobsList
        jobs={jobs}
        completedRuns={completedRuns}
        onSelectJob={(id) => setView(id)}
        onNewJob={() => setView('new')}
        onToggleJob={() => {}}
      />
    )
  }

  const selectedJob = view === 'new' ? null : jobs.find((j) => j.id === view) ?? null

  return (
    <JobDetail
      job={selectedJob}
      agents={agents}
      skills={skills}
      onSave={() => setView('list')}
      onCancel={() => setView('list')}
      onDelete={() => setView('list')}
    />
  )
}
