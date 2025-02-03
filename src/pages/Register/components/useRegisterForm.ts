import { useToggle } from '@/hooks';
import { RegisterValidation } from '@/schemas';
import { register } from '@/services/auth';
import { RegisterFormFields } from '@/types';
import { zodResolver } from '@hookform/resolvers/zod';
import { AxiosError } from 'axios';
import { useForm } from 'react-hook-form';
import { useMutation } from 'react-query';
import { toastSuccess } from '@/helpers';
import { useContext } from 'react';
import { AuthContext } from '@/contexts';

export default function useRegisterForm() {
  const [privacyChecked, togglePrivacyChecked] = useToggle(false);
  const { storeUser } = useContext(AuthContext);

  const formMethods = useForm<RegisterFormFields>({
    resolver: zodResolver(RegisterValidation),
    mode: 'all',
    reValidateMode: 'onChange',
  });

  const {
    setError,
    reset,
    handleSubmit,
    formState: { errors },
  } = formMethods;

  const mutationMethods = useMutation({
    mutationFn: (data: RegisterFormFields) => register(data),
    onSuccess: (res) => {
      reset();
      toastSuccess(
        'Sent Successfully!',
        'verification link is sent to your email',
      );
      storeUser(res.data);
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

  return {
    privacyChecked,
    togglePrivacyChecked,
    registerUser: mutationMethods.mutate,
    isLoading: mutationMethods.isLoading,
    formMethods,
    handleSubmit,
    privacyError: errors['privacy'],
    setError,
  };
}
