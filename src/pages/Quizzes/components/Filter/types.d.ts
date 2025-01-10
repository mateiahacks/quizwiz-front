import { Difficulty } from '@/types';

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
  onClick?: () => void;
};
