import { AuthContext } from '@/contexts';
import { useClickAway } from '@/hooks';
import { useContext, useRef } from 'react';

type Props = {
  isOpen?: boolean;
  toggleIsOpen: () => void;
};

const ProfilePopup = ({ toggleIsOpen }: Props) => {
  const { user, logout } = useContext(AuthContext);
  const ref = useRef(null);
  useClickAway(ref, toggleIsOpen);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  const _logout = () => {
    logout();
    toggleIsOpen();
  };

  return (
    <div
      className='z-20 px-5 py-7 bg-white w-fit absolute right-10 top-5 rounded-md shadow-md space-y-4'
      onClick={handleClick}
      ref={ref}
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
          onClick={_logout}
        />
      </div>
    </div>
  );
};

export default ProfilePopup;
