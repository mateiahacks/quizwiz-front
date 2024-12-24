import { useToggle } from '@/hooks';
import { LoginValidation } from '@/schemas';
import { LoginFormFields } from '@/types';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

export default function useLoginForm() {
  const [remember, toggleRemember] = useToggle(false);

  const formMethods = useForm<LoginFormFields>({
    resolver: zodResolver(LoginValidation),
    mode: 'all',
    reValidateMode: 'onChange',
  });

  return {
    remember,
    toggleRemember,
    formMethods,
  };
}
