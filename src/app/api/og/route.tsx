import { ImageResponse } from "next/og";

export const runtime = "nodejs";

const MARK = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect x="1.5" y="1.5" width="45" height="45" rx="11" fill="#0A0A0F"/><rect x="4" y="4" width="40" height="40" rx="9" fill="none" stroke="#7C3AED" stroke-width="1.5" opacity="0.9"/><path d="M8 27 L6 12 L16 19 L24 8 L32 19 L42 12 L40 27 Z" fill="#7C3AED" stroke="#E8E6EA" stroke-width="1.6" stroke-linejoin="round"/><path d="M10 27h28" stroke="#E8E6EA" stroke-width="1.6" stroke-linecap="round"/><path d="M38 8l1.2 3.4L42.5 12l-3.3 1.2L38 16.5l-1.2-3.3L33.5 12l3.3-1.2Z" fill="#E8E6EA"/></svg>`;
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
          backgroundColor: "#070709",
          backgroundImage:
            "linear-gradient(135deg, #2a0f4d 0%, #12081f 38%, #06060a 62%, #04222b 100%)",
          padding: "64px",
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18, position: "relative" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 80,
              height: 80,
              background: "#0B0B0F",
              borderRadius: 20,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={MARK_URI} width={64} height={64} alt="" />
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span
              style={{
                color: "#E8E6EA",
                fontFamily: display,
                fontSize: 40,
                letterSpacing: 1,
                lineHeight: 1,
              }}
            >
              NØVIX
            </span>
            <span style={{ color: "#A78BFA", fontSize: 14, letterSpacing: 6 }}>DIGITAL STORE</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10, position: "relative" }}>
          <span style={{ color: "#A78BFA", fontSize: 16, letterSpacing: 6 }}>
            {subtitle.toUpperCase()}
          </span>
          {title ? (
            <span
              style={{
                color: "#E8E6EA",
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
                color: "#E8E6EA",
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
                <span style={{ color: "#A78BFA", marginLeft: 16 }}>LÍMITES.</span>
              </span>
            </span>
          )}
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", position: "relative" }}>
          <span style={{ color: "rgba(232,230,234,0.45)", fontSize: 18, letterSpacing: 4 }}>
            STREAMING · MÚSICA · ANIME · DIGITAL
          </span>
          <span
            style={{
              color: "#E8E6EA",
              background: "#7C3AED",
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
