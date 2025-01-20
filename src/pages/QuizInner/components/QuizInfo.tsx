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
import { useContext } from 'react';
import { AuthContext } from '@/contexts';
import { Link } from 'react-router-dom';

const QuizInfo: React.FC<{ quiz: Quiz }> = ({ quiz }) => {
  const { user } = useContext(AuthContext);

  return (
    <section className='flex justify-between flex-col md:flex-row gap-10 md:w-2/3'>
      <div className='flex flex-col gap-7'>
        <Categories items={quiz.categories} className='flex md:hidden' />
        <h1 className='font-bold text-4xl'>{quiz.title}</h1>
        <Categories items={quiz.categories} className='hidden md:flex' />
        <p className='text-regular-gray text-sm'>{quiz.description}</p>
        <div className='block md:hidden'>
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
        <div className='flex flex-col md:flex-row gap-7 mt-8'>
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
        {user && (
          <Link to={`/quiz-fill-up/${quiz.id}`}>
            <Button className=' md:w-96 mt-5 h-14' variant='purple'>
              Start quizz
            </Button>
          </Link>
        )}

        <div className='space-y-4 my-12'>
          <h1 className='text-md font-bold'>Instructions</h1>
          <p className='text-sm'>{quiz.instructions}</p>
        </div>
      </div>
      <div className='hidden md:block'>
        <img
          src={
            quiz.image
              ? storageUrl(quiz.image ?? '')
              : 'https://placehold.co/300x250'
          }
          alt={`quiz ${quiz.id} image`}
          className='rounded-3xl h-80 max-w-80 object-center object-cover'
        />
      </div>
    </section>
  );
};

export default QuizInfo;
