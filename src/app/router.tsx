import { createBrowserRouter } from 'react-router-dom'
import { Layout } from '../components/Layout'
import { NotFoundPage } from '../pages/not-found/NotFoundPage'
import { TaskDetailsPage } from '../pages/task-details/TaskDetailsPage'
import { TasksPage } from '../pages/tasks/TasksPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <TasksPage /> },
      { path: 'task/:id', element: <TaskDetailsPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
