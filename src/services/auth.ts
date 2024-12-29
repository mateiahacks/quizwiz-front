import {
  ForgotPasswordFormFields,
  LoginFormFields,
  RegisterFormFields,
} from '@/types';
import axios from './axios';
import { AxiosResponse } from 'axios';
import { ResetPasswordDto, User } from '@/types/apiCalls';

export const initializeCsrf = async () => {
  await axios.get('/sanctum/csrf-cookie');
};

export const register = async (
  data: RegisterFormFields,
): Promise<AxiosResponse<User>> => {
  await initializeCsrf();

  return await axios.post('/api/register', data);
};

export const login = async (
  data: LoginFormFields & { remember: boolean },
): Promise<AxiosResponse<User>> => {
  await initializeCsrf();

  return await axios.post('/api/login', data);
};

export const logout = async () => {
  await initializeCsrf();

  return await axios.post('/api/logout');
};

export const getUser = async () => {
  return await axios.get('/api/user');
};

export const forgotPassword = async (data: ForgotPasswordFormFields) => {
  await initializeCsrf();

  return await axios.post('/api/forgot-password', data);
};

export const resetPassword = async (data: ResetPasswordDto) => {
  await initializeCsrf();

  return await axios.post('/api/reset-password', data);
};

export const verifyEmail = async (url: string): Promise<AxiosResponse> => {
  return await axios.get(url);
};
