// src/components/MessageBubble.tsx
import { cn } from "@/lib/utils";
import { useState } from "react";
import { ChevronDown, ChevronUp, Brain, Bot } from "lucide-react";
import type { Message } from "@/store/useChatStore";

export default function MessageBubble({ message }: { message: Message }) {
  const [showReasoning, setShowReasoning] = useState(false);
  const isAssistant = message.role === "assistant";

  return (
    <div
      className={cn(
        "flex w-full",
        isAssistant ? "justify-start" : "justify-end"
      )}
    >
      <div
        className={cn(
          "relative rounded-2xl px-4 py-3 shadow-sm transition-colors",
          "max-w-[80%] sm:max-w-[70%] md:max-w-[60%]",
          isAssistant
            ? "bg-muted text-foreground border border-border"
            : "bg-primary text-primary-foreground"
        )}
      >
        {/* Thinking indicator */}
        {isAssistant && message.isStreaming && (
          <p className="text-xs text-muted-foreground mb-1 italic">
            Thinking...
          </p>
        )}

        <p className="whitespace-pre-wrap leading-relaxed text-sm">
          {message.content}
        </p>

        {/* Reasoning toggle */}
        {isAssistant && message.reasoning?.length ? (
          <div className="mt-2 text-xs text-muted-foreground">
            <button
              onClick={() => setShowReasoning((prev) => !prev)}
              className="flex items-center gap-1 hover:underline"
            >
              {showReasoning ? (
                <>
                  <ChevronUp size={12} /> Hide reasoning
                </>
              ) : (
                <>
                  <ChevronDown size={12} /> Show reasoning
                </>
              )}
            </button>

            {showReasoning && (
              <div className="mt-1 border-l border-muted-foreground/20 pl-2 space-y-1">
                {message.reasoning.map((r, i) => (
                  <p key={i} className="flex items-start gap-1">
                    <Brain size={11} /> {r}
                  </p>
                ))}
                {message.tools?.map((t, i) => (
                  <p key={i} className="flex items-start gap-1">
                    <Bot size={11} /> {t.name}: {t.output}
                  </p>
                ))}
              </div>
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
}
