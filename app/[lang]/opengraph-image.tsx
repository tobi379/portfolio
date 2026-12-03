import { ImageResponse } from "next/og";
import { getContent, isLang, langs } from "@/data";
import { site } from "@/data/site";

export const alt = site.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return langs.map((lang) => ({ lang }));
}

export default async function OpenGraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const c = getContent(isLang(lang) ? lang : "en");
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#f1f2ee",
          color: "#17202a",
          fontFamily: "sans-serif",
          borderBottom: "24px solid #d9531e",
        }}
      >
        <div style={{ fontSize: 26, letterSpacing: 4, textTransform: "uppercase", color: "#56616b" }}>
          {c.hero.role}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, fontWeight: 800, lineHeight: 1 }}>{site.name}</div>
          <div style={{ fontSize: 36, marginTop: 28, maxWidth: 960, lineHeight: 1.25 }}>{c.hero.headline}</div>
        </div>
        <div style={{ fontSize: 26, color: "#a93f12" }}>{site.url.replace("https://www.", "")}</div>
      </div>
    ),
    size,
  );
}
