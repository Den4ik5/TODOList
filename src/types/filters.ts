import type { TaskPriority, TaskStatus } from './task'

export type SortField = 'createdAt' | 'deadline'
export type SortOrder = 'asc' | 'desc'

export interface TaskFilters {
  status: TaskStatus | 'all'
  priority: TaskPriority | 'all'
  tag: string
  search: string
  sortBy: SortField
  sortOrder: SortOrder
  page: number
  limit: number
}
