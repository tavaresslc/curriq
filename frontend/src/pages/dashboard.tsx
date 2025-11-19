import { LoaderCircleIcon } from 'lucide-react';
import { Link, Navigate } from 'react-router-dom';
import { LogoutButton } from '@/components/buttons/logout-button';
import { Button } from '@/components/ui/button';
import { useGlobalError } from '@/hooks/error';
import { useCheckSession } from '@/http/use-auth';

export function Dashboard() {
  const { isLoading: loadingSession, data: isAdmin } = useCheckSession();
  const showError = useGlobalError();

  if (loadingSession) {
    return (
      <div className="flex h-screen flex-col items-center justify-center">
        <LoaderCircleIcon className="animate-spin" />
      </div>
    );
  }

  if (!isAdmin) {
    showError({ message: 'Acesso negado. Você não é um administrador.' });
    return <Navigate replace to="/chat" />;
  }

  return (
    <div className="flex h-screen flex-col items-center justify-center">
      <h1 className="font-bold text-2xl">Dashboard</h1>
      <br />
      <LogoutButton />
      <br />
      <Link to="/chat">
        <Button className="w-80 cursor-pointer" variant="outline">
          Chat
        </Button>
      </Link>
    </div>
  );
}
