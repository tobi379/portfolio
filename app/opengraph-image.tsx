import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name} — Full-Stack Developer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 96,
          background: "#0b0b0d",
          color: "#f4f4f5",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 72, fontWeight: 700 }}>{site.name}</div>
        <div style={{ fontSize: 32, marginTop: 24, color: "#a1a1aa", maxWidth: 900 }}>
          {site.headline}
        </div>
        <div style={{ fontSize: 24, marginTop: 48, color: "#7aaaff" }}>
          {site.url.replace("https://", "")}
        </div>
      </div>
    ),
    size,
  );
}
