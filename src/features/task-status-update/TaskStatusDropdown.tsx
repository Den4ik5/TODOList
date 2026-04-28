import { FormControl, MenuItem, Select } from '@mui/material'
import dayjs from 'dayjs'
import { useUpdateTaskStatusMutation } from '../../api/tasksApi'
import type { TaskStatus } from '../../types'

interface TaskStatusDropdownProps {
  taskId: string
  status: TaskStatus
}

export const TaskStatusDropdown = ({ taskId, status }: TaskStatusDropdownProps) => {
  const [updateStatus, { isLoading }] = useUpdateTaskStatusMutation()

  const handleChange = async (nextStatus: TaskStatus) => {
    await updateStatus({ id: taskId, status: nextStatus, updatedAt: dayjs().toISOString() })
  }

  return (
    <FormControl
      size="small"
      sx={{ minWidth: 140 }}
      onClick={(event) => event.stopPropagation()}
      onMouseDown={(event) => event.stopPropagation()}
      onKeyDown={(event) => event.stopPropagation()}
    >
      <Select
        value={status}
        onChange={(event) => {
          event.stopPropagation()
          handleChange(event.target.value as TaskStatus)
        }}
        disabled={isLoading}
      >
        <MenuItem value="todo">To do</MenuItem>
        <MenuItem value="inProgress">In progress</MenuItem>
        <MenuItem value="done">Done</MenuItem>
      </Select>
    </FormControl>
  )
}
