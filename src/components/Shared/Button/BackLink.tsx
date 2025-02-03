import { useNavigate } from 'react-router-dom';
import { ArrowIcon } from '@/components';
import { cn } from '@/helpers';

const BackLink: React.FC<{ className?: string }> = ({ className }) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(-1)}
      className={cn(
        'z-50 absolute top-8 left-16 items-center gap-4 text-[#667085] text-md cursor-pointer hidden md:flex',
        className,
      )}
    >
      <ArrowIcon className='-mr-1' />
      <p>Back</p>
    </div>
  );
};

export default BackLink;
