import CompletionFilters from './CompletionFilters';
import { useFilterTempData } from '@/hooks';
import DifficultyFilters from './DifficultyFilters';
import CategoryFilters from './CategoryFilters';
import Sorts from './Sorts';
import FilterActions from './FilterActions';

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
    selectedSort,
    setSelectedSort,
    handleCategorySelect,
    handleReset,
    handleFilterSearchChange,
    difficulties,
    categories,
    filterRef,
    isFilterable,
    user,
  } = useFilterTempData({ toggleShowFilter });

  return (
    <div
      className='hidden md:block p-5 bg-white absolute right-20 top-20 rounded-xl border space-y-3 min-w-96 shadow-md z-50'
      ref={filterRef}
    >
      <FilterActions
        handleConfirm={handleConfirm}
        toggleShowFilter={toggleShowFilter}
        reset={handleReset}
        handleSearchChange={handleFilterSearchChange}
        isFilterable={isFilterable}
      />
      <div className='flex gap-3'>
        <div className='p-5 border border-light-gray rounded-lg w-[37rem] space-y-4'>
          <h1 className='text-xs font-bold text-purple mb-3 font-[Inter]'>
            Filter by
          </h1>
          {user && (
            <CompletionFilters
              myQuizzes={myQuizzes}
              notCompleted={notCompleted}
              toggleMyQuizzes={toggleMyQuizzes}
              toggleNotCompleted={toggleNotCompleted}
            />
          )}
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
        <div className='p-5 border border-light-gray rounded-lg w-[23rem] space-y-4'>
          <h1 className='text-xs font-bold text-purple mb-5'>Sort by</h1>
          <Sorts selected={selectedSort} setSelected={setSelectedSort} />
        </div>
      </div>
    </div>
  );
};

export default Filter;
