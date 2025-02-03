import { DefaultLayout, MobileFormLayout } from '@/components';
import { RegisterForm } from '@/components';
import { useNavigate } from 'react-router-dom';

const RegisterPage = () => {
  const navigate = useNavigate();

  return (
    <div className='relative w-full flex flex-col h-full'>
      <div className='block md:hidden blur-sm' onClick={() => navigate('/')}>
        <div className='absolute w-full h-full bg-black opacity-15 z-0'></div>
        <DefaultLayout>
          <img
            src='/assets/logo-big.png'
            alt='logo-big'
            className='m-auto mt-14'
          />
        </DefaultLayout>
      </div>
      <MobileFormLayout>
        <RegisterForm />
      </MobileFormLayout>
    </div>
  );
};

export default RegisterPage;
