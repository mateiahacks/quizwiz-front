const TotalUsers: React.FC<{ total_users: number }> = ({ total_users }) => {
  return (
    <div className='space-y-1'>
      <p className='font-bold text-xs font-[Inter]'>Total users</p>
      <p className='text-xs text-gray font-[Inter]'>{total_users}</p>
    </div>
  );
};

export default TotalUsers;
