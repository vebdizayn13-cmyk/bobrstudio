"use client";

import React, { useState } from "react";
import { CheckCircle2, Mail, MessageCircle, Send } from "lucide-react";
import { SITE } from "@/data/site";
import { Locale } from "@/lib/i18n";
import { TranslationDict } from "@/data/translations";

interface ContactFormSectionProps {
  locale: Locale;
  t: TranslationDict;
}

export function ContactFormSection({ locale, t }: ContactFormSectionProps) {
  const [selectedChips, setSelectedChips] = useState<string[]>([t.contact.chips[0]]);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [project, setProject] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  function toggleChip(chip: string) {
    setSelectedChips((prev) =>
      prev.includes(chip) ? prev.filter((c) => c !== chip) : [...prev, chip]
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) {
      setErrorMsg(t.contact.errorText);
      setStatus("error");
      return;
    }

    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          contact: contact.trim(),
          project: project.trim(),
          budget: selectedChips.join(", ") || "—",
          locale,
          source: "website_form",
        }),
      });

      if (!res.ok) throw new Error("Failed");
      setStatus("success");
      setName("");
      setContact("");
      setProject("");
    } catch {
      setStatus("error");
      setErrorMsg(t.contact.errorText);
    }
  }

  return (
    <section id="contact" className="sheet-base sheet-orange pt-20 pb-28 sm:pt-24 sm:pb-32">
      <div className="mx-auto grid max-w-[1440px] items-start gap-12 px-4 sm:px-8 lg:grid-cols-12 lg:gap-16">
        {/* Left Orange Editorial Column */}
        <div className="lg:col-span-6">
          <div className="font-mono-meta text-xs font-medium tracking-[0.12em] text-[#391F17] uppercase">
            {t.contact.eyebrow}
          </div>
          <h2 className="mt-4 font-display text-3xl font-light leading-[1.04] tracking-[-0.03em] text-[#151311] sm:text-5xl lg:text-[54px]">
            {t.contact.title}
          </h2>
          <p className="mt-6 text-base font-medium text-[#2C1A15]">
            {t.contact.bullets}
          </p>

          {/* Direct Outlined Contact Pills */}
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={SITE.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-ink inline-flex h-12 items-center gap-2 px-5 text-sm"
            >
              <Send className="h-4 w-4" />
              <span>Telegram {SITE.phoneDisplay}</span>
            </a>
            <a
              href={SITE.viberUrl}
              className="btn-outline-ink inline-flex h-12 items-center gap-2 px-5 text-sm"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Viber</span>
            </a>
            <a
              href={`mailto:${SITE.email}`}
              className="btn-outline-ink inline-flex h-12 items-center gap-2 px-5 text-sm"
            >
              <Mail className="h-4 w-4" />
              <span>{SITE.email}</span>
            </a>
          </div>
        </div>

        {/* Right Dark #171615 Form Card (Signature Delkind Contrast Card) */}
        <div className="rounded-[24px] border border-[#3A3632] bg-[#171615] p-6 text-[#F3EFE8] shadow-2xl sm:p-9 lg:col-span-6">
          <h3 className="font-display text-2xl font-light text-[#F3EFE8]">
            {t.contact.formTitle}
          </h3>

          {status === "success" ? (
            <div className="mt-8 rounded-2xl border border-[#4CC38A]/35 bg-[#4CC38A]/10 p-8 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-[#4CC38A]" />
              <div className="mt-3 font-display text-xl font-normal text-[#F3EFE8]">
                {t.contact.successTitle}
              </div>
              <p className="mt-2 text-sm text-[#B8B0A5]">{t.contact.successText}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {/* Multi-select service pills */}
              <div className="flex flex-wrap gap-2">
                {t.contact.chips.map((chip) => {
                  const active = selectedChips.includes(chip);
                  return (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => toggleChip(chip)}
                      className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                        active
                          ? "bg-[#F85B38] text-[#0F0E0D]"
                          : "border border-[#3A3632] bg-[#201E1C] text-[#B8B0A5] hover:border-[#6B655D] hover:text-[#F3EFE8]"
                      }`}
                    >
                      {chip}
                    </button>
                  );
                })}
              </div>

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.contact.namePlaceholder}
                required
                className="h-12 w-full rounded-[14px] border border-[#6B655D]/70 bg-[#201E1C] px-4 text-sm text-[#F3EFE8] placeholder-[#8C857B] outline-none transition focus:border-[#F85B38]"
              />

              <input
                type="text"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder={t.contact.contactPlaceholder}
                required
                className="h-12 w-full rounded-[14px] border border-[#6B655D]/70 bg-[#201E1C] px-4 text-sm text-[#F3EFE8] placeholder-[#8C857B] outline-none transition focus:border-[#F85B38]"
              />

              <textarea
                rows={3}
                value={project}
                onChange={(e) => setProject(e.target.value)}
                placeholder={t.contact.projectPlaceholder}
                className="w-full rounded-[14px] border border-[#6B655D]/70 bg-[#201E1C] p-4 text-sm text-[#F3EFE8] placeholder-[#8C857B] outline-none transition focus:border-[#F85B38]"
              />

              {status === "error" && (
                <p className="text-xs font-medium text-[#FF6B8B]">{errorMsg}</p>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="btn-accent mt-2 flex h-[52px] w-full items-center justify-center text-sm disabled:opacity-60"
              >
                {status === "submitting" ? t.contact.submitting : t.contact.submitCta}
              </button>

              <p className="text-center text-[11px] leading-relaxed text-[#8C857B]">
                {t.contact.privacyNote}
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
