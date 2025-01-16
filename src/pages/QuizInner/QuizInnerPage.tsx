import { BackLink, Loader } from '@/components';
import { QuizInfo } from './components';
import useQuizInfoPage from './hooks/useQuizInfoPage';
import SimilarQuizzes from './components/SimilarQuizzes';

const QuizInnerPage = () => {
  const { quiz } = useQuizInfoPage();

  if (!quiz) {
    return <Loader />;
  }

  return (
    <div className='px-8 md:px-20 mt-28 space-y-7'>
      <div className='hidden md:block w-full mt-28'>
        <BackLink className='static' />
      </div>
      <div className='flex flex-col justify-between md:flex-row gap-24'>
        <QuizInfo quiz={quiz} />
        <SimilarQuizzes currentQuiz={quiz} />
      </div>
    </div>
  );
};

export default QuizInnerPage;
