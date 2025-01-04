import { AxiosResponse } from 'axios';
import axios from './axios';
import { Category } from '@/types';

export const fetchCategories = async (): Promise<AxiosResponse<Category[]>> => {
  return await axios.get('/api/categories');
};
