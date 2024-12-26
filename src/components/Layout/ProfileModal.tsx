import { AuthContext } from '@/contexts';
import { useContext } from 'react';
import Modal from 'react-modal';

type Props = {
  isOpen: boolean;
  toggleIsOpen: () => void;
};

const Content = () => {
  const { user } = useContext(AuthContext);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  return (
    <div
      className='z-20 px-5 py-7 bg-white w-fit absolute right-10 -top-16 rounded-md shadow-md space-y-4'
      onClick={handleClick}
    >
      <img
        src='/assets/avatar.png'
        alt='avatar'
        className='w-10 h-10 object-cover object-center rounded-full cursor-pointer'
      />
      <div className='flex items-center gap-32'>
        <div>
          <p className='font-bold text-md'>{user?.name}</p>
          <p className='text-gray text-sm'>{user?.email}</p>
        </div>
        <img
          src='/assets/logout-icon.svg'
          alt='logout'
          className='cursor-pointer'
        />
      </div>
    </div>
  );
};

const ProfileModal = ({ isOpen, toggleIsOpen }: Props) => {
  return (
    <Modal
      isOpen={isOpen}
      overlayClassName='fixed w-full h-screen'
      className={'none'}
      ariaHideApp={false}
      shouldCloseOnOverlayClick={true}
      contentElement={() => <Content />}
      onRequestClose={toggleIsOpen}
    />
  );
};

export default ProfileModal;
