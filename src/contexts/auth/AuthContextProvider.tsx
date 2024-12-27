import { ReactNode, useEffect, useState } from 'react';
import { User } from '@/types';
import { AuthContext } from './AuthContext';
import { useMutation } from 'react-query';
import { logout } from '@/services/auth';

const AuthContextProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const { mutate: mutateLogout } = useMutation({
    mutationFn: () => logout(),
    onSuccess: () => {
      clearUser();
    },
  });

  const storeUser = (data: User) => {
    setUser(data);
    localStorage.setItem('user', JSON.stringify(data));
  };

  const clearUser = () => {
    localStorage.removeItem('user');
    setUser(null);
  };

  const logoutUser = () => {
    mutateLogout();
  };

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, storeUser, clearUser, logout: logoutUser }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContextProvider;
