'use client'

import { Activity } from '@/app/components/activity'
import sampleData from '@/app/components/activity/sample-data.json'
import type { ActivityEntry, EventType } from '@/app/components/activity/types'

export default function ActivityPage() {
  const entries = sampleData.entries as ActivityEntry[]
  const agents = sampleData.agents
  const eventTypes = sampleData.eventTypes as EventType[]

  return (
    <Activity
      entries={entries}
      agents={agents}
      eventTypes={eventTypes}
    />
  )
}
