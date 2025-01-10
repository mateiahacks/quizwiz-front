import { SortOptionProps } from './types';

const SortOption: React.FC<SortOptionProps> = ({ label, Icon }) => {
  return (
    <div className='cursor-pointer flex items-center gap-3 hover:bg-[#d9d9d9] hover:bg-opacity-30 h-10 px-4 rounded-lg'>
      {Icon}
      <p className='text-gray text-xs font-semibold font-[Inter]'>{label}</p>
    </div>
  );
};

export default SortOption;
