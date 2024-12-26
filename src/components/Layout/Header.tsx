import { useToggle } from '@/hooks';
import { MenuIcon } from '../Icons';
import MenuModal from './MenuModal';
import { Link } from 'react-router-dom';
import { Button } from '@/components/Button';
import { useContext } from 'react';
import { AuthContext } from '@/contexts';

function Header() {
  const [showMenu, toggleShowMenu] = useToggle(false);
  const { user } = useContext(AuthContext);

  console.log(user);

  return (
    <div className='w-full flex items-center justify-between bg-white border-b border-[#F2F4F7] h-20 px-5 md:px-20'>
      <div className='flex items-center gap-16'>
        <Link to={'/'}>
          <img
            src='/assets/logo.png'
            alt='quizwiz logo'
            className='w-20 cursor-pointer'
          />
        </Link>
        <Link to={'/quizzes'} className='hidden md:block'>
          <p className='text-gray font-bold text-md'>Quizzes</p>
        </Link>
      </div>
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
        />
      )}
      <MenuIcon
        className='block md:hidden cursor-pointer'
        onClick={toggleShowMenu}
      />
      <MenuModal isOpen={showMenu} toggleIsOpen={toggleShowMenu} />
    </div>
  );
}

export default Header;
