import { GET_QUIZ_QUERY_KEY } from '@/config';
import { AuthContext } from '@/contexts';
import { fetchQuiz } from '@/services/quizzes';
import { useContext } from 'react';
import { useQuery } from 'react-query';
import { useParams } from 'react-router-dom';

export default function useQuizInfoPage() {
  const { id } = useParams();

  const { data: response, isFetching } = useQuery({
    queryKey: [GET_QUIZ_QUERY_KEY, id],
    queryFn: () => fetchQuiz(Number(id)),
  });

  const { user } = useContext(AuthContext);

  return {
    quiz: response?.data,
    canStartQuiz:
      user?.email_verified_at &&
      !response?.data.users.map((e) => e.id).includes(user.id),
    isLoading: isFetching,
  };
}
