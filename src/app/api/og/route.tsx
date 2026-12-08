import { ImageResponse } from "next/og";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = searchParams.get("title")?.trim().slice(0, 90) || null;
  const subtitle = searchParams.get("subtitle")?.trim().slice(0, 70) || "CATÁLOGO DIGITAL";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#08080B",
          padding: "64px",
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(60% 70% at 82% 18%, rgba(160,32,240,0.55), transparent 65%), radial-gradient(45% 50% at 8% 92%, rgba(0,217,255,0.18), transparent 70%)",
          }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: 18, position: "relative" }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "#F5F3EE",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#08080B",
              fontSize: 30,
              fontWeight: 800,
            }}
          >
            Ø
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ color: "#F5F3EE", fontSize: 34, fontWeight: 800, letterSpacing: -1 }}>
              NØVIX
            </span>
            <span style={{ color: "#B7FF00", fontSize: 14, letterSpacing: 6 }}>DIGITAL STORE</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10, position: "relative" }}>
          <span style={{ color: "#B7FF00", fontSize: 16, letterSpacing: 6 }}>
            {subtitle.toUpperCase()}
          </span>
          {title ? (
            <span
              style={{
                color: "#F5F3EE",
                fontSize: title.length > 40 ? 62 : 82,
                fontWeight: 800,
                lineHeight: 0.98,
                letterSpacing: -2,
                display: "flex",
              }}
            >
              {title}
            </span>
          ) : (
            <span
              style={{
                color: "#F5F3EE",
                fontSize: 92,
                fontWeight: 800,
                lineHeight: 0.95,
                letterSpacing: -3,
                display: "flex",
                flexDirection: "column",
              }}
            >
              <span>EL ENTRETENIMIENTO</span>
              <span>
                NO TIENE <span style={{ color: "#B7FF00" }}>LÍMITES.</span>
              </span>
            </span>
          )}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", position: "relative" }}>
          <span style={{ color: "rgba(245,243,238,0.45)", fontSize: 18, letterSpacing: 4 }}>
            STREAMING · MÚSICA · ANIME · DIGITAL
          </span>
          <span
            style={{
              color: "#08080B",
              background: "#00D9FF",
              fontSize: 16,
              fontWeight: 700,
              padding: "10px 18px",
              letterSpacing: 3,
            }}
          >
            NØVIX.STORE
          </span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
