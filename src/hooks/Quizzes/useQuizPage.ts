import { GET_CATEGOIRES_QUERY_KEY, GET_QUIZZES_QUERY_KEY } from '@/config';
import { fetchCategories, filterQuizzes } from '@/services/quizzes';
import { useInfiniteQuery, useQuery } from 'react-query';
import { useToggle } from '@/hooks';
import useFilterUrlData from './useFilterUrlData';
import { QuizFilter } from '@/types';

export default function useQuizPage() {
  const { categories, levels, title, myQuizzes, notCompleted, sort } =
    useFilterUrlData();
  const [showFilter, toggleShowFilter] = useToggle(false);
  const [showMobileFilter, toggleShowMobileFilter] = useToggle(false);

  const filters: QuizFilter = {
    'filter[categories]': categories ?? undefined,
    'filter[difficulty_id]': levels ?? undefined,
    'filter[title]': title ?? undefined,
    'filter[completedByMe]': myQuizzes,
    'filter[notCompletedByMe]': notCompleted,
    sort: sort ?? undefined,
  };

  const filterCount = [
    ...(categories?.split(',') ?? []),
    ...(levels?.split(',') ?? []),
    myQuizzes,
    notCompleted,
    sort,
  ].filter((e) => e).length;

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
      lastPage.data.links.next
        ? lastPage.data.meta.current_page + 1
        : undefined,
  });

  return {
    categories: categoriesResponse ? categoriesResponse.data : [],
    quizPages: quizzesResponse ? quizzesResponse.pages : [],
    fetchNextPage,
    hasNextPage,
    showFilter,
    toggleShowFilter,
    showMobileFilter,
    toggleShowMobileFilter,
    filterCount,
  };
}
