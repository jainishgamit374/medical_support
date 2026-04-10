import { useState, useRef, useEffect, type FormEvent } from "react";
import { MessageCircle, X, Send, Bot, User } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { cn } from "@/lib/utils";
import { supabase } from "@/integrations/supabase/client";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

interface ChatProxyResponse {
  ok?: boolean;
  status?: number;
  error?: string;
  details?: string;
  data?: unknown;
}

const FRIENDLY_UNAVAILABLE_MESSAGE =
  "Our assistant is temporarily unavailable. Please try again in a few minutes or contact us directly.";

const extractReply = (payload: unknown) => {
  if (typeof payload === "string") return payload;

  if (payload && typeof payload === "object") {
    const data = payload as Record<string, unknown>;

    return (
      (typeof data.output === "string" && data.output) ||
      (typeof data.response === "string" && data.response) ||
      (typeof data.message === "string" && data.message) ||
      (typeof data.text === "string" && data.text) ||
      (typeof data.reply === "string" && data.reply) ||
      JSON.stringify(payload)
    );
  }

  return "Sorry, I couldn't process your request. Please try again.";
};

const ChatBot = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "👋 Hello! I'm MediCare+ assistant. How can I help you today? You can ask about our services, doctors, or book an appointment.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const send = async (e: FormEvent) => {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: text,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const { data, error } = await supabase.functions.invoke<ChatProxyResponse>("chat-proxy", {
        body: {
          message: text,
          history: messages.map((m) => ({ role: m.role, content: m.content })),
        },
      });

      let reply = "Sorry, I couldn't process your request. Please try again.";

      if (error) throw error;

      if (data?.ok === false) {
        const details = typeof data.details === "string" ? data.details : "";

        if (
          data.status === 404 ||
          details.includes("is not registered") ||
          details.includes("workflow must be active")
        ) {
          reply = FRIENDLY_UNAVAILABLE_MESSAGE;
        } else if (data.status === 429) {
          reply = "Too many requests — please wait a moment and try again.";
        } else {
          reply = data.error || FRIENDLY_UNAVAILABLE_MESSAGE;
        }
      } else if (data) {
        reply = extractReply(data.data ?? data);
      }

      setMessages((prev) => [
        ...prev,
        { id: (Date.now() + 1).toString(), role: "assistant", content: reply },
      ]);
    } catch (err: any) {
      const status = err?.status || err?.context?.status;
      let errorMsg = "Oops — something went wrong. Please try again later.";

      if (status === 404 || status === 502 || status === 503) {
        errorMsg = FRIENDLY_UNAVAILABLE_MESSAGE;
      } else if (status === 429) {
        errorMsg = "Too many requests — please wait a moment and try again.";
      }

      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: errorMsg,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setOpen((o) => !o)}
        className={cn(
          "fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110",
          open
            ? "bg-foreground text-background"
            : "bg-teal text-white animate-subtle-pulse"
        )}
        aria-label={open ? "Close chat" : "Open chat"}
      >
        {open ? <X size={24} /> : <MessageCircle size={24} />}
      </button>

      {/* Chat window */}
      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-[360px] max-w-[calc(100vw-2rem)] h-[500px] max-h-[calc(100vh-8rem)] rounded-2xl shadow-2xl border border-border flex flex-col overflow-hidden animate-scale-in bg-background">
          {/* Header */}
          <div className="bg-navy px-5 py-4 flex items-center gap-3 shrink-0">
            <div className="w-9 h-9 rounded-full bg-teal flex items-center justify-center">
              <Bot size={18} className="text-white" />
            </div>
            <div>
              <p className="text-white font-semibold text-sm font-heading">
                MediCare+ Assistant
              </p>
              <p className="text-white/60 text-xs">Online — typically replies instantly</p>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 bg-muted/30">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={cn(
                  "flex gap-2",
                  msg.role === "user" ? "justify-end" : "justify-start"
                )}
              >
                {msg.role === "assistant" && (
                  <div className="w-7 h-7 rounded-full bg-teal-light flex items-center justify-center shrink-0 mt-1">
                    <Bot size={14} className="text-teal" />
                  </div>
                )}
                <div
                  className={cn(
                    "max-w-[75%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
                    msg.role === "user"
                      ? "bg-teal text-white rounded-br-md"
                      : "bg-background border border-border text-foreground rounded-bl-md"
                  )}
                >
                  {msg.role === "assistant" ? (
                    <div className="prose prose-sm max-w-none dark:prose-invert [&>p]:m-0">
                      <ReactMarkdown>{msg.content}</ReactMarkdown>
                    </div>
                  ) : (
                    msg.content
                  )}
                </div>
                {msg.role === "user" && (
                  <div className="w-7 h-7 rounded-full bg-navy flex items-center justify-center shrink-0 mt-1">
                    <User size={14} className="text-white" />
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="flex gap-2 justify-start">
                <div className="w-7 h-7 rounded-full bg-teal-light flex items-center justify-center shrink-0">
                  <Bot size={14} className="text-teal" />
                </div>
                <div className="bg-background border border-border rounded-2xl rounded-bl-md px-4 py-3 flex gap-1.5">
                  <span className="w-2 h-2 bg-teal/60 rounded-full animate-bounce [animation-delay:0ms]" />
                  <span className="w-2 h-2 bg-teal/60 rounded-full animate-bounce [animation-delay:150ms]" />
                  <span className="w-2 h-2 bg-teal/60 rounded-full animate-bounce [animation-delay:300ms]" />
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={send}
            className="shrink-0 border-t border-border px-3 py-3 flex items-center gap-2 bg-background"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message…"
              className="flex-1 bg-muted/50 border-none rounded-full px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-teal/40 placeholder:text-muted-foreground"
              disabled={loading}
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              className="w-9 h-9 rounded-full bg-teal text-white flex items-center justify-center disabled:opacity-40 hover:bg-teal/90 transition-colors shrink-0"
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      )}
    </>
  );
};

export default ChatBot;
