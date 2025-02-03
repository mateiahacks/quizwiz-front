import { AuthContext } from '@/contexts';
import { useClickAway } from '@/hooks';
import { useContext, useRef } from 'react';

export default function useProfilePopup(toggleIsOpen: () => void) {
  const { user, logout } = useContext(AuthContext);
  const ref = useRef(null);
  useClickAway(ref, toggleIsOpen);

  return {
    user,
    ref,
    logout: () => {
      logout();
      toggleIsOpen();
    },
  };
}
