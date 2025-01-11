import { DateSortIcon, DiamondIcon, SortArrow } from '@/components';
import SortOption from './SortOption';
import { SortsProps } from '@/types';
import { SORT_TYPES } from '@/helpers';

const Sorts: React.FC<SortsProps> = ({ selected, setSelected }) => {
  return (
    <div className='space-y-3 ml-1'>
      <SortOption
        label='A-Z'
        Icon={<SortArrow />}
        isSelected={selected === SORT_TYPES.TITLE}
        onClick={() => setSelected(SORT_TYPES.TITLE)}
      />
      <SortOption
        label='Z-A'
        Icon={<SortArrow className='rotate-180' />}
        isSelected={selected === SORT_TYPES.TITLE_REVERSE}
        onClick={() => setSelected(SORT_TYPES.TITLE_REVERSE)}
      />
      <SortOption
        label='Most popular'
        Icon={<DiamondIcon />}
        isSelected={selected === SORT_TYPES.POPULARITY}
        onClick={() => setSelected(SORT_TYPES.POPULARITY)}
      />
      <SortOption
        label='Newest'
        Icon={<DateSortIcon />}
        isSelected={selected === SORT_TYPES.NEWEST}
        onClick={() => setSelected(SORT_TYPES.NEWEST)}
      />
      <SortOption
        label='Oldest'
        Icon={<DateSortIcon className='rotate-180' />}
        isSelected={selected === SORT_TYPES.OLDEST}
        onClick={() => setSelected(SORT_TYPES.OLDEST)}
      />
    </div>
  );
};

export default Sorts;
