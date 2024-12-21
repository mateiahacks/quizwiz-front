import { useToggle } from '@/hooks';
import { RegisterValidation } from '@/schemas';
import { register } from '@/services/auth';
import { RegisterFormFields } from '@/types';
import { zodResolver } from '@hookform/resolvers/zod';
import { AxiosError } from 'axios';
import { useForm } from 'react-hook-form';
import { useMutation } from 'react-query';
import { useNavigate } from 'react-router-dom';

export default function useRegisterForm() {
  const [privacyChecked, togglePrivacyChecked] = useToggle(false);

  const navigate = useNavigate();

  const formMethods = useForm<RegisterFormFields>({
    resolver: zodResolver(RegisterValidation),
    mode: 'all',
    reValidateMode: 'onChange',
  });

  const { setError } = formMethods;

  const mutationMethods = useMutation({
    mutationFn: (data: RegisterFormFields) => register(data),
    onSuccess: (res) => {
      console.log(res);
      navigate('/');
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
    formMethods,
    mutationMethods,
  };
}
