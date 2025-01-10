import { useToggle } from '@/hooks';
import { useFilterUrlData } from '.';
import { useQuery } from 'react-query';
import { GET_DIFFICULTIES_QUERY_KEY } from '@/config';
import { fetchDifficulties } from '@/services/quizzes';
import { useState } from 'react';
import { Difficulty } from '@/types';

export default function useFilterTempData() {
  const [myQuizzes, toggleMyQuizzes] = useToggle(false);
  const [notCompleted, toggleNotCompleted] = useToggle(false);
  const [selectedLevels, setSelectedLevels] = useState<number[]>([]);
  const { setFilters } = useFilterUrlData();

  const { data: difficultiesResponse } = useQuery({
    queryKey: [GET_DIFFICULTIES_QUERY_KEY],
    queryFn: fetchDifficulties,
  });

  console.log(selectedLevels);

  const handleLevelSelect = (level: Difficulty) => {
    setSelectedLevels((prevState) => {
      if (prevState.includes(level.id)) {
        return prevState.filter((e) => e !== level.id);
      }
      return [...prevState, level.id];
    });
  };

  const handleConfirm = () => {
    setFilters({
      my_quizzes: myQuizzes,
      not_completed: notCompleted,
      levels: selectedLevels,
    });
  };

  return {
    myQuizzes,
    toggleMyQuizzes,
    notCompleted,
    toggleNotCompleted,
    handleConfirm,
    selectedLevels,
    handleLevelSelect,
    difficulties: difficultiesResponse ? difficultiesResponse.data : [],
  };
}
