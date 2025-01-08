const TotalTime: React.FC<{ total_time: number }> = ({ total_time }) => {
  return (
    <div className='space-y-1'>
      <p className='font-bold text-xs font-[Inter]'>Total time</p>
      <p className='text-xs text-gray font-[Inter]'>
        {(total_time / 60).toFixed()}Minute
      </p>
    </div>
  );
};

export default TotalTime;
