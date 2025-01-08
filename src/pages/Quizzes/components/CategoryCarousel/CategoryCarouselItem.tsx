import { cn } from '@/helpers';
import { CarouselItemProps } from './types';

const CategoryCarouselItem: React.FC<CarouselItemProps> = ({
  item,
  onClick,
  isSelected = false,
}) => {
  return (
    <div
      className={cn(
        'font-bold cursor-pointer text-center text-sm text-gray',
        'h-14 flex items-center justify-center px-2',
        isSelected && 'text-black font-extrabold border-b-2 border-b-black',
      )}
      onClick={onClick}
    >
      {item.name}
    </div>
  );
};

export default CategoryCarouselItem;
