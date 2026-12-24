import { ImageResponse } from "next/og";
import { getTranslations } from "@/data/translations";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function RootOpenGraphImage() {
  const t = getTranslations("uk");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0F0E0D",
          backgroundImage:
            "radial-gradient(circle at 82% 38%, rgba(248, 91, 56, 0.22), rgba(15, 14, 13, 0) 52%)",
          padding: "56px 64px",
          color: "#F3EFE8",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "46px",
              height: "46px",
              borderRadius: "14px",
              backgroundColor: "#F85B38",
              color: "#0F0E0D",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "22px",
              fontWeight: 800,
            }}
          >
            BS
          </div>
          <span style={{ fontSize: "30px", fontWeight: 700, letterSpacing: "0.06em" }}>
            BOBR STUDIO
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: "900px" }}>
          <div style={{ fontSize: "52px", lineHeight: 1.1, fontWeight: 300, color: "#B8B0A5" }}>
            {t.hero.lineMuted}
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              fontSize: "56px",
              lineHeight: 1.1,
              fontWeight: 600,
              marginTop: "10px",
            }}
          >
            <span>{t.hero.lineBrightBefore.trim()}</span>
            <span style={{ color: "#F85B38", marginLeft: "14px", marginRight: "14px" }}>
              {t.hero.lineAccent}
            </span>
            <span>{t.hero.lineBrightAfter.trim()}</span>
          </div>
          <div style={{ fontSize: "22px", color: "#B8B0A5", marginTop: "22px" }}>
            {t.hero.subtitle}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid #3A3632",
            paddingTop: "22px",
            fontSize: "18px",
            color: "#8C857B",
          }}
        >
          <span>Лендинги · Інтернет-магазини · AI-асистенти · CRM</span>
          <span style={{ color: "#F3EFE8" }}>bobrstudio.vercel.app</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
