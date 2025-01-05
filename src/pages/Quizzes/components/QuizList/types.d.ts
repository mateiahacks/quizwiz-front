type Page = {
  data: {
    data: Quiz[];
    current_page: number;
    next_page_url: string;
    from: number;
    path: string;
    first_page_url: string;
    prev_page_url: string;
    to: number;
  };
};

type Props = {
  pages: Page[];
};
