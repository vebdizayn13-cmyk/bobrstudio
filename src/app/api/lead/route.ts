import { NextResponse } from "next/server";
import { SITE } from "@/data/site";

interface LeadPayload {
  name?: string;
  contact?: string;
  project?: string;
  budget?: string;
  locale?: string;
  source?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as LeadPayload;
    const name = body.name?.trim() || "";
    const contact = body.contact?.trim() || "";
    const project = body.project?.trim() || "—";
    const budget = body.budget?.trim() || "—";
    const locale = body.locale?.trim() || "uk";

    if (!name || !contact) {
      return NextResponse.json(
        { ok: false, error: "Name and contact are required." },
        { status: 400 }
      );
    }

    const messageText = [
      "🦫 Нова заявка — BOBR STUDIO",
      `👤 Ім'я: ${name}`,
      `📞 Контакт: ${contact}`,
      `💶 Бюджет: ${budget}`,
      `🌐 Мова: ${locale.toUpperCase()}`,
      `📝 Проєкт: ${project}`,
    ].join("\n");

    const delivered: string[] = [];

    // 1. Optional Telegram Bot delivery
    const tgToken = process.env.TELEGRAM_BOT_TOKEN;
    const tgChatId = process.env.TELEGRAM_CHAT_ID;
    if (tgToken && tgChatId) {
      try {
        const tgRes = await fetch(
          `https://api.telegram.org/bot${tgToken}/sendMessage`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              chat_id: tgChatId,
              text: messageText,
            }),
          }
        );
        if (tgRes.ok) delivered.push("telegram");
      } catch (err) {
        console.error("[Bobr Studio] Telegram delivery failed:", err);
      }
    }

    // 2. Optional Email delivery via Resend
    const resendKey = process.env.RESEND_API_KEY;
    const leadEmailTo = process.env.LEAD_EMAIL_TO || SITE.email;
    if (resendKey) {
      try {
        const mailRes = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${resendKey}`,
          },
          body: JSON.stringify({
            from: "Bobr Studio <onboarding@resend.dev>",
            to: [leadEmailTo],
            subject: `New Lead (${budget}) — ${name}`,
            text: messageText,
          }),
        });
        if (mailRes.ok) delivered.push("email");
      } catch (err) {
        console.error("[Bobr Studio] Email delivery failed:", err);
      }
    }

    // Always log on server for easy verification during local/preview testing
    console.info("[Bobr Studio Lead]", { name, contact, budget, locale, project, delivered });

    return NextResponse.json({
      ok: true,
      delivered,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
