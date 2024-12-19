import { cva, VariantProps } from 'class-variance-authority';
import { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '../../helpers';

const buttonVariants = cva(
  'w-full flex items-center justify-center rounded-lg',
  {
    variants: {
      variant: {
        black: 'bg-black text-white',
        purple: 'text-purple',
      },
      size: { sm: 'h-12', lg: 'h-16 font-bold' },
    },
    defaultVariants: {
      variant: 'black',
      size: 'lg',
    },
  },
);

type Props = {
  children: ReactNode;
  className?: string;
  size?: string;
  variant?: string;
} & ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants>;

const Button = ({ variant, size, className, children, ...props }: Props) => {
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
