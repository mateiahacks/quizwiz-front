import { ResetPasswordFormFields } from './formFields';

export type User = {
  id: number;
  name: string;
  email: string;
};

export type ResetPasswordDto = {
  emai: string;
  token: string;
} & ResetPasswordFormFields;

export type Config = {
  email: string;
  phone: string;
  facebook: string;
  linkedin: string;
  quiz_count: number;
  category_count: number;
};

export type Category = {
  id: number;
  name: string;
};

export type Difficulty = {
  id: number;
  name: string;
  bg_color: string | null;
  text_color: string | null;
};

export type Quiz = {
  id: number;
  title: string;
  image: string;
  difficulty_id: number;
  total_time: number;
  instructions: string;
  created_at: string;
  categories: Category[];
  users: User[];
  difficulty: Difficulty;
};

export type QuizFilter = {
  'filter[categories]'?: string;
};
