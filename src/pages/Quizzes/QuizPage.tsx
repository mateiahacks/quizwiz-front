import { Button, LoadMoreArrow } from '@/components';
import { CategoryCarousel, Filter, FilterButton, QuizList } from './components';
import { useQuizPage } from './hooks';

const QuizPage = () => {
  const {
    categories,
    quizPages,
    fetchNextPage,
    hasNextPage,
    toggleShowFilter,
    showFilter,
  } = useQuizPage();

  return (
    <div className='py-5 px-5 md:px-20 space-y-14 flex flex-col items-center md:block relative'>
      <div className='block space-y-5 md:space-y-0 md:flex w-full items-center justify-between'>
        {showFilter && <Filter toggleShowFilter={toggleShowFilter} />}
        <CategoryCarousel items={categories} />
        <FilterButton onClick={toggleShowFilter} />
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
