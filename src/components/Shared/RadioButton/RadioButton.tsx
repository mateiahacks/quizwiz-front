import { cn } from '@/helpers';
import { CheckIcon } from '@/components/Icons';
import { Props } from './types';

const RadioButton: React.FC<Props> = ({ label, isChecked, toggleChecked }) => {
  return (
    <div className='flex items-center gap-2'>
      <div
        onClick={toggleChecked}
        className={cn(
          'cursor-pointer w-5 h-5 rounded-full border border-medium-gray',
          isChecked && 'bg-black',
          'flex items-center justify-center pt-[0.063rem]',
        )}
      >
        <CheckIcon />
      </div>
      <p className='text-gray text-xs md:text-[0.9rem]'>{label}</p>
    </div>
  );
};

export default RadioButton;
