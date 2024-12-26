import { ReactNode, useEffect, useState } from 'react';
import { User } from '@/types';
import { AuthContext } from './AuthContext';

const AuthContextProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  const storeUser = (data: User) => {
    setUser(data);
    localStorage.setItem('user', JSON.stringify(data));
  };

  const clearUser = () => {
    localStorage.removeItem('user');
    setUser(null);
  };

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  return (
    <AuthContext.Provider value={{ user, storeUser, clearUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContextProvider;
