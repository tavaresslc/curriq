import { StarIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LogoutButton } from '../buttons/logout-button';
import { Button } from '../ui/button';

interface ChatHeaderProps {
  name?: string;
  isAdmin?: boolean;
}

export function ChatHeader({ name, isAdmin }: ChatHeaderProps) {
  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <LogoutButton />
        {isAdmin && (
          <Link to="/dashboard">
            <Button
              className="flex cursor-pointer items-center justify-center gap-2"
              variant="secondary"
            >
              <StarIcon />
              Dashboard
            </Button>
          </Link>
        )}
      </div>
      <h1 className="mb-2 font-bold text-3xl text-foreground">
        Bem vindo{name ? `, ${name}` : ''}!
      </h1>
      <p className="text-muted-foreground">
        Faça perguntas sobre minha experiencia profissional. E receba repostas
        em tempo real.
      </p>
    </div>
  );
}
