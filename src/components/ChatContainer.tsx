// src/components/ChatContainer.tsx
import { useChatStore } from "@/store/useChatStore";
import ChatInput from "./ChatInput";
import MessageBubble from "./MessageBubble";

export default function ChatContainer() {
  const messages = useChatStore((s) => s.messages);

  return (
    <div className="flex flex-col h-screen bg-background text-foreground">
      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
        <div className="flex flex-col items-center">
          {messages.map((msg) => (
            <div key={msg.id} className="w-full flex flex-col">
              <MessageBubble message={msg} />
            </div>
          ))}
        </div>
      </div>

      <div className="border-t p-4 bg-background">
        <ChatInput />
      </div>
    </div>
  );
}
