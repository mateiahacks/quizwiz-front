import { Button, LoadMoreArrow } from '@/components';
import { CategoryCarousel } from './components';
import { QuizList } from './components';
import { useQuizPage } from './hooks';

const QuizPage = () => {
  const { categories, quizPages, fetchNextPage, hasNextPage } = useQuizPage();

  return (
    <div className='py-5 px-5 md:px-20 space-y-14 flex flex-col items-center md:block'>
      <CategoryCarousel items={categories} />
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
