import { Button } from '@/components';
import FilterIcon from '@/components/Icons/FilterIcon';
import { cn } from '@/helpers';

const FilterButton: React.FC<{
  onClick?: () => void;
  filterCount?: number;
  className?: string;
}> = ({ onClick, className, filterCount }) => {
  return (
    <Button
      className={cn(
        'bg-white text-gray border border-gray flex items-center gap-3 w-24 rounded-lg',
        className,
        Number(filterCount) > 0 &&
          'border-black border-[0.125rem] text-black font-bold',
      )}
      size='sm'
      onClick={onClick}
    >
      <FilterIcon
        fill={className ? 'white' : Number(filterCount) > 0 ? 'black' : null}
      />

      <p>Filter</p>
    </Button>
  );
};

export default FilterButton;
