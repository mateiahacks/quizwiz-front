import { createBrowserRouter } from 'react-router-dom';
import { AuthLayout, DefaultLayout } from './components';
import { RegisterPage, LoginPage } from './pages';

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
        element: <RegisterPage />,
      },
      {
        path: '/login',
        element: <LoginPage />,
      },
    ],
  },
]);

export default router;
