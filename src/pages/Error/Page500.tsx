import { BackIcon, ServerErrorIcon } from '@/components/Icons';
import { Link } from 'react-router-dom';

function Page500() {
  return (
    <div className='w-full flex flex-col items-center justify-center gap-10 p-14 text-center'>
      <h1 className='text-4xl md:text-5xl font-extrabold'>
        Internal server error!
      </h1>
      <p className='text-md font-bold'>Error 500</p>
      <ServerErrorIcon />
      <Link to={'/'} className='flex gap-4 cursor-pointer'>
        <BackIcon />
        <p className='text-purple'>Go Home</p>
      </Link>
    </div>
  );
}

export default Page500;
