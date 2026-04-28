import { baseApi } from './baseApi'
import type { Task, TaskFilters } from '../types'

interface TasksResponse {
  items: Task[]
  total: number
}

const mapFiltersToQuery = (filters: TaskFilters) => {
  const params = new URLSearchParams()
  params.set('_page', String(filters.page))
  params.set('_limit', String(filters.limit))
  params.set('_sort', filters.sortBy)
  params.set('_order', filters.sortOrder)

  if (filters.status !== 'all') {
    params.set('status', filters.status)
  }

  if (filters.priority !== 'all') {
    params.set('priority', filters.priority)
  }

  if (filters.search.trim()) {
    params.set('q', filters.search.trim())
  }

  if (filters.tag) {
    params.set('tags_like', filters.tag)
  }

  return params
}

export const tasksApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getTasks: builder.query<TasksResponse, TaskFilters>({
      async queryFn(filters, _api, _extraOptions, fetchWithBQ) {
        const params = mapFiltersToQuery(filters)
        const response = await fetchWithBQ(`/tasks?${params.toString()}`)

        if (response.error) {
          return { error: response.error }
        }

        const meta = response.meta as { response?: Response } | undefined
        const totalHeader = meta?.response?.headers.get('X-Total-Count')
        const total = totalHeader ? Number(totalHeader) : 0
        const items = Array.isArray(response.data) ? (response.data as Task[]) : []

        return {
          data: {
            items,
            total,
          },
        }
      },
      providesTags: (result) => {
        const safeItems = Array.isArray(result?.items) ? result.items : []

        return [
          ...safeItems.map((task) => ({ type: 'Task' as const, id: task.id })),
          { type: 'Task' as const, id: 'LIST' },
        ]
      },
    }),
    getTaskById: builder.query<Task, string>({
      query: (id) => `/tasks/${id}`,
      providesTags: (_result, _error, id) => [{ type: 'Task', id }],
    }),
    createTask: builder.mutation<Task, Omit<Task, 'id'>>({
      query: (body) => ({
        url: '/tasks',
        method: 'POST',
        body,
      }),
      invalidatesTags: [{ type: 'Task', id: 'LIST' }],
    }),
    updateTask: builder.mutation<Task, Task>({
      query: ({ id, ...body }) => ({
        url: `/tasks/${id}`,
        method: 'PUT',
        body,
      }),
      invalidatesTags: (_result, _error, arg) => [
        { type: 'Task', id: arg.id },
        { type: 'Task', id: 'LIST' },
      ],
    }),
    updateTaskStatus: builder.mutation<Task, { id: string; status: Task['status']; updatedAt: string }>({
      query: ({ id, ...body }) => ({
        url: `/tasks/${id}`,
        method: 'PATCH',
        body,
      }),
      invalidatesTags: (_result, _error, arg) => [
        { type: 'Task', id: arg.id },
        { type: 'Task', id: 'LIST' },
      ],
    }),
    deleteTask: builder.mutation<void, string>({
      query: (id) => ({
        url: `/tasks/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: [{ type: 'Task', id: 'LIST' }],
    }),
  }),
})

export const {
  useGetTasksQuery,
  useGetTaskByIdQuery,
  useCreateTaskMutation,
  useUpdateTaskMutation,
  useUpdateTaskStatusMutation,
  useDeleteTaskMutation,
} = tasksApi
