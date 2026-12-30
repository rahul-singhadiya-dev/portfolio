import { ImageResponse } from "next/og";

export const alt = "Rahul Singhadiya, pick a role and see the work";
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
          padding: "80px",
          backgroundColor: "#0A0A0A",
          color: "#FFFFFF",
          fontFamily: "system-ui, -apple-system, Segoe UI, Arial, sans-serif",
        }}
      >
        <svg viewBox="0 0 64 64" width="96" height="96">
          <path
            d="M8 48V16H15A8 8 0 0 1 15 32H8H14L23.24 48H48A8 8 0 0 0 48 32H44A8 8 0 0 1 44 16H56"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ fontSize: "84px", fontWeight: 700, lineHeight: 1.05, letterSpacing: "-0.025em" }}>
            Rahul Singhadiya
          </div>
          <div
            style={{
              width: "140px",
              height: "6px",
              borderRadius: "9999px",
              backgroundColor: "#FFFFFF",
            }}
          />
          <div style={{ fontSize: "34px", color: "#A3A3A3", lineHeight: 1.25 }}>
            Pick a role. See the work.
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
