import { Dialog, DialogContent, DialogTitle } from '@mui/material'
import { useGetTagsQuery } from '../../api/tagsApi'
import { LoadingState } from '../../components/LoadingState'
import { TaskForm } from './TaskForm'
import type { Task } from '../../types'

interface TaskFormModalProps {
  open: boolean
  task?: Task
  onClose: () => void
}

export const TaskFormModal = ({ open, task, onClose }: TaskFormModalProps) => {
  const { data: tags = [], isLoading } = useGetTagsQuery()

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{task ? 'Edit task' : 'Create task'}</DialogTitle>
      <DialogContent>
        {isLoading ? <LoadingState /> : <TaskForm task={task} tags={tags} onSuccess={onClose} />}
      </DialogContent>
    </Dialog>
  )
}
