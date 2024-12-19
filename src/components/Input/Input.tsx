import { HTMLProps } from 'react';
import { cn } from '../../helpers';

type Props = {
  label: string;
} & HTMLProps<HTMLInputElement>;

export default function Input({ label, ...props }: Props) {
  return (
    <div className='relative flex flex-col gap-1'>
      <label className='text-gray text-md'>{label}</label>
      <input
        {...props}
        className={cn(
          'w-full h-[56px] px-4 border border-light-gray rounded-xl',
          'text-md',
        )}
      />
    </div>
  );
}
