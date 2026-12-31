import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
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
          background: "linear-gradient(135deg, #1e1a17 0%, #2b231e 60%, #3e3026 100%)",
          color: "#f3ede3",
        }}
      >
        <div
          style={{
            fontSize: 120,
            fontStyle: "italic",
            fontFamily: "Georgia, serif",
            color: "#f3ede3",
          }}
        >
          Rubyzatelier
        </div>
        <div style={{ fontSize: 36, color: "#d8c7b0", marginTop: 16 }}>
          Women&apos;s clothing store in Ogijo
        </div>
        <div style={{ fontSize: 26, color: "#c98a68", marginTop: 28 }}>
          Fashion that fits your life&apos;s moments
        </div>
      </div>
    ),
    { ...size },
  );
}
