import { DefaultLayout } from '@/components';
import { RegisterForm } from './components';
import { useNavigate } from 'react-router-dom';

const RegisterPage = () => {
  const navigate = useNavigate();

  return (
    <div className='relative w-full flex flex-col h-full'>
      <div
        className='block md:hidden bg-slate-400 blur-sm'
        onClick={() => navigate('/')}
      >
        <div className='absolute w-full h-full bg-black opacity-5 z-0'></div>
        <DefaultLayout />
      </div>
      <div className='absolute md:relative md:flex md:flex-col md:bg-inherit md:h-full bottom-0 p-10 w-full h-[85%] z-10 rounded-t-3xl bg-white'>
        <RegisterForm />
      </div>
    </div>
  );
};

export default RegisterPage;
