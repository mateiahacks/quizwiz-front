import { Outlet } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { AUTH_PAGE_COVERS } from '../../helpers';

export default function AuthLayout() {
  const { currentPath } = useAuth();

  return (
    <main className='w-full h-screen flex'>
      <div className='w-[45%]'>
        <img
          src={AUTH_PAGE_COVERS[currentPath]}
          alt='register cover image'
          className='w-full h-full object-cover object-center'
        />
      </div>
      <section className='w-[55%] h-full'>
        <Outlet />
      </section>
    </main>
  );
}
