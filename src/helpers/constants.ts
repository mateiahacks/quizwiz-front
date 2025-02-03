export const AUTH_PAGE_COVERS: { [key: string]: string } = {
  '/login': '/assets/login-cover.png',
  '/register': '/assets/register-cover.png',
  '/forgot-password': '/assets/forgot-password-cover.png',
  '/reset-password': '/assets/forgot-password-cover.png',
};

export const AUTH_ERROR_MESSAGES = {
  MIN_SYMBOLS: (name: string) => `${name} must be at least 8 characters long`,
  EMAIL: 'Email must be in correct format',
  PASSWORD_CONFIRM: "Passwords don't match",
};

export const SORT_TYPES = {
  TITLE: 'title',
  TITLE_REVERSE: '-title',
  POPULARITY: '-popularity',
  NEWEST: '-created_at',
  OLDEST: 'created_at',
};
