import { BackLink } from '@/components';
import { QuizInfo, SimilarQuizzes } from '@/components';
import { useQuizInfoPage } from '@/hooks';

const QuizInnerPage = () => {
  const { quiz, canStartQuiz } = useQuizInfoPage();

  return (
    quiz && (
      <div className='px-8 md:px-20 mt-28 space-y-7'>
        <div className='hidden md:block w-full mt-28'>
          <BackLink className='static' />
        </div>
        <div className='flex flex-col justify-between md:flex-row gap-24'>
          <QuizInfo quiz={quiz} canStartQuiz={canStartQuiz ?? false} />
          <SimilarQuizzes currentQuiz={quiz} />
        </div>
      </div>
    )
  );
};

export default QuizInnerPage;
