import React from 'react';
import useProfilePopup from './hooks/ueProfilePopup';
import { ModalProps } from '@/types/components';

const ProfilePopup: React.FC<ModalProps> = ({ toggleIsOpen }) => {
  const { ref, logout, user } = useProfilePopup(toggleIsOpen);

  return (
    <div
      className='z-20 px-5 py-7 bg-white w-fit absolute right-10 top-5 rounded-md shadow-md space-y-4'
      onClick={(e) => e.stopPropagation()}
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
          onClick={logout}
        />
      </div>
    </div>
  );
};

export default ProfilePopup;
