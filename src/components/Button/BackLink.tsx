import { useNavigate } from 'react-router-dom';
import { ArrowIcon } from '../Icons';
import { cn } from '@/helpers';

type Props = {
  className?: string;
};

function BackLink({ className }: Props) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate('/')}
      className={cn(
        'z-50 absolute top-8 left-16 items-center gap-4 text-[#667085] text-md cursor-pointer hidden md:flex',
        className,
      )}
    >
      <ArrowIcon className='-mr-1' />
      <p>Back</p>
    </div>
  );
}

export default BackLink;
