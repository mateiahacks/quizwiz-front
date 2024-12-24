import { CrossedEyeIcon, EyeIcon } from '../Icons';

type Props = {
  type?: string;
  handleClick: () => void;
};

export default function RenderEyeIcon({ type, handleClick }: Props) {
  return type === 'password' ? (
    <EyeIcon
      className='absolute right-4 top-[45px] cursor-pointer'
      handleClick={handleClick}
    />
  ) : (
    <CrossedEyeIcon
      className='absolute right-4 top-[50px] cursor-pointer'
      handleClick={handleClick}
    />
  );
}
