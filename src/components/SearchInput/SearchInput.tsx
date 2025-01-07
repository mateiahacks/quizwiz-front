import { forwardRef } from 'react';
import { Props } from './types';

const SearchInput = forwardRef<HTMLInputElement, Props>(({ ...props }, ref) => {
  return (
    <div>
      <input ref={ref} type='text' className='border px-5 h-9' {...props} />
    </div>
  );
});

export default SearchInput;
