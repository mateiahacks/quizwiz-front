import { QuizAttributeProps } from '@/types';

const Attribute: React.FC<QuizAttributeProps> = ({ Icon, label }) => {
  return (
    <div className='flex items-center gap-2'>
      {Icon}
      <p className='text-sm font-bold text-regular-gray font-[Inter]'>
        {label}
      </p>
    </div>
  );
};

export default Attribute;
