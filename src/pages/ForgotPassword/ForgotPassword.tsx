import { DefaultLayout, MobileFormLayout } from '@/components';
import { ForgotPasswordForm } from './components';
import { useNavigate } from 'react-router-dom';

function ForgotPassword() {
  const navigate = useNavigate();

  return (
    <div className='w-full flex flex-col h-full'>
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
        <ForgotPasswordForm />
      </MobileFormLayout>
    </div>
  );
}

export default ForgotPassword;
