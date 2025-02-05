import { useClickAway } from '@/hooks';
import { useFilterUrlData } from '.';
import { useQuery } from 'react-query';
import { GET_CATEGOIRES_QUERY_KEY, GET_DIFFICULTIES_QUERY_KEY } from '@/config';
import { fetchCategories, fetchDifficulties } from '@/services/quizzes';
import { ChangeEvent, useContext, useRef, useState } from 'react';
import { Category, Difficulty, MobileTab } from '@/types';
import { SortType } from '@/types';
import { AuthContext } from '@/contexts';

export default function useFilterTempData({
  toggleShowFilter,
}: {
  toggleShowFilter: () => void;
}) {
  const {
    myQuizzes: storedMyQuizzes,
    notCompleted: storedNotCompleted,
    levels: storedLevels,
    categories: storedCategories,
    sort: storedSort,
    resetFilter: resetSearchURL,
  } = useFilterUrlData();

  const [myQuizzes, setMyQuizzes] = useState<boolean>(
    storedMyQuizzes ? storedMyQuizzes : false,
  );
  const [notCompleted, setNotCompleted] = useState<boolean>(
    storedNotCompleted ? storedNotCompleted : false,
  );
  const [selectedLevels, setSelectedLevels] = useState<number[]>(
    storedLevels ? storedLevels.split(',').map((e) => Number(e)) : [],
  );
  const [selectedCategories, setSelectedCategories] = useState<number[]>(
    storedCategories ? storedCategories.split(',').map((e) => Number(e)) : [],
  );
  const [selectedSort, setSelectedSort] = useState<SortType>(
    storedSort !== null ? storedSort : undefined,
  );

  const [mobileTab, setMobileTab] = useState<MobileTab>('filter');

  const { user } = useContext(AuthContext);

  const { setFilters } = useFilterUrlData();

  const [levels, setLevels] = useState<Difficulty[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  const isFilterable = [
    myQuizzes,
    notCompleted,
    selectedLevels.length > 0,
    selectedCategories.length > 0,
    selectedSort !== null && selectedSort !== undefined,
  ].includes(true);

  const filterRef = useRef(null);
  useClickAway(filterRef, toggleShowFilter);

  const { data: levelsResponse } = useQuery({
    queryKey: [GET_DIFFICULTIES_QUERY_KEY],
    queryFn: fetchDifficulties,
    onSuccess: (res) => {
      setLevels(res.data);
    },
  });

  const { data: categoriesResponse } = useQuery({
    queryKey: [GET_CATEGOIRES_QUERY_KEY],
    queryFn: fetchCategories,
    onSuccess: (res) => {
      setCategories(res.data);
    },
  });

  const handleToggleMyQuizzes = () => {
    setMyQuizzes((prevState) => {
      if (!prevState) {
        setNotCompleted(false);
      }
      return true;
    });
  };

  const handleToggleNotCompleted = () => {
    setNotCompleted((prevState) => {
      if (!prevState) {
        setMyQuizzes(false);
      }
      return true;
    });
  };

  const handleLevelSelect = (level: Difficulty) => {
    setSelectedLevels((prevState) => {
      if (prevState.includes(level.id)) {
        return prevState.filter((e) => e !== level.id);
      }
      return [...prevState, level.id];
    });
  };

  const handleCategorySelect = (category: Category) => {
    setSelectedCategories((prevState) => {
      if (prevState.includes(category.id)) {
        return prevState.filter((e) => e !== category.id);
      }
      return [...prevState, category.id];
    });
  };

  const handleReset = () => {
    if (myQuizzes) {
      setMyQuizzes(false);
    }
    if (notCompleted) {
      setNotCompleted(false);
    }
    setSelectedLevels([]);
    setSelectedCategories([]);
    setSelectedSort(undefined);
    resetSearchURL();
  };

  const handleConfirm = () => {
    setFilters({
      my_quizzes: myQuizzes,
      not_completed: notCompleted,
      levels: selectedLevels,
      categories: selectedCategories,
      sort: selectedSort,
    });
  };

  const handleFilterSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    setCategories((prevState) => {
      if (!e.target.value) {
        return categoriesResponse?.data as Category[];
      }
      return prevState.filter((element) =>
        element.name.toLowerCase().includes(e.target.value.toLowerCase()),
      );
    });
    setLevels((prevState) => {
      if (!e.target.value) {
        return levelsResponse?.data as Difficulty[];
      }
      return prevState.filter((element) =>
        element.name.toLowerCase().includes(e.target.value.toLowerCase()),
      );
    });
  };

  return {
    myQuizzes,
    toggleMyQuizzes: handleToggleMyQuizzes,
    toggleNotCompleted: handleToggleNotCompleted,
    notCompleted,
    handleConfirm,
    selectedLevels,
    handleLevelSelect,
    handleCategorySelect,
    selectedCategories,
    selectedSort,
    setSelectedSort,
    handleReset,
    handleFilterSearchChange,
    mobileTab,
    setMobileTab,
    difficulties: levels,
    categories: categories,
    filterRef,
    isFilterable,
    user,
  };
}
