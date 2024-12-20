import { useLocation } from 'react-router-dom';

const useAuth = () => {
  const location = useLocation();

  return {
    currentPath: location.pathname,
  };
};

export default useAuth;
