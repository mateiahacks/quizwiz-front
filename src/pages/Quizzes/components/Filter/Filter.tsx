import { Button } from '@/components';
import CompletionFilters from './CompletionFilters';
import { useFilterTempData } from '@/pages/Quizzes/hooks';
import DifficultyFilters from './DifficultyFilters';
import CategoryFilters from './CategoryFilters';

const Filter: React.FC<{ toggleShowFilter: () => void }> = ({
  toggleShowFilter,
}) => {
  const {
    myQuizzes,
    notCompleted,
    toggleMyQuizzes,
    toggleNotCompleted,
    handleConfirm,
    handleLevelSelect,
    selectedLevels,
    selectedCategories,
    handleCategorySelect,
    difficulties,
    categories,
    filterRef,
  } = useFilterTempData({ toggleShowFilter });

  return (
    <div
      className='p-5 bg-white absolute right-20 top-20 rounded-xl border'
      ref={filterRef}
    >
      <Button variant='purple' size='sm' onClick={handleConfirm}>
        Confirm
      </Button>
      <div className='p-5 border border-light-gray rounded-lg w-[30rem] space-y-4'>
        <h1 className='text-xs font-bold text-purple mb-3'>Filter by</h1>
        <CompletionFilters
          myQuizzes={myQuizzes}
          notCompleted={notCompleted}
          toggleMyQuizzes={toggleMyQuizzes}
          toggleNotCompleted={toggleNotCompleted}
        />
        <DifficultyFilters
          difficulties={difficulties}
          handleSelect={handleLevelSelect}
          selected={selectedLevels}
        />
        <CategoryFilters
          categories={categories}
          selected={selectedCategories}
          handleSelect={handleCategorySelect}
        />
      </div>
    </div>
  );
};

export default Filter;
