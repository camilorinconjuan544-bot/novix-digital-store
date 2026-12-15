import { ImageResponse } from "next/og";

export const runtime = "nodejs";

const MARK = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect x="1.5" y="1.5" width="45" height="45" rx="11" fill="#0A0A0A"/><rect x="4" y="4" width="40" height="40" rx="9" fill="none" stroke="#7C3AED" stroke-width="1.5" opacity="0.9"/><path d="M10 22 L14 10 L20 15 L24 7 L28 15 L34 10 L38 22 L34 35 L24 42 L14 35 Z" fill="#CBD5E1" stroke="#0A0A0A" stroke-width="1.6" stroke-linejoin="round"/><path d="M14 13 L18 16 L14 20 Z" fill="#F472B6"/><path d="M34 13 L30 16 L34 20 Z" fill="#F472B6"/><path d="M15 26 L22 25 L21 30 L16 31 Z" fill="#06B6D4"/><path d="M26 25 L33 26 L32 31 L27 30 Z" fill="#06B6D4"/><path d="M22 33 L26 33 L24 36 Z" fill="#0A0A0A"/><path d="M8 36 L40 14" stroke="#F472B6" stroke-width="1.8" stroke-linecap="round"/><path d="M8 36 L40 14" stroke="#FFFFFF" stroke-width="0.5" stroke-linecap="round" opacity="0.5"/></svg>`;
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
          backgroundColor: "#E6E8EE",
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
              background: "#F5F3EE",
              borderRadius: 20,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={MARK_URI} width={64} height={64} alt="" />
          </div>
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
            <span style={{ color: "#F472B6", fontSize: 14, letterSpacing: 6 }}>DIGITAL STORE</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10, position: "relative" }}>
          <span style={{ color: "#F472B6", fontSize: 16, letterSpacing: 6 }}>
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
                <span style={{ color: "#F472B6", marginLeft: 16 }}>LÍMITES.</span>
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
              color: "#E6E8EE",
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
