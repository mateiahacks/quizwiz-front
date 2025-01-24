import { cn } from '@/helpers';

const TotalTime: React.FC<{ total_time?: number }> = ({ total_time }) => {
  return (
    <div className='space-y-1'>
      <p className='font-bold text-xs font-inter'>Total time</p>
      <p
        className={cn(
          'text-xs text-gray font-inter',
          !total_time && 'opacity-20',
        )}
      >
        {total_time
          ? `${Math.floor(total_time / 60)}m ${total_time % 60}s`
          : 'N/A'}
      </p>
    </div>
  );
};

export default TotalTime;
