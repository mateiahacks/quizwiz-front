import { Button } from '@/components';
import { TimerProps } from '@/types';
import { useTimer } from 'react-timer-hook';
import moment from 'moment';
import ResultModal from '../ResultModal';
import { MobileSubmitTimer } from '../MobileSubmitTimer';

const SubmitTimer: React.FC<TimerProps> = ({
  totalTimeInSeconds,
  handleSubmit,
  showResultModal,
  toggleShowResultModal,
  quiz,
  results,
  filledQuestions,
}) => {
  const { minutes, seconds, pause, totalSeconds } = useTimer({
    expiryTimestamp: moment()
      .add(totalTimeInSeconds * 1000)
      .toDate(),
    onExpire: () => handleSubmit(totalTimeInSeconds - totalSeconds),
  });

  return (
    <>
      <div className='hidden md:flex border border-light-gray shadow-lg rounded-md px-6 py-8 w-96 fixed top-72 right-16 flex-col gap-y-8 bg-white pt-12'>
        <div className='border border-light-gray px-8 py-3 absolute -top-7 left-1/2 -translate-x-1/2 bg-white rounded-md text-dark-gray shadow-sm font-medium'>
          Timer
        </div>
        <div className='flex gap-5 border-b border-light-gray justify-center py-5'>
          <h1 className='font-inter text-5xl text-dark-gray font-medium'>
            {minutes}
          </h1>
          <h1 className='font-inter text-5xl text-dark-gray font-medium -mt-1'>
            :
          </h1>
          <h1 className='font-inter text-5xl text-dark-gray font-medium'>
            {seconds}
          </h1>
        </div>
        <Button
          variant='purple'
          className='h-12'
          onClick={() => {
            handleSubmit(totalTimeInSeconds - totalSeconds);
            pause();
          }}
        >
          Submit
        </Button>
      </div>
      <MobileSubmitTimer
        quiz={quiz}
        handleSubmit={handleSubmit}
        results={results}
        showResultModal={showResultModal}
        toggleShowResultModal={toggleShowResultModal}
        totalTimeInSeconds={totalTimeInSeconds}
        totalSeconds={totalSeconds}
        minutes={minutes}
        seconds={seconds}
        pause={pause}
        filledQuestions={filledQuestions}
      />
      <ResultModal
        isOpen={showResultModal}
        toggleIsOpen={toggleShowResultModal}
        quiz={quiz}
        time={totalTimeInSeconds - totalSeconds}
        results={results}
      />
    </>
  );
};

export default SubmitTimer;
