import { HTMLProps, useState } from 'react';
import { cn } from '@/helpers';
import RenderEyeIcon from './RenderEyeIcon';

type Props = {
  label: string;
  isPassword?: boolean;
} & HTMLProps<HTMLInputElement>;

export default function Input({ isPassword = false, label, ...props }: Props) {
  const [type, setType] = useState<string | undefined>(props.type);

  const togglePasswordVisibility = () => {
    setType((prev) => {
      return prev === 'password' ? 'text' : 'password';
    });
  };

  return (
    <div className='relative flex flex-col gap-1'>
      <label className='text-gray text-md'>{label}</label>
      <input
        {...props}
        type={type}
        className={cn(
          'w-full h-[58px] px-4 border border-light-gray rounded-xl',
          'text-md',
        )}
      />
      {isPassword && (
        <RenderEyeIcon type={type} handleClick={togglePasswordVisibility} />
      )}
    </div>
  );
}
