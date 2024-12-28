import { Button, Input } from '@/components';
import { ChangePasswordValidation } from '@/schemas';
import { ChangePasswordFields } from '@/types';
import { zodResolver } from '@hookform/resolvers/zod';
import { FormProvider, useForm } from 'react-hook-form';

function ForgotPasswordForm() {
  const formMethods = useForm<ChangePasswordFields>({
    resolver: zodResolver(ChangePasswordValidation),
    mode: 'all',
    reValidateMode: 'onChange',
  });

  const { handleSubmit } = formMethods;

  const onSubmit = (data: ChangePasswordFields) => {
    console.log(data);
  };

  return (
    <FormProvider {...formMethods}>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className='md:w-1/2 flex flex-col gap-8 my-auto mx-auto md:mx-32'
      >
        <div>
          <h1 className='text-4xl font-extrabold m-auto md:m-0'>
            Forgot Password?
          </h1>
          <p className='block text-gray pt-5  m-auto'>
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
        <Button className='mt-3'>Send</Button>
      </form>
    </FormProvider>
  );
}

export default ForgotPasswordForm;
