import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://bobrstudio.vercel.app"),
  title: "BOBR STUDIO — Сайти, інтернет-магазини, AI-асистенти та CRM",
  description:
    "Висококонверсійні лендінги, інтернет-магазини, AI-асистенти та CRM-автоматизації для лідогенерації з реклами. Запуск від 3–7 днів, фіксована ціна від €380.",
  openGraph: {
    type: "website",
    siteName: "BOBR STUDIO",
    title: "BOBR STUDIO — Сайти, інтернет-магазини, AI-асистенти та CRM",
    description:
      "Проєктуємо й запускаємо сайти, які приносять заявки — за дні, а не місяці. Лендинги від €380, оплата 50/50.",
    url: "https://bobrstudio.vercel.app",
  },
  twitter: {
    card: "summary_large_image",
    title: "BOBR STUDIO — Сайти, інтернет-магазини, AI-асистенти та CRM",
    description:
      "Проєктуємо й запускаємо сайти, які приносять заявки — за дні, а не місяці. Лендинги від €380, оплата 50/50.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uk">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Montserrat:wght@200;300;400;500;600&family=Onest:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased bg-[#0F0E0D] text-[#F3EFE8] selection:bg-[#F85B38]/30 selection:text-[#F3EFE8]">
        {children}
      </body>
    </html>
  );
}
