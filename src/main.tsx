import { createRoot } from 'react-dom/client';
import router from './router.tsx';
import { RouterProvider } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from 'react-query';
import { ToastContainer } from 'react-toastify';
import './index.css';

const queryClient = new QueryClient();

createRoot(document.getElementById('root')!).render(
  <QueryClientProvider client={queryClient}>
    <RouterProvider router={router} />
    <ToastContainer
      closeButton={false}
      toastClassName={'bg-[#242C32] text-white'}
    />
  </QueryClientProvider>,
);
