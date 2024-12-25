import { Outlet } from 'react-router-dom';
import Header from './Header';

function DefaultLayout() {
  return (
    <main>
      <Header />
      <Outlet />
    </main>
  );
}

export default DefaultLayout;
