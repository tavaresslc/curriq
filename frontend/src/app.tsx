import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { GlobalErrorAlert } from './components/global-error-alert';
import { Chat } from './pages/chat';
import { Home } from './pages/home';
import { Dashboard } from './pages/dashboard';

const queryClient = new QueryClient();

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Routes>
          <Route element={<Home />} path="/" />
          <Route element={<Chat />} path="/chat" />
          <Route element={<Dashboard />} path="/dashboard" />
        </Routes>
      </BrowserRouter>
      <GlobalErrorAlert />
    </QueryClientProvider>
  );
}
