import { Category, Difficulty } from '@/types';
import { SORT_TYPES } from '@/helpers';
import { ChangeEvent } from 'react';

export type CompletionFilterProps = {
  myQuizzes?: boolean;
  notCompleted?: boolean;
  toggleMyQuizzes?: () => void;
  toggleNotCompleted?: () => void;
};

export type DifficultyFilterProps = {
  difficulties: Difficulty[];
  selected: number[];
  handleSelect: (level: Difficulty) => void;
};

export type DifficultyProps = {
  difficulty: Difficulty;
  isSelected?: boolean;
  onClick: () => void;
};

export type CategoryFilterProps = {
  categories: Category[];
  selected: number[];
  handleSelect: (category: Category) => void;
};

export type CategoryProps = {
  category: Category;
  isSelected: boolean;
  onClick: () => void;
};

export type SortOptionProps = {
  Icon?: React.ReactNode;
  label?: string;
  isSelected?: boolean;
  onClick?: () => void;
};

export type SortType =
  | SORT_TYPES.TITLE
  | SORT_TYPES.TITLE_REVERSE
  | SORT_TYPES.POPULARITY
  | SORT_TYPES.NEWEST
  | SORT_TYPES.OLDEST
  | undefined;

export type MobileTab = 'filter' | 'sort';

export type SortsProps = {
  selected: SortType;
  setSelected: React.Dispatch<React.SetStateAction<SortType>>;
};

export type FilterActionProps = {
  handleConfirm: () => void;
  reset: () => void;
  toggleShowFilter: () => void;
  handleSearchChange: (e: ChangeEvent<HTMLInputElement>) => void;
  isFilterable: boolean;
};

export type FilterArgument = {
  categories?: number[];
  levels?: number[];
  title?: string;
  my_quizzes?: boolean;
  not_completed?: boolean;
  sort?: SortType;
};
