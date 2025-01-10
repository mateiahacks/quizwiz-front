import { DateSortIcon, DiamondIcon, SortArrow } from '@/components';
import SortOption from './SortOption';

const Sorts = () => {
  return (
    <div className='space-y-3 ml-1'>
      <SortOption label='A-Z' Icon={<SortArrow />} />
      <SortOption label='Z-A' Icon={<SortArrow className='rotate-180' />} />
      <SortOption label='Most popular' Icon={<DiamondIcon />} />
      <SortOption label='Newest' Icon={<DateSortIcon />} />
      <SortOption
        label='Oldest'
        Icon={<DateSortIcon className='rotate-180' />}
      />
    </div>
  );
};

export default Sorts;
