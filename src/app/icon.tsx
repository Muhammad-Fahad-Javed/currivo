import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0b5d43",
          color: "#f6f4ee",
          fontSize: 20,
          fontWeight: 600,
          fontFamily: "Georgia, serif",
          borderRadius: 4,
        }}
      >
        C
      </div>
    ),
    { ...size }
  );
}
