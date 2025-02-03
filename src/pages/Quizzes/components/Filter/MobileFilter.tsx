import { Button, XIcon } from '@/components';
import FilterSearch from './FilterSearch';
import CompletionFilters from './CompletionFilters';
import DifficultyFilters from './DifficultyFilters';
import CategoryFilters from './CategoryFilters';
import { useFilterTempData } from '@/pages/Quizzes/hooks';
import MobileFilterNavigation from './MobileFilterNavigation';
import Sorts from './Sorts';

const MobileFilter: React.FC<{ toggleShowFilter: () => void }> = ({
  toggleShowFilter,
}) => {
  const {
    myQuizzes,
    notCompleted,
    toggleMyQuizzes,
    toggleNotCompleted,
    handleLevelSelect,
    selectedLevels,
    selectedCategories,
    handleCategorySelect,
    handleReset,
    handleConfirm,
    handleFilterSearchChange,
    selectedSort,
    setSelectedSort,
    mobileTab,
    setMobileTab,
    difficulties,
    categories,
    isFilterable,
  } = useFilterTempData({ toggleShowFilter });

  return (
    <div className='block sm:hidden fixed top-0 left-0 w-full h-full bg-white z-30'>
      <div className='flex items-center justify-between px-5 w-full font-bold border-b border-light-gray py-5'>
        <p
          className='text-regular-gray text-xs font-bold'
          onClick={handleReset}
        >
          Reset
        </p>
        <h1 className='text-regular-gray text-sm'>FILTERS</h1>
        <XIcon onClick={toggleShowFilter} />
      </div>
      <div className='w-full py-2 border-b border-light-gray'>
        <FilterSearch
          placeholder='Search'
          onChange={handleFilterSearchChange}
        />
      </div>
      <MobileFilterNavigation tab={mobileTab} setTab={setMobileTab} />
      {mobileTab === 'filter' && (
        <div className='w-full space-y-10 px-3 pt-5'>
          <CompletionFilters
            myQuizzes={myQuizzes}
            notCompleted={notCompleted}
            toggleMyQuizzes={toggleMyQuizzes}
            toggleNotCompleted={toggleNotCompleted}
            isOnMobile={true}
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
      )}
      {mobileTab === 'sort' && (
        <div className='w-fill space-y-10 px-3 pt-5'>
          <Sorts selected={selectedSort} setSelected={setSelectedSort} />
        </div>
      )}
      {isFilterable && (
        <div className='bg-white flex items-center gap-4 mt-10 px-7 mb-10'>
          <Button
            onClick={() => {
              handleConfirm();
              toggleShowFilter();
            }}
            variant='purple'
            className='h-14 w-64'
          >
            Confirm
          </Button>
          <Button
            onClick={toggleShowFilter}
            className='w-44 h-14 border border-medium-gray bg-white text-regular-gray'
          >
            Cancel
          </Button>
        </div>
      )}
    </div>
  );
};

export default MobileFilter;
