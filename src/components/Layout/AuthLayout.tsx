import { Link, Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '@/hooks';
import { AUTH_PAGE_COVERS } from '@/helpers';
import { BackLink } from '../Button';

export default function AuthLayout() {
  const { currentPath, user } = useAuth();

  if (user) {
    return <Navigate to={'/'} />;
  }

  return (
    <main className='w-full h-screen flex'>
      <div className='relative hidden w-[45%] md:block'>
        <Link to={'/'} className='absolute top-10 left-10 w-20'>
          <img src='/assets/logo.png' alt='quizwiz-logo' />
        </Link>
        <img
          src={AUTH_PAGE_COVERS[currentPath]}
          alt='register cover image'
          className='w-full h-full object-cover object-center'
        />
      </div>
      <section className='relative w-full md:w-[55%] h-full'>
        <BackLink />
        <Outlet />
      </section>
    </main>
  );
}
