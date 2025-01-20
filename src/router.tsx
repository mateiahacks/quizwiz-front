import { createBrowserRouter } from 'react-router-dom';
import { AuthLayout, DefaultLayout } from './components';
import {
  RegisterPage,
  LoginPage,
  VeriftPage,
  LandingPage,
  ForgotPassword,
  ResetPassword,
  QuizInnerPage,
  QuizFillUpPage,
} from './pages';
import App from './App';
import { Page500 } from './pages';
import { QuizPage } from './pages';
import Page404 from './pages/Error/Page404';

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
            path: '/quizzes',
            element: <QuizPage />,
          },
          {
            path: '/quiz/:id',
            element: <QuizInnerPage />,
          },
          {
            path: '/500',
            element: <Page500 />,
          },
          {
            path: '/404',
            element: <Page404 />,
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
          {
            path: '/forgot-password',
            element: <ForgotPassword />,
          },
          {
            path: '/reset-password',
            element: <ResetPassword />,
          },
        ],
      },
      {
        path: '/quiz-fill-up/:id',
        element: <QuizFillUpPage />,
      },
      {
        path: '/verify',
        element: <VeriftPage />,
      },
    ],
  },
]);

export default router;
