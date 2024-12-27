import { User } from '@/types';
import { createContext } from 'react';

const defaults = {
  user: null,
  storeUser: () => {},
  clearUser: () => {},
  logout: () => {},
};

export const AuthContext = createContext<{
  user: User | null;
  storeUser: (data: User) => void;
  clearUser: () => void;
  logout: () => void;
}>(defaults);
