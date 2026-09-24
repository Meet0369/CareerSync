"use client";

import React, { useEffect, useState, useRef } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { api } from "@/services/api";
import type { ChatMessage } from "@/types";
import FormattedMessage from "@/components/ui/FormattedMessage";
import { Check, Compass, Copy, Lightbulb, RotateCcw, Send, SquarePen, User } from "lucide-react";

// Starter questions; the mentor answers from the student's own profile, matches and roadmap
const QUICK_PROMPTS = [
  "What jobs can I apply for, and where?",
  "What is the future of my top career?",
  "What should I work on next?",
  "What are my biggest skill gaps?",
  "How much can I earn in this career?",
  "How do I prepare for interviews?",
  "Which courses should I take?",
  "Compare my top two career matches",
];

const ENGINE_LABEL: Record<string, string> = {
  claude: "Claude AI · live web search",
  gemini: "Gemini AI",
  "built-in": "Built-in mentor",
};


export default function MentorPage() {
  const { user } = useAuth();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);

  // Dedicated container ref for internal scrolling (never scrolls window)
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const localMessageId = useRef(0); // ids for messages not yet saved by the server

  const scrollToBottom = (behavior: ScrollBehavior = "smooth") => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTo({
        top: chatContainerRef.current.scrollHeight,
        behavior,
      });
    }
  };

  useEffect(() => {
    // Smoothly scroll only within the chat container without touching window
    scrollToBottom("smooth");
  }, [messages, loading]);

  useEffect(() => {
    const firstName = user?.name ? user.name.split(" ")[0] : "there";
    const welcome = (note = ""): ChatMessage[] => [
      {
        id: "welcome",
        role: "assistant",
        message: `Hi ${firstName}! I'm your CareerSync mentor.\n\nI know your programme, skills, interests, matches and roadmap. Ask me anything: where to find jobs and internships (with direct links), what your career looks like in 8–10 years, pay, exams, interviews, or what to study this week.${note}`,
        timestamp: new Date().toISOString(),
      },
    ];

    api.chat.getHistory()
      .then((history) => setMessages(history && history.length > 0 ? history : welcome()))
      .catch(() => setMessages(welcome("\n\n(I couldn't load our earlier conversation right now, but you can keep chatting.)")))
      .finally(() => {
        setInitialLoading(false);
        setTimeout(() => scrollToBottom("auto"), 50);
      });
  }, [user?.name]);

  const [engine, setEngine] = useState<string | null>(null);
  useEffect(() => {
    api.chat
      .status()
      .then((s) => setEngine(s.provider))
      .catch(() => setEngine(null));
  }, []);

  const [copiedId, setCopiedId] = useState<string | null>(null);
  const handleCopy = async (msg: ChatMessage) => {
    try {
      await navigator.clipboard.writeText(msg.message);
      setCopiedId(msg.id);
      setTimeout(() => setCopiedId(null), 1500);
    } catch {
      // Clipboard can be blocked; nothing else to do
    }
  };

  const [clearing, setClearing] = useState(false);
  const handleNewChat = async () => {
    if (!window.confirm("Start a new conversation? Your current chat history will be deleted.")) return;
    setClearing(true);
    try {
      await api.chat.clearHistory();
      setMessages([]);
    } catch {
      // Keep the conversation if deleting failed
    } finally {
      setClearing(false);
    }
  };

  const [failedText, setFailedText] = useState<string | null>(null);

  const handleSend = async (textToSend?: string) => {
    const messageText = (textToSend || input).trim();
    if (!messageText || loading) return;

    setInput("");
    setFailedText(null);
    const tempUserMsg: ChatMessage = {
      id: `temp-${++localMessageId.current}`,
      role: "user",
      message: messageText,
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, tempUserMsg]);
    setLoading(true);

    // Scroll immediately to show the user's message
    setTimeout(() => scrollToBottom("smooth"), 30);

    try {
      const aiResponse = await api.chat.send(messageText);
      setMessages((prev) => [...prev, aiResponse]);
    } catch (err: unknown) {
      const errorMsg: ChatMessage = {
        id: `err-${++localMessageId.current}`,
        role: "assistant",
        message: `Sorry, I couldn't answer that: ${err instanceof Error ? err.message : "the guidance service is unavailable"}.`,
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev.filter((m) => m.id !== tempUserMsg.id), errorMsg]);
      setFailedText(messageText);
    } finally {
      setLoading(false);
      setTimeout(() => scrollToBottom("smooth"), 30);
    }
  };

  // Other pages can open the mentor with a question, e.g. /mentor?ask=...
  const askedFromUrl = useRef(false);
  useEffect(() => {
    if (initialLoading || askedFromUrl.current) return;
    askedFromUrl.current = true;
    const ask = new URLSearchParams(window.location.search).get("ask");
    if (ask) {
      window.history.replaceState(null, "", "/mentor");
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-off send of a question passed in the URL
      handleSend(ask);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- run once, after history has loaded
  }, [initialLoading]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="h-[calc(100dvh-4rem)] max-w-5xl mx-auto flex flex-col px-3 sm:px-6 py-3 sm:py-4 box-border overflow-hidden">
      {/* Mentor Header Card (Fixed, never scrolls) */}
      <div className="flex-shrink-0 glass-card rounded-2xl sm:rounded-3xl p-3 sm:p-4 mb-3 flex items-center justify-between animate-fade-in-up">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-tr from-blue-600 to-violet-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/25">
              <Compass className="w-5 h-5" />
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-400 border-2 border-white dark:border-[hsl(232,25%,10%)] rounded-full" />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">AI Career Mentor</h1>
              {engine && (
                <span
                  title={engine === "built-in" ? "Add an ANTHROPIC_API_KEY on the server to switch to Claude AI" : undefined}
                  className={`hidden sm:inline-flex px-2 py-0.5 rounded-full text-[0.7rem] font-bold border ${
                    engine === "built-in"
                      ? "bg-slate-100 dark:bg-white/[0.06] border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300"
                      : "bg-emerald-50 dark:bg-emerald-500/10 border-emerald-200 dark:border-emerald-500/25 text-emerald-700 dark:text-emerald-300"
                  }`}
                >
                  {ENGINE_LABEL[engine] ?? engine}
                </span>
              )}
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              Knows your skills, gaps, matches and roadmap progress
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleNewChat}
          disabled={clearing || loading || messages.length === 0}
          className="px-3 py-2 rounded-xl border border-slate-200 dark:border-white/[0.1] text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/[0.06] disabled:opacity-40 flex items-center gap-1.5"
        >
          <SquarePen className="w-4 h-4" aria-hidden="true" />
          <span className="hidden sm:inline">New chat</span>
        </button>
      </div>

      {/* Chat Messages Container (Isolated scroll container) */}
      <div
        ref={chatContainerRef}
        className="flex-1 min-h-0 glass-card rounded-2xl sm:rounded-3xl p-4 sm:p-6 overflow-y-auto space-y-4 mb-3 overscroll-contain"
      >
        {initialLoading ? (
          <div className="h-full flex items-center justify-center">
            <div className="text-center">
              <div className="w-8 h-8 border-2 border-violet-500/20 border-t-violet-600 rounded-full animate-spin mx-auto mb-3" />
              <p className="text-xs text-slate-500 dark:text-slate-400">Loading conversation history...</p>
            </div>
          </div>
        ) : (
          <>
            {messages.length === 0 && (
              <div className="h-full flex flex-col items-center justify-center text-center px-4">
                <Compass className="w-10 h-10 text-violet-500 mb-3" aria-hidden="true" />
                <p className="text-base font-semibold text-slate-900 dark:text-white">What would you like to work on today?</p>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Pick a suggestion below or ask anything about your career.</p>
              </div>
            )}
            {messages.map((msg) => {
              const isUser = msg.role === "user";
              return (
                <div
                  key={msg.id}
                  className={`flex items-start gap-2.5 sm:gap-3 ${
                    isUser ? "flex-row-reverse" : "flex-row"
                  } animate-fade-in`}
                >
                  {/* Avatar */}
                  <div
                    className={`w-7 h-7 sm:w-8 sm:h-8 rounded-xl flex items-center justify-center text-xs font-black flex-shrink-0 ${
                      isUser
                        ? "bg-slate-200 dark:bg-white/[0.08] text-slate-700 dark:text-white"
                        : "bg-gradient-to-tr from-violet-600 to-blue-600 text-white shadow-md shadow-violet-500/20"
                    }`}
                  >
                    {isUser ? (
                      user?.name?.charAt(0) || <User className="w-3.5 h-3.5" />
                    ) : (
                      <Compass className="w-3.5 h-3.5" />
                    )}
                  </div>

                  {/* Bubble */}
                  <div
                    className={`group/msg relative max-w-[90%] sm:max-w-[80%] p-3.5 sm:p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                      isUser
                        ? "bg-gradient-to-r from-violet-600 to-blue-600 text-white rounded-tr-sm shadow-violet-500/10 font-medium"
                        : "bg-white dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/[0.06] text-slate-800 dark:text-slate-200 rounded-tl-sm"
                    }`}
                  >
                    {isUser ? (
                      <p className="whitespace-pre-line">{msg.message}</p>
                    ) : (
                      <>
                        <FormattedMessage content={msg.message} />
                        {msg.id !== "welcome" && !msg.id.startsWith("err-") && (
                          <button
                            type="button"
                            onClick={() => handleCopy(msg)}
                            className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-violet-700 dark:hover:text-violet-300"
                          >
                            {copiedId === msg.id ? <Check className="w-3.5 h-3.5" aria-hidden="true" /> : <Copy className="w-3.5 h-3.5" aria-hidden="true" />}
                            {copiedId === msg.id ? "Copied" : "Copy"}
                          </button>
                        )}
                        {msg.id.startsWith("err-") && failedText && (
                          <button
                            type="button"
                            onClick={() => handleSend(failedText)}
                            className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-violet-700 dark:text-violet-300 hover:underline"
                          >
                            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                            Try again
                          </button>
                        )}
                      </>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Typing Indicator */}
            {loading && (
              <div className="flex items-start gap-3 animate-fade-in">
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-gradient-to-tr from-violet-600 to-blue-600 text-white flex items-center justify-center shadow-md shadow-violet-500/20">
                  <Compass className="w-3.5 h-3.5" />
                </div>
                <div className="p-3 sm:p-3.5 rounded-2xl bg-white dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.06] flex items-center gap-2 rounded-tl-sm shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-violet-500 wave-dot" />
                  <span className="w-2 h-2 rounded-full bg-blue-500 wave-dot" />
                  <span className="w-2 h-2 rounded-full bg-cyan-500 wave-dot" />
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Suggested Quick Prompt Chips (Fixed row) */}
      <div className="flex-shrink-0 mb-2.5 flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {QUICK_PROMPTS.map((prompt, i) => (
          <button
            key={i}
            type="button"
            onClick={() => handleSend(prompt)}
            disabled={loading}
            className="flex-shrink-0 text-xs sm:text-sm font-semibold px-3 py-1.5 rounded-full bg-white/80 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.06] text-slate-600 dark:text-slate-400 hover:text-violet-600 dark:hover:text-violet-300 hover:border-violet-500/40 transition-all flex items-center gap-1.5 shadow-sm cursor-pointer disabled:opacity-40"
          >
            <Lightbulb className="w-3 h-3 text-amber-500 flex-shrink-0" />
            <span>{prompt}</span>
          </button>
        ))}
      </div>

      {/* Chat Input Bar (Fixed row) */}
      <div className="flex-shrink-0 glass-card rounded-2xl p-1.5 sm:p-2 flex items-end gap-2 shadow-lg">
        <label htmlFor="mentor-input" className="sr-only">
          Ask the mentor
        </label>
        <textarea
          id="mentor-input"
          rows={1}
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            // Grow with the text, up to about 5 lines
            e.target.style.height = "auto";
            e.target.style.height = `${Math.min(e.target.scrollHeight, 140)}px`;
          }}
          onKeyDown={handleKeyDown}
          placeholder="Ask about skills, courses, projects, interviews... (Shift+Enter for a new line)"
          className="flex-1 resize-none px-3 sm:px-4 py-2.5 sm:py-3 bg-transparent text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none !shadow-none !border-0"
        />

        <button
          type="button"
          disabled={loading || !input.trim()}
          onClick={() => handleSend()}
          className="px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-bold text-sm shadow-lg shadow-violet-500/20 disabled:opacity-30 transition-all flex items-center gap-2 cursor-pointer"
        >
          <span>Send</span>
          <Send className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
