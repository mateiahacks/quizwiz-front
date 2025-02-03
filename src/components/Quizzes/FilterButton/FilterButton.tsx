import { Button } from '@/components';
import FilterIcon from '@/components/Icons/FilterIcon';
import { cn } from '@/helpers';

const FilterButton: React.FC<{
  onClick?: () => void;
  className?: string;
}> = ({ onClick, className }) => {
  return (
    <Button
      className={cn(
        'bg-white text-gray border border-gray flex items-center gap-3 w-24 rounded-lg',
        className,
      )}
      size='sm'
      onClick={onClick}
    >
      <FilterIcon fill={className ? 'white' : null} />
      <p>Filter</p>
    </Button>
  );
};

export default FilterButton;
