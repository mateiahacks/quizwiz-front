import { createBrowserRouter } from 'react-router-dom';
import { AuthLayout, DefaultLayout } from './components';
import { RegisterPage, LoginPage, VeriftPage, LandingPage } from './pages';
import App from './App';
import Page500 from './pages/Error/Page500';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        path: '/',
        element: <DefaultLayout />,
        children: [
          {
            path: '/',
            element: <LandingPage />,
          },
          {
            path: '/500',
            element: <Page500 />,
          },
        ],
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
    ],
  },
]);

export default router;
