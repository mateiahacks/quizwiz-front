import { AuthContext } from '@/contexts';
import { useContext, useRef } from 'react';
import useToggle from './useToggle';
import { useLocation } from 'react-router-dom';
import { useFilterUrlData } from '@/pages/Quizzes/hooks';

export default function useHeaderState() {
  const [showMenu, toggleShowMenu] = useToggle(false);
  const [showProfile, toggleShowProfile] = useToggle(false);
  const [showSearch, toggleShowSearch] = useToggle(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const location = useLocation();
  const { user } = useContext(AuthContext);
  const { setFilters } = useFilterUrlData();
  const lastSearchChange = useRef<NodeJS.Timeout | null>();

  const handleSearchChange = () => {
    if (lastSearchChange.current) {
      clearTimeout(lastSearchChange.current);
    }
    lastSearchChange.current = setTimeout(() => {
      lastSearchChange.current = null;
      setFilters({ title: searchInputRef.current?.value });
    }, 500);
  };

  return {
    showMenu,
    toggleShowMenu,
    showProfile,
    toggleShowProfile,
    showSearch,
    toggleShowSearch,
    isActive: (path: string) => location.pathname === path,
    isAuth:
      location.pathname === '/login' ||
      location.pathname === '/register' ||
      location.pathname === '/forgot-password' ||
      location.pathname === '/reset-password',
    user,
    searchInputRef,
    handleSearchChange,
  };
}
