import { Pagination, Stack } from '@mui/material'
import { EmptyState } from '../../components/EmptyState'
import { TaskCard } from './TaskCard'
import type { Task } from '../../types'

interface TaskListProps {
  tasks: Task[]
  page: number
  total: number
  limit: number
  onPageChange: (page: number) => void
  onTagClick: (tag: string) => void
}

export const TaskList = ({ tasks, page, total, limit, onPageChange, onTagClick }: TaskListProps) => {
  if (!tasks.length) {
    return <EmptyState message="Tasks not found for selected filters" />
  }

  const pageCount = Math.max(1, Math.ceil(total / limit))

  return (
    <Stack spacing={2}>
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} onTagClick={onTagClick} />
      ))}
      <Pagination
        count={pageCount}
        page={page}
        onChange={(_, nextPage) => onPageChange(nextPage)}
        sx={{ alignSelf: 'center' }}
      />
    </Stack>
  )
}
