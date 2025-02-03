import { QuestionProps } from '@/types';
import Answer from './Answer';
import InfoMessage from './InfoMessage';

const Question: React.FC<QuestionProps> = ({
  question,
  index,
  isAnswerSelected,
  handleAnswerSelect,
}) => {
  return (
    <div className='flex flex-col gap-5'>
      <div className='text-sm flex items-ceter gap-3'>
        <p className='text-purple font-bold font-[Inter]'>Question - {index}</p>
        <p className='text-[#E72A8B] font-bold font-[Inter]'>
          Points - {question.points}
        </p>
      </div>
      <h1 className='font-bold text-xl font-[Inter]'>{question.content}</h1>
      {question.correct_answer_count > 1 && (
        <InfoMessage
          text={`You can select ${question.correct_answer_count} answers from this question.`}
        />
      )}
      <div className='space-y-5'>
        {question.answers.map((answer) => (
          <Answer
            key={answer.id}
            answer={answer}
            onClick={() => handleAnswerSelect(question, answer.id)}
            isAnswerSelected={isAnswerSelected(answer.id)}
          />
        ))}
      </div>
    </div>
  );
};

export default Question;
