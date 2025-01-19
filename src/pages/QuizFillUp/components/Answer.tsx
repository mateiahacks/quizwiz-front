import { CheckIcon } from '@/components';
import { cn } from '@/helpers';
import { AnswerProps } from '@/types';

const Answer: React.FC<AnswerProps> = ({
  answer,
  onClick,
  isAnswerSelected,
}) => {
  return (
    <div
      className={cn(
        'w-full p-4 border border-[#EAECF0] rounded-lg cursor-pointer flex items-center justify-between',
        isAnswerSelected && 'border-purple border-opacity-40 bg-slate-100',
      )}
      onClick={onClick}
    >
      <p
        className={cn(
          'font-[Inter] text-text-color text-sm font-normal z-20',
          isAnswerSelected && 'text-purple font-medium',
        )}
      >
        {answer.content}
      </p>
      <div
        className={cn(
          'w-5 h-5 rounded-full border border-light-gray flex items-center justify-center',
          isAnswerSelected && 'bg-purple',
        )}
      >
        <CheckIcon />
      </div>
    </div>
  );
};

export default Answer;
