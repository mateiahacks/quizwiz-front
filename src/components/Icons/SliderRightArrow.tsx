import { CustomArrowProps } from 'react-slick';
import ArrowIcon from './ArrowIcon';

const SliderRightArrow: React.FC<CustomArrowProps> = ({
  currentSlide,
  slideCount = 0,
  ...props
}) => {
  return (
    <ArrowIcon
      {...props}
      className={
        'rotate-180 absolute -right-10 top-5 cursor-pointer' +
        (currentSlide === 0 ? ' slick-disabled' : '')
      }
      aria-disabled={currentSlide === slideCount - 1 ? true : false}
    />
  );
};

export default SliderRightArrow;
