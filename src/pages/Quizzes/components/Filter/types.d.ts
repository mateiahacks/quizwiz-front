import { Category, Difficulty } from '@/types';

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
  onClick?: () => void;
};
