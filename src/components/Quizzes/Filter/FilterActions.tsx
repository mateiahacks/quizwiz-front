import { Button, XIcon } from '@/components';
import { FilterActionProps } from '@/types';
import { FilterButton } from '../FilterButton';
import FilterSearch from './FilterSearch';

const FilterActions: React.FC<FilterActionProps> = ({
  handleConfirm,
  toggleShowFilter,
  handleSearchChange,
  isFilterable,
  reset,
}) => {
  return (
    <div className='w-full flex items-center gap-3'>
      <FilterButton
        className='bg-black text-white max-w-24 min-w-24'
        onClick={handleConfirm}
      />
      <FilterSearch placeholder='Search' onChange={handleSearchChange} />
      {isFilterable && (
        <div className='flex items-center gap-5 w-72'>
          <Button
            variant='purple'
            size='sm'
            className='w-24 h-9 rounded-lg'
            onClick={() => {
              handleConfirm();
              toggleShowFilter();
            }}
          >
            Confirm
          </Button>
          <div className='h-4 border-r border-medium-gray'></div>
          <p
            className='text-gray text-xs cursor-pointer font-[Inter] text-nowrap'
            onClick={reset}
          >
            Reset all filters
          </p>
        </div>
      )}
      <XIcon className='w-5 cursor-pointer ml-1' onClick={toggleShowFilter} />
    </div>
  );
};

export default FilterActions;
