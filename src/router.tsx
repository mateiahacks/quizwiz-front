import { createBrowserRouter } from 'react-router-dom';
import { AuthLayout, DefaultLayout } from './components';
import { RegisterPage, LoginPage, VeriftPage } from './pages';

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
  {
    path: '/verify',
    element: <VeriftPage />,
  },
]);

export default router;
