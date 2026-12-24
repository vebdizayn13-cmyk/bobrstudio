import { ImageResponse } from "next/og";
import { LOCALES, Locale, isValidLocale } from "@/lib/i18n";
import { getTranslations } from "@/data/translations";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const typedLocale: Locale = isValidLocale(locale) ? locale : "uk";
  const t = getTranslations(typedLocale);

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
          position: "relative",
        }}
      >
        {/* Top Row: Brand Wordmark + Eyebrow Pill */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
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
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: "10px" }}>
                <span style={{ fontSize: "30px", fontWeight: 700, letterSpacing: "0.06em" }}>
                  BOBR
                </span>
                <span
                  style={{
                    fontSize: "22px",
                    fontWeight: 400,
                    letterSpacing: "0.16em",
                    color: "#F85B38",
                  }}
                >
                  STUDIO
                </span>
              </div>
              <span style={{ fontSize: "15px", color: "#B8B0A5", marginTop: "2px" }}>
                {t.hero.eyebrow}
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              borderRadius: "999px",
              border: "1px solid #3A3632",
              backgroundColor: "#171615",
              padding: "10px 20px",
              fontSize: "16px",
              color: "#F3EFE8",
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "50%",
                backgroundColor: "#F85B38",
              }}
            />
            <span>AI + WEB · EUR</span>
          </div>
        </div>

        {/* Middle Row: Headline + Right Decorative Tactile Blocks */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "40px",
            marginTop: "12px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              maxWidth: "740px",
            }}
          >
            <div
              style={{
                fontSize: "48px",
                lineHeight: 1.08,
                fontWeight: 300,
                color: "#B8B0A5",
                letterSpacing: "-0.02em",
              }}
            >
              {t.hero.lineMuted}
            </div>
            <div
              style={{
                fontSize: "52px",
                lineHeight: 1.08,
                fontWeight: 500,
                color: "#F3EFE8",
                marginTop: "10px",
                letterSpacing: "-0.025em",
                display: "flex",
                flexWrap: "wrap",
              }}
            >
              <span>{t.hero.lineBrightBefore.trim()}</span>
              <span style={{ color: "#F85B38", fontWeight: 700, marginLeft: "14px", marginRight: "14px" }}>
                {t.hero.lineAccent}
              </span>
              <span>{t.hero.lineBrightAfter.trim()}</span>
            </div>
            <div
              style={{
                fontSize: "21px",
                lineHeight: 1.4,
                color: "#B8B0A5",
                marginTop: "22px",
              }}
            >
              {t.hero.subtitle}
            </div>
          </div>

          {/* Right Signature Floating Tactile Cards */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "14px",
              width: "290px",
              padding: "22px",
              borderRadius: "24px",
              backgroundColor: "#171615",
              border: "1px solid #3A3632",
            }}
          >
            <div
              style={{
                display: "flex",
                gap: "12px",
              }}
            >
              <div
                style={{
                  flex: 1,
                  height: "74px",
                  borderRadius: "14px",
                  backgroundColor: "#F6F3EE",
                  padding: "12px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ width: "65%", height: "8px", borderRadius: "4px", backgroundColor: "#D7D0C4" }} />
                <div style={{ width: "42%", height: "8px", borderRadius: "4px", backgroundColor: "#E3DDD2" }} />
              </div>
              <div
                style={{
                  width: "84px",
                  height: "74px",
                  borderRadius: "14px",
                  backgroundColor: "#F85B38",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#0F0E0D",
                  fontSize: "22px",
                  fontWeight: 700,
                }}
              >
                70%
              </div>
            </div>
            <div
              style={{
                height: "84px",
                borderRadius: "14px",
                backgroundColor: "#F6F3EE",
                padding: "14px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div style={{ width: "78%", height: "10px", borderRadius: "5px", backgroundColor: "#D7D0C4" }} />
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ width: "45%", height: "8px", borderRadius: "4px", backgroundColor: "#E3DDD2" }} />
                <div style={{ width: "44px", height: "18px", borderRadius: "9px", backgroundColor: "#F85B38" }} />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Trust Strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #3A3632",
            paddingTop: "22px",
            fontSize: "17px",
            color: "#8C857B",
          }}
        >
          <span>{t.services.rows[0].price} · {t.services.rows[0].timeline} · 50/50</span>
          <span style={{ color: "#F3EFE8" }}>bobrstudio.vercel.app</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
