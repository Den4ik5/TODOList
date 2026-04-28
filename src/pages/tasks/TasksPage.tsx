import { Add } from '@mui/icons-material'
import { Alert, Box, Button, LinearProgress, Stack, Typography } from '@mui/material'
import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useGetTagsQuery } from '../../api/tagsApi'
import { useGetTasksQuery } from '../../api/tasksApi'
import { ErrorState } from '../../components/ErrorState'
import { LoadingState } from '../../components/LoadingState'
import { TaskFilters } from '../../features/task-filters/TaskFilters'
import { TaskFormModal } from '../../features/task-form/TaskFormModal'
import { TaskList } from '../../features/task-list/TaskList'
import type { SortField, SortOrder, TaskFilters as TaskFiltersType } from '../../types'

const getFiltersFromSearchParams = (params: URLSearchParams): TaskFiltersType => ({
  status: (params.get('status') as TaskFiltersType['status']) ?? 'all',
  priority: (params.get('priority') as TaskFiltersType['priority']) ?? 'all',
  tag: params.get('tag') ?? '',
  search: params.get('search') ?? '',
  sortBy: (params.get('sortBy') as SortField) ?? 'createdAt',
  sortOrder: (params.get('sortOrder') as SortOrder) ?? 'desc',
  page: Number(params.get('page') ?? 1),
  limit: Number(params.get('limit') ?? 5),
})

export const TasksPage = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [isCreateOpen, setCreateOpen] = useState(false)
  const filters = useMemo(() => getFiltersFromSearchParams(searchParams), [searchParams])

  const { data: tasksData, isLoading, isFetching, isError } = useGetTasksQuery(filters)
  const { data: tags = [] } = useGetTagsQuery()

  const patchFilters = (patch: Partial<TaskFiltersType>) => {
    const next = { ...filters, ...patch }
    const params = new URLSearchParams()

    Object.entries(next).forEach(([key, value]) => {
      if (value === '' || value === 'all') {
        return
      }
      params.set(key, String(value))
    })

    setSearchParams(params)
  }

  return (
    <Stack spacing={2}>
      <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h4">Tasks</Typography>
        <Button startIcon={<Add />} variant="contained" onClick={() => setCreateOpen(true)}>
          New task
        </Button>
      </Stack>

      <TaskFilters filters={filters} tags={tags} onChange={patchFilters} />
      {filters.tag && (
        <Alert severity="info" onClose={() => patchFilters({ tag: '', page: 1 })}>
          Tag filter: {filters.tag}
        </Alert>
      )}
      {isFetching && (
        <Box sx={{ width: '100%' }}>
          <LinearProgress />
        </Box>
      )}

      {isLoading && <LoadingState />}
      {isError && <ErrorState message="Failed to load tasks" />}
      {!isLoading && !isError && tasksData && (
        <TaskList
          tasks={tasksData.items}
          page={filters.page}
          total={tasksData.total}
          limit={filters.limit}
          onPageChange={(page) => patchFilters({ page })}
          onTagClick={(tag) => patchFilters({ tag, page: 1 })}
        />
      )}

      <TaskFormModal open={isCreateOpen} onClose={() => setCreateOpen(false)} />
    </Stack>
  )
}
