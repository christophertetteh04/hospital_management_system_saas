import React, { useState, useEffect, useRef } from "react";
import {
  Send,
  X,
  MessageSquare,
  Sparkles,
  Loader2,
  Minimize2,
} from "lucide-react";
import { useAuthStore } from "@/lib/store/auth.store";
import api from "@/lib/api/client";
import { useQuery, useMutation } from "@tanstack/react-query";
import { clsx } from "clsx";

export default function ChatWidget() {
  const { isAuthenticated } = useAuthStore();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  const { data: history, refetch } = useQuery({
    queryKey: ["chat-history"],
    queryFn: () => api.get("/chat/history").then((res) => res.data),
    enabled: isOpen && isAuthenticated(),
  });

  const mutation = useMutation({
    mutationFn: (message: string) => api.post("/chat/send", { message }),
    onSuccess: () => {
      setInput("");
      refetch();
    },
  });

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history, mutation.isPending]);

  if (!isAuthenticated()) return null;

  return (
    <div className="fixed bottom-6 right-6 z-[9999]">
      {isOpen ? (
        <div className="mb-4 flex h-[600px] w-[400px] flex-col overflow-hidden rounded-[2.5rem] border border-white/80 bg-white/70 shadow-[0_30px_100px_rgba(79,99,150,0.2)] backdrop-blur-2xl animate-in slide-in-from-bottom-5">
          {/* Header */}
          <div className="flex items-center justify-between bg-primary/90 p-6 text-white">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-white/20 p-2 backdrop-blur-md">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-sm font-black uppercase tracking-widest">
                  MediCare AI
                </h2>
                <p className="text-[10px] font-bold text-indigo-100">
                  Virtual Command Center
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setIsOpen(false)}
                className="rounded-full p-2 hover:bg-white/10"
              >
                <Minimize2 className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4">
            {history?.map((msg: any) => (
              <div
                key={msg.id}
                className={clsx(
                  "flex",
                  msg.role === "USER" ? "justify-end" : "justify-start",
                )}
              >
                <div
                  className={clsx(
                    "max-w-[85%] rounded-[1.5rem] px-5 py-3 text-sm font-medium leading-relaxed shadow-sm",
                    msg.role === "USER"
                      ? "bg-primary text-white"
                      : "bg-white/80 border border-indigo-50 text-slate-800",
                  )}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            {mutation.isPending && (
              <div className="flex justify-start">
                <div className="flex items-center gap-2 rounded-full bg-lavender px-4 py-2 text-indigo-500 shadow-sm border border-indigo-100">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span className="text-[10px] font-black uppercase tracking-tighter">
                    Thinking...
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (input.trim()) mutation.mutate(input);
            }}
            className="p-6 border-t border-indigo-50 bg-white/50"
          >
            <div className="relative flex items-center gap-2 rounded-full border border-indigo-100 bg-white p-2 shadow-inner">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about your care..."
                className="flex-1 bg-transparent px-4 text-sm font-semibold outline-none text-slate-900"
              />
              <button
                type="submit"
                disabled={mutation.isPending || !input.trim()}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-400 text-white shadow-lg shadow-indigo-200 transition active:scale-95 disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="flex h-16 w-16 items-center justify-center rounded-full bg-indigo-400 text-white shadow-[0_20px_50px_rgba(79,70,229,0.3)] transition hover:-translate-y-1 hover:scale-105 active:scale-95"
        >
          <MessageSquare className="h-7 w-7" />
          <div className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-blue-400 border-2 border-white animate-pulse" />
        </button>
      )}
    </div>
  );
}
