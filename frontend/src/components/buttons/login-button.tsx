import { useGoogleLogin } from '@react-oauth/google';
import { GoogleIcon } from '@/assets/GoogleIcon';
import { useGlobalError } from '@/hooks/error';
import { useLogin } from '@/http/use-auth';
import { Button } from '../ui/button';

export function LoginButton() {
  const { mutate: login } = useLogin();

  const showError = useGlobalError();

  const loginWithGoogle = useGoogleLogin({
    onSuccess: (tokenResponse) => {
      if (!tokenResponse.access_token) {
        showError({ message: 'Token de acesso ausente' });
        return;
      }

      const accessToken = tokenResponse.access_token;

      login({ accessToken });
    },

    onError: (err) => {
      showError({
        message:
          err.error_description ||
          err.error ||
          'Erro ao fazer login com o Google',
      });
    },
  });

  return (
    <Button
      className="w-80 cursor-pointer"
      onClick={() => loginWithGoogle()}
      variant="outline"
    >
      <GoogleIcon />
      Login with Google
    </Button>
  );
}
