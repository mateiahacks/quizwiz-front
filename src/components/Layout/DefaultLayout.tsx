import { Outlet } from 'react-router-dom';
import Header from './Header';
import { ReactNode } from 'react';

type Props = {
  children?: ReactNode;
};

function DefaultLayout({ children }: Props) {
  return (
    <main className='w-full flex flex-col'>
      <Header />
      {children}
      <Outlet />
    </main>
  );
}

export default DefaultLayout;
