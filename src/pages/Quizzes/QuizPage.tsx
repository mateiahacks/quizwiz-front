import { Button, LoadMoreArrow } from '@/components';
import { CategoryCarousel, Filter, FilterButton, QuizList } from '@/components';
import { useQuizPage } from '@/hooks';
import { MobileFilter } from '@/components';

const QuizPage = () => {
  const {
    categories,
    quizPages,
    fetchNextPage,
    hasNextPage,
    toggleShowFilter,
    showFilter,
    toggleShowMobileFilter,
    showMobileFilter,
    filterCount,
  } = useQuizPage();

  return (
    <div className='py-5 px-5 md:px-20 space-y-14 flex flex-col items-center md:block relative mt-20'>
      <div className='block space-y-5 md:space-y-0 md:flex w-full items-center justify-between'>
        {showFilter && <Filter toggleShowFilter={toggleShowFilter} />}
        {showMobileFilter && (
          <MobileFilter toggleShowFilter={toggleShowMobileFilter} />
        )}
        <CategoryCarousel items={categories} />
        <div className='relative hidden sm:block'>
          {filterCount > 0 && <div className='filter-count'>{filterCount}</div>}
          <FilterButton onClick={toggleShowFilter} filterCount={filterCount} />
        </div>
        <div className='relative w-fit block sm:hidden'>
          {filterCount > 0 && <div className='filter-count'>{filterCount}</div>}
          <FilterButton
            onClick={toggleShowMobileFilter}
            filterCount={filterCount}
          />
        </div>
      </div>
      <QuizList pages={quizPages} />
      {hasNextPage && (
        <Button
          variant='light'
          className='w-40 mx-auto flex items-center gap-4'
          onClick={fetchNextPage}
        >
          <LoadMoreArrow />
          <p>Load More</p>
        </Button>
      )}
    </div>
  );
};

export default QuizPage;
