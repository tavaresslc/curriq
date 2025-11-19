import { LoaderCircleIcon } from 'lucide-react';
import { ChatForm } from '@/components/chat/chat-form';
import { ChatHeader } from '@/components/chat/chat-header';
import { useCheckSession } from '@/http/use-auth';
import { ChatList } from '@/components/chat/chat-list';

export function Chat() {
  const { isLoading: loadingSession, data } = useCheckSession();

  if (loadingSession) {
    return (
      <div className="flex h-screen flex-col items-center justify-center">
        <LoaderCircleIcon className="animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="container mx-auto max-w-4xl space-y-8 px-4 py-8">
        <ChatHeader isAdmin={data?.isAdmin} name={data?.name} />

        <ChatForm />

        <ChatList />
      </div>
    </div>
  );
}
