import { Checkbox } from '@/components';
import { CompletionFilterProps } from '@/types';

const CompletionFilters: React.FC<CompletionFilterProps> = ({
  myQuizzes,
  notCompleted,
  toggleMyQuizzes,
  toggleNotCompleted,
}) => {
  return (
    <div className='space-y-7 sm:space-y-3 border-b border-light-gray pb-4'>
      <Checkbox
        label='My quizzes'
        isChecked={myQuizzes}
        toggleChecked={toggleMyQuizzes}
      />
      <Checkbox
        label='Not completed'
        isChecked={notCompleted}
        toggleChecked={toggleNotCompleted}
      />
    </div>
  );
};

export default CompletionFilters;
