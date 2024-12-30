import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import { DefaultLayoutProps } from './types';

const DefaultLayout: React.FC<DefaultLayoutProps> = ({ children }) => {
  return (
    <main className='w-full flex flex-col'>
      <Header />
      {children}
      <Outlet />
      <Footer />
    </main>
  );
};

export default DefaultLayout;
