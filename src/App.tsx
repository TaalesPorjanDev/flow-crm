import { RouterProvider } from 'react-router-dom'
import { router } from './routes'
import { ClientsProvider } from './contexts/ClientsContext'
import { NotificationProvider } from './contexts/NotificationContext'

export function App() {
  return (
    <NotificationProvider>
      <ClientsProvider>
        <RouterProvider router={router} />
      </ClientsProvider>
    </NotificationProvider>
  )
}
