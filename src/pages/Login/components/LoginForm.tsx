import { Button, Input, Loader, RadioButton } from '@/components';
import { Link } from 'react-router-dom';
import useLoginForm from './useLoginForm';
import { FormProvider } from 'react-hook-form';
import { LoginFormFields } from '@/types';

const LoginForm = () => {
  const { mutationMethods, formMethods, remember, toggleRemember } =
    useLoginForm();

  const { handleSubmit } = formMethods;
  const { mutate: login, isLoading } = mutationMethods;

  const onSubmit = (data: LoginFormFields) => {
    console.log(data);
    login({ ...data, remember });
  };

  return (
    <FormProvider {...formMethods}>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className='md:w-1/2 flex flex-col gap-8 my-auto mx-auto md:mx-32'
      >
        <h1 className='text-4xl font-extrabold m-auto md:m-0'>
          Hi, Welcome! 👋
        </h1>
        <p className='block text-gray pt-5 md:hidden m-auto'>
          Don't have an account?{' '}
          <Link to={'/register'} className='text-purple font-bold'>
            Sign up
          </Link>
        </p>
        <div className='space-y-5'>
          <Input
            label='Email address'
            name='email'
            placeholder='Your email'
            type='email'
          />
          <Input
            label='Password'
            name='password'
            isPassword={true}
            placeholder='Your password'
            type='password'
          />
          <div className='w-full flex items-center justify-between'>
            <RadioButton
              isChecked={remember}
              toggleChecked={toggleRemember}
              label='Remember for 30 days'
            />
            <Link
              to='/forgot-password'
              className='hover:underline text-xs md:text-sm text-gray'
            >
              Forgot password?
            </Link>
          </div>
        </div>
        <Button className='mt-3' type='submit'>
          {isLoading ? <Loader /> : 'Log in'}
        </Button>
        <p className='hidden text-gray pt-5 md:block'>
          Don't have an account?{' '}
          <Link to={'/register'} className='text-purple font-bold'>
            Sign up
          </Link>
        </p>
      </form>
    </FormProvider>
  );
};

export default LoginForm;
