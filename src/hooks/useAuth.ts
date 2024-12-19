import { useLocation } from 'react-router-dom';

export const useAuth = () => {
  const location = useLocation();

  return {
    currentPath: location.pathname,
  };
};
