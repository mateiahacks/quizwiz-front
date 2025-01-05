import { CategoryCarousel } from './components';
import { QuizList } from './components';
import { useQuizPage } from './hooks';

const QuizPage = () => {
  const { categories, quizPages } = useQuizPage();

  return (
    <div className='py-5 px-5 md:px-20 space-y-14'>
      <CategoryCarousel items={categories} />
      <QuizList pages={quizPages} />
    </div>
  );
};

export default QuizPage;
