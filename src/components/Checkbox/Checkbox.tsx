import { cn } from '@/helpers';
import { CheckIcon } from '../Icons';
import { Props } from './types';

const Checkbox: React.FC<Props> = ({ isChecked, label, toggleChecked }) => {
  return (
    <div className='flex items-center gap-3'>
      <p className='text-xs font-bold font-[Inter]'>{label}</p>
      <div
        onClick={toggleChecked}
        className={cn(
          'cursor-pointer w-4 h-4 rounded-sm border border-medium-gray',
          isChecked && 'bg-black',
          'flex items-center justify-center pt-[0.063rem]',
        )}
      >
        <CheckIcon />
      </div>
    </div>
  );
};

export default Checkbox;
