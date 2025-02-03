const ResultRow: React.FC<{ label: string; children: React.ReactNode }> = ({
  label,
  children,
}) => {
  return (
    <div className='w-full py-2 flex flex-col gap-2 border-b border-b-light-gray text-sm'>
      <h1 className='text-dark-gray font-semibold'>{label}</h1>
      {children}
    </div>
  );
};

export default ResultRow;
