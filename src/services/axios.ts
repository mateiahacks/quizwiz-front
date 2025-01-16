import axios, { AxiosError } from 'axios';

const instance = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_URL,
  withCredentials: true,
  withXSRFToken: true,
});

instance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error: AxiosError) => {
    if (error.code === 'ERR_NETWORK' || error.status === 500) {
      window.location.href = '/500';
    }
    if (error.status === 404) {
      window.location.href = '/404';
    }
    const { response } = error;
    console.log(response);
    throw error;
  },
);

export default instance;
