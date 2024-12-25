import { MenuIcon } from '../Icons';

function Header() {
  return (
    <div className='w-full flex items-center justify-between bg-white border-b border-[#F2F4F7] h-20 px-5'>
      <img src='/assets/logo.png' alt='quizwiz logo' className='w-24' />
      <MenuIcon className='block md:hidden cursor-pointer' />
    </div>
  );
}

export default Header;
