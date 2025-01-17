import { MenuIcon } from '../Icons';
import MenuModal from './MenuModal';
import { Link } from 'react-router-dom';
import { Button } from '@/components/Button';
import { useHeaderState } from '@/hooks';
import ProfilePopup from './ProfilePopup';
import { SearchInput } from '@/components';
import { FakeSearchInput } from '@/components';
import { cn } from '@/helpers';

function Header() {
  const {
    showMenu,
    toggleShowMenu,
    showProfile,
    toggleShowProfile,
    showSearch,
    toggleShowSearch,
    user,
    isActive,
    isAuth,
    handleSearchChange,
    searchInputRef,
  } = useHeaderState();

  return (
    <div
      className={cn(
        'w-full flex items-center justify-between border-b border-[#F2F4F7] h-20 px-5 md:px-20 fixed z-20',
        !isAuth && 'bg-white',
      )}
    >
      <div className='flex items-center gap-16'>
        <Link to={'/'}>
          <img
            src='/assets/logo.png'
            alt='quizwiz logo'
            className='w-20 cursor-pointer'
          />
        </Link>
        <Link to={'/quizzes'} className='hidden md:flex items-center gap-2'>
          {isActive('/quizzes') && (
            <div className='w-2 h-2 rounded-full bg-purple'></div>
          )}
          <p className='text-gray font-bold text-md'>Quizzes</p>
        </Link>
      </div>
      <div className='flex items-center gap-5'>
        {isActive('/quizzes') && (
          <>
            {showSearch && (
              <div className='block md:hidden absolute bg-white w-full h-full left-0 top-0'></div>
            )}
            {!showSearch && (
              <FakeSearchInput toggleShowSearch={toggleShowSearch} />
            )}
            {showSearch && (
              <SearchInput
                ref={searchInputRef}
                onChange={handleSearchChange}
                toggleShowSearch={toggleShowSearch}
                placeholder='Search'
              />
            )}
          </>
        )}
        {!user && (
          <div className='items-center gap-5 hidden md:flex'>
            <Link to={'/register'}>
              <Button size='sm' className='w-24'>
                Sign up
              </Button>
            </Link>
            <Link to={'/login'}>
              <Button variant='light' size='sm' className='w-24'>
                Log in
              </Button>
            </Link>
          </div>
        )}
        {user && (
          <img
            src='/assets/avatar.png'
            alt='avatar'
            className='w-10 h-10 object-cover object-center rounded-full cursor-pointer hidden md:block'
            onClick={toggleShowProfile}
          />
        )}
      </div>
      <MenuIcon
        className='block md:hidden cursor-pointer'
        onClick={toggleShowMenu}
      />
      <MenuModal isOpen={showMenu} toggleIsOpen={toggleShowMenu} />
      {showProfile && (
        <ProfilePopup isOpen={showProfile} toggleIsOpen={toggleShowProfile} />
      )}
    </div>
  );
}

export default Header;
