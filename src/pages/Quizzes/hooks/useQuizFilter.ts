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

  const setFilters = useCallback(
    (filters: FilterArgument) => {
      setSearchParams((params: URLSearchParams) => {
        if (filters.categories) {
          params.set('categories', filters.categories.join(','));
        }
        if (filters.title !== undefined) {
          params.set('title', filters.title);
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
    deleteFilter,
    setFilters,
  };
}
