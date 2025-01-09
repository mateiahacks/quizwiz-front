import { useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FilterArgument } from './types';

export default function useQuizFilter() {
  const [searchParams, setSearchParams] = useSearchParams();

  const categories = searchParams
    .get('categories')
    ?.split(',')
    .map((e) => Number(e));
  const title = searchParams.get('title');
  const myQuizzes = JSON.parse(searchParams.get('my_quizzes')!);
  const notCompleted = JSON.parse(searchParams.get('not_completed')!);

  const setFilters = useCallback(
    (filters: FilterArgument) => {
      setSearchParams((params: URLSearchParams) => {
        if (filters.categories) {
          params.set('categories', filters.categories.join(','));
        }
        if (filters.title !== undefined) {
          params.set('title', filters.title);
        }
        if (filters.my_quizzes !== undefined) {
          params.set('my_quizzes', JSON.stringify(filters.my_quizzes));
        }
        if (filters.not_completed !== undefined) {
          params.set('not_completed', JSON.stringify(filters.not_completed));
        }
        return params;
      });
    },
    [setSearchParams],
  );

  const deleteFilter = (name: string) => {
    setSearchParams((params: URLSearchParams) => {
      params.delete(name);
      return params;
    });
  };

  return {
    categories,
    title,
    myQuizzes,
    notCompleted,
    deleteFilter,
    setFilters,
  };
}
