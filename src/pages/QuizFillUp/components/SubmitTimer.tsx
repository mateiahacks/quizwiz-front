import { Button } from '@/components';
import moment from 'moment';
import { useTimer } from 'react-timer-hook';

const SubmitTimer: React.FC<{
  totalTimeInSeconds: number;
  handleSubmit: () => void;
}> = ({ totalTimeInSeconds, handleSubmit }) => {
  const { minutes, seconds } = useTimer({
    expiryTimestamp: moment()
      .add(totalTimeInSeconds * 1000)
      .toDate(),
    onExpire: handleSubmit,
  });

  return (
    <div className='border border-light-gray shadow-lg rounded-md px-6 py-8 w-96 fixed top-72 right-16 flex flex-col gap-y-8 bg-white pt-12'>
      <div className='border border-light-gray px-8 py-3 absolute -top-7 left-1/2 -translate-x-1/2 bg-white rounded-md text-dark-gray shadow-sm font-medium'>
        Timer
      </div>
      <div className='flex gap-5 border-b border-light-gray justify-center py-5'>
        <h1 className='font-[Inter] text-5xl text-dark-gray font-medium'>
          {minutes}
        </h1>
        <h1 className='font-[Inter] text-5xl text-dark-gray font-medium -mt-1'>
          :
        </h1>
        <h1 className='font-[Inter] text-5xl text-dark-gray font-medium'>
          {seconds}
        </h1>
      </div>
      <Button variant='purple' className='h-12'>
        Submit
      </Button>
    </div>
  );
};

export default SubmitTimer;
