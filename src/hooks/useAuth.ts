import { AuthContext } from '@/contexts';
import { useContext, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const useAuth = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const navigateBack = () => {
    navigate(-1);
  };

  useEffect(() => {
    if (user) {
      navigate('/');
    }
  }, [user, navigate]);

  return {
    currentPath: location.pathname,
    navigateBack,
  };
};

export default useAuth;
