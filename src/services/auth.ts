import { RegisterFormFields } from '@/types';
import axios from './axios';
import { AxiosResponse } from 'axios';
import { User } from '@/types/apiCalls';

export const initializeCsrf = async () => {
  await axios.get('/sanctum/csrf-cookie');
};

export const register = async (
  data: RegisterFormFields,
): Promise<AxiosResponse<User>> => {
  await initializeCsrf();

  return await axios.post('/api/register', data);
};

export const verifyEmail = async (url: string): Promise<AxiosResponse> => {
  return await axios.get(url);
};
