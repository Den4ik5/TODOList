import { Alert } from '@mui/material'

export const ErrorState = ({ message = 'Something went wrong' }: { message?: string }) => {
  return <Alert severity="error">{message}</Alert>
}
