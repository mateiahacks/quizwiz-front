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
