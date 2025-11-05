// src/store/useChatStore.ts
import { create } from "zustand";

export type ToolCall = {
  name: string;
  input?: string;
  output?: string;
};

export type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
  reasoning?: string[];
  tools?: ToolCall[];
  isStreaming?: boolean;
};

interface ChatState {
  messages: Message[];
  addMessage: (msg: Message) => void;
  updateMessage: (
    id: string,
    updater: Partial<Message> | ((prev: Message) => Partial<Message>)
  ) => void;
  clearChat: () => void;
}

export const useChatStore = create<ChatState>((set) => ({
  messages: [],

  addMessage: (msg) => set((state) => ({ messages: [...state.messages, msg] })),

  updateMessage: (id, updater) =>
    set((state) => ({
      messages: state.messages.map((m) => {
        if (m.id !== id) return m;
        const patch = typeof updater === "function" ? updater(m) : updater;
        return { ...m, ...patch };
      }),
    })),

  clearChat: () => set({ messages: [] }),
}));
