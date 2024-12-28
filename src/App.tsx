import { Outlet } from 'react-router-dom';
import { AuthContextProvider } from './contexts';

function App() {
  return (
    <AuthContextProvider>
      <Outlet />
    </AuthContextProvider>
  );
}

export default App;
