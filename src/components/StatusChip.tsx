import { Chip } from '@mui/material'
import type { TaskStatus } from '../types'

const statusMap: Record<TaskStatus, { label: string; color: 'default' | 'info' | 'success' }> = {
  todo: { label: 'To do', color: 'default' },
  inProgress: { label: 'In progress', color: 'info' },
  done: { label: 'Done', color: 'success' },
}

export const StatusChip = ({ status }: { status: TaskStatus }) => {
  const item = statusMap[status]
  return <Chip size="small" color={item.color} label={item.label} />
}
