// src/hooks/useChatStream.ts
import { useMutation } from "@tanstack/react-query";
import {
  useChatStore,
  type Message,
  type ToolCall,
} from "../store/useChatStore";
import { v4 as uuidv4 } from "uuid";
const APIURL = " https://spacesai.onrender.com/api/v1/chat";
export function useChatStream() {
  const addMessage = useChatStore((s) => s.addMessage);
  const updateMessage = useChatStore((s) => s.updateMessage);

  return useMutation({
    mutationFn: async (query: string) => {
      // 1️⃣ Create assistant placeholder
      const assistantId = uuidv4();
      addMessage({
        id: assistantId,
        role: "assistant",
        content: "",
        reasoning: [],
        tools: [],
        isStreaming: true,
      });

      // 2️⃣ Perform fetch
      const res = await fetch(
        APIURL,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query }),
        }
      );

      if (!res.body) throw new Error("No response body from stream");

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      // 3️⃣ Read stream chunk by chunk
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });

        const lines = buffer.split("\n");
        buffer = lines.pop() || "";

        for (const line of lines) {
          if (!line.trim()) continue;

          try {
            const event = JSON.parse(line);
            if (event.type === "reasoning") {
              updateMessage(assistantId, (prev: Message) => ({
                reasoning: [...(prev.reasoning || []), event.content],
              }));
            } else if (event.type === "tool_call") {
              updateMessage(
                assistantId,
                (prev: Message) =>
                  ({
                    tools: [
                      ...(prev.tools || []),
                      {
                        name: event.tool,
                        input: event.input,
                        output: event.output,
                      },
                    ],
                  } as { tools: ToolCall[] })
              );
            } else if (event.type === "response") {
              updateMessage(assistantId, { content: event.content });
            } else if (event.type === "done") {
              updateMessage(assistantId, { isStreaming: false });
            }
          } catch (err) {
            console.warn("Stream parse error:", err, line);
          }
        }
      }

      return assistantId;
    },
  });
}
