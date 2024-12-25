import { useToggle } from '@/hooks';
import { MenuIcon } from '../Icons';
import MenuModal from './MenuModal';

function Header() {
  const [showMenu, toggleShowMenu] = useToggle(false);

  return (
    <div className='w-full flex items-center justify-between bg-white border-b border-[#F2F4F7] h-20 px-5'>
      <img src='/assets/logo.png' alt='quizwiz logo' className='w-24' />
      <MenuIcon
        className='block md:hidden cursor-pointer'
        onClick={toggleShowMenu}
      />
      <MenuModal isOpen={showMenu} toggleIsOpen={toggleShowMenu} />
    </div>
  );
}

export default Header;
