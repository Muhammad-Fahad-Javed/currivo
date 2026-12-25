import { ImageResponse } from "next/og";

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
          justifyContent: "space-between",
          backgroundColor: "#0b0c0e",
          color: "#ffffff",
          padding: "64px 72px",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "10px",
              border: "2px solid rgba(255,255,255,0.22)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px",
              fontWeight: 700,
              color: "#34d399",
            }}
          >
            €
          </div>
          <span style={{ fontSize: "28px", fontWeight: 600, letterSpacing: "-0.02em" }}>
            Currivo Exchange
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "920px" }}>
          <div style={{ fontSize: "62px", fontWeight: 700, lineHeight: 1.08, letterSpacing: "-0.03em" }}>
            The world moves. Your money follows.
          </div>
          <div style={{ fontSize: "26px", color: "#a1a1aa", lineHeight: 1.4 }}>
            Convert 36 currencies at indicative mid-market rates, inspect ECB historical trends,
            and use practical cross-border financial tools.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #262626",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#a1a1aa",
          }}
        >
          <span>currivo.devs.surf</span>
          <span>USD · PKR · BRL · EUR · GBP · 36+ Currencies</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
