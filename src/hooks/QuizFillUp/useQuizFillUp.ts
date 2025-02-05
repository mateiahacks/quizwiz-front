import { GET_QUIZ_QUERY_KEY } from '@/config';
import { useToggle } from '@/hooks';
import { submitQuiz } from '@/services/quizzes';
import { FilledQuestion, Question, Quiz } from '@/types';
import { useState } from 'react';
import { useMutation, useQueryClient } from 'react-query';
import { useNavigate, useParams } from 'react-router-dom';

export default function useQuizFillUp() {
  const queryClient = useQueryClient();
  const { id } = useParams();
  const navigate = useNavigate();

  const [filledQuestions, setFilledQuestions] = useState<FilledQuestion[]>([]);
  const [showResultModal, toggleShowResultModal] = useToggle(false);

  const { mutate, data: resultsResponse } = useMutation({
    mutationFn: (completion_time: number) =>
      submitQuiz({
        filledQuestions: filledQuestions,
        quiz_id: Number(id),
        completion_time,
      }),
  });

  const handleSubmit = (completion_time: number) => {
    toggleShowResultModal();
    mutate(completion_time);
  };

  const handleAnswerSelect = (question: Question, answerId: number) => {
    setFilledQuestions((prev) => {
      const existingQuestion = prev.find((q) => q.question_id === question.id);

      if (!existingQuestion) {
        return [
          ...prev,
          { question_id: question.id, selected_answers: [answerId] },
        ];
      }
      return prev.map((q) => {
        if (q.question_id === question.id) {
          if (q.selected_answers.includes(answerId)) {
            return {
              ...q,
              selected_answers: q.selected_answers.filter(
                (id) => id !== answerId,
              ),
            };
          }

          switch (question.correct_answer_count) {
            case 1:
              return { ...q, selected_answers: [answerId] };
            case q.selected_answers.length:
              return q;
            default:
              return {
                ...q,
                selected_answers: [...q.selected_answers, answerId],
              };
          }
        }
        return q;
      });
    });
  };

  const isAnswerSelected = (answerId: number): boolean => {
    return filledQuestions.some((q) => q.selected_answers.includes(answerId));
  };

  const quiz = queryClient.getQueryData([GET_QUIZ_QUERY_KEY, id]) as {
    data: Quiz;
  };

  return {
    quiz: quiz?.data,
    canFill: quiz,
    filledQuestions: filledQuestions,
    results: resultsResponse?.data,
    handleAnswerSelect,
    isAnswerSelected,
    showResultModal,
    toggleShowResultModal: () => {
      toggleShowResultModal();
      navigate(`/quiz/${id}`);
    },
    handleSubmit,
  };
}
