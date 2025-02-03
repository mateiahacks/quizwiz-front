import { Checkbox } from '@/components';
import { CompletionFilterProps } from '@/types';

const CompletionFilters: React.FC<
  CompletionFilterProps & { isOnMobile?: boolean }
> = ({
  myQuizzes,
  notCompleted,
  toggleMyQuizzes,
  toggleNotCompleted,
  isOnMobile = false,
}) => {
  return (
    <div className='space-y-7 sm:space-y-3 border-b border-light-gray pb-4'>
      <Checkbox
        label='My quizzes'
        isChecked={myQuizzes}
        toggleChecked={toggleMyQuizzes}
        isPurple={isOnMobile}
      />
      <Checkbox
        label='Not completed'
        isChecked={notCompleted}
        toggleChecked={toggleNotCompleted}
        isPurple={isOnMobile}
      />
    </div>
  );
};

export default CompletionFilters;
