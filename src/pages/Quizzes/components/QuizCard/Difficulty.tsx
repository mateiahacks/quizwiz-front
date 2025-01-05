import { DifficultyIcon } from '@/components';
import { Difficulty as DifficultyType } from '@/types';

const Difficulty: React.FC<{ difficulty: DifficultyType }> = ({
  difficulty,
}) => {
  return (
    <div className='flex items-center gap-2'>
      <DifficultyIcon
        bg_color={difficulty.bg_color}
        text_color={difficulty.text_color}
      />
      <div className='space-y-1'>
        <p className='font-[Inter] font-bold text-xs'>Difficulty Level</p>
        <p className='font-[Inter] text-gray text-xs'>{difficulty.name}</p>
      </div>
    </div>
  );
};

export default Difficulty;
