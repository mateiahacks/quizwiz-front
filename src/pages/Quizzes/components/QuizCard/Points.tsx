import PointsIcon from '@/components/Icons/PointsIcon';

const Points: React.FC<{ points: number; total_points: number }> = ({
  points,
  total_points,
}) => {
  return (
    <div className='flex items-center gap-2'>
      <PointsIcon className='w-11' />
      <div className='space-y-1'>
        <p className='font-[Inter] font-bold text-xs'>Points</p>
        <p className='font-[Inter] text-gray text-xs'>
          {points}/{total_points}
        </p>
      </div>
    </div>
  );
};

export default Points;
