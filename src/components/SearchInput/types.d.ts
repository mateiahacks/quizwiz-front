import { HTMLProps } from 'react';

export type Props = {
  toggleShowSearch: () => void;
} & HTMLProps<HTMLInputElement>;
