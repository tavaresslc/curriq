import { LoginButton } from '@/components/buttons/login-button';

export function Home() {
  return (
    <div className="flex h-screen flex-col items-center justify-center">
      <h1 className="font-bold text-2xl">Home</h1>
      <br />
      <LoginButton />
    </div>
  );
}
