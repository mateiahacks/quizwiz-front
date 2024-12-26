import { User } from '@/types';
import { createContext } from 'react';

const defaults = {
  user: null,
  storeUser: () => {},
  clearUser: () => {},
};

export const AuthContext = createContext<{
  user: User | null;
  storeUser: (data: User) => void;
  clearUser: () => void;
}>(defaults);
