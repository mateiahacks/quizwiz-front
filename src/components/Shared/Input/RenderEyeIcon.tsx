import { CrossedEyeIcon, EyeIcon } from '@/components';
import { EyeIconProps } from './types';

const RenderEyeIcon: React.FC<EyeIconProps> = ({ type, handleClick }) => {
  return type === 'password' ? (
    <EyeIcon
      className='absolute right-4 top-[2.813rem] cursor-pointer'
      handleClick={handleClick}
    />
  ) : (
    <CrossedEyeIcon
      className='absolute right-4 top-[3.125rem] cursor-pointer'
      handleClick={handleClick}
    />
  );
};

export default RenderEyeIcon;
