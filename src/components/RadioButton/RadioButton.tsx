import { cn } from '@/helpers';
import CheckIcon from '../Icons/CheckIcon';

type Props = {
  label: string;
  isChecked: boolean;
  toggleChecked: () => void;
};

const RadioButton = ({ label, isChecked, toggleChecked }: Props) => {
  return (
    <div className='flex items-center gap-2'>
      <div
        onClick={toggleChecked}
        className={cn(
          'cursor-pointer w-5 h-5 rounded-full border border-medium-gray',
          isChecked && 'bg-black',
          'flex items-center justify-center pt-[1px]',
        )}
      >
        <CheckIcon />
      </div>
      <p className='text-gray text-xs md:text-[15px]'>{label}</p>
    </div>
  );
};

export default RadioButton;
