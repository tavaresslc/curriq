import { create } from 'zustand';

type GlobalError = {
  status?: number;
  message?: string;
};

type ErrorStore = {
  error: GlobalError | null;
  show: boolean;
  showError: (error: GlobalError) => void;
  hideError: () => void;
};

export const useGlobalErrorStore = create<ErrorStore>((set) => ({
  error: null,
  show: false,
  showError: (error) => {
    set({ error, show: true });
    setTimeout(() => {
      set({ show: false, error: null });
    }, 10_000);
  },
  hideError: () => set({ show: false, error: null }),
}));
