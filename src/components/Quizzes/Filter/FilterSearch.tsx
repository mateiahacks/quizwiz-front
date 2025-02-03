import { SearchIcon } from '@/components';
import React, { HTMLProps } from 'react';

const FilterSearch: React.FC<HTMLProps<HTMLInputElement>> = ({ ...props }) => {
  return (
    <div className='flex items-center relative w-full'>
      <SearchIcon className='absolute left-5 top-[0.85rem]' />
      <input
        type='text'
        className='border-0 sm:border border-light-gray px-5 pl-10 h-10 rounded-2xl text-xs w-full'
        {...props}
      />
    </div>
  );
};

export default FilterSearch;
