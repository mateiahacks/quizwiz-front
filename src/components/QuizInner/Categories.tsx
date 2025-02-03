import { cn } from '@/helpers';
import { Category } from '@/types';

const Categories: React.FC<{ items: Category[]; className?: string }> = ({
  items,
  className,
}) => {
  return (
    <div className={cn('flex items-center gap-5', className)}>
      {items.map((category) => (
        <div key={category.id} className='flex'>
          <p className='text-purple font-bold text-sm'>{category.name}</p>
        </div>
      ))}
    </div>
  );
};

export default Categories;
