import { createBrowserRouter } from 'react-router-dom';
import { AuthLayout, DefaultLayout } from './components/Layout';
import { RegisterPage } from './pages/Register';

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
        element: <div>hellssoo</div>,
      },
    ],
  },
]);

export default router;
