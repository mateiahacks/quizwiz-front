import { AuthContext } from '@/contexts';
import { useContext } from 'react';
import { useLocation } from 'react-router-dom';

const useAuth = () => {
  const location = useLocation();
  const { user } = useContext(AuthContext);

  return {
    currentPath: location.pathname,
    user,
  };
};

export default useAuth;
