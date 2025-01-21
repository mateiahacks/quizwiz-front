const TimerInfoContainer: React.FC<{
  label: string;
  children: React.ReactNode;
}> = ({ label, children }) => {
  return (
    <div className='h-16 space-y-1 px-3 py-2 border border-light-gray rounded-lg bg-[#F8F8F9]'>
      <h1 className='text-sm font-bold'>{label}</h1>
      <div className='flex gap-4 font-inter'>{children}</div>
    </div>
  );
};

export default TimerInfoContainer;
