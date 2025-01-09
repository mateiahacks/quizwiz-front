import { Button } from '@/components';
import CompletionFilters from './CompletionFilters';
import { useFilterTempData } from '../../hooks';

const Filter = () => {
  const {
    myQuizzes,
    notCompleted,
    toggleMyQuizzes,
    toggleNotCompleted,
    handleConfirm,
  } = useFilterTempData();

  return (
    <div className='p-5 bg-white absolute right-20 top-20 rounded-xl border'>
      <Button variant='purple' size='sm' onClick={handleConfirm}>
        Confirm
      </Button>
      <div className='p-5 border border-light-gray rounded-lg w-[30rem]'>
        <h1 className='text-xs font-bold text-purple mb-3'>Filter by</h1>
        <CompletionFilters
          myQuizzes={myQuizzes}
          notCompleted={notCompleted}
          toggleMyQuizzes={toggleMyQuizzes}
          toggleNotCompleted={toggleNotCompleted}
        />
      </div>
    </div>
  );
};

export default Filter;
