import { HTMLProps, useState } from 'react';
import { cn } from '@/helpers';
import RenderEyeIcon from './RenderEyeIcon';
import { useFormContext } from 'react-hook-form';

type Props = {
  label: string;
  name: string;
  isPassword?: boolean;
} & HTMLProps<HTMLInputElement>;

export default function Input({ isPassword = false, label, ...props }: Props) {
  const [type, setType] = useState<string | undefined>(props.type);
  const {
    formState: { errors },
    register,
  } = useFormContext();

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
        {...register(props.name)}
        type={type}
        className={cn(
          'w-full h-[58px] px-4 border border-light-gray rounded-xl',
          'text-md',
          errors[props.name] && 'border-danger',
        )}
      />
      {isPassword && (
        <RenderEyeIcon type={type} handleClick={togglePasswordVisibility} />
      )}
      {errors[props.name] && (
        <p className='text-sm text-danger ml-1'>
          {errors[props.name]?.message as string}
        </p>
      )}
    </div>
  );
}
