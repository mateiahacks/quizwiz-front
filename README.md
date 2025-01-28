# QuizWiz 📋

This project frontend side of QuizWiz app, designed to handle quizzes and their related functionalities such as filtering, sorting, and filling up the quizzes.

### Table of Contents

- [Features](#features)
- [Prerequisites](#prerequisites-)
- [Installation](#installation)
- [Resources](#resources-)
- [Production](#production)

## Features 🚀

- **Quiz Management**

  - Fetch a list of quizzes with filtering and sorting options.
  - Retrieve details of a specific quiz.
  - Filter quizzes by categories, difficulty levels, and completion status.
  - Sort quizzes alphabetically by title, by popularity and creation date.

- **Authorization**
  - Implements Sanctum SPA authentication for secure API access.
  - Supports email verification for new user accounts.
  - Includes functionality to reset forgotten passwords.

## Prerequisites ✅

- **Node** >= 18.0
- **NPM** >= 9.0

## Tech Stack 🛠️

- **React** - A JavaScript library for building user interfaces
- **Typescript** - A strongly typed superset of JavaScript
- **React Query** - data-fetching library for managing server-state efficiently

## Installation 🛠️

1. Clone the repository:

```bash
   git clone https://github.com/RedberryInternship/mate-giorbelidze-quizwiz-front.git
   cd mate-giorbelidze-quizwiz-front
```

2. Install dependencies:

```bash
    npm install
```

3. Set up the **.env** file: Copy the **.env.example** file and configure your database credentials.:

```bash
    cp .env.example .env
```

4.  Start the development server:

```bash
    npm run dev
```

## Resources 📚

UI Design:

- Explore the user interface design on [Figma](https://www.figma.com/design/QTWoxa2OYVayZ04WJ0ZZ9k/QuizWiz?node-id=1057-78034&p=f&t=LG9MTd9xNdnC7fhs-0).

## Production

https://quizwiz.mate-giorbelidze.redberryinternship.ge/
