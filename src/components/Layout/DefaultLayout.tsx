import { Outlet } from 'react-router-dom';
import Header from './Header';
import { ReactNode } from 'react';
import Footer from './Footer';

type Props = {
  children?: ReactNode;
};

function DefaultLayout({ children }: Props) {
  return (
    <main className='w-full flex flex-col'>
      <Header />
      {children}
      <Outlet />
      <Footer />
    </main>
  );
}

export default DefaultLayout;
