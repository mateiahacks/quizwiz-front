import { storageUrl } from '@/helpers';
import { Quiz } from '@/types';
import Categories from './Categories';
import Attribute from './Attribute';
import {
  HashtagIcon,
  BookIcon,
  RocketIcon,
  ClockIcon,
  Button,
} from '@/components';

const QuizInfo: React.FC<{ quiz: Quiz }> = ({ quiz }) => {
  return (
    <section className='flex gap-10'>
      <div className='max-w-[40rem] flex flex-col gap-7'>
        <h1 className='font-bold text-4xl'>{quiz.title}</h1>
        <Categories items={quiz.categories} />
        <p className='text-regular-gray'>{quiz.description}</p>
        <div className='flex gap-7 mt-8'>
          <Attribute
            Icon={<HashtagIcon className='w-5' />}
            label={`${quiz.question_count} Questions`}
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
        <Button className='w-96 mt-5 h-14' variant='purple'>
          Start quizz
        </Button>

        <div className='space-y-4 my-12'>
          <h1 className='text-md font-bold'>Instructions</h1>
          <p className='text-sm'>{quiz.instructions}</p>
        </div>
      </div>
      <div>
        <img
          src={
            quiz.image
              ? storageUrl(quiz.image ?? '')
              : 'https://placehold.co/300x250'
          }
          alt={`quiz ${quiz.id} image`}
          className='rounded-3xl h-80 w-80 object-center object-cover'
        />
      </div>
    </section>
  );
};

export default QuizInfo;
