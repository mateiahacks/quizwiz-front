import { LoginValidation, RegisterValidation } from '@/schemas';

export type RegisterFormFields = z.infer<typeof RegisterValidation>;
export type LoginFormFields = z.infer<typeof LoginValidation>;
