import { readFile } from "node:fs/promises";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site";

export const alt = `${siteConfig.name} — 디지털 채널 자립을 지원합니다`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  // Static asset URLs let Next bundle and trace the fonts used by this route.
  const [regular, bold] = await Promise.all([
    readFile(new URL("pretendard/dist/web/static/woff/Pretendard-Regular.woff", import.meta.url)),
    readFile(new URL("pretendard/dist/web/static/woff/Pretendard-Bold.woff", import.meta.url)),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background:
            "linear-gradient(140deg, #0B1422 0%, #131E30 60%, #1C2940 100%)",
          padding: "80px",
          color: "#F2F4F8",
          fontFamily: "Pretendard",
        }}
      >
        <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: "-0.02em" }}>
          plomus
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div
            style={{
              fontSize: 28,
              color: "#E0B95C",
              letterSpacing: "0.04em",
              textTransform: "uppercase",
            }}
          >
            Plomus · 2026
          </div>
          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.15,
              letterSpacing: "-0.02em",
              maxWidth: 980,
              wordBreak: "keep-all",
            }}
          >
            개발팀이 없어도, 자기 디지털 채널을 가질 수 있게.
          </div>
          <div
            style={{
              fontSize: 24,
              color: "#A6AEBE",
              maxWidth: 880,
              marginTop: 16,
            }}
          >
            소상공인·중소사업자의 디지털 채널 자립을 지원하는 회사
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Pretendard", data: regular, weight: 400 },
        { name: "Pretendard", data: bold, weight: 700 },
      ],
    },
  );
}
