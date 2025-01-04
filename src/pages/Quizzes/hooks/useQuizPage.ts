import { GET_CATEGOIRES_QUERY_KEY } from '@/config';
import { fetchCategories } from '@/services/quizzes';
import { useQuery } from 'react-query';

export default function useQuizPage() {
  const categoriesQuery = useQuery({
    queryKey: [GET_CATEGOIRES_QUERY_KEY],
    queryFn: () => fetchCategories(),
  });

  return {
    categories: categoriesQuery.data ? categoriesQuery.data.data : [],
  };
}
