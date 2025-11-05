// src/components/ChatMessageList.tsx
import { useChatStore } from "../store/useChatStore";

export default function ChatMessageList() {
  const messages = useChatStore((s) => s.messages);

  return (
    <div className="flex flex-col gap-4 p-4">
      {messages.map((m) => (
        <div
          key={m.id}
          className={`p-3 rounded-xl max-w-[80%] ${
            m.role === "user"
              ? "bg-blue-500 text-white self-end"
              : "bg-muted text-foreground self-start"
          }`}
        >
          {m.role === "assistant" && m.isStreaming && (
            <div className="text-sm text-muted-foreground mb-1">
              Thinking...
            </div>
          )}

          <div className="whitespace-pre-wrap">{m.content}</div>

          {/* Reasoning toggle (like a dropdown accordion) */}
          {m.reasoning && m.reasoning.length > 0 && (
            <details className="mt-2 text-xs text-muted-foreground">
              <summary className="cursor-pointer">View reasoning</summary>
              <ul className="list-disc pl-4 mt-1">
                {m.reasoning.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </details>
          )}

          {/* Tool call logs */}
          {m.tools && m.tools.length > 0 && (
            <div className="mt-2 text-xs bg-secondary p-2 rounded-md">
              {m.tools.map((t, i) => (
                <div key={i}>
                  <strong>{t.name}</strong>
                  {t.input && <p>Input: {t.input}</p>}
                  {t.output && <p>Output: {t.output}</p>}
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
