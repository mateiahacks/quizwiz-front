import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const AUTH_PAGE_COVERS: { [key: string]: string } = {
  '/login': '/assets/login-cover.png',
  '/register': '/assets/register-cover.png',
  '/forgot_password': '/assets/forgot-password-cover.png',
};

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
