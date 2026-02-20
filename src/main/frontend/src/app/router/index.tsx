import App from '@app/App'
import { ROUTES } from '@shared/routes'
import { createBrowserRouter, redirect } from 'react-router'
import { authLoader } from './authLoader'

const router = createBrowserRouter([
  {
    path: ROUTES.LOGIN,
    lazy: () => import("@pages/login")
  },
  {
    element: <App />,
    loader: authLoader,
    children: [
      {
        path: ROUTES.ROOT,
        loader: () => redirect(ROUTES.PERSONS)
      },
      {
        path: ROUTES.PERSONS,
        lazy: () => import("@pages/persons")
      },
      // {
      //   path: ROUTES.CLAIM_TYPES,
      //   lazy: () => import("@pages/claimTypes")
      // },
      {
        path: ROUTES.USERS,
        lazy: () => import("@pages/users")
      },
    ]
  }
], { basename: import.meta.env.BASE_URL })

export { router }

