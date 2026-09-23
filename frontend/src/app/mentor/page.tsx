"use client";

import React, { useEffect, useState, useRef } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { api } from "@/services/api";
import type { ChatMessage } from "@/types";
import { Compass, User, Send, Lightbulb } from "lucide-react";

const QUICK_PROMPTS = [
  "What skills should I prioritize learning first?",
  "Suggest 2 impactful projects for my portfolio",
  "How can I prepare for an internship in my target field?",
  "Can you review my skill gaps and suggest a 30-day focus plan?",
  "What should I include on my resume for tech roles?",
];

/**
 * Rich message formatter that structures markdown-like text (headings, lists, bold, code)
 * with zero emojis and crisp theme-aware styling.
 */
function FormattedMessage({ content }: { content: string }) {
  const lines = content.split("\n");
  const elements: React.ReactNode[] = [];
  let currentList: { type: "bullet" | "number"; items: string[]; startNum?: number } | null = null;

  const renderInline = (text: string) => {
    const parts: React.ReactNode[] = [];
    const regex = /(\*\*.*?\*\*|\*.*?\*|`.*?`)/g;
    let lastIdx = 0;
    let match;

    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIdx) {
        parts.push(text.substring(lastIdx, match.index));
      }
      const raw = match[0];
      if (raw.startsWith("**") && raw.endsWith("**")) {
        parts.push(
          <strong key={match.index} className="font-bold text-slate-900 dark:text-white">
            {raw.slice(2, -2)}
          </strong>
        );
      } else if (raw.startsWith("*") && raw.endsWith("*")) {
        parts.push(
          <em key={match.index} className="italic text-slate-600 dark:text-slate-300">
            {raw.slice(1, -1)}
          </em>
        );
      } else if (raw.startsWith("`") && raw.endsWith("`")) {
        parts.push(
          <code
            key={match.index}
            className="px-1.5 py-0.5 rounded bg-violet-500/10 border border-violet-500/20 text-violet-600 dark:text-violet-300 text-[11px] font-mono"
          >
            {raw.slice(1, -1)}
          </code>
        );
      }
      lastIdx = regex.lastIndex;
    }
    if (lastIdx < text.length) {
      parts.push(text.substring(lastIdx));
    }
    return parts;
  };

  const flushList = (keyPrefix: string) => {
    if (!currentList) return null;
    const list = currentList;
    currentList = null;
    return (
      <div key={`${keyPrefix}-list`} className="space-y-1.5 my-2 pl-0.5">
        {list.items.map((item, idx) => (
          <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm">
            {list.type === "bullet" ? (
              <span className="w-1.5 h-1.5 rounded-full bg-violet-500 dark:bg-violet-400 mt-2 flex-shrink-0" />
            ) : (
              <span className="w-4 h-4 rounded-full bg-violet-500/15 border border-violet-500/30 text-violet-600 dark:text-violet-300 text-[10px] font-black flex items-center justify-center flex-shrink-0 mt-0.5">
                {(list.startNum || 1) + idx}
              </span>
            )}
            <span className="flex-1 leading-relaxed text-slate-700 dark:text-slate-200">
              {renderInline(item)}
            </span>
          </div>
        ))}
      </div>
    );
  };

  lines.forEach((line, idx) => {
    const trimmed = line.trim();

    // Empty line
    if (!trimmed) {
      if (currentList) {
        elements.push(flushList(`flush-${idx}`));
      }
      return;
    }

    // Heading ###
    if (trimmed.startsWith("###")) {
      if (currentList) elements.push(flushList(`flush-${idx}`));
      const headingText = trimmed.replace(/^###\s*/, "");
      elements.push(
        <h3
          key={`h3-${idx}`}
          className="font-bold text-xs sm:text-sm text-violet-700 dark:text-violet-300 mt-3 mb-1.5 border-b border-violet-500/15 pb-1 flex items-center gap-1.5"
        >
          <span className="w-1.5 h-1.5 rounded-sm bg-violet-500 inline-block" />
          {renderInline(headingText)}
        </h3>
      );
      return;
    }

    // Bullet item • or - or *
    if (trimmed.startsWith("•") || trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
      const cleanItem = trimmed.replace(/^(•|-|\*)\s*/, "");
      if (!currentList || currentList.type !== "bullet") {
        if (currentList) elements.push(flushList(`flush-${idx}`));
        currentList = { type: "bullet", items: [cleanItem] };
      } else {
        currentList.items.push(cleanItem);
      }
      return;
    }

    // Numbered list item 1. or 2.
    const numMatch = trimmed.match(/^(\d+)\.\s+(.*)/);
    if (numMatch) {
      const num = parseInt(numMatch[1], 10);
      const cleanItem = numMatch[2];
      if (!currentList || currentList.type !== "number") {
        if (currentList) elements.push(flushList(`flush-${idx}`));
        currentList = { type: "number", items: [cleanItem], startNum: num };
      } else {
        currentList.items.push(cleanItem);
      }
      return;
    }

    // Regular paragraph
    if (currentList) elements.push(flushList(`flush-${idx}`));
    elements.push(
      <p key={`p-${idx}`} className="text-xs sm:text-sm leading-relaxed my-1.5 text-slate-700 dark:text-slate-200">
        {renderInline(trimmed)}
      </p>
    );
  });

  if (currentList) {
    elements.push(flushList("final"));
  }

  return <div className="space-y-0.5">{elements}</div>;
}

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
        message: `Hello ${firstName}! I am your CareerSync Navigator.\n\nI know your academic profile, skills, interests, and target careers. Ask me anything about choosing careers, building projects, closing skill gaps, or preparing for interviews!${note}`,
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

  const handleSend = async (textToSend?: string) => {
    const messageText = (textToSend || input).trim();
    if (!messageText || loading) return;

    setInput("");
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
        message: `Sorry, I couldn't answer that: ${err instanceof Error ? err.message : "the guidance service is unavailable"}. Please try again.`,
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setLoading(false);
      setTimeout(() => scrollToBottom("smooth"), 30);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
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
              <h1 className="text-sm sm:text-base font-black text-slate-900 dark:text-white">
                CareerSync Navigator
              </h1>
              <span className="text-[9px] font-black uppercase tracking-[0.2em] px-2 py-0.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-300">
                Personalized
              </span>
            </div>
            <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400">
              Tailored career guidance tuned to your profile, skills, and goals
            </p>
          </div>
        </div>

        {user && (
          <div className="hidden sm:block text-right text-xs">
            <span className="text-slate-400 dark:text-slate-500 text-[10px] block">Active Profile</span>
            <div className="font-bold text-slate-800 dark:text-slate-200">
              {user.name} ({user.education_level || "Student"})
            </div>
          </div>
        )}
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
                    className={`max-w-[90%] sm:max-w-[80%] p-3.5 sm:p-4 rounded-2xl text-xs sm:text-sm leading-relaxed shadow-sm ${
                      isUser
                        ? "bg-gradient-to-r from-violet-600 to-blue-600 text-white rounded-tr-sm shadow-violet-500/10 font-medium"
                        : "bg-white dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/[0.06] text-slate-800 dark:text-slate-200 rounded-tl-sm"
                    }`}
                  >
                    {isUser ? (
                      <p className="whitespace-pre-line">{msg.message}</p>
                    ) : (
                      <FormattedMessage content={msg.message} />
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
            className="flex-shrink-0 text-[11px] font-semibold px-3 py-1.5 rounded-full bg-white/80 dark:bg-white/[0.04] border border-slate-200 dark:border-white/[0.06] text-slate-600 dark:text-slate-400 hover:text-violet-600 dark:hover:text-violet-300 hover:border-violet-500/40 transition-all flex items-center gap-1.5 shadow-sm cursor-pointer disabled:opacity-40"
          >
            <Lightbulb className="w-3 h-3 text-amber-500 flex-shrink-0" />
            <span>{prompt}</span>
          </button>
        ))}
      </div>

      {/* Chat Input Bar (Fixed row) */}
      <div className="flex-shrink-0 glass-card rounded-2xl p-1.5 sm:p-2 flex items-center gap-2 shadow-lg">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask Career Navigator about skills, portfolio projects, interview prep..."
          className="flex-1 px-3 sm:px-4 py-2.5 sm:py-3 bg-transparent text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none"
        />

        <button
          type="button"
          disabled={loading || !input.trim()}
          onClick={() => handleSend()}
          className="px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-blue-500 text-white font-bold text-xs shadow-lg shadow-violet-500/20 disabled:opacity-30 transition-all flex items-center gap-2 cursor-pointer"
        >
          <span>Send</span>
          <Send className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
