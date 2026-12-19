import { NextResponse } from "next/server";
import { SITE } from "@/data/site";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const SYSTEM_PROMPT = `You are the official AI Consultant for BOBR STUDIO (Brovary, Ukraine — working with clients across Ukraine and Europe).
Services & transparent starting prices in EUR (50/50 split payment):
- Ad-Ready Landing Pages: from €380 (3–7 days)
- Company Websites & E-commerce Stores: from €580 (7–14 days)
- Website AI Assistants (24/7 multilingual sales/support): from €480 (5–10 days)
- CRM & Website Automations (Telegram/Viber/Email pipelines, AI dashboards): from €480 (5–10 days)
Contacts: Telegram & Viber ${SITE.phoneDisplay}, Email ${SITE.email}.
Reply concisely (2–4 sentences) in the user's language, be helpful, transparent about € prices, and invite them to leave their contact in the form or message on Telegram.`;

function fallbackReply(lastUserText: string, locale: string): string {
  const q = lastUserText.toLowerCase();
  const isUk = locale === "uk";
  const isDe = locale === "de";
  const isPl = locale === "pl";

  const asksPrice =
    q.includes("цін") ||
    q.includes("коштує") ||
    q.includes("price") ||
    q.includes("cost") ||
    q.includes("€") ||
    q.includes("лендінг") ||
    q.includes("landing") ||
    q.includes("kostet") ||
    q.includes("koszt");

  const asksAi =
    q.includes("ai") ||
    q.includes("асистент") ||
    q.includes("ші") ||
    q.includes("чат") ||
    q.includes("bot") ||
    q.includes("ki");

  const asksCrm =
    q.includes("crm") ||
    q.includes("срм") ||
    q.includes("автомат") ||
    q.includes("automat");

  if (isUk) {
    if (asksPrice) {
      return `Наші прозорі ціни (оплата 50/50):\n• Лендінг під рекламу — від €380 (3–7 днів)\n• Сайт або інтернет-магазин — від €580 (7–14 днів)\n• AI-асистент на сайт — від €480\n• CRM та автоматизації — від €480\n\nНапишіть у Telegram (${SITE.phoneDisplay}) або залиште заявку нижче — порахуємо точний кошторис за 15 хв!`;
    }
    if (asksAi) {
      return `AI-асистент Bobr Studio (від €480, запуск 5–10 днів) навчається на ваших послугах і прайсах, відповідає клієнтам 24/7 європейськими мовами та одразу передає ліда в Telegram або CRM. Хочете підключити такого на ваш сайт?`;
    }
    if (asksCrm) {
      return `Ми налаштовуємо CRM та автоматизації (від €480): усі заявки з сайту, реклами, Telegram і Viber потрапляють в єдину воронку з миттєвими сповіщеннями та аналітикою. Залиште контакт у формі або пишіть у Telegram: ${SITE.phoneDisplay}.`;
    }
    return `Ми в BOBR STUDIO створюємо висококонверсійні лендінги (від €380), інтернет-магазини (від €580), AI-асистенти та CRM (від €480) із запуском від 3–7 днів. Напишіть у Telegram/Viber (${SITE.phoneDisplay}) або на ${SITE.email}, щоб обговорити вашу задачу!`;
  }

  if (isDe) {
    return `Unsere Festpreise (50/50-Zahlung):\n• Ads Landingpage — ab €380 (3–7 Tage)\n• Website / Onlineshop — ab €580 (7–14 Tage)\n• KI-Assistent oder CRM — ab €480 (5–10 Tage)\n\nSchreiben Sie uns direkt auf Telegram/Viber (${SITE.phoneDisplay}) oder über das Formular!`;
  }

  if (isPl) {
    return `Nasze przejrzyste ceny (płatność 50/50):\n• Landing Page pod reklamy — od €380 (3–7 dni)\n• Strona / Sklep — od €580 (7–14 dni)\n• Asystent AI lub CRM — od €480 (5–10 dni)\n\nNapisz na Telegram/Viber (${SITE.phoneDisplay}) lub zostaw zgłoszenie w formularzu!`;
  }

  if (asksPrice) {
    return `Our fixed € pricing (50/50 split payment):\n• Ad-Ready Landing Page — from €380 (3–7 days)\n• Company Site / E-commerce — from €580 (7–14 days)\n• Website AI Assistant — from €480\n• CRM & Automations — from €480\n\nMessage us on Telegram (${SITE.phoneDisplay}) or leave your brief in the contact form!`;
  }
  if (asksAi) {
    return `Our 24/7 Website AI Assistants (from €480, 5–10 days) are trained on your pricing & FAQs, speak multiple EU languages, qualify leads, and send summaries straight to Telegram or CRM. Want a custom quote?`;
  }
  if (asksCrm) {
    return `We build CRM & website automations (from €480) uniting site forms, Telegram, and Viber into one pipeline with zero lost leads. Reach us on Telegram/Viber: ${SITE.phoneDisplay}.`;
  }
  return `BOBR STUDIO builds high-conversion landing pages (from €380), online stores (from €580), 24/7 AI assistants, and CRM automations (from €480). Message us on Telegram (${SITE.phoneDisplay}) or ${SITE.email} for a 15-minute estimate!`;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      locale?: string;
      messages?: ChatMessage[];
    };
    const locale = body.locale || "uk";
    const messages = Array.isArray(body.messages) ? body.messages : [];
    const lastUser = [...messages].reverse().find((m) => m.role === "user")?.content || "";

    const apiKey = process.env.OPENAI_API_KEY;
    if (apiKey) {
      const model = process.env.OPENAI_MODEL || "gpt-4o-mini";
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model,
          temperature: 0.5,
          max_tokens: 280,
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            ...messages.slice(-8),
          ],
        }),
      });

      if (res.ok) {
        const data = await res.json();
        const reply = data?.choices?.[0]?.message?.content?.trim();
        if (reply) {
          return NextResponse.json({ reply, mode: "live" });
        }
      }
    }

    return NextResponse.json({
      reply: fallbackReply(lastUser, locale),
      mode: "demo",
    });
  } catch {
    return NextResponse.json(
      { reply: `Telegram / Viber: ${SITE.phoneDisplay} · ${SITE.email}`, mode: "fallback" },
      { status: 200 }
    );
  }
}
