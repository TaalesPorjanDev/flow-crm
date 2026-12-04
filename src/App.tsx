import { RouterProvider } from 'react-router-dom';
import { router } from './routes';

import { NotificationProvider } from './contexts/NotificationContext';

export function App() {
  return (
    <NotificationProvider>
      <RouterProvider router={router} />
    </NotificationProvider>
  );
}
