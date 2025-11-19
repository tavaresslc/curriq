import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGlobalError } from '@/hooks/error';
import { api } from '@/lib/api';
import type { AuthRequest } from './types/auth-request';
import type { SessionCheckResponse } from './types/check-session-response';
import type { ErrorResponse } from './types/error-response';

export function useLogin() {
  const navigate = useNavigate();
  const showError = useGlobalError();

  return useMutation({
    mutationFn: async (data: AuthRequest) => {
      await api.post('/auth/login/google', data, { withCredentials: true });
    },

    onSuccess: () => {
      navigate('/chat', { replace: true });
    },

    onError: (error: ErrorResponse) => {
      const message = error.response?.data?.message;
      const status = error.status;

      showError({ message, status });
    },
  });
}

export function useLogout() {
  const navigate = useNavigate();
  const showError = useGlobalError();

  return useMutation({
    mutationFn: async () => {
      await api.post('/auth/logout', { withCredentials: true });
    },

    onSuccess: () => {
      navigate('/', { replace: true });
    },

    onError: (error: ErrorResponse) => {
      const message = error.response?.data?.message;
      const status = error.status;

      showError({ message, status });
    },
  });
}

export function useCheckSession() {
  const navigate = useNavigate();
  const showError = useGlobalError();
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ['check-session'],
    queryFn: async () => {
      const response = await api.get<SessionCheckResponse>(
        '/auth/session/check',
        { withCredentials: true }
      );
      return response.data;
    },
  });

  useEffect(() => {
    if (query.isError) {
      const error = query.error as ErrorResponse;
      const message = error.response?.data?.message;
      const status = error.status;

      showError({ message, status });
      navigate('/', { replace: true });

      queryClient.removeQueries({ queryKey: ['check-session'] });
    }
  }, [query.isError, query.error, showError, navigate, queryClient]);

  return query;
}
