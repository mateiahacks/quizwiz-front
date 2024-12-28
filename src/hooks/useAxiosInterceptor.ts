import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const useAxiosInterceptor = () => {
  const navigate = useNavigate();

  axios.interceptors.response.use(
    (response) => {
      return response;
    },
    (error) => {
      console.log('teest');
      if (error.code === 'ERR_NETWORK') {
        navigate('/500');
      }
      return console.error(error);
    },
  );
};

export default useAxiosInterceptor;
