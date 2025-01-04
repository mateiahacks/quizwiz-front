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
