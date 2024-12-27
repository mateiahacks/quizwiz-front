import { ReactNode, useState } from 'react';
import { User } from '@/types';
import { AuthContext } from './AuthContext';
import { useMutation, useQuery } from 'react-query';
import { getUser, logout } from '@/services/auth';
import { GET_USER_QUERY_KEY } from '@/config';

const AuthContextProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const { mutate: mutateLogout } = useMutation({
    mutationFn: () => logout(),
    onSuccess: () => {
      setUser(null);
    },
  });
  useQuery({
    queryFn: () => getUser(),
    onSuccess: (res) => {
      setUser(res.data);
    },
    onError: () => {
      setUser(null);
    },
    queryKey: [GET_USER_QUERY_KEY],
  });

  const storeUser = (data: User) => {
    setUser(data);
  };

  const logoutUser = () => {
    mutateLogout();
  };

  return (
    <AuthContext.Provider value={{ user, logout: logoutUser, storeUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContextProvider;
