import { GET_CATEGOIRES_QUERY_KEY, GET_QUIZZES_QUERY_KEY } from '@/config';
import { fetchCategories, filterQuizzes } from '@/services/quizzes';
import { useInfiniteQuery, useQuery } from 'react-query';
import { useToggle } from '@/hooks';
import useFilterUrlData from './useFilterUrlData';

export default function useQuizPage() {
  const { categories, title, myQuizzes, notCompleted } = useFilterUrlData();
  const [showFilter, toggleShowFilter] = useToggle(false);

  const filters = {
    'filter[categories]': categories?.join(','),
    'filter[title]': title,
    'filter[completedByMe]': myQuizzes,
    'filter[notCompletedByMe]': notCompleted,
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
    showFilter,
    toggleShowFilter,
  };
}
