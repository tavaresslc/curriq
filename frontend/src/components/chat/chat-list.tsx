import { useUserQuestions } from "@/http/use-user";
import { ChatQuestion } from "./chat-question";

export function ChatList() {
  const { data } = useUserQuestions();

  return (
    <div className="space-y-6">
      {data && data.length > 0 && (
        <>
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-2xl text-foreground">
              Perguntas & Respostas
            </h2>
          </div>

          {data?.map((question) => {
            return <ChatQuestion key={question.id} question={question} />;
          })}
        </>
      )}
    </div>
  );
}