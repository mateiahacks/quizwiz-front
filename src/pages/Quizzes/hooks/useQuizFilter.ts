import { QuizFilter } from '@/types';
import { useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';

export default function useQuizFilter() {
  const [searchParams, setSearchParams] = useSearchParams();

  const categories = searchParams
    .get('categories')
    ?.split(',')
    .map((e) => Number(e));

  const setFilters = useCallback(
    (filters: QuizFilter) => {
      setSearchParams((params: URLSearchParams) => {
        if (filters.categories) {
          params.set('categories', filters.categories.join(','));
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
    deleteFilter,
    setFilters,
  };
}
