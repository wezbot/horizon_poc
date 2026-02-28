'use client'

import { SkillsList } from '@/app/components/skills'
import sampleData from '@/app/components/skills/sample-data.json'
import type { Skill } from '@/app/components/skills/types'

export default function SkillsPage() {
  const skills = sampleData.skills as Skill[]
  const agents = sampleData.agents

  return (
    <SkillsList
      skills={skills}
      agents={agents}
      onSave={() => {}}
      onDelete={() => {}}
    />
  )
}
