import { BackIcon, NotFoundErrorIcon } from '@/components';
import { Link } from 'react-router-dom';

function Page404() {
  return (
    <div className='w-full flex flex-col items-center justify-center gap-10 p-14 text-center mt-20'>
      <h1 className='text-4xl md:text-5xl font-extrabold'>Oops!</h1>
      <p className='text-md font-bold'>Error 404</p>
      <NotFoundErrorIcon />
      <Link to={'/'} className='flex gap-4 cursor-pointer'>
        <BackIcon />
        <p className='text-purple'>Go Home</p>
      </Link>
    </div>
  );
}

export default Page404;
