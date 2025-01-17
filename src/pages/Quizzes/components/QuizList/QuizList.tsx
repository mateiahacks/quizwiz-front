import { Link } from 'react-router-dom';
import { QuizCard } from '../QuizCard';

const QuizList: React.FC<Props> = ({ pages }) => {
  return (
    <div className='w-full flex flex-wrap gap-10'>
      {pages
        .map((page) => page.data.data)
        .flat()
        .map((quiz) => (
          <Link to={`/quiz/${quiz.id}`} key={quiz.id}>
            <QuizCard quiz={quiz} />
          </Link>
        ))}
    </div>
  );
};

export default QuizList;
