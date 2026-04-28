import { Button } from '@mui/material'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDeleteTaskMutation } from '../../api/tasksApi'
import { ConfirmDialog } from '../../components/ConfirmDialog'

export const DeleteTaskButton = ({ taskId }: { taskId: string }) => {
  const [open, setOpen] = useState(false)
  const [deleteTask, { isLoading }] = useDeleteTaskMutation()
  const navigate = useNavigate()

  const handleDelete = async () => {
    await deleteTask(taskId).unwrap()
    setOpen(false)
    navigate('/')
  }

  return (
    <>
      <Button color="error" variant="outlined" onClick={() => setOpen(true)}>
        Delete
      </Button>
      <ConfirmDialog
        open={open}
        title="Delete task?"
        description="Task will be permanently deleted."
        confirmText="Delete"
        onClose={() => setOpen(false)}
        onConfirm={handleDelete}
        loading={isLoading}
      />
    </>
  )
}
