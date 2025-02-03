import { useContext } from 'react';
import Completion from './Completion';
import { QuizCardProps } from './types';
import { AuthContext } from '@/contexts';
import TotalTime from './TotalTime';
import TotalUsers from './TotalUsers';
import Difficulty from './Difficulty';
import Points from './Points';
import { cn, storageUrl } from '@/helpers';

const QuizCard: React.FC<QuizCardProps & { className?: string }> = ({
  quiz,
  className,
}) => {
  const { user } = useContext(AuthContext);

  const completion_user = quiz.users.find((u) => u.id === user?.id);

  return (
    <div
      className={cn('w-[23rem] p-5 space-y-6 shadow-lg rounded-lg', className)}
    >
      <img
        src={
          quiz.image ? storageUrl(quiz.image) : 'https://placehold.co/300x250'
        }
        alt={`quiz-${quiz.id}-image`}
        className='w-full object-contain object-center h-72'
      />
      <div className='space-y-4'>
        <div className='flex items-center gap-5'>
          {quiz.categories.map((category) => (
            <div key={category.id} className='flex'>
              <p className='text-purple font-bold text-sm'>{category.name}</p>
            </div>
          ))}
        </div>
        <h1 className='text-2xl font-bold'>{quiz.title}</h1>
        <div className='flex flex-wrap gap-x-8 gap-y-6'>
          <Completion date={completion_user?.pivot?.completion_date} />
          <TotalTime total_time={completion_user?.pivot?.completion_time} />
          <TotalUsers total_users={quiz.users.length} />
          <Difficulty difficulty={quiz.difficulty} />
          {completion_user && (
            <Points
              points={completion_user?.pivot.points}
              total_points={quiz.total_points}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default QuizCard;
