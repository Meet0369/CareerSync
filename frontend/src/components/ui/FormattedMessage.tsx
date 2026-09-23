import React from "react";

/**
 * Rich message formatter that structures markdown-like text (headings, lists, bold, code)
 * with zero emojis and crisp theme-aware styling.
 */
export default function FormattedMessage({ content }: { content: string }) {
  const lines = content.split("\n");
  const elements: React.ReactNode[] = [];
  let currentList: { type: "bullet" | "number"; items: string[]; startNum?: number } | null = null;

  const renderInline = (text: string) => {
    const parts: React.ReactNode[] = [];
    const regex = /(\[[^\]]+\]\(https?:\/\/[^)\s]+\)|\*\*.*?\*\*|\*.*?\*|`.*?`)/g;
    let lastIdx = 0;
    let match;

    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIdx) {
        parts.push(text.substring(lastIdx, match.index));
      }
      const raw = match[0];
      const link = raw.match(/^\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)$/);
      if (link) {
        parts.push(
          <a
            key={match.index}
            href={link[2]}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-violet-700 dark:text-violet-300 underline underline-offset-2 hover:text-violet-900 dark:hover:text-violet-200"
          >
            {link[1]}
          </a>
        );
      } else if (raw.startsWith("**") && raw.endsWith("**")) {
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
            className="px-1.5 py-0.5 rounded bg-violet-500/10 border border-violet-500/20 text-violet-600 dark:text-violet-300 text-xs font-mono"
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
              <span className="w-4 h-4 rounded-full bg-violet-500/15 border border-violet-500/30 text-violet-600 dark:text-violet-300 text-xs font-black flex items-center justify-center flex-shrink-0 mt-0.5">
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
