import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import { DefaultLayoutProps } from './types';
import { ConfigContextProvider } from '@/contexts';

const DefaultLayout: React.FC<DefaultLayoutProps> = ({ children }) => {
  return (
    <ConfigContextProvider>
      <main className='w-full flex flex-col'>
        <Header />
        {children}
        <Outlet />
        <Footer />
      </main>
    </ConfigContextProvider>
  );
};

export default DefaultLayout;
