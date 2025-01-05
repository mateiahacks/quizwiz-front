import { QuizCard } from '../QuizCard';

const QuizList: React.FC<Props> = ({ pages }) => {
  return (
    <div className='w-full flex flex-wrap gap-10'>
      {pages
        .map((page) => page.data.data)
        .flat()
        .map((quiz) => (
          <QuizCard key={quiz.id} quiz={quiz} />
        ))}
    </div>
  );
};

export default QuizList;
