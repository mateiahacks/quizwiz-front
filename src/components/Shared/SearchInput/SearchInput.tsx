import { forwardRef } from 'react';
import { Props } from './types';
import { XIcon } from '@/components';
import { SearchIcon } from '@/components';

const SearchInput = forwardRef<HTMLInputElement, Props>(
  ({ toggleShowSearch, ...props }, ref) => {
    return (
      <div className='flex items-center relative'>
        <SearchIcon className='absolute left-5 top-[0.85rem]' />
        <input
          ref={ref}
          type='text'
          className='border border-light-gray px-5 pl-10 h-10 rounded-l-lg text-xs'
          {...props}
        />
        <div
          onClick={toggleShowSearch}
          className='border border-l-0 rounded-r-lg border-light-gray w-10 h-10 flex items-center justify-center cursor-pointer'
        >
          <XIcon />
        </div>
      </div>
    );
  },
);

export default SearchInput;
