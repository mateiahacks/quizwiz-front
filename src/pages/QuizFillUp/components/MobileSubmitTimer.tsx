import {
  BookIcon,
  Button,
  ClockIcon,
  HashtagIcon,
  RocketIcon,
} from '@/components';
import { TimerProps } from '@/types';

const TimerInfoContainer: React.FC<{
  label: string;
  children: React.ReactNode;
}> = ({ label, children }) => {
  return (
    <div className='h-16 space-y-1 px-3 py-2 border border-light-gray rounded-lg bg-[#F8F8F9]'>
      <h1 className='text-sm font-bold'>{label}</h1>
      <div className='flex gap-4 font-[Inter]'>{children}</div>
    </div>
  );
};

const MobileSubmitTimer: React.FC<
  TimerProps & {
    minutes: number;
    seconds: number;
    pause: () => void;
  }
> = ({ quiz, minutes, seconds, filledQuestions, handleSubmit, pause }) => {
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
            handleSubmit();
            pause();
          }}
        >
          Submit
        </Button>
      </div>
      <div className='w-1/3 space-y-3'>
        <TimerInfoContainer label='Questions'>
          <p className='font-[Inter] text-green-500 font-bold'>
            {filledQuestions.length} / {quiz.questions.length}
          </p>
        </TimerInfoContainer>
        <TimerInfoContainer label='Questions'>
          <p className='text-xl font-semibold -mt-1 font-[Inter] text-dark-gray'>
            {minutes} : {seconds}
          </p>
        </TimerInfoContainer>
      </div>
    </div>
  );
};

export default MobileSubmitTimer;
