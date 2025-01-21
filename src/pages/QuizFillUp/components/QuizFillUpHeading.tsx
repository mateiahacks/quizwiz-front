import { BookIcon, ClockIcon, HashtagIcon, RocketIcon } from '@/components';
import { Attribute } from '@/pages/QuizInner/components';
import { Quiz } from '@/types';
import Categories from './Categories';

const QuizFillUpHeading: React.FC<{ quiz: Quiz }> = ({ quiz }) => {
  return (
    <div className='flex flex-col items-center'>
      <h1 className='text-3xl font-bold text-center'>{quiz.title}</h1>
      <div className='flex flex-wrap justify-center md:justify-normal gap-9 mt-8'>
        <Categories items={quiz.categories} />
        <Attribute
          Icon={<HashtagIcon className='w-5' />}
          label={`${quiz.questions.length} Questions`}
        />
        <Attribute
          Icon={<BookIcon className='w-5' />}
          label={`${quiz.total_points} Points`}
        />
        <Attribute
          Icon={<RocketIcon className='w-5' />}
          label={`${quiz.users.length} plays`}
        />
        <Attribute
          Icon={<ClockIcon className='w-5' />}
          label={`${(quiz.total_time / 60).toFixed()}m`}
        />
      </div>
    </div>
  );
};

export default QuizFillUpHeading;
