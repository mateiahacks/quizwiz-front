import { CrossedEyeIcon, EyeIcon } from '../Icons';
import { EyeIconProps } from './types';

const RenderEyeIcon: React.FC<EyeIconProps> = ({ type, handleClick }) => {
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
};

export default RenderEyeIcon;
