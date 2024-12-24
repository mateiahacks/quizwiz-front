import {
  ToastErrorIcon,
  ToastSuccessIcon,
  ToastWarningIcon,
} from '@/components/Icons';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export const toastSuccess = (title: string, description: string) => {
  toast.success(
    <div className='flex items-center gap-4'>
      <div className='absolute bg-gradient-to-r from-[#12B76A] w-1/3 h-full left-0 top-0 opacity-30'></div>
      <ToastSuccessIcon />
      <div>
        <h1 className='font-bold text-white text-lg z-10'>{title}</h1>
        <p className='text-sm text-light-gray z-10'>{description}</p>
      </div>
    </div>,
    {
      icon: false,
      progressClassName: 'bg-[#12B76A]',
    },
  );
};

export const toastWarning = (title: string, description: string) => {
  toast.warning(
    <div className='flex items-center gap-4'>
      <div className='absolute bg-gradient-to-r from-[#FFD21F] w-1/3 h-full left-0 top-0 opacity-30'></div>
      <ToastWarningIcon />
      <div>
        <h1 className='font-bold text-white text-lg z-10'>{title}</h1>
        <p className='text-sm text-light-gray z-10'>{description}</p>
      </div>
    </div>,
    {
      icon: false,
      progressClassName: 'bg-[#FFD21F]',
    },
  );
};

export const toastError = (title: string, description: string) => {
  toast.error(
    <div className='flex items-center gap-4'>
      <div className='absolute bg-gradient-to-r from-danger w-1/3 h-full left-0 top-0 opacity-30'></div>
      <ToastErrorIcon />
      <div>
        <h1 className='font-bold text-white text-lg z-10'>{title}</h1>
        <p className='text-sm text-light-gray z-10'>{description}</p>
      </div>
    </div>,
    {
      icon: false,
      progressClassName: 'bg-danger',
    },
  );
};
