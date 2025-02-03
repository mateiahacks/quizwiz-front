import { ForgotPasswordFormFields } from '@/types';
import useResetPasswordForm from './useResetPasswordForm';
import { Button, Input, Loader } from '@/components';
import { FormProvider } from 'react-hook-form';

const ResetPasswordForm = () => {
  const { formMethods, mutatioMethods, email, token } = useResetPasswordForm();

  const { handleSubmit } = formMethods;
  const { mutate, isLoading } = mutatioMethods;

  const onSubmit = (data: ForgotPasswordFormFields) => {
    mutate({ ...data, email, token });
  };

  return (
    <FormProvider {...formMethods}>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className='md:w-1/2 flex flex-col gap-8 my-auto mx-auto md:mx-32'
      >
        <div>
          <h1 className='text-4xl font-extrabold m-auto md:m-0 font-raleway'>
            Reset Password
          </h1>
          <p className='block text-gray pt-5  m-auto'>
            Please time something you'll remember
          </p>
        </div>
        <div className='space-y-5'>
          <Input
            label='New password'
            name='password'
            placeholder='must be 3 characters'
            isPassword={true}
            type='password'
          />
          <Input
            label='Confirm password'
            name='password_confirmation'
            placeholder='repeat password'
            isPassword={true}
            type='password'
          />
        </div>
        <Button className='mt-3'>
          {isLoading ? <Loader /> : 'Reset password'}
        </Button>
      </form>
    </FormProvider>
  );
};

export default ResetPasswordForm;
