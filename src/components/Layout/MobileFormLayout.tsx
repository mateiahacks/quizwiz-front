import { ReactNode } from 'react';

type Props = {
  children?: ReactNode;
};

const MobileFormLayout = ({ children }: Props) => {
  return (
    <div className='absolute md:relative md:flex md:flex-col md:bg-inherit md:h-full bottom-0 p-10 w-full h-[85%] z-10 rounded-t-3xl bg-white'>
      <img
        src='/assets/drag-line.svg'
        alt='drag-line'
        className='mx-auto -mt-5 mb-10 block md:hidden'
      />
      {children}
    </div>
  );
};

export default MobileFormLayout;
