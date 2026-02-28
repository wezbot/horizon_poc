'use client'

import { Usage } from '@/app/components/usage'
import sampleData from '@/app/components/usage/sample-data.json'
import type { UsageProps } from '@/app/components/usage/types'

export default function UsagePage() {
  const props = sampleData as unknown as UsageProps

  return (
    <Usage
      summary={props.summary}
      dailyUsage={props.dailyUsage}
      agentBreakdown={props.agentBreakdown}
      agents={props.agents}
      models={props.models}
    />
  )
}
