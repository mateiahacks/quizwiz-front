import { useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';

export default function useQuizFilter() {
  const [searchParams, setSearchParams] = useSearchParams();

  const category = Number(searchParams.get('category'));

  const setFilters = useCallback(
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (filters: any) => {
      setSearchParams((params: URLSearchParams) => {
        if (filters.category) {
          params.set('category', filters.category);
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
    category,
    deleteFilter,
    setFilters,
  };
}
