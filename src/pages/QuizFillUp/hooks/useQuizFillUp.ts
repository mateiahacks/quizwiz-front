import { GET_QUIZ_QUERY_KEY } from '@/config';
import { AuthContext } from '@/contexts';
import { Quiz } from '@/types';
import { useContext } from 'react';
import { useQueryClient } from 'react-query';
import { useParams } from 'react-router-dom';

export default function useQuizFillUp() {
  const queryClient = useQueryClient();
  const { user } = useContext(AuthContext);
  const { id } = useParams();

  const quiz = queryClient.getQueryData([GET_QUIZ_QUERY_KEY, id]) as {
    data: Quiz;
  };

  return {
    quiz: quiz?.data,
    canFill: user && quiz,
  };
}
