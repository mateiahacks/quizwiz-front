export type InputProps = {
  label: string;
  name: string;
  isPassword?: boolean;
} & HTMLProps<HTMLInputElement>;

export type EyeIconProps = {
  type?: string;
  handleClick: () => void;
};
