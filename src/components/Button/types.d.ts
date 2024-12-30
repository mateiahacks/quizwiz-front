export type ButtonProps = {
  children: ReactNode;
  className?: string;
  size?: string;
  variant?: string;
} & ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants>;
