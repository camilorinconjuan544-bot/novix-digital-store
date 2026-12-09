import { ImageResponse } from "next/og";

export const runtime = "nodejs";

const MARK = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><g fill="none" stroke="#F5F3EE" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="40" height="40" rx="13"/><path d="M17 32V16l14 16V16"/></g></svg>`;
const MARK_URI = `data:image/svg+xml;base64,${Buffer.from(MARK).toString("base64")}`;

async function loadAnton(origin: string) {
  try {
    const res = await fetch(new URL("/fonts/anton-latin.ttf", origin));
    if (!res.ok) return null;
    return await res.arrayBuffer();
  } catch {
    return null;
  }
}

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const title = searchParams.get("title")?.trim().slice(0, 90) || null;
  const subtitle = searchParams.get("subtitle")?.trim().slice(0, 70) || "CATÁLOGO DIGITAL";
  const anton = await loadAnton(origin);
  const display = anton ? "Anton" : "sans-serif";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#08080B",
          backgroundImage:
            "linear-gradient(135deg, #2a0f4d 0%, #12081f 38%, #08080b 62%, #04222b 100%)",
          padding: "64px",
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18, position: "relative" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={MARK_URI} width={72} height={72} alt="" />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span
              style={{
                color: "#F5F3EE",
                fontFamily: display,
                fontSize: 40,
                letterSpacing: 1,
                lineHeight: 1,
              }}
            >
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
                NO TIENE{" "}
                <span style={{ color: "#B7FF00", marginLeft: 16 }}>LÍMITES.</span>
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
    {
      width: 1200,
      height: 630,
      fonts: anton
        ? [{ name: "Anton", data: anton, style: "normal" as const, weight: 400 as const }]
        : undefined,
    },
  );
}
