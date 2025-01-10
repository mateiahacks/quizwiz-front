import Category from './Category';
import { CategoryFilterProps } from './types';

const CategoryFilters: React.FC<CategoryFilterProps> = ({
  categories,
  selected,
  handleSelect,
}) => {
  return (
    <div className='space-y-3 border-b border-light-gray pb-4'>
      <h2 className='text-xs font-bold'>Categories</h2>
      <div className='flex flex-wrap items-center gap-2'>
        {categories.map((category) => (
          <Category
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
