import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { CarouselProps } from './types';
import { SliderRightArrow } from '@/components';
import CategoryCarouselItem from './CategoryCarouselItem';
import { useFilterUrlData } from '@/hooks';

const CategoryCarousel: React.FC<CarouselProps> = ({ items }) => {
  const settings = {
    infinite: true,
    nextArrow: <SliderRightArrow />,
    speed: 300,
    slidesToShow: items.length + 1,
    slidesToScroll: 1,
  };

  const { categories, setFilters, deleteFilter } = useFilterUrlData();

  const currentCategories = categories
    ? categories?.split(',').map((e) => Number(e))
    : [];

  if (items.length === 0) {
    return (
      <CategoryCarouselItem
        item={{
          id: 0,
          name: 'All Quizzes',
        }}
        isSelected={!categories}
        onClick={() => deleteFilter('categories')}
      />
    );
  }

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
            isSelected={categories?.includes(item.id.toString())}
            onClick={() =>
              setFilters({
                categories: currentCategories.includes(item.id)
                  ? currentCategories.filter((e) => e !== item.id)
                  : [...currentCategories, item.id],
              })
            }
          />
        ))}
      </Slider>
    </div>
  );
};

export default CategoryCarousel;
