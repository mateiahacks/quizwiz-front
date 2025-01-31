import { Button } from '@/components';
import { Input } from '@/components';
import { RadioButton } from '@/components';
import { FormProvider, SubmitHandler } from 'react-hook-form';
import { Link } from 'react-router-dom';
import useRegisterForm from './useRegisterForm';
import { RegisterFormFields } from '@/types';
import { Loader } from '@/components';

const RegisterForm = () => {
  const { mutationMethods, formMethods, privacyChecked, togglePrivacyChecked } =
    useRegisterForm();

  const {
    handleSubmit,
    setError,
    formState: { errors },
  } = formMethods;
  const { mutate: registerUser, isLoading } = mutationMethods;

  const onSubmit: SubmitHandler<RegisterFormFields> = async (
    data: RegisterFormFields,
  ) => {
    if (!privacyChecked) {
      setError('privacy', { message: 'Please accept the privacy policy' });
      return;
    }
    registerUser(data);
  };

  return (
    <FormProvider {...formMethods}>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className='md:w-1/2 flex flex-col gap-6 my-auto mx-auto md:mx-32'
      >
        <h1 className='text-3xl font-extrabold m-auto md:m-0 font-raleway'>
          Create account
        </h1>
        <p className='block text-gray pt-5 md:hidden m-auto'>
          Already have an account?{' '}
          <Link to={'/login'} className='text-purple font-bold'>
            Log in
          </Link>
        </p>
        <div className='space-y-5'>
          <Input
            name='name'
            label='Username'
            type='text'
            placeholder='Your username'
          />
          <Input
            name='email'
            label='Email'
            type='email'
            placeholder='Example@gmail.com'
          />
          <Input
            name='password'
            label='Create a password'
            type='password'
            isPassword={true}
            placeholder='must be 8 characters'
          />
          <Input
            name='password_confirmation'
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
        <Button className='mt-3' type='submit'>
          {isLoading ? <Loader /> : 'Sign Up'}
        </Button>
        {errors['privacy'] && (
          <p className='text-sm text-danger ml-1 -mt-3'>
            {errors['privacy'].message}
          </p>
        )}
        <p className='hidden text-gray pt-5 md:block'>
          Already have an account?{' '}
          <Link to={'/login'} className='text-purple font-bold'>
            Log in
          </Link>
        </p>
      </form>
    </FormProvider>
  );
};

export default RegisterForm;
