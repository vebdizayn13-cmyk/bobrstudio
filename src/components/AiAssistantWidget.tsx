"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUp, CheckCircle2, MessageSquare, X } from "lucide-react";
import { Locale } from "@/lib/i18n";
import { TranslationDict } from "@/data/translations";
import { SITE } from "@/data/site";

interface Message {
  role: "assistant" | "user";
  content: string;
}

interface AiAssistantWidgetProps {
  locale: Locale;
  t: TranslationDict;
}

export function AiAssistantWidget({ locale, t }: AiAssistantWidgetProps) {
  const isUk = locale === "uk";
  const isDe = locale === "de";
  const isPl = locale === "pl";

  const ui = {
    title: isUk
      ? "AI-асистент BOBR STUDIO"
      : isDe
        ? "BOBR STUDIO KI-Assistent"
        : isPl
          ? "Asystent AI BOBR STUDIO"
          : "BOBR STUDIO AI assistant",
    sub: isUk
      ? "Відповідає AI, може помилятися. Ціну й термін підтвердить спеціаліст"
      : isDe
        ? "Antwortet eine KI. Preis und Frist bestätigt ein Spezialist"
        : isPl
          ? "Odpowiada AI. Cenę i termin potwierdzi specjalista"
          : "Answered by AI, which can make mistakes. A specialist will confirm price and timing",
    placeholder: isUk
      ? "Або напишіть своїми словами"
      : isDe
        ? "Oder schreiben Sie in eigenen Worten"
        : isPl
          ? "Albo napisz własnymi słowami"
          : "Or write in your own words",
    leaveContactChip: isUk
      ? "Залишити контакт для розрахунку"
      : isDe
        ? "Kontakt für Angebot hinterlassen"
        : isPl
          ? "Zostaw kontakt po wycenę"
          : "Leave contact for a quote",
    fName: isUk ? "Ім’я (за бажанням)" : isDe ? "Name (optional)" : isPl ? "Imię (opcjonalnie)" : "Name (optional)",
    fContact: isUk ? "Телефон / Telegram / Email" : "Phone / Telegram / Email",
    fSend: isUk ? "Надіслати заявку" : isDe ? "Anfrage senden" : isPl ? "Wyślij zgłoszenie" : "Send request",
    fSent: isUk
      ? "Заявку передано спеціалісту! Відповімо протягом години."
      : "Request sent to our specialist! We'll reply within 1 hour.",
    foot: isUk
      ? `Прямий зв’язок: Telegram / Viber ${SITE.phoneDisplay}`
      : `Direct contact: Telegram / Viber ${SITE.phoneDisplay}`,
  };

  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: t.aiWidget.welcome },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showContactForm, setShowContactForm] = useState(false);
  const [leadName, setLeadName] = useState("");
  const [leadContact, setLeadContact] = useState("");
  const [leadSending, setLeadSending] = useState(false);
  const [leadSent, setLeadSent] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    setTimeout(() => {
      listRef.current?.scrollTo({
        top: listRef.current.scrollHeight,
        behavior: "smooth",
      });
    }, 40);
  };

  useEffect(() => {
    if (open) scrollToBottom();
  }, [open, messages, showContactForm, leadSent]);

  async function sendMessage(text: string) {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const nextMessages: Message[] = [...messages, { role: "user", content: trimmed }];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);
    scrollToBottom();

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
            `Напишіть нам у Telegram (${SITE.phoneDisplay}) або залиште контакт прямо тут у чаті.`,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `Telegram / Viber: ${SITE.phoneDisplay} · Email: ${SITE.email}`,
        },
      ]);
    } finally {
      setLoading(false);
      scrollToBottom();
    }
  }

  async function submitInlineLead(e: React.FormEvent) {
    e.preventDefault();
    if (!leadContact.trim() || leadSending) return;
    setLeadSending(true);
    try {
      const summary = messages
        .filter((m) => m.role === "user")
        .map((m) => m.content)
        .join(" | ");
      await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: leadName.trim() || "AI Chat Visitor",
          contact: leadContact.trim(),
          project: summary || "Запит із AI-асистента",
          budget: "AI Chat",
          locale,
          source: "ai_chat_form",
        }),
      });
      setLeadSent(true);
      setShowContactForm(false);
      setMessages((prev) => [...prev, { role: "assistant", content: ui.fSent }]);
    } finally {
      setLeadSending(false);
    }
  }

  const activeChips =
    messages.length <= 2
      ? [...t.aiWidget.quickPrompts, ui.leaveContactChip]
      : [ui.leaveContactChip];

  return (
    <>
      {/* Delkind-exact Floating Launcher Button (.aic-fab) */}
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={t.aiWidget.launcherLabel}
          className="fixed right-4 bottom-4 z-50 inline-flex h-14 min-w-[56px] items-center justify-center gap-2.5 rounded-[28px] bg-[#201E1C] px-0 text-[15px] font-semibold text-[#F3EFE8] shadow-[0_0_0_1px_rgba(243,239,232,0.3),0_10px_28px_rgba(0,0,0,0.5)] transition duration-200 hover:bg-[#2B2825] active:scale-[0.96] sm:right-6 sm:bottom-6 sm:pr-6 sm:pl-5"
        >
          <MessageSquare className="h-[22px] w-[22px] shrink-0 text-[#F85B38]" strokeWidth={1.8} />
          <span className="hidden whitespace-nowrap sm:inline">
            {t.aiWidget.launcherLabel}
          </span>
          <span className="absolute top-1.5 right-1.5 h-3 w-3 rounded-full bg-[#F85B38] shadow-[0_0_0_3px_#201E1C] sm:top-2 sm:right-2" />
        </button>
      )}

      {/* Delkind-exact Opened AI Assistant Panel (.aic) */}
      <div
        role="dialog"
        aria-label={ui.title}
        aria-hidden={!open}
        className={`fixed inset-0 z-[70] flex flex-col overflow-hidden bg-[#171615] text-[#F3EFE8] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] sm:inset-auto sm:right-6 sm:bottom-6 sm:h-[min(600px,calc(100dvh-48px))] sm:w-[400px] sm:origin-bottom-right sm:rounded-[24px] sm:border sm:border-[#3A3632] sm:shadow-[0_24px_70px_rgba(0,0,0,0.6),0_0_0_1px_rgba(255,255,255,0.04)] ${
          open
            ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
            : "pointer-events-none translate-y-4 scale-[0.96] opacity-0"
        }`}
      >
        {/* Header (.aic-head) */}
        <div className="flex shrink-0 items-center gap-3 border-b border-[#3A3632] bg-[#171615] py-3 pr-2 pl-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F85B38] font-display text-[14px] font-bold tracking-[0.02em] text-[#151311]">
            AI
          </div>
          <div className="min-w-0 flex-1">
            <h2 className="font-display text-[16px] font-semibold leading-[1.25] tracking-[-0.005em] text-[#F3EFE8]">
              {ui.title}
            </h2>
            <p className="mt-0.5 text-[12.5px] leading-[1.38] text-[#B8B0A5]">
              {ui.sub}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close chat"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[#F3EFE8] transition hover:bg-[#2B2825]"
          >
            <X className="h-[22px] w-[22px]" strokeWidth={1.7} />
          </button>
        </div>

        {/* Messages + Inline Chips + Inline Lead Form (.aic-list) */}
        <div
          ref={listRef}
          className="flex flex-1 flex-col gap-2.5 overflow-y-auto overscroll-contain p-4"
        >
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex max-w-[88%] flex-col ${
                msg.role === "user" ? "self-end items-end" : "self-start items-start"
              }`}
            >
              <div
                className={`px-3.5 py-2.5 text-[15px] leading-[1.5] whitespace-pre-wrap break-words ${
                  msg.role === "user"
                    ? "rounded-[18px] rounded-br-[4px] bg-[#F85B38] font-medium text-[#151311]"
                    : "rounded-[18px] rounded-bl-[4px] border border-[#3A3632] bg-[#201E1C] text-[#F3EFE8]"
                }`}
              >
                {msg.content}
              </div>
            </div>
          ))}

          {/* Typing indicator */}
          {loading && (
            <div className="self-start rounded-[18px] rounded-bl-[4px] border border-[#3A3632] bg-[#201E1C] px-4 py-3">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#B8B0A5] animate-bounce" />
                <span
                  className="h-2 w-2 rounded-full bg-[#B8B0A5] animate-bounce"
                  style={{ animationDelay: "120ms" }}
                />
                <span
                  className="h-2 w-2 rounded-full bg-[#B8B0A5] animate-bounce"
                  style={{ animationDelay: "240ms" }}
                />
              </div>
            </div>
          )}

          {/* Delkind-exact Outlined Option Chips inside the chat flow (.aic-chips) */}
          {!loading && !showContactForm && !leadSent && (
            <div className="mt-1 flex flex-wrap gap-2">
              {activeChips.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => {
                    if (chip === ui.leaveContactChip) {
                      setShowContactForm(true);
                    } else {
                      sendMessage(chip);
                    }
                  }}
                  className="min-h-[44px] max-w-full rounded-[22px] border border-[#6B655D] bg-transparent px-4 py-2 text-left text-[14.5px] font-medium leading-[1.3] text-[#F3EFE8] transition hover:border-[#FF7A57] hover:bg-[#2B2825] active:scale-[0.97]"
                >
                  {chip}
                </button>
              ))}
            </div>
          )}

          {/* Delkind-exact Inline Contact Form inside chat (.aic-cform) */}
          {showContactForm && !leadSent && (
            <form
              onSubmit={submitInlineLead}
              className="mt-1 flex flex-col gap-2.5 rounded-[16px] border border-[#3A3632] bg-[#201E1C] p-3.5"
            >
              <input
                type="text"
                value={leadName}
                onChange={(e) => setLeadName(e.target.value)}
                placeholder={ui.fName}
                className="min-h-[44px] w-full rounded-[12px] border border-[#6B655D] bg-[#0F0E0D] px-3.5 text-[15px] text-[#F3EFE8] placeholder-[#8C857B] outline-none focus:border-[#FF7A57]"
              />
              <input
                type="text"
                required
                value={leadContact}
                onChange={(e) => setLeadContact(e.target.value)}
                placeholder={ui.fContact}
                className="min-h-[44px] w-full rounded-[12px] border border-[#6B655D] bg-[#0F0E0D] px-3.5 text-[15px] text-[#F3EFE8] placeholder-[#8C857B] outline-none focus:border-[#FF7A57]"
              />
              <button
                type="submit"
                disabled={leadSending || !leadContact.trim()}
                className="min-h-[48px] w-full rounded-[24px] bg-[#F85B38] text-[15px] font-semibold text-[#151311] transition hover:bg-[#FF7A57] disabled:opacity-50"
              >
                {leadSending ? "..." : ui.fSend}
              </button>
            </form>
          )}

          {leadSent && (
            <div className="inline-flex items-center gap-2 self-start rounded-full border border-[#4CC38A]/40 bg-[#4CC38A]/10 px-3.5 py-1.5 text-xs font-medium text-[#4CC38A]">
              <CheckCircle2 className="h-4 w-4" />
              <span>OK</span>
            </div>
          )}
        </div>

        {/* Input Bar (.aic-form) */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
          className="flex shrink-0 items-end gap-2 border-t border-[#3A3632] bg-[#171615] px-3 pt-2.5 pb-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={ui.placeholder}
            className="min-h-[44px] flex-1 rounded-[22px] border border-[#6B655D] bg-[#0F0E0D] px-4 text-[15px] text-[#F3EFE8] placeholder-[#8C857B] caret-[#F85B38] outline-none transition focus:border-[#FF7A57]"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            aria-label={t.aiWidget.send}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F85B38] text-[#151311] transition hover:bg-[#FF7A57] disabled:cursor-default disabled:opacity-[0.38] disabled:hover:bg-[#F85B38]"
          >
            <ArrowUp className="h-[22px] w-[22px]" strokeWidth={2.2} />
          </button>
        </form>

        {/* Subtle Footer Line (.aic-foot) */}
        <p className="shrink-0 bg-[#171615] px-4 pt-0.5 pb-3 text-center text-[12px] leading-[1.4] text-[#B8B0A5]">
          {ui.foot}
        </p>
      </div>
    </>
  );
}
