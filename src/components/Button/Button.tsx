import { cva } from 'class-variance-authority';
import { cn } from '@/helpers';
import { ButtonProps } from './types';

const buttonVariants = cva(
  'w-full flex items-center justify-center rounded-lg text-white',
  {
    variants: {
      variant: {
        black: 'bg-black',
        purple: 'bg-purple',
        light: 'bg-[#F6F6F7] text-purple',
      },
      size: { sm: 'h-10 text-sm font-bold rounded-md', lg: 'h-16 font-bold' },
    },
    defaultVariants: {
      variant: 'black',
      size: 'lg',
    },
  },
);

const Button: React.FC<ButtonProps> = ({
  variant,
  size,
  className,
  children,
  ...props
}) => {
  return (
    <button
      {...props}
      className={cn(buttonVariants({ variant, size, className }))}
    >
      {children}
    </button>
  );
};

export default Button;
