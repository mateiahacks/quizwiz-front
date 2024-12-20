import { AUTH_ERROR_MESSAGES } from '@/helpers';
import * as z from 'zod';

export const RegisterValidation = z
  .object({
    name: z
      .string()
      .min(3, { message: AUTH_ERROR_MESSAGES.MIN_SYMBOLS('Name') }),
    email: z.string().email({ message: AUTH_ERROR_MESSAGES.EMAIL }),
    password: z
      .string()
      .min(3, { message: AUTH_ERROR_MESSAGES.MIN_SYMBOLS('Password') }),
    password_confirm: z
      .string()
      .min(3, { message: AUTH_ERROR_MESSAGES.MIN_SYMBOLS('Password') }),
  })
  .refine(({ password, password_confirm }) => password === password_confirm, {
    message: AUTH_ERROR_MESSAGES.PASSWORD_CONFIRM,
    path: ['password_confirm'],
  });
