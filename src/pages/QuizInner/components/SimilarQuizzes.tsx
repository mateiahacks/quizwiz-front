import { GET_CATEGOIRES_QUERY_KEY } from '@/config';
import { QuizCard } from '@/pages/Quizzes/components';
import { filterQuizzes } from '@/services/quizzes';
import { Quiz, QuizFilter } from '@/types';
import { useQuery } from 'react-query';
import { Link } from 'react-router-dom';

const SimilarQuizzes: React.FC<{ currentQuiz: Quiz }> = ({ currentQuiz }) => {
  const filters: QuizFilter = {
    'filter[categories]': currentQuiz.categories.map((e) => e.id).join(','),
    'filter[completedByMe]': false,
  };

  const { data: response } = useQuery({
    queryKey: [GET_CATEGOIRES_QUERY_KEY, filters],
    queryFn: () => filterQuizzes(filters),
  });

  if (!response) {
    return null;
  }

  if (currentQuiz.categories.length === 0) {
    return null;
  }

  const quizzesWithoutCurrent = response?.data.data.filter(
    (quiz: Quiz) => quiz.id !== currentQuiz.id,
  ) as Quiz[];

  return (
    <div className='space-y-5 h-[50rem] overflow-y-auto md:w-1/3'>
      <p className='block md:hidden text-xs text-regular-gray font-bold mb-5'>
        Similar quizzes
      </p>
      {quizzesWithoutCurrent.map((quiz) => (
        <Link to={`/quiz/${quiz.id}`} key={quiz.id}>
          <QuizCard
            quiz={quiz}
            className='border border-light-gray shadow-none bg-[#F8F8F9]'
          />
        </Link>
      ))}
    </div>
  );
};

export default SimilarQuizzes;
