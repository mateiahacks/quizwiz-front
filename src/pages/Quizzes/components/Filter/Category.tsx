import { cn } from '@/helpers';
import { CategoryProps } from '@/types';

const Category: React.FC<CategoryProps> = ({
  category,
  isSelected,
  onClick,
}) => {
  return (
    <div
      className={cn(
        'text-xs rounded-2xl px-3 py-1 cursor-pointer text-gray',
        isSelected && 'bg-black text-white',
      )}
      onClick={onClick}
    >
      <p className='font-semibold font-[Inter]'>{category.name}</p>
    </div>
  );
};

export default Category;
