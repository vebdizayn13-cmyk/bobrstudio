"use client";

import React, { useRef, useState } from "react";
import { Send, Sparkles, X } from "lucide-react";
import { Locale } from "@/lib/i18n";
import { TranslationDict } from "@/data/translations";

interface Message {
  role: "assistant" | "user";
  content: string;
}

interface AiAssistantWidgetProps {
  locale: Locale;
  t: TranslationDict;
}

export function AiAssistantWidget({ locale, t }: AiAssistantWidgetProps) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: t.aiWidget.welcome },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  async function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const nextMessages: Message[] = [...messages, { role: "user", content: trimmed }];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    setTimeout(() => {
      listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
    }, 30);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          locale,
          messages: nextMessages.slice(-8),
        }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            data.reply ||
            "Напишіть нам у Telegram (+380 96 391 50 83) або залиште заявку у формі нижче.",
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Telegram / Viber: +380 96 391 50 83 · Email: vebdizayn13@gmail.com",
        },
      ]);
    } finally {
      setLoading(false);
      setTimeout(() => {
        listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
      }, 50);
    }
  }

  return (
    <div className="fixed right-5 bottom-5 z-50">
      {open ? (
        <div className="flex h-[460px] w-[340px] max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-[24px] border border-[#3A3632] bg-[#171615] shadow-[0_24px_60px_rgba(0,0,0,0.65)] sm:w-[370px]">
          <div className="flex items-center justify-between border-b border-[#3A3632] bg-[#201E1C] px-4 py-3.5">
            <div className="flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#F85B38] shadow-[0_0_10px_#F85B38]" />
              <div>
                <div className="text-sm font-semibold text-[#F3EFE8] leading-none">
                  {t.aiWidget.title}
                </div>
                <div className="mt-1 font-mono-meta text-[10px] text-[#8C857B]">
                  {t.aiWidget.status}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#3A3632] text-[#B8B0A5] transition hover:border-[#F3EFE8] hover:text-[#F3EFE8]"
              aria-label="Close AI chat"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line ${
                  msg.role === "user"
                    ? "ml-auto rounded-tr-sm bg-[#F85B38] font-medium text-[#0F0E0D]"
                    : "rounded-tl-sm border border-[#3A3632] bg-[#201E1C] text-[#F3EFE8]"
                }`}
              >
                {msg.content}
              </div>
            ))}
            {loading && (
              <div className="inline-flex items-center gap-1.5 rounded-2xl border border-[#3A3632] bg-[#201E1C] px-3.5 py-2.5 text-xs text-[#F85B38]">
                <Sparkles className="h-3.5 w-3.5 animate-spin" />
                <span>...</span>
              </div>
            )}
          </div>

          {messages.length <= 2 && (
            <div className="flex flex-wrap gap-1.5 border-t border-[#3A3632]/70 px-3 py-2.5">
              {t.aiWidget.quickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className="rounded-full border border-[#3A3632] bg-[#201E1C] px-3 py-1 text-[11px] text-[#B8B0A5] transition hover:border-[#F85B38] hover:text-[#F3EFE8]"
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2 border-t border-[#3A3632] bg-[#0F0E0D] p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.aiWidget.inputPlaceholder}
              className="flex-1 rounded-full border border-[#3A3632] bg-[#171615] px-4 py-2 text-xs text-[#F3EFE8] placeholder-[#8C857B] outline-none focus:border-[#F85B38]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="btn-accent flex h-9 w-9 shrink-0 items-center justify-center disabled:opacity-50"
              aria-label={t.aiWidget.send}
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      ) : (
        /* Delkind-style dark floating "Запитати AI" pill with glowing coral dot */
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex h-12 items-center gap-2.5 rounded-full border border-[#3A3632] bg-[#171615]/95 px-5 text-sm font-medium text-[#F3EFE8] shadow-2xl backdrop-blur transition hover:border-[#F85B38] hover:bg-[#201E1C]"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-[#F85B38] shadow-[0_0_10px_#F85B38]" />
          <span>{t.aiWidget.launcherLabel}</span>
        </button>
      )}
    </div>
  );
}
