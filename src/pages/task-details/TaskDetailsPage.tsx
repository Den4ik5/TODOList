import { ArrowBack, Edit } from '@mui/icons-material'
import { Box, Button, Chip, Stack, Typography } from '@mui/material'
import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useGetTaskByIdQuery } from '../../api/tasksApi'
import { ErrorState } from '../../components/ErrorState'
import { LoadingState } from '../../components/LoadingState'
import { PriorityChip } from '../../components/PriorityChip'
import { StatusChip } from '../../components/StatusChip'
import { DeleteTaskButton } from '../../features/task-delete/DeleteTaskButton'
import { TaskFormModal } from '../../features/task-form/TaskFormModal'
import { formatDate } from '../../lib/date'

export const TaskDetailsPage = () => {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const [isEditOpen, setEditOpen] = useState(false)
  const { data: task, isLoading, isError } = useGetTaskByIdQuery(id, {
    skip: !id,
  })

  if (isLoading) {
    return <LoadingState />
  }

  if (isError || !task) {
    return <ErrorState message="Task not found" />
  }

  return (
    <Stack spacing={2}>
      <Box>
        <Button startIcon={<ArrowBack />} onClick={() => navigate(-1)}>
          Back
        </Button>
      </Box>
      <Typography variant="h4">{task.title}</Typography>
      {task.description && <Typography>{task.description}</Typography>}
      <Stack direction="row" spacing={1}>
        <StatusChip status={task.status} />
        <PriorityChip priority={task.priority} />
        <Chip size="small" label={`Deadline: ${formatDate(task.deadline)}`} />
      </Stack>
      <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
        {task.tags.map((tag) => (
          <Chip key={tag} label={tag} />
        ))}
      </Stack>
      <Typography variant="body2" color="text.secondary">
        Created: {formatDate(task.createdAt)} | Updated: {formatDate(task.updatedAt)}
      </Typography>
      <Stack direction="row" spacing={1}>
        <Button startIcon={<Edit />} variant="contained" onClick={() => setEditOpen(true)}>
          Edit
        </Button>
        <DeleteTaskButton taskId={task.id} />
      </Stack>
      <TaskFormModal open={isEditOpen} task={task} onClose={() => setEditOpen(false)} />
    </Stack>
  )
}
