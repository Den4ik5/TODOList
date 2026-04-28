import { Button, Stack, Typography } from '@mui/material'
import { Link } from 'react-router-dom'

export const NotFoundPage = () => {
  return (
    <Stack spacing={2} sx={{ alignItems: 'flex-start' }}>
      <Typography variant="h4">Page not found</Typography>
      <Button component={Link} to="/" variant="contained">
        Go to tasks
      </Button>
    </Stack>
  )
}
