import Difficulty from './Difficulty';
import { DifficultyFilterProps } from '@/types';

const DifficultyFilters: React.FC<DifficultyFilterProps> = ({
  difficulties,
  handleSelect,
  selected,
}) => {
  return (
    <div className='space-y-6 sm:space-y-3 border-b border-light-gray pb-4'>
      <h2 className='text-xs font-bold font-[Inter]'>Levels</h2>
      <div className='flex flex-wrap items-center gap-2'>
        {difficulties.map((difficulty) => (
          <Difficulty
            key={difficulty.id}
            difficulty={difficulty}
            isSelected={selected.includes(difficulty.id)}
            onClick={() => handleSelect(difficulty)}
          />
        ))}
      </div>
    </div>
  );
};

export default DifficultyFilters;
