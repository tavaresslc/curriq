import { LogOutIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLogout } from '@/http/use-auth';

export function LogoutButton() {
  const { mutate: logout } = useLogout();

  return (
    <Button
      className="cursor-pointer"
      onClick={() => logout()}
      variant="outline"
    >
      <LogOutIcon />
      Logout
    </Button>
  );
}
