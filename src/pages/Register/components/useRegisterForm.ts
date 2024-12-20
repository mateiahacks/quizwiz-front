import { useToggle } from '@/hooks';
import { RegisterValidation } from '@/schemas';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';

type FormFields = z.infer<typeof RegisterValidation>;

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
