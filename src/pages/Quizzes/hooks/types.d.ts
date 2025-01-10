import { SortType } from '../components/Filter/types';

export type FilterArgument = {
  categories?: number[];
  levels?: number[];
  title?: string;
  my_quizzes?: boolean;
  not_completed?: boolean;
  sort?: SortType;
};
