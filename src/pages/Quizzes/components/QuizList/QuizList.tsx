import { QuizCard } from '../QuizCard';

const QuizList: React.FC<Props> = ({ pages }) => {
  return (
    <div className='w-full'>
      {pages.map((page, index) => (
        <div key={index} className='flex flex-wrap gap-10'>
          {page.data.data.map((quiz) => (
            <QuizCard key={quiz.id} quiz={quiz} />
          ))}
        </div>
      ))}
    </div>
  );
};

export default QuizList;
