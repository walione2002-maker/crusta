import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(145deg, #FF9448 0%, #FF6B1A 55%, #C83E2B 100%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
          fontSize: 102,
          fontWeight: 900,
          letterSpacing: "-0.06em",
        }}
      >
        C
      </div>
    ),
    { ...size }
  );
}
