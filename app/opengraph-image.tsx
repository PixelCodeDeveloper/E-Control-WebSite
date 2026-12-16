import { ImageResponse } from "next/og";

export const alt = "E controls";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, color: "white", background: "linear-gradient(135deg,#10213A,#2563EB)" }}>
        <div style={{ fontSize: 96, fontWeight: 700 }}>E controls</div>
        <div style={{ fontSize: 42, marginTop: 24 }}>Smart Business Management &amp; Automation Solutions</div>
      </div>
    ),
    size,
  );
}
