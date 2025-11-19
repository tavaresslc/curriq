import { useQuery, useQueryClient } from "@tanstack/react-query";
import type { GetUserQuestionsResponse } from "./types/question";
import { api } from "@/lib/api";
import { useGlobalError } from "@/hooks/error";
import { useNavigate } from "react-router-dom";
import type { ErrorResponse } from "./types/error-response";
import { useEffect } from "react";

export function useUserQuestions() {
    const navigate = useNavigate();
  const showError = useGlobalError();
  const queryClient = useQueryClient();

  const query = useQuery<GetUserQuestionsResponse>({
    queryKey: ['get-questions'],
    queryFn: async () => {
      const response = await api.get('/user/questions', { withCredentials: true });
      const result: GetUserQuestionsResponse = await response.data;

      return result;
    },
  });

  useEffect(() => {
    if (query.isError) {
      const error = query.error as ErrorResponse;
      const message = error.response?.data?.message;
      const status = error.status;

      showError({ message, status });
      navigate('/', { replace: true });

      queryClient.removeQueries({ queryKey: ['get-questions'] });
    }
  }, [query.isError, query.error, showError, navigate, queryClient]);

  return query;
}