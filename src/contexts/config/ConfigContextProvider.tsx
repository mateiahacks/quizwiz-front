import { ReactNode, useState } from 'react';
import { ConfigContext, defaults } from './ConfigContext';
import { useQuery } from 'react-query';
import { getConfigs } from '@/services/configs';
import { GET_CONFIGS_QUERY_KEY } from '@/config';
import { Config } from '@/types';
import { useLocation } from 'react-router-dom';

const ConfigContextProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [config, setConfig] = useState<Config>(defaults);
  const location = useLocation();

  useQuery({
    queryKey: [GET_CONFIGS_QUERY_KEY],
    queryFn: () => getConfigs(),
    onSuccess: (res) => setConfig(res.data),
    enabled: location.pathname !== '/500',
  });

  return (
    <ConfigContext.Provider value={config}>{children}</ConfigContext.Provider>
  );
};

export default ConfigContextProvider;
