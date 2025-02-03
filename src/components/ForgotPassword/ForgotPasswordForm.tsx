import { Button, Input, Loader } from '@/components';
import { toastSuccess } from '@/helpers';
import { ForgotPasswordValidation } from '@/schemas';
import { forgotPassword } from '@/services/auth';
import { ForgotPasswordFormFields } from '@/types';
import { zodResolver } from '@hookform/resolvers/zod';
import { AxiosError } from 'axios';
import { FormProvider, useForm } from 'react-hook-form';
import { useMutation } from 'react-query';

function ForgotPasswordForm() {
  const formMethods = useForm<ForgotPasswordFormFields>({
    resolver: zodResolver(ForgotPasswordValidation),
    mode: 'all',
    reValidateMode: 'onChange',
  });

  const { handleSubmit, reset, setError } = formMethods;

  const { mutate: sendResetLink, isLoading } = useMutation({
    mutationFn: (data: ForgotPasswordFormFields) => forgotPassword(data),
    onSuccess: () => {
      reset();
      toastSuccess(
        'Verification link sent',
        'verification link is sent to your email',
      );
    },
    onError: (error: AxiosError<{ errors: Record<string, string> }>) => {
      if (!error.response?.data?.errors) {
        return;
      }
      const errors = error.response?.data.errors;
      Object.entries(errors).forEach(([key, message]) =>
        setError(key, { type: 'manual', message }),
      );
    },
  });

  const onSubmit = (data: ForgotPasswordFormFields) => {
    sendResetLink(data);
  };

  return (
    <FormProvider {...formMethods}>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className='md:w-1/2 flex flex-col gap-8 my-auto mx-auto md:mx-32'
      >
        <div>
          <h1 className='text-4xl font-extrabold m-auto md:m-0 font-raleway'>
            Forgot Password?
          </h1>
          <p className='block text-dark-gray pt-5  m-auto'>
            Don’t worry! It happens. Please enter the email associated with your
            account.
          </p>
        </div>
        <div className='space-y-5'>
          <Input
            label='Email address'
            name='email'
            placeholder='Your email'
            type='email'
          />
        </div>
        <Button className='mt-3'>{isLoading ? <Loader /> : 'Send'}</Button>
      </form>
    </FormProvider>
  );
}

export default ForgotPasswordForm;
