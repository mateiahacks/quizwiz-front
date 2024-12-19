import { Outlet } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

export default function AuthLayout() {
  const { currentPath } = useAuth();

  return (
    <main>
      <h1>{currentPath}</h1>
      <Outlet />
    </main>
  );
}
