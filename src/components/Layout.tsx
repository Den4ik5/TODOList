import { AppBar, Box, Container, Toolbar, Typography } from '@mui/material'
import { Outlet } from 'react-router-dom'

export const Layout = () => {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div">
            Task Manager
          </Typography>
        </Toolbar>
      </AppBar>
      <Container sx={{ py: 3, maxHeight: 'calc(100vh - 64px)', height: 'calc(100vh - 64px)', overflowY: 'auto'}}>
        <Outlet />
      </Container>
    </Box>
  )
}
