import { cn } from '@/helpers';
import { MobileTab } from '@/types';

const MobileFilterNavigation: React.FC<{
  tab: MobileTab;
  setTab: React.Dispatch<React.SetStateAction<MobileTab>>;
}> = ({ tab, setTab }) => {
  return (
    <div className='text-sm flex border border-light-gray rounded-3xl h-14 my-6 w-[95%] m-auto bg-light-gray text-medium-gray'>
      <div
        onClick={() => setTab('filter')}
        className={cn(
          'w-full h-full flex items-center justify-center font-semibold',
          tab === 'filter' &&
            'border-r-2 border-light-gray rounded-3xl text-purple bg-white',
        )}
      >
        Filter
      </div>
      <div
        onClick={() => setTab('sort')}
        className={cn(
          'w-full h-full flex items-center justify-center font-semibold',
          tab === 'sort' &&
            'border-l-2 border-light-gray rounded-3xl text-purple bg-white',
        )}
      >
        Sorting
      </div>
    </div>
  );
};

export default MobileFilterNavigation;
