import { BackLink, Loader } from '@/components';
import { QuizInfo } from './components';
import useQuizInfoPage from './hooks/useQuizInfoPage';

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
      <div className='flex flex-col'>
        <QuizInfo quiz={quiz} />
      </div>
    </div>
  );
};

export default QuizInnerPage;
