import { useLocation, useNavigate } from 'react-router-dom';

const useAuth = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const navigateBack = () => {
    navigate(-1);
  };

  return {
    currentPath: location.pathname,
    navigateBack,
  };
};

export default useAuth;
