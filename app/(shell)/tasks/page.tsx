'use client'

import { useState } from 'react'
import { TaskBoard, TaskDetail } from '@/app/components/tasks'
import sampleData from '@/app/components/tasks/sample-data.json'
import type { Task, TaskTemplate, Agent } from '@/app/components/tasks/types'

// 'board' = show board, string = editing that task id, 'new' = creating new task
type View = 'board' | 'new' | string

export default function TasksPage() {
  const [view, setView] = useState<View>('board')

  const tasks = sampleData.tasks as Task[]
  const templates = sampleData.templates as TaskTemplate[]
  const agents = sampleData.agents as Agent[]

  if (view === 'board') {
    return (
      <TaskBoard
        tasks={tasks}
        templates={templates}
        agents={agents}
        onSelectTask={(id) => setView(id)}
        onStatusChange={() => {}}
        onCreateTask={() => setView('new')}
        onUseTemplate={() => setView('new')}
        onEditTemplate={() => {}}
        onDeleteTemplate={() => {}}
      />
    )
  }

  const selectedTask = view === 'new' ? null : tasks.find((t) => t.id === view) ?? null

  return (
    <TaskDetail
      task={selectedTask}
      agents={agents}
      onSave={() => setView('board')}
      onSaveAsTemplate={() => {}}
      onDelete={() => setView('board')}
      onCancel={() => setView('board')}
    />
  )
}
