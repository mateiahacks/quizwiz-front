import { ReactNode } from 'react';
import { ConfigContext } from './ConfigContext';
import { useQuery } from 'react-query';
import { getConfigs } from '@/services/configs';
import { GET_CONFIGS_QUERY_KEY } from '@/config';

const ConfigContextProvider = ({ children }: { children: ReactNode }) => {
  const { data } = useQuery({
    queryKey: [GET_CONFIGS_QUERY_KEY],
    queryFn: () => getConfigs(),
  });

  console.log(data);

  if (!data) {
    return null;
  }

  return (
    <ConfigContext.Provider value={data.data}>
      {children}
    </ConfigContext.Provider>
  );
};

export default ConfigContextProvider;
