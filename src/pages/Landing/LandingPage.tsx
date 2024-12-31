import { ConfigContext } from '@/contexts';
import { useContext } from 'react';

function LandingPage() {
  const { quiz_count, category_count } = useContext(ConfigContext);

  return (
    <section className='relative overflow-hidden'>
      <div className='relative overflow-hidden p-12 md:p-24 text-medium-gray space-y-10 h-[37.5rem] md:h-auto'>
        <img
          src='/assets/logo-large.svg'
          alt='big logo'
          className='w-[18.75rem] md:w-auto m-auto md:m-0'
        />
        <p className='text-xl md:text-4xl text-center md:text-left'>
          Play with us, Explore with us
        </p>
        <div className='p-28 flex md:hidden absolute left-0 -bottom-[12.5rem] w-[28.125rem] h-[3.125rem] bg-black rounded-full'>
          <p className='m-auto text-4xl text-white font-bold mt-0'>
            Our mission is to entartain & educate
          </p>
          <img
            src='/assets/landing-page-icon.svg'
            alt='landing-page-icon'
            className='absolute -top-24 left-[10%] w-80'
          />
        </div>
      </div>
      <div className='p-12 md:p-24 bg-orange h-56 text-white font-extrabold space-y-2 flex flex-col justify-center'>
        <h2 className='text-6xl'>{quiz_count}</h2>
        <h2 className='text-4xl'>Quiz games</h2>
      </div>
      <div className='p-12 md:p-24 bg-purple h-56 text-white font-extrabold space-y-2 flex flex-col justify-center'>
        <h2 className='text-6xl'>{category_count}</h2>
        <h2 className='text-4xl'>Different genre</h2>
      </div>
      <div className='hidden md:flex absolute bg-black w-[75rem] h-[75rem] rounded-full -bottom-[37.5rem] -right-[18.75rem]'>
        <div className='m-auto mt-56 ml-64'>
          <p className='text-white text-7xl font-bold'>Our mission is</p>
          <p className='text-white text-7xl font-bold'>to entertain</p>
          <p className='text-white text-7xl font-bold'>& educate.</p>
        </div>
        <img
          src='/assets/landing-page-icon.svg'
          alt='landing-page-icon'
          className='z-10 absolute -top-52 left-[20%]'
        />
      </div>
    </section>
  );
}

export default LandingPage;
