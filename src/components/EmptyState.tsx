import { Alert } from '@mui/material'

export const EmptyState = ({ message = 'No tasks found' }: { message?: string }) => {
  return <Alert severity="info">{message}</Alert>
}
