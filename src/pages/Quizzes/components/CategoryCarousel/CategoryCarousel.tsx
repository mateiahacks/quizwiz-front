import Slider, { CustomArrowProps } from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { CarouselProps } from './types';
import { ArrowIcon } from '@/components';
import CategoryCarouselItem from './CategoryCarouselItem';
import { useQuizFilter } from '../../hooks';

const RightArrow: React.FC<CustomArrowProps> = ({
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

const CategoryCarousel: React.FC<CarouselProps> = ({ items }) => {
  const settings = {
    infinite: true,
    nextArrow: <RightArrow />,
    speed: 300,
    slidesToShow: items.length + 1,
    slidesToScroll: 1,
  };

  const { categories, setFilters, deleteFilter } = useQuizFilter();

  return (
    <div
      style={{
        width: (items.length + 1) * 100,
      }}
      className='max-w-max md:max-w-[100%]'
    >
      <Slider {...settings}>
        <CategoryCarouselItem
          item={{
            id: 0,
            name: 'All Quizzes',
          }}
          isSelected={!categories}
          onClick={() => deleteFilter('categories')}
        />
        {items.map((item) => (
          <CategoryCarouselItem
            key={item.id}
            item={item}
            isSelected={categories?.includes(item.id)}
            onClick={() => setFilters({ categories: [item.id] })}
          />
        ))}
      </Slider>
    </div>
  );
};

export default CategoryCarousel;
