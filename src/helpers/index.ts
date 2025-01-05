import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export * from './constants';
export * from './toast';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(dateUTC: string): string {
  const date = new Date(dateUTC);

  const options: Intl.DateTimeFormatOptions = {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'Asia/Tbilisi',
  };

  return date.toLocaleDateString('en-GB', options);
}

export function storageUrl(imgName: string) {
  return `${import.meta.env.VITE_BACKEND_URL}/storage/${imgName}`;
}
