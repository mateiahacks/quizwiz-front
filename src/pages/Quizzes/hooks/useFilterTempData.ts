import { useToggle } from '@/hooks';
import { useFilterUrlData } from '.';

export default function useFilterTempData() {
  const [myQuizzes, toggleMyQuizzes] = useToggle(false);
  const [notCompleted, toggleNotCompleted] = useToggle(false);
  const { setFilters } = useFilterUrlData();

  const handleConfirm = () => {
    setFilters({ my_quizzes: myQuizzes, not_completed: notCompleted });
  };

  return {
    myQuizzes,
    toggleMyQuizzes,
    notCompleted,
    toggleNotCompleted,
    handleConfirm,
  };
}
