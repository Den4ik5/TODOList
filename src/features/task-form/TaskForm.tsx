import { zodResolver } from '@hookform/resolvers/zod'
import {
  Alert,
  Autocomplete,
  Box,
  Button,
  FormControl,
  FormControlLabel,
  FormLabel,
  MenuItem,
  Radio,
  RadioGroup,
  Stack,
  TextField,
} from '@mui/material'
import dayjs from 'dayjs'
import { Controller, useForm } from 'react-hook-form'
import { z } from 'zod'
import { useCreateTagMutation } from '../../api/tagsApi'
import { useCreateTaskMutation, useUpdateTaskMutation } from '../../api/tasksApi'
import type { Tag, Task } from '../../types'

const taskSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters'),
  description: z.string().max(500, 'Description must be at most 500 characters').optional(),
  status: z.enum(['todo', 'inProgress', 'done']),
  priority: z.enum(['low', 'medium', 'high']),
  deadline: z.string().min(1, 'Deadline is required'),
  tags: z.array(z.string()).min(1, 'Select at least one tag'),
})

type TaskFormValues = z.infer<typeof taskSchema>

interface TaskFormProps {
  task?: Task
  tags: Tag[]
  onSuccess: () => void
}

export const TaskForm = ({ task, tags, onSuccess }: TaskFormProps) => {
  const [createTask, createTaskState] = useCreateTaskMutation()
  const [updateTask, updateTaskState] = useUpdateTaskMutation()
  const [createTag] = useCreateTagMutation()

  const {
    control,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TaskFormValues>({
    resolver: zodResolver(taskSchema),
    defaultValues: task
      ? {
          title: task.title,
          description: task.description ?? '',
          status: task.status,
          priority: task.priority,
          deadline: task.deadline,
          tags: task.tags,
        }
      : {
          title: '',
          description: '',
          status: 'todo',
          priority: 'medium',
          deadline: dayjs().format('YYYY-MM-DD'),
          tags: [],
        },
  })

  const saveTask = async (values: TaskFormValues) => {
    const existingTagNames = new Set(tags.map((tag) => tag.name))
    const customTags = values.tags.filter((name) => !existingTagNames.has(name))

    for (const name of customTags) {
      await createTag({ name }).unwrap()
    }

    const nowIso = dayjs().toISOString()
    if (task) {
      await updateTask({
        ...task,
        ...values,
        updatedAt: nowIso,
      }).unwrap()
    } else {
      await createTask({
        ...values,
        createdAt: nowIso,
        updatedAt: nowIso,
      }).unwrap()
    }

    onSuccess()
  }

  const isSaving = createTaskState.isLoading || updateTaskState.isLoading
  const error = createTaskState.error ?? updateTaskState.error

  return (
    <Box component="form" onSubmit={handleSubmit(saveTask)} noValidate>
      <Stack spacing={2} sx={{ mt: 1 }}>
        {error && <Alert severity="error">Failed to save task</Alert>}
        <TextField
          label="Title"
          error={Boolean(errors.title)}
          helperText={errors.title?.message}
          {...register('title')}
          required
          fullWidth
        />
        <TextField
          label="Description"
          multiline
          minRows={3}
          error={Boolean(errors.description)}
          helperText={errors.description?.message}
          {...register('description')}
          fullWidth
        />
        <Controller
          control={control}
          name="status"
          render={({ field }) => (
            <TextField
              select
              label="Status"
              value={field.value}
              onChange={field.onChange}
              error={Boolean(errors.status)}
              helperText={errors.status?.message}
              required
            >
              <MenuItem value="todo">To do</MenuItem>
              <MenuItem value="inProgress">In progress</MenuItem>
              <MenuItem value="done">Done</MenuItem>
            </TextField>
          )}
        />
        <Controller
          control={control}
          name="priority"
          render={({ field }) => (
            <FormControl error={Boolean(errors.priority)}>
              <FormLabel>Priority</FormLabel>
              <RadioGroup row {...field}>
                <FormControlLabel value="low" control={<Radio />} label="Low" />
                <FormControlLabel value="medium" control={<Radio />} label="Medium" />
                <FormControlLabel value="high" control={<Radio />} label="High" />
              </RadioGroup>
            </FormControl>
          )}
        />
        <TextField
          label="Deadline"
          type="date"
          slotProps={{ inputLabel: { shrink: true } }}
          error={Boolean(errors.deadline)}
          helperText={errors.deadline?.message}
          {...register('deadline')}
          required
        />
        <Controller
          control={control}
          name="tags"
          render={({ field }) => (
            <Autocomplete
              multiple
              freeSolo
              options={tags.map((tag) => tag.name)}
              value={field.value}
              onChange={(_event, values) => field.onChange(values)}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Tags"
                  error={Boolean(errors.tags)}
                  helperText={errors.tags?.message}
                />
              )}
            />
          )}
        />
        <Stack direction="row" sx={{ justifyContent: 'flex-end' }}>
          <Button type="submit" variant="contained" disabled={isSaving}>
            {task ? 'Save changes' : 'Create task'}
          </Button>
        </Stack>
      </Stack>
    </Box>
  )
}
