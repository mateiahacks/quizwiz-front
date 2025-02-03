import {
  BookIcon,
  Button,
  ClockIcon,
  HashtagIcon,
  RocketIcon,
} from '@/components';
import { TimerProps } from '@/types';
import { TimerInfoContainer } from '../TimerInfoContainer';

const MobileSubmitTimer: React.FC<
  TimerProps & {
    minutes: number;
    seconds: number;
    totalSeconds: number;
    pause: () => void;
  }
> = ({
  quiz,
  minutes,
  seconds,
  filledQuestions,
  handleSubmit,
  pause,
  totalTimeInSeconds,
  totalSeconds,
}) => {
  return (
    <div className='w-full flex md:hidden gap-3 bg-white fixed top-0 left-0 h-44 border-b border-light-gray shadow-md p-5 z-20'>
      <div className='w-2/3 space-y-3'>
        <TimerInfoContainer label={quiz.title}>
          <HashtagIcon className='w-5' />
          <BookIcon className='w-5' />
          <RocketIcon className='w-5' />
          <ClockIcon className='w-5' />
        </TimerInfoContainer>
        <Button
          className='h-16'
          variant='purple'
          onClick={() => {
            handleSubmit(totalTimeInSeconds - totalSeconds);
            pause();
          }}
        >
          Submit
        </Button>
      </div>
      <div className='w-1/3 space-y-3'>
        <TimerInfoContainer label='Questions'>
          <p className='font-inter text-green-500 font-bold'>
            {filledQuestions.length} / {quiz.questions.length}
          </p>
        </TimerInfoContainer>
        <TimerInfoContainer label='Questions'>
          <p className='text-xl font-semibold -mt-1 font-inter text-dark-gray'>
            {minutes} : {seconds}
          </p>
        </TimerInfoContainer>
      </div>
    </div>
  );
};

export default MobileSubmitTimer;
