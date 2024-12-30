type Props = {
  className?: string;
  onClick?: () => void;
};

function MenuIcon({ className, onClick }: Props) {
  return (
    <svg
      width='20'
      height='14'
      viewBox='0 0 20 14'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      className={className}
      onClick={onClick}
    >
      <path
        d='M1 7H19M1 1H19M1 13H19'
        stroke='#344054'
        strokeWidth='2'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  );
}

export default MenuIcon;
