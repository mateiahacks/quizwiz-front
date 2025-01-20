import { InfoIcon } from '@/components';

const InfoMessage: React.FC<{ text: string }> = ({ text }) => {
  return (
    <div className='flex items-center gap-2 border border-green-400 px-4 py-2 w-fit rounded-md bg-green-50'>
      <InfoIcon />
      <p className='text-green-700 text-sm font-[Inter]'>{text}</p>
    </div>
  );
};

export default InfoMessage;
