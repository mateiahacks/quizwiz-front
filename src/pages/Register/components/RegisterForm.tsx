import { Button } from '@/components/Button';
import { Input } from '@/components/Input';

const RegisterForm = () => {
  return (
    <form className='w-1/2 flex flex-col gap-8 my-auto mx-32'>
      <h1 className='text-4xl font-extrabold'>Create account</h1>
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
        <Button>Sign Up</Button>
      </div>
    </form>
  );
};

export default RegisterForm;
