import { CompletedIcon, NotCompletedIcon } from '@/components';
import { CompletionProps } from './types';
import { cn, formatDate } from '@/helpers';

const Completion: React.FC<CompletionProps> = ({ date }) => {
  return (
    <div className='flex items-center gap-2'>
      {date ? (
        <CompletedIcon className='w-10' />
      ) : (
        <NotCompletedIcon className='w-10' />
      )}
      <div className='space-y-1'>
        <p className='font-bold text-xs'>
          {date ? 'Completed' : 'Not Completed'}
        </p>
        <p
          className={cn(
            'text-xs text-gray font-[Inter]',
            !date && 'text-light-gray',
          )}
        >
          {date ? formatDate(date) : 'Date, Time'}
        </p>
      </div>
    </div>
  );
};

export default Completion;
