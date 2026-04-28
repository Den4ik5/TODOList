import dayjs from 'dayjs'
import type { TaskStatus } from '../types'

export const isOverdue = (deadline: string, status: TaskStatus) => {
  if (status === 'done') {
    return false
  }

  return dayjs(deadline).isBefore(dayjs(), 'day')
}

export const formatDate = (value: string) => dayjs(value).format('DD.MM.YYYY')
