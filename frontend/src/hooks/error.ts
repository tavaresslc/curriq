import { useGlobalErrorStore } from '@/stores/error';

export function useGlobalError() {
  const showError = useGlobalErrorStore((state) => state.showError);
  return showError;
}