import { AuthContext } from '@/contexts';
import { useContext } from 'react';
import useToggle from './useToggle';
import { useLocation } from 'react-router-dom';

export default function useHeaderState() {
  const [showMenu, toggleShowMenu] = useToggle(false);
  const [showProfile, toggleShowProfile] = useToggle(false);
  const location = useLocation();
  const { user } = useContext(AuthContext);

  return {
    showMenu,
    toggleShowMenu,
    showProfile,
    toggleShowProfile,
    isActive: (path: string) => location.pathname === path,
    user,
  };
}
