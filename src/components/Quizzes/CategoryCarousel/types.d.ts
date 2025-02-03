import { Category } from '@/types';

export type CarouselProps = {
  items: Category[];
};

export type CarouselItemProps = {
  item: Category;
  isSelected?: boolean;
  onClick?: () => void;
};
