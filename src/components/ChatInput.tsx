import { useState } from "react";
import { useChatStore, type Message } from "../store/useChatStore";
import { v4 as uuidv4 } from "uuid";
import { Button } from "@/components/ui/button";
import { Send } from "lucide-react";
import { useChatStream } from "@/store/useChatStream";

export default function ChatInput() {
  const [query, setQuery] = useState("");
  const addMessage = useChatStore((s) => s.addMessage);
  const { mutateAsync, isPending } = useChatStream();

  const handleSend = async () => {
    if (!query.trim() || isPending) return;

    const userMsg: Message = {
      id: uuidv4(),
      role: "user",
      content: query.trim(),
    };

    addMessage(userMsg);
    setQuery("");

    await mutateAsync(query);
  };
  return (
    <div className="flex gap-2">
      <textarea
        placeholder="Ask anything..."
        className="flex-1 p-2 border border-border rounded-md resize-none"
        rows={2}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSend()}
        disabled={isPending}
      />
      <Button onClick={handleSend} disabled={isPending}>
        <Send size={16} />
      </Button>
    </div>
  );
}
