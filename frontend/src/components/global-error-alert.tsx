import { CircleAlertIcon, XIcon } from 'lucide-react';
import { useGlobalErrorStore } from '@/stores/error';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Button } from './ui/button';

const statusMessages: Record<number, string> = {
  400: 'Requisição inválida.',
  401: 'Não autorizado.',
  403: 'Acesso proibido.',
  404: 'Recurso não encontrado.',
  500: 'Erro interno do servidor.',
};

export function GlobalErrorAlert() {
  const { error, show, hideError } = useGlobalErrorStore();

  if (!show) {
    return null;
  }

  return (
    <Alert
      className="-translate-x-1/2 fixed bottom-2 left-1/2 mb-8 w-fit max-w-sm transform shadow-lg"
      variant="destructive"
    >
      <CircleAlertIcon />
      <AlertTitle>Erro</AlertTitle>
      <Button
        className="absolute top-0 right-0 text-zinc-50"
        onClick={hideError}
        variant="ghost"
      >
        <XIcon />
      </Button>
      <AlertDescription>
        {error?.message ||
          statusMessages[error?.status || 500] ||
          'Erro desconhecido.'}
      </AlertDescription>
    </Alert>
  );
}
