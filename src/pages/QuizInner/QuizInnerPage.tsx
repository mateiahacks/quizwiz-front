import { BackLink } from '@/components';
import { QuizInfo } from './components';
import useQuizInfoPage from './hooks/useQuizInfoPage';

const QuizInnerPage = () => {
  const { quiz } = useQuizInfoPage();

  if (!quiz) {
    return <p>...Loading</p>;
  }

  return (
    <div className='px-20 mt-20 space-y-7'>
      <div className='w-full mt-28'>
        <BackLink className='static' />
      </div>
      <div className='flex flex-col'>
        <QuizInfo quiz={quiz} />
      </div>
    </div>
  );
};

export default QuizInnerPage;
