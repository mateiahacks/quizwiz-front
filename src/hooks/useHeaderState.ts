import { AuthContext } from '@/contexts';
import { useContext } from 'react';
import useToggle from './useToggle';

export default function useHeaderState() {
  const [showMenu, toggleShowMenu] = useToggle(false);
  const [showProfile, toggleShowProfile] = useToggle(false);
  const { user } = useContext(AuthContext);

  return {
    showMenu,
    toggleShowMenu,
    showProfile,
    toggleShowProfile,
    user,
  };
}
