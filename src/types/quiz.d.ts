import { Answer, Question, Quiz } from './apiCalls';

export type QuizAttributeProps = {
  Icon: React.ReactNode;
  label: string;
};

export type QuestionProps = {
  question: Question;
  index: number;
  isAnswerSelected: (answerId: number) => boolean;
  handleAnswerSelect: (question: Question, answer_id: number) => void;
};

export type AnswerProps = {
  answer: Answer;
  isAnswerSelected: boolean;
  onClick?: () => void;
};

export type FilledQuestion = {
  question_id: number;
  selected_answers: number[];
};

export type Result = {
  correct: number;
  wrong: number;
  total_poinst: number;
};

export type TimerProps = {
  totalTimeInSeconds: number;
  handleSubmit: (completion_time: number) => void;
  showResultModal: boolean;
  toggleShowResultModal: () => void;
  filledQuestions: FilledQuestion[];
  quiz: Quiz;
  results: Result;
};
