/** Etiqueta legible del navegador y sistema a partir del User-Agent. */
export function describeUserAgent(userAgent: string | null | undefined): string {
  if (!userAgent) return "Dispositivo desconocido";
  const ua = userAgent.toLowerCase();

  const browser =
    ua.includes("edg/") ? "Edge"
    : ua.includes("opr/") || ua.includes("opera") ? "Opera"
    : ua.includes("chrome") || ua.includes("crios") ? "Chrome"
    : ua.includes("firefox") || ua.includes("fxios") ? "Firefox"
    : ua.includes("safari") ? "Safari"
    : "Navegador";

  const system =
    ua.includes("iphone") ? "iPhone"
    : ua.includes("ipad") ? "iPad"
    : ua.includes("android") ? "Android"
    : ua.includes("mac os") ? "macOS"
    : ua.includes("windows") ? "Windows"
    : ua.includes("linux") ? "Linux"
    : "sistema desconocido";

  return `${browser} en ${system}`;
}
