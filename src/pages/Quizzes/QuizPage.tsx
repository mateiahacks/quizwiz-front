import { CategoryCarousel } from './components';
import { useQuizPage } from './hooks';

const QuizPage = () => {
  const { categories, quizPages } = useQuizPage();

  console.log(quizPages);

  return (
    <div className='py-5 px-5 md:px-20'>
      <CategoryCarousel items={categories} />
    </div>
  );
};

export default QuizPage;
