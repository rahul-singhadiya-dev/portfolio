import { ImageResponse } from "next/og";

export const alt = "RS — Rahul Singhadiya";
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
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#F2F3F5",
        }}
      >
        <div
          style={{
            width: 1040,
            height: 470,
            borderRadius: 48,
            backgroundColor: "#0B0C0E",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 28,
          }}
        >
          <div
            style={{
              width: 160,
              height: 160,
              borderRadius: 32,
              backgroundColor: "#F4F5F7",
              color: "#0B0C0E",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 72,
              fontWeight: 800,
              letterSpacing: "-0.04em",
            }}
          >
            RS
          </div>
          <div
            style={{
              fontSize: 32,
              fontWeight: 600,
              color: "#A9AEB8",
            }}
          >
            rahulsinghadiya.dev
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
