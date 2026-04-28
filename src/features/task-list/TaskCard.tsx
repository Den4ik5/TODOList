import { Box, Card, CardActionArea, CardContent, Chip, Stack, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { formatDate, isOverdue } from '../../lib/date'
import type { Task } from '../../types'
import { OverdueBadge } from '../../components/OverdueBadge'
import { PriorityChip } from '../../components/PriorityChip'
import { StatusChip } from '../../components/StatusChip'
import { TaskStatusDropdown } from '../task-status-update/TaskStatusDropdown'

interface TaskCardProps {
  task: Task
  onTagClick: (tag: string) => void
}

export const TaskCard = ({ task, onTagClick }: TaskCardProps) => {
  const navigate = useNavigate()
  const overdue = isOverdue(task.deadline, task.status)

  return (
    <Card variant="outlined" sx={{ borderColor: overdue ? 'error.main' : 'divider' }}>
      <CardActionArea onClick={() => navigate(`/task/${task.id}`)}>
        <CardContent>
          <Stack spacing={1.5}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 2 }}>
              <Typography variant="h6">{task.title}</Typography>
              <TaskStatusDropdown taskId={task.id} status={task.status} />
            </Box>
            {task.description && (
              <Typography variant="body2" color="text.secondary">
                {task.description}
              </Typography>
            )}
            <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
              <StatusChip status={task.status} />
              <PriorityChip priority={task.priority} />
              {overdue && <OverdueBadge />}
              <Chip size="small" label={`Deadline: ${formatDate(task.deadline)}`} />
            </Stack>
            <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
              {task.tags.map((tag) => (
                <Chip
                  key={`${task.id}-${tag}`}
                  size="small"
                  label={tag}
                  onClick={(event) => {
                    event.preventDefault()
                    event.stopPropagation()
                    onTagClick(tag)
                  }}
                />
              ))}
            </Stack>
          </Stack>
        </CardContent>
      </CardActionArea>
    </Card>
  )
}
