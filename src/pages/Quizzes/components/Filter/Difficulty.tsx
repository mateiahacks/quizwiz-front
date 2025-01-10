import { cn } from '@/helpers';
import { DifficultyProps } from './types';

const Difficulty: React.FC<DifficultyProps> = ({
  difficulty,
  isSelected,
  onClick,
}) => {
  return (
    <div
      className={cn('text-xs rounded-xl bg-slate-100 px-4 py-2 cursor-pointer')}
      style={{
        color: isSelected ? 'white' : difficulty.text_color,
        backgroundColor: isSelected ? difficulty.bg_color : 'white',
      }}
      onClick={onClick}
    >
      <p className='font-semibold'>{difficulty.name}</p>
    </div>
  );
};

export default Difficulty;
