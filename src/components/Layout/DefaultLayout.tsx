import { Outlet } from 'react-router-dom';
import Header from './Header';
import { ReactNode } from 'react';

type Props = {
  children?: ReactNode;
};

function DefaultLayout({ children }: Props) {
  return (
    <main className='h-screen'>
      <Header />
      {children}
      <Outlet />
    </main>
  );
}

export default DefaultLayout;
