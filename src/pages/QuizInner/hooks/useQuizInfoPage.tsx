import { GET_QUIZZES_QUERY_KEY } from '@/config';
import { fetchQuiz } from '@/services/quizzes';
import { useQuery } from 'react-query';
import { useParams } from 'react-router-dom';

export default function useQuizInfoPage() {
  const { id } = useParams();

  const { data: response, isFetching } = useQuery({
    queryKey: [GET_QUIZZES_QUERY_KEY, id],
    queryFn: () => fetchQuiz(Number(id)),
  });

  return {
    quiz: response?.data,
    isLoading: isFetching,
  };
}
