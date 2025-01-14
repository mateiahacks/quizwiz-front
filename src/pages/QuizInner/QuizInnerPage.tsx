import { useParams } from 'react-router-dom';

const QuizInnerPage = () => {
  const { id } = useParams();

  return (
    <div className='px-20 mt-20'>
      <h1>Quiz with id {id}</h1>
    </div>
  );
};

export default QuizInnerPage;
