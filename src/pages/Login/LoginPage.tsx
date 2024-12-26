import { DefaultLayout } from '@/components';
import { LoginForm } from './components';
import { useNavigate } from 'react-router-dom';

function LoginPage() {
  const navigate = useNavigate();

  return (
    <div className='w-full flex flex-col h-full'>
      <div className='block md:hidden blur-sm' onClick={() => navigate('/')}>
        <div className='absolute w-full h-full bg-black opacity-15 z-0'></div>
        <DefaultLayout>
          <img src='/assets/logo-big.png' alt='logo-big' className='m-auto' />
        </DefaultLayout>
      </div>
      <div className='absolute md:relative md:flex md:flex-col md:bg-inherit md:h-full bottom-0 p-10 w-full h-[85%] z-10 rounded-t-3xl bg-white'>
        <img
          src='/assets/drag-line.svg'
          alt='drag-line'
          className='mx-auto -mt-5 mb-10'
        />
        <LoginForm />
      </div>
    </div>
  );
}

export default LoginPage;
