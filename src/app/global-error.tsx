"use client";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100dvh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "24px",
          padding: "24px",
          textAlign: "center",
          fontFamily: "system-ui, -apple-system, Segoe UI, Arial, sans-serif",
          backgroundColor: "#FFFFFF",
          color: "#0A0A0A",
        }}
      >
        <h1 style={{ margin: 0, fontSize: "31px", fontWeight: 700 }}>
          Something broke on this page.
        </h1>
        <p style={{ margin: 0, fontSize: "16px", color: "#525252" }}>
          Try loading it again.
        </p>
        <button
          type="button"
          onClick={reset}
          style={{
            minHeight: "44px",
            padding: "0 24px",
            borderRadius: "9999px",
            border: "none",
            backgroundColor: "#0A0A0A",
            color: "#FFFFFF",
            fontSize: "15px",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Try again
        </button>
      </body>
    </html>
  );
}
