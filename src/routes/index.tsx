import { createBrowserRouter, RouterProvider } from 'react-router'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import DefaultLayout from './layouts/Default'
import ProtectedRoute from '@/components/ProtectedRoute'
import Home from './pages/Home'
import Accounts from './pages/Accounts'
import Login from './pages/Login'

const queryClient = new QueryClient()

const router = createBrowserRouter([
  {
    element: <DefaultLayout />,
    children: [
      {
        path: '/',
        element: <Home />
      },
      {
        path: '/login',
        element: <Login />
      },
      {
        element: <ProtectedRoute />,
        children: [
          {
            path: '/accounts',
            element: <Accounts />
          }
        ]
      }
    ]
  }
])

export default function Router() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  )
}
