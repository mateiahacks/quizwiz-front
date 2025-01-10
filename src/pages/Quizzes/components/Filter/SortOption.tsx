import { cn } from '@/helpers';
import { SortOptionProps } from './types';
import { Checkmark } from '@/components';

const SortOption: React.FC<SortOptionProps> = ({
  label,
  Icon,
  isSelected,
  onClick,
}) => {
  return (
    <div
      className={cn(
        'cursor-pointer flex items-center justify-between hover:bg-[#d9d9d9] hover:bg-opacity-30 h-10 px-4 rounded-lg',
        isSelected && 'bg-[#d9d9d9] bg-opacity-30',
      )}
      onClick={onClick}
    >
      <div className='flex gap-3'>
        {Icon}
        <p className='text-gray text-xs font-semibold font-[Inter]'>{label}</p>
      </div>
      {isSelected && <Checkmark />}
    </div>
  );
};

export default SortOption;
