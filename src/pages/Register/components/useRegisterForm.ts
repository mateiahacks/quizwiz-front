import { useToggle } from '@/hooks';
import { RegisterValidation } from '@/schemas';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

export default function useRegisterForm() {
  const [privacyChecked, togglePrivacyChecked] = useToggle(false);
  const methods = useForm<FormFields>({
    resolver: zodResolver(RegisterValidation),
    mode: 'all',
    reValidateMode: 'onChange',
  });

  return {
    privacyChecked,
    togglePrivacyChecked,
    methods,
  };
}
