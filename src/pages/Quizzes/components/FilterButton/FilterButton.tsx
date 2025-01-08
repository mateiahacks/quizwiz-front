import { Button } from '@/components';
import FilterIcon from '@/components/Icons/FilterIcon';

const FilterButton = () => {
  return (
    <Button
      className='bg-white text-gray border border-gray flex items-center gap-3 w-24 rounded-lg'
      size='sm'
    >
      <FilterIcon />
      <p>Filter</p>
    </Button>
  );
};

export default FilterButton;
