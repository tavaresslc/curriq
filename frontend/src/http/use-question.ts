import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { CreateQuestionRequest, CreateQuestionResponse, GetUserQuestionsResponse } from "./types/question";
import { api } from "@/lib/api";
import { useGlobalError } from "@/hooks/error";
import type { ErrorResponse } from './types/error-response';
import { useNavigate } from "react-router-dom";


export function useCreateQuestion() {
  const queryClient = useQueryClient();
  const showError = useGlobalError();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: async (data: CreateQuestionRequest) => {
      const response = await api.post('/questions', data, { withCredentials: true });
      const result: CreateQuestionResponse = await response.data;

      return result;
    },

    onMutate({ question }) {
      const questions = queryClient.getQueryData<GetUserQuestionsResponse>(['get-questions']);

      const questionsArray = questions ?? [];

      const newQuestion = {
        id: crypto.randomUUID(),
        question,
        answer: null,
        createdAt: new Date().toISOString(),
        isGeneratingAnswer: true,
      };

      queryClient.setQueryData<GetUserQuestionsResponse>(
        ['get-questions'],
        [newQuestion, ...questionsArray]
      );

      return { newQuestion, questions };
    },

    onSuccess(data, _variables, context) {
      queryClient.setQueryData<GetUserQuestionsResponse>(
        ['get-questions'],
        (questions) => {
          if (!questions) {
            return questions;
          }

          if (!context.newQuestion) {
            return questions;
          }

          return questions.map((question) => {
            if (question.id === context.newQuestion.id) {
              return {
                ...context.newQuestion,
                id: data.questionId,
                answer: data.answer,
                isGeneratingAnswer: false,
              };
            }

            return question;
          });
        }
      );
    },

    onError(error: ErrorResponse, _variables, context) {
      if (context?.questions) {
        queryClient.setQueryData<GetUserQuestionsResponse>(
          ['get-questions'],
          context.questions
        );
      }

      const message = error.response?.data?.message;
      const status = error.status;

      showError({ message, status });

      if (status === 401) {
        navigate('/', { replace: true });
      }
    },
  });
}