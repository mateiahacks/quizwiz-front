import { AxiosResponse } from 'axios';
import axios from './axios';
import {
  Category,
  Difficulty,
  FilledQuestion,
  Quiz,
  QuizFilter,
} from '@/types';

export const fetchCategories = async (): Promise<AxiosResponse<Category[]>> => {
  return await axios.get('/api/categories');
};

export const fetchDifficulties = async (): Promise<
  AxiosResponse<Difficulty[]>
> => {
  return await axios.get('/api/difficulties');
};

export const filterQuizzes = async (
  filters: QuizFilter,
): Promise<AxiosResponse> => {
  return await axios.get('/api/quizzes', { params: filters });
};

export const fetchQuiz = async (id: number): Promise<AxiosResponse<Quiz>> => {
  const response = await axios.get(`/api/quizzes/${id}`);
  return response.data;
};

export const submitQuiz = async (data: {
  filledQuestions: FilledQuestion[];
  quiz_id: number;
  completion_time: number;
}) => {
  return await axios.post('/api/quizzes/submit-quiz', data);
};
