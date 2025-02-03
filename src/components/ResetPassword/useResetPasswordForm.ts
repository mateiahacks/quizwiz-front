import { toastSuccess } from '@/helpers';
import { ResetPasswordValidation } from '@/schemas';
import { resetPassword } from '@/services/auth';
import { ResetPasswordDto, ResetPasswordFormFields } from '@/types';
import { zodResolver } from '@hookform/resolvers/zod';
import { AxiosError } from 'axios';
import { useForm } from 'react-hook-form';
import { useMutation } from 'react-query';
import { useNavigate, useSearchParams } from 'react-router-dom';

export default function useResetPasswordForm() {
  const navigate = useNavigate();
  const [params] = useSearchParams();

  const formMethods = useForm<ResetPasswordFormFields>({
    resolver: zodResolver(ResetPasswordValidation),
    mode: 'all',
    reValidateMode: 'onChange',
  });

  const { setError } = formMethods;

  const mutatioMethods = useMutation({
    mutationFn: (data: ResetPasswordDto) => resetPassword(data),
    onSuccess: () => {
      toastSuccess('Success!', 'Password changed successfully');
      navigate('/login');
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
    mutatioMethods,
    formMethods,
    email: params.get('email'),
    token: params.get('token'),
  };
}
