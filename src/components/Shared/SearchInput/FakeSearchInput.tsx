import { SearchIcon } from '@/components';

const FakeSearchInput: React.FC<{
  toggleShowSearch: () => void;
}> = ({ toggleShowSearch }) => {
  return (
    <div className='flex items-center gap-2' onClick={toggleShowSearch}>
      <SearchIcon />
      <p className='text-xs text-gray'>Search</p>
    </div>
  );
};

export default FakeSearchInput;
