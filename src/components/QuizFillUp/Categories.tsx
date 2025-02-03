import { PinIcon } from '@/components';
import { cn } from '@/helpers';
import { Category } from '@/types';

const Categories: React.FC<{ items: Category[] }> = ({ items }) => {
  return (
    <div className={cn('flex items-center gap-3')}>
      <PinIcon />
      <div className='flex items-center gap-4'>
        {items.map((category) => (
          <div key={category.id} className='flex'>
            <p className='text-regular-gray font-bold text-xs'>
              {category.name}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Categories;
