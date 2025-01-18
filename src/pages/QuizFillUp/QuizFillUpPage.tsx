import { Navigate } from 'react-router-dom';
import { useQuizFillUp } from './hooks';
import { QuizFillUpHeading } from './components';

const QuizFillUpPage = () => {
  const { quiz, canFill } = useQuizFillUp();

  if (!canFill) {
    return <Navigate to={'/'} />;
  }

  return (
    <div className='px-8 md:px-20 pt-14 flex flex-col items-center'>
      <QuizFillUpHeading quiz={quiz} />
    </div>
  );
};

export default QuizFillUpPage;
