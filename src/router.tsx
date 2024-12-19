import { createBrowserRouter } from 'react-router-dom';
import { AuthLayout, DefaultLayout } from './components/Layout';

const router = createBrowserRouter([
  {
    path: '/',
    element: <DefaultLayout />,
  },
  {
    path: '/',
    element: <AuthLayout />,
    children: [
      {
        path: '/register',
        element: <div>helloo</div>,
      },
      {
        path: '/login',
        element: <div>helloo</div>,
      },
    ],
  },
]);

export default router;
