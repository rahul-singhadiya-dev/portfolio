import { getCategoryLabel } from "@/lib/project-categories";

export function OgImage({
  title,
  category,
  categoryLabels,
}: {
  title?: string;
  category?: string;
  categoryLabels?: Record<string, string>;
}) {
  const isFallback = !title;
  const categoryLabel = category
    ? getCategoryLabel(category, categoryLabels)
    : undefined;

  return (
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
          padding: 56,
          display: "flex",
          flexDirection: "column",
          justifyContent: isFallback ? "center" : "space-between",
          alignItems: isFallback ? "center" : "stretch",
        }}
      >
        {isFallback ? (
          <div
            style={{
              width: 200,
              height: 200,
              borderRadius: 36,
              backgroundColor: "#F4F5F7",
              color: "#0B0C0E",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 88,
              fontWeight: 800,
              letterSpacing: "-0.04em",
            }}
          >
            RS
          </div>
        ) : (
          <>
            <div style={{ display: "flex" }}>
              {categoryLabel ? (
                <div
                  style={{
                    backgroundColor: "#2A2D33",
                    color: "#F4F5F7",
                    borderRadius: 999,
                    padding: "10px 22px",
                    fontSize: 26,
                    fontWeight: 600,
                  }}
                >
                  {categoryLabel}
                </div>
              ) : null}
            </div>

            <div
              style={{
                color: "#F4F5F7",
                fontSize: 78,
                fontWeight: 800,
                lineHeight: 1.08,
                letterSpacing: "-0.03em",
                overflow: "hidden",
                display: "-webkit-box",
                WebkitLineClamp: 3,
                WebkitBoxOrient: "vertical",
              }}
            >
              {title}
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 16,
                  backgroundColor: "#F4F5F7",
                  color: "#0B0C0E",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 28,
                  fontWeight: 800,
                  letterSpacing: "-0.04em",
                }}
              >
                RS
              </div>

              <div
                style={{
                  color: "#A9AEB8",
                  fontSize: 26,
                  fontWeight: 500,
                }}
              >
                rahulsinghadiya.dev
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
