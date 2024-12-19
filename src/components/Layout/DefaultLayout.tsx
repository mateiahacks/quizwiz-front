import { Outlet } from 'react-router-dom';

function DefaultLayout() {
  return (
    <main>
      <h1>Default Layout</h1>
      <Outlet />
    </main>
  );
}

export default DefaultLayout;
