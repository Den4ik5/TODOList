import { Chip } from '@mui/material'
import type { TaskPriority } from '../types'

const priorityMap: Record<TaskPriority, { label: string; color: 'success' | 'warning' | 'error' }> = {
  low: { label: 'Low', color: 'success' },
  medium: { label: 'Medium', color: 'warning' },
  high: { label: 'High', color: 'error' },
}

export const PriorityChip = ({ priority }: { priority: TaskPriority }) => {
  const item = priorityMap[priority]
  return <Chip size="small" color={item.color} label={item.label} />
}
