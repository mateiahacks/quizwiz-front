import { Category } from '@/types';

const Categories: React.FC<{ items: Category[] }> = ({ items }) => {
  return (
    <div className='flex items-center gap-5'>
      {items.map((category) => (
        <div key={category.id} className='flex'>
          <p className='text-purple font-bold text-sm'>{category.name}</p>
        </div>
      ))}
    </div>
  );
};

export default Categories;
