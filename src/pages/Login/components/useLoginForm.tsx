import { AuthContext } from '@/contexts';
import { useToggle } from '@/hooks';
import { LoginValidation } from '@/schemas';
import { login } from '@/services/auth';
import { LoginFormFields } from '@/types';
import { zodResolver } from '@hookform/resolvers/zod';
import { AxiosError } from 'axios';
import { useContext } from 'react';
import { useForm } from 'react-hook-form';
import { useMutation } from 'react-query';
import { useNavigate } from 'react-router-dom';

export default function useLoginForm() {
  const [remember, toggleRemember] = useToggle(false);
  const navigate = useNavigate();
  const { storeUser } = useContext(AuthContext);

  const formMethods = useForm<LoginFormFields>({
    resolver: zodResolver(LoginValidation),
    mode: 'all',
    reValidateMode: 'onChange',
  });

  const { setError } = formMethods;

  const mutationMethods = useMutation({
    mutationFn: (data: LoginFormFields) => login(data),
    onSuccess: (res) => {
      console.log(res);
      storeUser(res.data);
      navigate('/');
    },
    onError: (error: AxiosError) => {
      if (error.status === 401) {
        setError('password', {
          type: 'manual',
          message: 'Invalid credentials',
        });
      }
    },
  });

  return {
    remember,
    toggleRemember,
    formMethods,
    mutationMethods,
  };
}
