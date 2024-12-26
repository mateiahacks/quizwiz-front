import { Outlet } from 'react-router-dom';
import { useAuth } from '@/hooks';
import { AUTH_PAGE_COVERS } from '@/helpers';
import { ArrowIcon } from '../Icons';

export default function AuthLayout() {
  const { currentPath, navigateBack } = useAuth();

  return (
    <main className='w-full h-screen flex'>
      <div className='relative hidden w-[45%] md:block'>
        <img
          src='/assets/logo.png'
          alt='quizwiz-logo'
          className='absolute top-10 left-10 w-20'
        />
        <img
          src={AUTH_PAGE_COVERS[currentPath]}
          alt='register cover image'
          className='w-full h-full object-cover object-center'
        />
      </div>
      <section className='relative w-full md:w-[55%] h-full'>
        <div
          onClick={navigateBack}
          className='z-50 absolute top-8 left-16 items-center gap-4 text-[#667085] text-md cursor-pointer hidden md:flex'
        >
          <ArrowIcon className='-mr-1' />
          <p>Back</p>
        </div>
        <Outlet />
      </section>
    </main>
  );
}
