import { AxiosResponse } from 'axios';
import axios from './axios';
import { Config } from '@/types';

export const getConfigs = async (): Promise<AxiosResponse<Config>> => {
  return await axios.get('/api/config');
};
