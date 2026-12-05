import { ImageResponse } from "next/og";

export const size = { width: 512, height: 512 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background:
            "radial-gradient(circle at 30% 25%, #FF964F 0%, #FF6B1A 52%, #0D0B0B 100%)",
          borderRadius: "112px",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 230,
            fontWeight: 900,
            letterSpacing: "-0.06em",
            lineHeight: 1,
          }}
        >
          C
        </div>
        <div
          style={{
            fontSize: 42,
            fontWeight: 700,
            letterSpacing: "0.22em",
            marginTop: 8,
            opacity: 0.92,
          }}
        >
          CRUSTA
        </div>
      </div>
    ),
    { ...size }
  );
}
