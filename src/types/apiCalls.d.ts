import { ResetPasswordFormFields } from './formFields';

export type User = {
  id: number;
  name: string;
  email: string;
  email_verified_at: string;
  pivot: {
    quiz_id: string;
    user_id: string;
    completion_date: string;
    completion_time: number;
    points: number;
  };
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
  bg_color: string;
  text_color: string;
};

export type Quiz = {
  id: number;
  title: string;
  image?: string;
  difficulty_id: number;
  total_time: number;
  instructions: string;
  description: string;
  questions: Question[];
  created_at: string;
  categories: Category[];
  users: User[];
  total_points: number;
  difficulty: Difficulty;
};

export type Question = {
  id: number;
  quiz_id: number;
  content: string;
  points: number;
  correct_answer_count: number;
  answers: Answer[];
};

export type Answer = {
  id: number;
  question_id: number;
  content: string;
  is_correct: boolean;
};

export type QuizFilter = {
  'filter[categories]'?: string;
  'filter[difficulty_id]'?: string;
  'filter[title]'?: string;
  'filter[completedByMe]'?: boolean;
  'filter[notCompletedByMe]'?: boolean;
  sort?: string;
  page?: number;
};
