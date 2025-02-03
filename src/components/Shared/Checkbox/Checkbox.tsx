import { cn } from '@/helpers';
import { CheckIcon } from '@/components';
import { Props } from './types';

const Checkbox: React.FC<Props & { isPurple?: boolean }> = ({
  isChecked,
  label,
  toggleChecked,
  isPurple = false,
}) => {
  return (
    <div className='flex items-center gap-3'>
      <p className='text-xs font-bold font-[Inter]'>{label}</p>
      <div
        onClick={toggleChecked}
        className={cn(
          'cursor-pointer w-4 h-4 rounded-md border border-medium-gray',
          isChecked && !isPurple && 'bg-black',
          isChecked && isPurple && 'border-[#7F56D9]',
          'flex items-center justify-center pt-[0.063rem]',
        )}
      >
        {isChecked && <CheckIcon color={isPurple ? '#7F56D9' : undefined} />}
      </div>
    </div>
  );
};

export default Checkbox;
