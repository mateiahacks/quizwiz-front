import Modal from 'react-modal';
import CloseIcon from '../Icons/CloseIcon';
import { Button } from '@/components/Button';
import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '@/contexts';

type Props = {
  isOpen: boolean;
  toggleIsOpen: () => void;
};

const Content = ({ toggleIsOpen }: { toggleIsOpen: () => void }) => {
  const { user, clearUser } = useContext(AuthContext);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  return (
    <div
      className='absolute px-7 pb-7 pt-2 w-[70%] flex flex-col gap-4 bg-white'
      onClick={handleClick}
    >
      <div className='flex items-center justify-between w-full border-b border-light-gray py-5'>
        <img src='/assets/logo.png' alt='quizwiz logo' />
        <CloseIcon onClick={toggleIsOpen} className='cursor-pointer' />
      </div>
      <div className='mb-3 py-3 border-b border-light-gray'>
        <Link to={'/quizzes'}>
          <p className='font-bold cursor-pointer'>Quizzes</p>
        </Link>
      </div>
      {!user && (
        <>
          <Link to={'/register'}>
            <Button size='sm'>Sign up</Button>
          </Link>
          <Link to={'/login'}>
            <Button size='sm' variant='light'>
              Log in
            </Button>
          </Link>
        </>
      )}
      {user && (
        <>
          <div className='flex items-center gap-5 mb-3 pb-3 border-b border-light-gray'>
            <img
              src='/assets/avatar.png'
              alt='avatar'
              className='w-14 h-14 object-cover object-center rounded-full cursor-pointer'
            />
            <div>
              <p className='font-bold text-md'>{user.name}</p>
              <p className='text-gray text-sm'>{user.email}</p>
            </div>
          </div>
          <Button size='sm' variant='light' onClick={clearUser}>
            Log out
          </Button>
        </>
      )}
    </div>
  );
};

const MenuModal = ({ isOpen, toggleIsOpen }: Props) => {
  return (
    <Modal
      isOpen={isOpen}
      overlayClassName='modal-overlay block md:hidden'
      ariaHideApp={false}
      className={'none'}
      contentElement={() => <Content toggleIsOpen={toggleIsOpen} />}
      shouldCloseOnOverlayClick={true}
      onRequestClose={toggleIsOpen}
    />
  );
};

export default MenuModal;
