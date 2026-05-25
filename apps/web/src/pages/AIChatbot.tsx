import { useState, useEffect, useRef } from "react";
import {
  Bot,
  X,
  Send,
  MessageSquare,
  Stethoscope,
  Calendar,
  Pill,
  HelpCircle,
  Loader2,
} from "lucide-react";
import { useAuthStore } from "@/lib/store/auth.store";
import api from "@/lib/api/client";
import { Link } from "react-router-dom";

type Message = {
  id: string;
  role: "bot" | "user";
  content: string;
  type?: "text" | "action" | "triage";
};

export default function AIChatbot() {
  const { user, isAuthenticated } = useAuthStore();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  // Initial Greeting
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const name = isAuthenticated() ? `, ${user?.firstName}` : "";
      setMessages([
        {
          id: "1",
          role: "bot",
          content: `Hello${name}. I am your MediCore Assistant. How can I help you today?`,
        },
      ]);
    }
  }, [isOpen, isAuthenticated, user]);

  const handleAction = async (action: string) => {
    setMessages((prev) => [
      ...prev,
      { id: Date.now().toString(), role: "user", content: action },
    ]);
    setIsTyping(true);

    // Simulated AI Routing based on User Input/Actions
    setTimeout(async () => {
      let response =
        "I'm not sure how to help with that yet. Would you like to speak with a representative?";

      if (action.includes("Symptom")) {
        response =
          "I can help with basic triage. Please describe your primary symptom (e.g., 'headache' or 'cough'). Note: In an emergency, dial 911 immediately.";
      } else if (action.includes("Medication")) {
        if (!isAuthenticated()) {
          response =
            "Please sign in to view your medication reminders and refill status.";
        } else {
          try {
            const res = await api.get("/patients/me/medications");
            const meds = res.data
              .slice(0, 2)
              .map((m: any) => m.drugName)
              .join(", ");
            response = meds
              ? `You have reminders set for: ${meds}. Remember to take them with food as prescribed.`
              : "You have no active medication reminders.";
          } catch {
            response =
              "I couldn't retrieve your medications right now. Please check your portal.";
          }
        }
      } else if (action.includes("Appointment")) {
        response =
          "I can assist with booking. You can view available slots for Cardiology, Pediatrics, or General Practice in the Appointments section.";
      }

      setMessages((prev) => [
        ...prev,
        { id: (Date.now() + 1).toString(), role: "bot", content: response },
      ]);
      setIsTyping(false);
    }, 1000);
  };

  const onSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    handleAction(inputValue);
    setInputValue("");
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end">
      {/* Chat Window */}
      {isOpen && (
        <div className="mb-4 flex h-[500px] w-[350px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:bg-[#182136] sm:w-[400px]">
          {/* Header */}
          <div className="flex items-center justify-between bg-indigo-400 p-4 text-white">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-white/20 p-2">
                <Bot className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-sm font-bold">MediCore AI</h2>
                <p className="text-[10px] opacity-80 text-indigo-50">
                  Virtual Care Assistant
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="rounded-full p-1 hover:bg-white/10 transition-colors"
              aria-label="Close Chat"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Messages Area */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 dark:bg-[#1b253b]/50"
            aria-live="polite"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2 text-sm leading-relaxed shadow-sm ${
                    msg.role === "user"
                      ? "bg-indigo-400 text-white"
                      : "bg-white text-slate-900 dark:bg-[#24304a] dark:text-slate-100 border border-slate-200 dark:border-slate-700"
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="flex items-center gap-2 rounded-2xl bg-white px-4 py-2 text-slate-400 shadow-sm dark:bg-[#24304a]">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span className="text-xs font-medium">
                    Assistant is thinking...
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Quick Actions */}
          <div className="px-4 py-2 flex flex-wrap gap-2 border-t border-slate-100 bg-white dark:bg-[#182136]">
            <button
              onClick={() => handleAction("Symptom Triage")}
              className="flex items-center gap-1.5 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-[#24304a]"
            >
              <Stethoscope className="h-3 w-3 text-indigo-500" />
              Symptom Triage
            </button>
            <button
              onClick={() => handleAction("Check Medications")}
              className="flex items-center gap-1.5 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-[#24304a]"
            >
              <Pill className="h-3 w-3 text-indigo-500" />
              Medication Reminders
            </button>
            <Link
              to="/patient/appointments"
              className="flex items-center gap-1.5 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-[#24304a]"
            >
              <Calendar className="h-3 w-3 text-amber-500" />
              Book Appointment
            </Link>
          </div>

          {/* Input Area */}
          <form
            onSubmit={onSend}
            className="border-t border-slate-100 p-4 bg-white dark:bg-[#182136]"
          >
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask about health, appointments..."
                className="flex-1 bg-transparent text-sm outline-none dark:text-white"
                aria-label="Message assistant"
              />
              <button
                type="submit"
                disabled={!inputValue.trim()}
                className="rounded-lg bg-indigo-400 p-2 text-white hover:bg-indigo-500 disabled:opacity-50 transition-all"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-indigo-400 text-white shadow-lg transition-transform hover:scale-110 active:scale-95"
        aria-expanded={isOpen}
        aria-label="Open AI Assistant"
      >
        {isOpen ? (
          <X className="h-6 w-6" />
        ) : (
          <MessageSquare className="h-6 w-6" />
        )}
      </button>
    </div>
  );
}
