import { Config } from '@/types';
import { createContext } from 'react';

export const defaults: Config = {
  facebook: '',
  phone: '',
  email: '',
  linkedin: '',
  category_count: 0,
  quiz_count: 0,
};

export const ConfigContext = createContext<Config>(defaults);
