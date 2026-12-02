import { RouterProvider } from 'react-router-dom'
import { router } from './routes'
import { ClientsProvider } from './contexts/ClientsContext'
import { DealsProvider } from './contexts/DealsContext'
import { NotificationProvider } from './contexts/NotificationContext'

export function App() {
  return (
    <NotificationProvider>
      <ClientsProvider>
        <DealsProvider>
          <RouterProvider router={router} />
        </DealsProvider>
      </ClientsProvider>
    </NotificationProvider>
  )
}
