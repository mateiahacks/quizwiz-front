import { Button } from '@/components/Button';
import { Input } from '@/components/Input';
import { RadioButton } from '@/components/RadioButton';
import { useToggle } from '@/hooks';
import { Link } from 'react-router-dom';

const RegisterForm = () => {
  const [privacyChecked, togglePrivacyChecked] = useToggle(false);

  return (
    <form className='md:w-1/2 flex flex-col gap-8 my-auto mx-auto md:mx-32'>
      <h1 className='text-4xl font-extrabold m-auto md:m-0'>Create account</h1>
      <p className='block text-gray pt-5 md:hidden m-auto'>
        Already have an account?{' '}
        <Link to={'/login'} className='text-purple font-bold'>
          Log in
        </Link>
      </p>
      <div className='space-y-5'>
        <Input label='Username' type='text' placeholder='Your username' />
        <Input label='Email' type='email' placeholder='Example@gmail.com' />
        <Input
          label='Create a password'
          type='password'
          isPassword={true}
          placeholder='must be 8 characters'
        />
        <Input
          label='Confirm password'
          type='password'
          isPassword={true}
          placeholder='must be 8 characters'
        />
        <RadioButton
          label='I accept the terms and privacy policy'
          isChecked={privacyChecked}
          toggleChecked={togglePrivacyChecked}
        />
      </div>
      <Button className='mt-3'>Sign Up</Button>
      <p className='hidden text-gray pt-5 md:block'>
        Already have an account?{' '}
        <Link to={'/login'} className='text-purple font-bold'>
          Log in
        </Link>
      </p>
    </form>
  );
};

export default RegisterForm;
