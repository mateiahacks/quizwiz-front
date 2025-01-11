import Category from './Category';
import { CategoryFilterProps } from '@/types';

const CategoryFilters: React.FC<CategoryFilterProps> = ({
  categories,
  selected,
  handleSelect,
}) => {
  return (
    <div className='space-y-6 sm:space-y-3 pb-4'>
      <h2 className='text-xs font-bold font-[Inter]'>Categories</h2>
      <div className='flex flex-wrap items-center gap-y-5 sm:gap-y-2 gap-2'>
        {categories.map((category) => (
          <Category
            key={category.id}
            category={category}
            isSelected={selected.includes(category.id)}
            onClick={() => handleSelect(category)}
          />
        ))}
      </div>
    </div>
  );
};

export default CategoryFilters;
