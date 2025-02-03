import { useCallback } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { FilterArgument } from '@/types';

export default function useQuizFilter() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const categories = searchParams.get('categories');
  const levels = searchParams.get('levels');
  const title = searchParams.get('title');
  const myQuizzes = JSON.parse(searchParams.get('my_quizzes')!);
  const notCompleted = JSON.parse(searchParams.get('not_completed')!);
  const sort = searchParams.get('sort');

  const setFilters = useCallback(
    (filters: FilterArgument) => {
      setSearchParams((params: URLSearchParams) => {
        if (filters.categories) {
          params.set('categories', filters.categories.toString());
        }
        if (filters.levels) {
          params.set('levels', filters.levels.toString());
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
        if (filters.sort !== undefined) {
          params.set('sort', filters.sort);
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

  const resetFilter = () => {
    navigate({ search: '' });
  };

  return {
    categories,
    levels,
    title,
    sort,
    myQuizzes,
    notCompleted,
    deleteFilter,
    resetFilter,
    setFilters,
  };
}
