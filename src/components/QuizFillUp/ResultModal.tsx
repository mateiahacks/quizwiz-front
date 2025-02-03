import { Button, FinishIcon, XIcon } from '@/components';
import { Quiz, Result } from '@/types';
import { ModalProps } from '@/types/components';
import Modal from 'react-modal';
import { Link } from 'react-router-dom';
import ResultRow from './ResultRow';

const ResultModal: React.FC<
  ModalProps & { quiz: Quiz; time: number; results: Result }
> = ({ isOpen, quiz, time, results, toggleIsOpen }) => {
  return (
    <Modal
      isOpen={isOpen}
      overlayClassName='modal-overlay'
      onAfterOpen={() => (document.body.style.overflow = 'hidden')}
      onAfterClose={() => (document.body.style.overflow = 'auto')}
      ariaHideApp={false}
      className={
        'p-7 pt-12 w-96 flex bg-white absolute-center flex-col items-center rounded-lg gap-y-3'
      }
    >
      <FinishIcon className='mb-3' />
      <h1 className='font-bold text-lg font-[Inter]'>Quiz finished</h1>
      <p className='text-sm text-dark-gray'>your results</p>

      <div className='space-y-2 w-full'>
        <ResultRow label='Quiz Name'>
          <p>{quiz.title}</p>
        </ResultRow>
        <ResultRow label='Quiz Level'>
          <p style={{ color: quiz.difficulty.text_color }}>
            {quiz.difficulty.name}
          </p>
        </ResultRow>
        <ResultRow label='Time'>
          <p className='font-[Inter]'>
            {Math.floor(time / 60)} : {time % 60}
          </p>
        </ResultRow>
        <ResultRow label='Mistakes'>
          <p className='text-red-600'>{results?.wrong}</p>
        </ResultRow>
        <ResultRow label='Right answers'>
          <p className='text-green-500'>{results?.correct}</p>
        </ResultRow>
      </div>
      <Link to={'/'} className='w-full'>
        <Button variant='purple' className='h-12 mt-7'>
          Back to home
        </Button>
      </Link>

      <XIcon
        className='absolute right-4 top-4 w-3 h-3 cursor-pointer'
        onClick={toggleIsOpen}
      />
    </Modal>
  );
};

export default ResultModal;
