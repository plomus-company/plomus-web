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
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(140deg, #0B1422 0%, #131E30 60%, #1C2940 100%)",
          color: "#F2F4F8",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 96,
            fontWeight: 700,
            letterSpacing: "-0.06em",
            color: "#E0B95C",
            lineHeight: 1,
          }}
        >
          p
        </div>
        <div
          style={{
            fontSize: 18,
            marginTop: 6,
            letterSpacing: "0.18em",
            color: "#A6AEBE",
            textTransform: "uppercase",
          }}
        >
          plomus
        </div>
      </div>
    ),
    size,
  );
}
