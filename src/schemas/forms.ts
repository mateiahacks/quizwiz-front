import { AUTH_ERROR_MESSAGES } from '@/helpers';
import * as z from 'zod';

export const RegisterValidation = z
  .object({
    name: z
      .string()
      .min(3, { message: `Name must be at least 3 characters long` }),
    email: z.string().email({ message: AUTH_ERROR_MESSAGES.EMAIL }),
    password: z
      .string()
      .min(8, { message: AUTH_ERROR_MESSAGES.MIN_SYMBOLS('Password') }),
    password_confirmation: z
      .string()
      .min(8, { message: AUTH_ERROR_MESSAGES.MIN_SYMBOLS('Password') }),
  })
  .refine(
    ({ password, password_confirmation }) => password === password_confirmation,
    {
      message: AUTH_ERROR_MESSAGES.PASSWORD_CONFIRM,
      path: ['password_confirmation'],
    },
  );

export const LoginValidation = z.object({
  email: z.string().email({ message: AUTH_ERROR_MESSAGES.EMAIL }),
  password: z
    .string()
    .min(8, { message: AUTH_ERROR_MESSAGES.MIN_SYMBOLS('Password') }),
});

export const ForgotPasswordValidation = z.object({
  email: z.string().email({ message: AUTH_ERROR_MESSAGES.EMAIL }),
});

export const ResetPasswordValidation = z
  .object({
    password: z
      .string()
      .min(8, { message: AUTH_ERROR_MESSAGES.MIN_SYMBOLS('Password') }),
    password_confirmation: z
      .string()
      .min(8, { message: AUTH_ERROR_MESSAGES.MIN_SYMBOLS('Password') }),
  })
  .refine(
    ({ password, password_confirmation }) => password === password_confirmation,
    {
      message: AUTH_ERROR_MESSAGES.PASSWORD_CONFIRM,
      path: ['password_confirmation'],
    },
  );
