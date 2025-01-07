import { GET_CATEGOIRES_QUERY_KEY, GET_QUIZZES_QUERY_KEY } from '@/config';
import { fetchCategories, filterQuizzes } from '@/services/quizzes';
import { useInfiniteQuery, useQuery } from 'react-query';
import useQuizFilter from './useQuizFilter';

export default function useQuizPage() {
  const { categories, title } = useQuizFilter();

  const filters = {
    'filter[categories]': categories?.join(','),
    'filter[title]': title,
  };

  const { data: categoriesResponse } = useQuery({
    queryKey: [GET_CATEGOIRES_QUERY_KEY],
    queryFn: () => fetchCategories(),
  });

  const {
    data: quizzesResponse,
    fetchNextPage,
    hasNextPage,
  } = useInfiniteQuery({
    queryKey: [GET_QUIZZES_QUERY_KEY, filters],
    queryFn: ({ pageParam }) => filterQuizzes({ ...filters, page: pageParam }),
    getNextPageParam: (lastPage) =>
      lastPage.data.next_page_url ? lastPage.data.current_page + 1 : undefined,
  });

  return {
    categories: categoriesResponse ? categoriesResponse.data : [],
    quizPages: quizzesResponse ? quizzesResponse.pages : [],
    fetchNextPage,
    hasNextPage,
  };
}
