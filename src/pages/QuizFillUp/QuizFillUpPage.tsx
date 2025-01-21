import { Navigate } from 'react-router-dom';
import { useQuizFillUp } from './hooks';
import { Question, QuizFillUpHeading, SubmitTimer } from './components';

const QuizFillUpPage = () => {
  const {
    quiz,
    canFill,
    handleAnswerSelect,
    isAnswerSelected,
    showResultModal,
    toggleShowResultModal,
    handleSubmit,
    filledQuestions,
    results,
  } = useQuizFillUp();

  if (!canFill) {
    return <Navigate to={'/'} />;
  }

  return (
    <div className='px-8 md:px-20 pt-14 flex flex-col mb-20 mt-40 md:mt-auto'>
      <QuizFillUpHeading quiz={quiz} />
      <div className='flex flex-col gap-16 w-full md:w-2/3 mt-20'>
        {quiz.questions.map((question, i) => (
          <Question
            key={question.id}
            question={question}
            index={i + 1}
            isAnswerSelected={isAnswerSelected}
            handleAnswerSelect={handleAnswerSelect}
          />
        ))}
      </div>
      <SubmitTimer
        totalTimeInSeconds={quiz.total_time}
        handleSubmit={handleSubmit}
        showResultModal={showResultModal}
        toggleShowResultModal={toggleShowResultModal}
        quiz={quiz}
        filledQuestions={filledQuestions}
        results={results}
      />
    </div>
  );
};

export default QuizFillUpPage;
