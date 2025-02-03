import { useState } from 'react';
import { cn } from '@/helpers';
import RenderEyeIcon from './RenderEyeIcon';
import { useFormContext } from 'react-hook-form';
import { InputProps } from './types';

const Input: React.FC<InputProps> = ({
  isPassword = false,
  label,
  ...props
}) => {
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
      <label className='text-gray text-sm font-normal'>{label}</label>
      <input
        {...props}
        {...register(props.name)}
        type={type}
        className={cn(
          'w-full h-[3.4rem] px-4 border border-light-gray rounded-xl',
          'text-sm',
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
};

export default Input;
